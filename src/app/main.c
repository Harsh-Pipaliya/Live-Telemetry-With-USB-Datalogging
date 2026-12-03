#include <stdint.h>

#include "stm32f446xx.h"

#include "bsp_clock.h"
#include "bsp_uart.h"
#include "bsp_systick.h"
#include "bsp_can.h"
#include "bsp_dma.h"
#include "bsp_sdio.h"

#include "can_app.h"
#include "sd_card.h"
#include "log.h"
#include "serial.h"


const SD_Card_Frame_TypeDef test_telemetry_dataset[16] = {
    // 1. BATT (Gen) - ID: 0x43
    { .time_stamp = 1000, .id = 0x43, .length = 8, .data = { 0x48, 0x0D, 0x00, 0x00, 0x12, 0x34, 0x56, 0x78 } },
    
    // 2. CKP (PT) - ID: 0x12
    { .time_stamp = 1010, .id = 0x12, .length = 8, .data = { 0xE8, 0x03, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 3. FFR (PT) - ID: 0x22
    { .time_stamp = 1020, .id = 0x22, .length = 8, .data = { 0x12, 0x34, 0x56, 0x78, 0x9A, 0xBC, 0xDE, 0xF0 } },
    
    // 4. CFR (PT) - ID: 0x32
    { .time_stamp = 1030, .id = 0x32, .length = 8, .data = { 0xFE, 0xDC, 0xBA, 0x98, 0x76, 0x54, 0x32, 0x10 } },
    
    // 5. CTS1 (PT) - ID: 0x42
    { .time_stamp = 1040, .id = 0x42, .length = 8, .data = { 0x45, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 6. CTS2 (PT) - ID: 0x52
    { .time_stamp = 1050, .id = 0x52, .length = 8, .data = { 0x42, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 7. ECT (PT) - ID: 0x62
    { .time_stamp = 1060, .id = 0x62, .length = 8, .data = { 0x55, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 8. Gear(N) (PT) - ID: 0x45
    { .time_stamp = 1070, .id = 0x45, .length = 8, .data = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 9. IMU (VD) - ID: 0x11
    { .time_stamp = 1080, .id = 0x11, .length = 8, .data = { 0x0A, 0x00, 0xFB, 0xFF, 0x32, 0x03, 0x00, 0x00 } },
    
    // 10. BPT (VD) - ID: 0x21
    { .time_stamp = 1090, .id = 0x21, .length = 8, .data = { 0x7C, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 11. Speed (VD) - ID: 0x31
    { .time_stamp = 1100, .id = 0x31, .length = 8, .data = { 0x3C, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 12. Steering Angle (VD) - ID: 0x41
    { .time_stamp = 1110, .id = 0x41, .length = 8, .data = { 0x1C, 0xFF, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 13. Wheel Angle (VD) - ID: 0x51
    { .time_stamp = 1120, .id = 0x51, .length = 8, .data = { 0x0E, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 14. Wheel Angle B (VD) - ID: 0x61
    { .time_stamp = 1130, .id = 0x61, .length = 8, .data = { 0x0F, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 15. Bias(F/R) (VD) - ID: 0x71
    { .time_stamp = 1140, .id = 0x71, .length = 8, .data = { 0x3C, 0x00, 0x28, 0x00, 0x00, 0x00, 0x00, 0x00 } },
    
    // 16. Marker Boundary Sync Frame - Pad out array structure validation cleanly
    { .time_stamp = 9999, .id = 0xFF, .length = 8, .data = { 0xAA, 0x55, 0xAA, 0x55, 0xAA, 0x55, 0xAA, 0x55 } }
};

/*
THINGS TO FIX:
1.MAKE SURE SD CARD IS VERY RELIABLE
2.UART INFO LOGGING SYSTEM(need to think about it)
3.FIGURE OUT DIAGNOSTIC CAN COMMANDS(need to think about it)
*/

void scheduled_tasks(){
    Serial_TypeDef serial;
    serial.time_stamp = SysTick_CNT;
    serial.id = SERIAL_SYNC_ID;
    serial.length = 0;
    Serial_Send(&serial);
    CAN_App_Send_Sync();
}

int main(){
    //uint8_t sd_card_ready = 0;
    CAN_Frame_TypeDef rx_frame;
    //SD_Card_Frame_TypeDef sd_frame;
    Serial_TypeDef serial;

    Clock_Init();
    SysTick_Init();
    DMA_Init();

    CAN_App_Init();
    Serial_Init();
    
    // uint32_t last_sync_time=0;

    // serial.time_stamp = SysTick_CNT;
    // serial.id = SERIAL_LOG_MOUNT_ID;
    // serial.length = 1;
    // if(Log_Init()){
    //     serial.data[0] = LOG_MOUNT_OK;
    // }else{
    //     serial.data[0] = LOG_MOUNT_FAIL;
    // }
    Serial_Send(&serial);
    SysTick_ISR_Attach(scheduled_tasks);
    while(1){
        if(CAN_App_Receive(&rx_frame)){
            uint8_t id = (uint8_t)rx_frame.id;
            uint8_t length = (uint8_t)rx_frame.dlc;

            serial.time_stamp = SysTick_CNT;
            serial.id = id;
            serial.length = length;

            for(int i =0;i<8;i++){
                serial.data[i] = rx_frame.data[i];
            }

            Serial_Send(&serial);

            // sd_frame.time_stamp = SysTick_CNT;
            // sd_frame.id = id;
            // sd_frame.length = length;

            // for(int i =0;i<8;i++){
            //     sd_frame.data[i] = rx_frame.data[i];
            // }

            // LogWriteStatus res = Log_Write(&sd_frame,sizeof(sd_frame));
            // serial.time_stamp = SysTick_CNT;
            // serial.id = SERIAL_LOG_SYNC_ID;
            // serial.length = 1;
            // if(res==LOG_WRITE_OK){
            //     serial.data[0]=LOG_WRITE_OK;
            // }
            // else if(res==LOG_WRITE_FAIL_RETRYABLE){
            //     serial.data[0] = LOG_WRITE_FAIL_RETRYABLE;
            // }
            // else if(res==LOG_WRITE_FAIL_FATAL){
            //     serial.data[0] = LOG_WRITE_FAIL_FATAL;
            // }
            // Serial_Send(&serial);

        }

        // if(SysTick_CNT-last_sync_time>1000){
        //         last_sync_time= SysTick_CNT;
        //         Log_Flush(); 
        // }  
    }
    //Log_Stop();
    return 0; 
}