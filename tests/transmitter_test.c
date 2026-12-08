/* Run the actual firmware loop with deterministic time, CAN, UART and SPI.
 * FatFs and the production storage, packet, and modem state machines run here. */
#include <assert.h>
#include <setjmp.h>
#include <string.h>
#include "fat16.h"
#include "radio_spi.h"
#define main transmitter_main
#include "../src/app/main.c"
#undef main

static jmp_buf finished;
static Systick_ISR_TypeDef tick;
volatile uint32_t SysTick_CNT;
static uint32_t input_count, wired_count, sync_count, tx_at_card_loss, airborne_packets;
static uint8_t registers[128];
void Clock_Init(void) {}
void DMA_Init(void) {}
void SysTick_Init(void) {}
void SysTick_ISR_Attach(Systick_ISR_TypeDef fn) { tick = fn; }
void CAN_App_Init(void) {}
void CAN_App_Send_Sync(void) {}
void Serial_Init(void) {}
void Serial_Send(const Serial_TypeDef *s)
{
    if (s->id == 0x43) {
        assert(s->time_stamp == SysTick_CNT && s->data[0] == (uint8_t)input_count);
        ++wired_count;
    } else if (s->id == SERIAL_SYNC_ID) ++sync_count;
}
uint8_t Serial_Receive(Serial_TypeDef *s) { (void)s; return 0; } /* No laptop test frames. */

int CAN_App_Receive(CAN_Frame_TypeDef *f, uint32_t *ts)
{
    if (input_count == 1300) longjmp(finished, 1);
    ++input_count;
    SysTick_CNT += 10;
    tick();
    if (input_count == 490) {
        assert(radio_faults > 0 && !radio_completed && sd_records_written == 489);
    }
    if (input_count == 600) {
        assert(radio_completed > 0);
        tx_at_card_loss = radio_completed;
        inserted = 0;
    }
    if (input_count == 1000) {
        assert(radio_completed > tx_at_card_loss);
        inserted = 1;
    }
    *f = (CAN_Frame_TypeDef){.id = 0x143, .dlc = 1, .data = {(uint8_t)input_count}};
    *ts = SysTick_CNT;
    return 1;
}
void RadioSPI_Reset(void) { memset(registers, 0, sizeof registers); }
void RadioSPI_ReleaseReset(void) {}
bool RadioSPI_Transfer(uint8_t address, const uint8_t *out, uint8_t *in, unsigned n)
{
    unsigned r = address & 127U;
    if (input_count < 500) return false;
    if (r == 0 && out) {
        assert(n == 23 && out[0] == 'F' && out[1] == 'B');
        assert(out[10] == 0x43 && out[11] == 1 && out[14] == 1);
        ++airborne_packets;
    } else if (in) *in = r == 0x42 ? 0x12 : registers[r];
    else if (r == 0x12) registers[r] &= ~*out;
    else {
        registers[r] = *out;
        if (r == 1 && *out == 0x8b) registers[0x12] = 8;
    }
    return true;
}

int main(void)
{
    FormatTestDisk();
    if (setjmp(finished) == 0) transmitter_main();
    assert(wired_count == 1300 && sync_count == wired_count);
    assert(sd_records_written + sd_records_missed == wired_count);
    assert(sd_records_missed > 0 && radio_completed > 1 && airborne_packets >= radio_completed);
    assert(Log_Flush());
    FILINFO info;
    assert(f_stat("run2.bin", &info) == FR_OK && info.fsize >= 100 * 16);
    return 0;
}
