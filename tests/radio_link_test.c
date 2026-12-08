/* Laptop radio test path through the real main loop and modem code.
 * Simulated frames from USB reach only the radio, and the car reports its
 * radio counters once a second. Each loop iteration advances time by 10 ms. */
#include <assert.h>
#include <setjmp.h>
#include <string.h>
#include "radio_spi.h"
#define main transmitter_main
#include "../src/app/main.c"
#undef main

static jmp_buf finished;
static Systick_ISR_TypeDef tick;
volatile uint32_t SysTick_CNT;
static unsigned iterations, status_count, other_wired, log_writes, packet_count;
static uint8_t registers[128], packets[4][255], lengths[4];
static Serial_TypeDef last_status;

/* Scripted laptop input: one frame per main-loop iteration. */
#define STD(id) (uint32_t)(id)
#define EXT(id) ((1UL << 31) | (uint32_t)(id))
#define RTR (1UL << 30)
static const Serial_TypeDef script[] = {
    {.time_stamp = STD(0x143), .id = SERIAL_RADIO_TEST_ID, .length = 2, .data = {0x48, 0x0d}},
    {.time_stamp = STD(0x143), .id = SERIAL_SYNC_ID, .length = 2, .data = {1, 2}},  /* Ignored. */
    {.time_stamp = STD(0x800), .id = SERIAL_RADIO_TEST_ID, .length = 1},           /* 12-bit standard ID. */
    {.time_stamp = (1UL << 29) | 5, .id = SERIAL_RADIO_TEST_ID, .length = 1},      /* Reserved bit. */
    {.time_stamp = EXT(0x1abcde) | RTR, .id = SERIAL_RADIO_TEST_ID, .length = 3,
     .data = {9, 9, 9}},                                                           /* Remote: data dropped. */
};
static unsigned script_next;

void Clock_Init(void) {}
void DMA_Init(void) {}
void SysTick_Init(void) {}
void SysTick_ISR_Attach(Systick_ISR_TypeDef fn) { tick = fn; }
void CAN_App_Init(void) {}
void CAN_App_Send_Sync(void) {}
void Serial_Init(void) {}
uint8_t Log_Init(void) { return 1; }
LogWriteStatus Log_Write(const void *data, UINT size) { (void)data; (void)size; ++log_writes; return LOG_WRITE_OK; }
uint8_t Log_Flush(void) { return 1; }

void Serial_Send(const Serial_TypeDef *s)
{
    if (s->id == SERIAL_RADIO_STATUS_ID) {
        assert(s->length == 8 && s->time_stamp == SysTick_CNT);
        last_status = *s;
        ++status_count;
    } else if (s->id != SERIAL_SYNC_ID && s->id != SERIAL_LOG_MOUNT_ID) ++other_wired;
}

uint8_t Serial_Receive(Serial_TypeDef *s)
{
    if (script_next >= sizeof script / sizeof script[0]) return 0;
    *s = script[script_next++];
    return 1;
}

int CAN_App_Receive(CAN_Frame_TypeDef *f, uint32_t *ts)
{
    (void)f; (void)ts;
    if (iterations == 300) longjmp(finished, 1);
    ++iterations;
    SysTick_CNT += 10;
    tick();
    return 0; /* Quiet CAN bus: only laptop frames reach the radio. */
}

void RadioSPI_Reset(void) { memset(registers, 0, sizeof registers); }
void RadioSPI_ReleaseReset(void) {}
bool RadioSPI_Transfer(uint8_t address, const uint8_t *out, uint8_t *in, unsigned n)
{
    unsigned r = address & 127U;
    if (r == 0 && out) {
        assert(packet_count < 4 && n <= 255);
        memcpy(packets[packet_count], out, n);
        lengths[packet_count++] = (uint8_t)n;
    } else if (in) *in = r == 0x42 ? 0x12 : registers[r];
    else if (r == 0x12) registers[r] &= ~*out;
    else {
        registers[r] = *out;
        if (r == 1 && *out == 0x8b) registers[0x12] = 8; /* Immediate TxDone. */
    }
    return true;
}

int main(void)
{
    if (setjmp(finished) == 0) transmitter_main();

    assert(radio_test_frames == 2 && radio_test_rejects == 2);
    assert(other_wired == 0 && log_writes == 0); /* Radio only: no USB echo, no SD record. */
    assert(packet_count == 2);

    /* Standard data frame injected at 10 ms, sent once the modem is ready. */
    const uint8_t first[] = {'F', 'B', 1, 0, 0, 1, 10, 0, 0, 0, 0x43, 0x01, 0, 0, 0x02,
                             0x48, 0x0d, 0, 0, 0, 0, 0, 0};
    assert(lengths[0] == sizeof first && !memcmp(packets[0], first, sizeof first));
    /* Extended remote frame injected at 50 ms: IDE, RTR, DLC 3 and zero data. */
    const uint8_t second[] = {'F', 'B', 1, 1, 0, 1, 50, 0, 0, 0, 0xde, 0xbc, 0x1a, 0, 0xc3,
                              0, 0, 0, 0, 0, 0, 0, 0};
    assert(lengths[1] == sizeof second && !memcmp(packets[1], second, sizeof second));

    /* Reports at 1, 2 and 3 s. The last one: two TxDone, no faults, modem ready,
     * two accepted test frames, no overflow. */
    assert(status_count == 3 && last_status.time_stamp == 3000);
    const uint8_t report[] = {2, 0, 0, 0, 2, 2, 0, 0};
    assert(!memcmp(last_status.data, report, sizeof report));
    return 0;
}
