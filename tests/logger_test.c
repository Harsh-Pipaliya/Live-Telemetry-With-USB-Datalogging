#include <assert.h>
#include <string.h>
#include "stm32f446xx.h"
#include "can_app.h"
#include "bsp_systick.h"
#include "serial.h"
#include "ring_buffer.h"
#include "crc.h"

volatile uint32_t SysTick_CNT;
TestCAN mock_can;
static CAN_ISR_TypeDef irq;
static CAN_Frame_TypeDef input;
static uint8_t wire[512];
static RingBuffer_TypeDef uart = {.buffer_ptr = wire, .buffer_size = sizeof wire};
extern volatile uint32_t can_queue_drops;

void CAN1_ISR_RX0_Attach(CAN_ISR_TypeDef fn) { irq = fn; }
int CAN_Init(void) { return 1; }
int CAN_Frame_Transmit(CAN_Frame_TypeDef *f) { (void)f; return 1; }
int CAN_Frame_Receive(CAN_Frame_TypeDef *f) { *f = input; mock_can.RF0R = 0; return 1; }
void UART_Init(void) {}
int uart_transmit_space(void) { return RB_Space(&uart); }
int uart_transmit_byte(uint8_t b) { return RB_Insert(&uart, b); }
int uart_receive_byte(void) { return RB_Get(&uart); }

int main(void)
{
    CAN_App_Init();
    for (unsigned batch = 0; batch < 5; ++batch) {
        for (unsigned i = 0; i < 256; ++i) {
            input.id = i + batch * 256;
            SysTick_CNT = 10 * input.id;
            mock_can.RF0R = 1;
            irq();
        }
        for (unsigned i = 0; i < 255; ++i) {
            CAN_Frame_TypeDef got;
            uint32_t timestamp;
            assert(CAN_App_Receive(&got, &timestamp));
            assert(got.id == i + batch * 256 && timestamp == 10 * got.id);
        }
    }
    assert(can_queue_drops == 5);
    for (int i = 0; i < 511; ++i) assert(uart_transmit_byte(i));
    assert(!uart_transmit_space() && !uart_transmit_byte(0));
    for (int i = 0; i < 511; ++i) assert(uart_receive_byte() == (i & 255));

    /* Independent legacy golden bytes: ID and payload exercise all escapes. */
    Serial_TypeDef record = {.time_stamp = 0x12345678, .id = 0xaa, .length = 3,
                             .data = {0x55, 0x7d, 0xaa}};
    const uint8_t body[] = {0x78,0x56,0x34,0x12,0xaa,3,0x55,0x7d,0xaa,0,0,0,0,0};
    Serial_Send(&record);
    assert(uart_receive_byte() == 0xaa);
    for (unsigned i = 0; i < sizeof body; ++i) {
        if (body[i] == 0x55 || body[i] == 0x7d || body[i] == 0xaa) {
            assert(uart_receive_byte() == 0x7d);
            assert(uart_receive_byte() == (body[i] ^ 0x50));
        } else assert(uart_receive_byte() == body[i]);
    }
    uint8_t crc = 0;
    for (unsigned i = 0; i < sizeof body; ++i) {
        crc ^= body[i];
        for (int b = 0; b < 8; ++b) crc = (crc << 1) ^ ((crc & 128) ? 7 : 0);
    }
    assert(uart_receive_byte() == crc && uart_receive_byte() == 0x55);
    for (unsigned dlc = 0; dlc <= 8; ++dlc) {
        Serial_TypeDef decoded = {0};
        record.length = dlc;
        Serial_Send(&record);
        assert(Serial_Receive(&decoded));
        assert(decoded.time_stamp == record.time_stamp && decoded.id == record.id);
        assert(decoded.length == dlc && !memcmp(decoded.data, record.data, dlc));
    }
    return 0;
}
