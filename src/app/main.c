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
    }
}
