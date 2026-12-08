#include "bsp_clock.h"
#include "bsp_systick.h"
#include "bsp_dma.h"
#include "can_app.h"
#include "sd_card.h"
#include "serial.h"
#include "log.h"
#include "telemetry.h"
#include "sx1278.h"

/* Original sync ID 0x00 on CAN and 0x10 on USB/UART, every 10 ms. */
static void scheduled_tasks(void)
{
    Serial_TypeDef sync = {.time_stamp = SysTick_CNT, .id = SERIAL_SYNC_ID};
    Serial_Send(&sync);
    CAN_App_Send_Sync();
}

static void status(uint8_t id, uint8_t value)
{
    Serial_TypeDef s = {.time_stamp = SysTick_CNT, .id = id, .length = 1,
                        .data = {value}};
    Serial_Send(&s);
}

volatile uint32_t sd_records_written, sd_records_missed, sd_flush_failures;
volatile uint32_t radio_test_frames, radio_test_rejects;

/* Laptop radio test. The time stamp field carries the CAN ID: bit 31 extended,
 * bit 30 remote, bit 29 zero, bits 28..0 the ID. Length carries the DLC.
 * The frame enters only the radio queue: no USB echo and no SD record. */
static void radio_test(const Serial_TypeDef *command)
{
    if (command->id != SERIAL_RADIO_TEST_ID) return;
    const uint32_t word = command->time_stamp;
    CAN_Frame_TypeDef frame = {.id = word & 0x1FFFFFFFUL, .ide = (uint8_t)(word >> 31),
                               .rtr = (uint8_t)((word >> 30) & 1U), .dlc = command->length};
    if ((word & (1UL << 29)) || frame.dlc > 8 || (!frame.ide && frame.id > 0x7FFU)) {
        ++radio_test_rejects;
        return;
    }
    for (unsigned i = 0; !frame.rtr && i < frame.dlc; ++i) frame.data[i] = command->data[i];
    Telemetry_Observe(&frame, SysTick_CNT);
    ++radio_test_frames;
}

/* Little-endian TxDone count, fault count, modem state, accepted test frames
 * and saturated queue overflow, so the laptop can see the car side of the link. */
static void radio_report(void)
{
    const uint32_t done = radio_completed, faults = radio_faults;
    const uint32_t tests = radio_test_frames, overflow = telemetry_overflow;
    Serial_TypeDef s = {.time_stamp = SysTick_CNT, .id = SERIAL_RADIO_STATUS_ID, .length = 8,
                        .data = {(uint8_t)done, (uint8_t)(done >> 8),
                                 (uint8_t)faults, (uint8_t)(faults >> 8), Radio_State(),
                                 (uint8_t)tests, (uint8_t)(tests >> 8),
                                 overflow > 255U ? 255U : (uint8_t)overflow}};
    Serial_Send(&s);
}

int main(void)
{
    Clock_Init();
    SysTick_Init();
    DMA_Init();
    Serial_Init();
    CAN_App_Init();
    SysTick_ISR_Attach(scheduled_tasks);
    Radio_Init(SysTick_CNT);
    uint8_t mounted = Log_Init();
    status(SERIAL_LOG_MOUNT_ID, mounted ? LOG_MOUNT_OK : LOG_MOUNT_FAIL);
    uint32_t last_sd_check = SysTick_CNT;
    uint32_t last_radio_report = SysTick_CNT;

    for (;;) {
        CAN_Frame_TypeDef frame;
        uint32_t timestamp;
        if (CAN_App_Receive(&frame, &timestamp)) {
            /* Preserve the wired format, including its one-byte CAN ID.
             * Both wired records and the separate radio record share RX time. */
            Serial_TypeDef usb = {.time_stamp = timestamp, .id = (uint8_t)frame.id,
                                  .length = frame.dlc};
            SD_Card_Frame_TypeDef sd = {.time_stamp = timestamp, .id = usb.id,
                                        .length = frame.dlc};
            for (unsigned i = 0; i < 8; ++i) usb.data[i] = sd.data[i] = frame.data[i];
            Serial_Send(&usb);
            Telemetry_Observe(&frame, timestamp);
            if (mounted) {
                LogWriteStatus result = Log_Write(&sd, sizeof sd);
                if (result == LOG_WRITE_OK) ++sd_records_written;
                else {
                    status(SERIAL_LOG_SYNC_ID, result);
                    mounted = 0;
                    last_sd_check = SysTick_CNT;
                }
            }
            if (!mounted) ++sd_records_missed;
        }

        Serial_TypeDef command = {0};
        if (Serial_Receive(&command)) radio_test(&command);

        /* Short, bounded SPI transactions. The SX1278 transmits autonomously. */
        Telemetry_Service(SysTick_CNT);
        if (SysTick_CNT - last_sd_check >= (mounted ? 1000U : 5000U)) {
            if (mounted) {
                if (!Log_Flush()) {
                    ++sd_flush_failures;
                    mounted = 0;
                    status(SERIAL_LOG_SYNC_ID, LOG_WRITE_FAIL_RETRYABLE);
                }
            } else {
                mounted = Log_Init();
                if (mounted) status(SERIAL_LOG_MOUNT_ID, LOG_MOUNT_OK);
            }
            last_sd_check = SysTick_CNT;
        }
        if (SysTick_CNT - last_radio_report >= 1000U) {
            radio_report();
            last_radio_report = SysTick_CNT;
        }
    }
}
