# Replaced logger code

The first commit, `df7610c`, contains the complete supplied copy source. Each section below explains a changed file and preserves its replaced lines as comments with their original line numbers. Additions without replaced lines are described in the same section.

## .gdbinit

The debugger now loads the transmitter ELF produced by this project.

```text
//  20 | file build/bin/bzr_datalogger_f446re.elf
```

## include/bsp_can.h

All accepted frames are routed to FIFO0. Only its receive interrupt needs to be enabled.

```text
//  23 | #define CAN1_ISR_RX1_EN 1
```

## include/bsp_sdio.h

ASCII SD diagnostics would enter the binary USB stream. They are now off by default. The card-detect input is selectable for sockets with an unwired switch.

```text
//  19 | #define SDIO_DEBUG_LOG       1
```

## include/can_app.h

The consumer receives a capture timestamp with each queued CAN frame. Slot indices replace hard-coded byte strides.

```text
//   6 | #define CAN_BUFFER_SIZE 10
//   7 | #define CAN_FRAME_SIZE_BYTES 15
//   8 | #define CAN_BYTE_SIZE ( (CAN_BUFFER_SIZE+1) * CAN_FRAME_SIZE_BYTES)
//   9 |
```

```text
//  13 | int CAN_App_Receive(CAN_Frame_TypeDef* rx_frame);
```

## include/log.h

The main loop needs the flush result to identify a failed card and start a fresh segment.

```text
//  22 | void Log_Flush();
```

## include/ring_buffer.h

An 8-bit index wraps at 256 even though the USART buffers hold 512 bytes. Wider indices can address the entire buffer.

```text
//   9 |     volatile uint8_t head;
//  10 |     volatile uint8_t tail;
```

## include/sd_card.h

The original ARM layout has two tail padding bytes. Naming and zero-initializing them retains the 16-byte stride and makes the record deterministic.

## lib/src/fatfs/diskio.c

Mount retries now occur in the main loop. Repeating card initialization five times inside one mount could delay draining the CAN queue.

```text
//  45 |     uint8_t attempts = 0;
//  46 |     const uint8_t max_attempts = 5;
//  47 |
//  48 |     while (attempts < max_attempts) {
//  49 |         if (SD_Init() == SD_OK) {
//  50 |             Stat &= ~(STA_NOINIT | STA_NODISK);
//  51 |             return Stat;
//  52 |         }
//  53 |         attempts++;
//  54 |         SysTick_DelayMs(50);
```

## makefile

The output has a distinct name. Header dependencies rebuild affected objects when tuning settings. The link uses the target CPU and float ABI and links the ARM runtime for integer arithmetic.

```text
//   1 | PROJECT_NAME = bzr_datalogger_f446re
```

```text
//  31 | C_FLAGS = $(CPU_FLAGS) $(INC_FLAGS) $(DEF_FLAGS) $(FPU_FLAGS) -Wall -Wextra -Wno-incompatible-pointer-types -O0 -g3 -fno-builtin
```

```text
//  45 | $(TARGET_ELF):$(OBJS)
```

```text
//  47 | 	$(CC) $(LD_FLAGS) $(OBJS) -o $@
```

## src/app/can_app.c

The previous queue allocated ten C structs but advanced in 15-byte strides and wrapped across eleven slots. ARM adds tail padding to these structs. The full test also missed wraparound. The new queue indexes typed slots, timestamps frames in the RX interrupt, and counts overflow. The FIFO0 callback is attached before interrupts are enabled.

```text
//   1 | #include "bsp_can.h"
```

```text
//   3 | #include "ring_buffer.h"
```

```text
//   5 | CAN_Frame_TypeDef CAN_TX_BUFFER[CAN_BUFFER_SIZE];
//   6 | CAN_Frame_TypeDef CAN_RX_BUFFER[CAN_BUFFER_SIZE];
```

```text
//   8 | RingBuffer_TypeDef CAN_Tx_RB;
//   9 | RingBuffer_TypeDef CAN_Rx_RB;
//  10 |
//  11 | CAN_Frame_TypeDef SyncFrame={
//  12 |     .id = 0x00,
//  13 |     .ide = 0x0,
//  14 |     .rtr = 0x0,
//  15 |     .dlc = 0x0
//  16 | };
//  17 |
//  18 | uint8_t CAN_RB_Is_Full(RingBuffer_TypeDef* rb);
//  19 | uint8_t CAN_RB_Get(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb);
//  20 | uint8_t CAN_RB_Insert(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb);
//  21 |
//  22 | void CAN_RB_Init();
//  23 | void CAN_App_Init();
//  24 | void CAN_App_Send_Sync();
//  25 | int CAN_App_Receive(CAN_Frame_TypeDef* rx_frame);
//  26 | void CAN_App_Rx_Callback();
//  27 |
//  28 | void CAN_RB_Init(){
//  29 |     CAN_Tx_RB.head=0;
//  30 |     CAN_Tx_RB.tail=0;
//  31 |     CAN_Tx_RB.buffer_ptr = (uint8_t*)CAN_TX_BUFFER;
//  32 |     CAN_Tx_RB.buffer_size = CAN_BYTE_SIZE;
//  33 |
//  34 |     CAN_Rx_RB.head=0;
//  35 |     CAN_Rx_RB.tail=0;
//  36 |     CAN_Rx_RB.buffer_ptr = (uint8_t*)CAN_RX_BUFFER;
//  37 |     CAN_Rx_RB.buffer_size = CAN_BYTE_SIZE;
//  38 | }
//  39 |
//  40 | uint8_t CAN_RB_Is_Full(RingBuffer_TypeDef* rb){
//  41 |    return rb->head + CAN_FRAME_SIZE_BYTES == rb->tail;
//  42 | }
//  43 |
//  44 | uint8_t CAN_RB_Insert(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb){
//  45 |     if(!CAN_RB_Is_Full(rb)){
//  46 |         uint8_t head = rb->head;
//  47 |         CAN_Frame_TypeDef* temp_frame = rb->buffer_ptr + head;
//  48 |
//  49 |         temp_frame->id = frame->id;
//  50 |         temp_frame->ide = frame->ide;
//  51 |         temp_frame->rtr = frame->rtr;
//  52 |         temp_frame->dlc = frame->dlc;
//  53 |
//  54 |         for(int i =0; i<8;i++){
//  55 |             temp_frame->data[i]=frame->data[i];
```

```text
//  57 |
//  58 |         rb->head = (head + CAN_FRAME_SIZE_BYTES)%CAN_BYTE_SIZE;
//  59 |         return 1;
//  60 |     }
//  61 |     return 0;
//  62 | }
//  63 |
//  64 | uint8_t CAN_RB_Get(CAN_Frame_TypeDef* const frame,RingBuffer_TypeDef* rb){
//  65 |
//  66 |     uint8_t tail = rb->tail;
//  67 |     uint8_t head = rb->head;
//  68 |     if(head!=tail){
//  69 |         CAN_Frame_TypeDef* temp_frame = rb->buffer_ptr + tail;
//  70 |
//  71 |         frame->id = temp_frame->id;
//  72 |         frame->ide = temp_frame->ide;
//  73 |         frame->rtr = temp_frame->rtr;
//  74 |         frame->dlc = temp_frame->dlc;
//  75 |
//  76 |         for(int i =0; i< 8;i++){
//  77 |             frame->data[i]=temp_frame->data[i];
//  78 |         }
//  79 |
//  80 |         rb->tail  = (tail + CAN_FRAME_SIZE_BYTES)%CAN_BYTE_SIZE;
//  81 |         return 1;
//  82 |     }
//  83 |     return 0;
//  84 | }
//  85 |
//  86 | void CAN_App_Init(){
//  87 |     CAN_RB_Init();
//  88 |     if(CAN_Init()){
//  89 |         CAN1_ISR_RX0_Attach(CAN_App_Rx_Callback);
//  90 |         CAN1_ISR_RX0_Attach(CAN_App_Rx_Callback);
//  91 |     }else{
//  92 |         // LOG THE ERROR
```

```text
//  96 | void CAN_App_Send_Sync(){
```

```text
// 100 | int CAN_App_Receive(CAN_Frame_TypeDef* const rx_frame){
// 101 |     return CAN_RB_Get(rx_frame,&CAN_Rx_RB);
```

```text
// 103 |
// 104 | void CAN_App_Rx_Callback(){
// 105 |     CAN_Frame_TypeDef rx_frame;
// 106 |     CAN_Frame_Receive(&rx_frame);
// 107 |     if(!CAN_RB_Insert(&rx_frame,&CAN_Rx_RB)){
// 108 |         //LOG ERROR
// 109 |     }
// 110 | }
```

## src/app/log.c

The previous retry logic could append an entire record after a partial write. The new code closes the segment on error, reports failure and opens a new numbered file on scheduled remount. Exclusive creation protects earlier runs. Flush errors reach the caller.

```text
//  16 | static uint32_t log_bytes_written = 0;
//  17 | uint8_t file_ready = 1;
```

```text
//  93 |     res = f_open(&File,file_name,FA_WRITE | FA_CREATE_ALWAYS);
```

```text
//  97 |     log_bytes_written = 0;
```

```text
// 115 |     FRESULT res;
// 116 |     UINT bw;
// 117 |     const uint8_t max_attempts = 3;
// 118 |
// 119 |     for(int attempts=0; attempts< max_attempts;attempts++) {
// 120 |
// 121 |         if(file_ready){
// 122 |             res = f_write(&File, data_ptr, data_size, &bw);
// 123 |         if (res == FR_OK && bw == data_size) {
// 124 |             log_bytes_written+=bw;
// 125 |             return LOG_WRITE_OK;
// 126 |         }
// 127 |
// 128 |         if(Log_IsFatalError(res)){
// 129 |             return LOG_WRITE_FAIL_FATAL;
// 130 |         }
// 131 |
// 132 |         SysTick_DelayMs(30*(attempts+1));
// 133 |         f_close(&File);
// 134 |         }
// 135 |
// 136 |         file_ready=0;
// 137 |
// 138 |         if(f_mount(&FatFs,STORAGE_DRIVE,1)==FR_OK &&
// 139 |            f_chdrive(STORAGE_DRIVE)==FR_OK &&
// 140 |            f_chdir(STORAGE_FOLDER)==FR_OK &&
// 141 |            f_open(&File,file_name,FA_WRITE|FA_OPEN_ALWAYS)==FR_OK){
// 142 |
// 143 |             FSIZE_t actual_size = f_size(&File);
// 144 |             log_bytes_written = actual_size;
// 145 |
// 146 |             if(f_lseek(&File,log_bytes_written)==FR_OK){
// 147 |                 file_ready=1;
// 148 |             }
// 149 |         }
// 150 |
// 151 |     }
// 152 |     return LOG_WRITE_FAIL_RETRYABLE;
```

```text
// 155 | void Log_Stop(){
```

```text
// 158 |
// 159 | void Log_Flush(){
// 160 |     f_sync(&File);
// 161 | }
// 162 |
```

## src/app/main.c

The copy application sent an uninitialized startup packet and disabled SD operations. The replacement initializes status frames, activates four-bit storage, and sends the full CAN frame to the separate radio queue. Sample data in the old source did not represent a live sensor database.

```text
//   1 | #include <stdint.h>
//   2 |
//   3 | #include "stm32f446xx.h"
//   4 |
```

```text
//   6 | #include "bsp_uart.h"
```

```text
//   8 | #include "bsp_can.h"
```

```text
//  10 | #include "bsp_sdio.h"
//  11 |
```

```text
//  15 | #include "serial.h"
```

```text
//  17 |
//  18 | const SD_Card_Frame_TypeDef test_telemetry_dataset[16] = {
//  19 |     // 1. BATT (Gen) - ID: 0x43
//  20 |     { .time_stamp = 1000, .id = 0x43, .length = 8, .data = { 0x48, 0x0D, 0x00, 0x00, 0x12, 0x34, 0x56, 0x78 } },
//  21 |
//  22 |     // 2. CKP (PT) - ID: 0x12
//  23 |     { .time_stamp = 1010, .id = 0x12, .length = 8, .data = { 0xE8, 0x03, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  24 |
//  25 |     // 3. FFR (PT) - ID: 0x22
//  26 |     { .time_stamp = 1020, .id = 0x22, .length = 8, .data = { 0x12, 0x34, 0x56, 0x78, 0x9A, 0xBC, 0xDE, 0xF0 } },
//  27 |
//  28 |     // 4. CFR (PT) - ID: 0x32
//  29 |     { .time_stamp = 1030, .id = 0x32, .length = 8, .data = { 0xFE, 0xDC, 0xBA, 0x98, 0x76, 0x54, 0x32, 0x10 } },
//  30 |
//  31 |     // 5. CTS1 (PT) - ID: 0x42
//  32 |     { .time_stamp = 1040, .id = 0x42, .length = 8, .data = { 0x45, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  33 |
//  34 |     // 6. CTS2 (PT) - ID: 0x52
//  35 |     { .time_stamp = 1050, .id = 0x52, .length = 8, .data = { 0x42, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  36 |
//  37 |     // 7. ECT (PT) - ID: 0x62
//  38 |     { .time_stamp = 1060, .id = 0x62, .length = 8, .data = { 0x55, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  39 |
//  40 |     // 8. Gear(N) (PT) - ID: 0x45
//  41 |     { .time_stamp = 1070, .id = 0x45, .length = 8, .data = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  42 |
//  43 |     // 9. IMU (VD) - ID: 0x11
//  44 |     { .time_stamp = 1080, .id = 0x11, .length = 8, .data = { 0x0A, 0x00, 0xFB, 0xFF, 0x32, 0x03, 0x00, 0x00 } },
//  45 |
//  46 |     // 10. BPT (VD) - ID: 0x21
//  47 |     { .time_stamp = 1090, .id = 0x21, .length = 8, .data = { 0x7C, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  48 |
//  49 |     // 11. Speed (VD) - ID: 0x31
//  50 |     { .time_stamp = 1100, .id = 0x31, .length = 8, .data = { 0x3C, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  51 |
//  52 |     // 12. Steering Angle (VD) - ID: 0x41
//  53 |     { .time_stamp = 1110, .id = 0x41, .length = 8, .data = { 0x1C, 0xFF, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  54 |
//  55 |     // 13. Wheel Angle (VD) - ID: 0x51
//  56 |     { .time_stamp = 1120, .id = 0x51, .length = 8, .data = { 0x0E, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  57 |
//  58 |     // 14. Wheel Angle B (VD) - ID: 0x61
//  59 |     { .time_stamp = 1130, .id = 0x61, .length = 8, .data = { 0x0F, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  60 |
//  61 |     // 15. Bias(F/R) (VD) - ID: 0x71
//  62 |     { .time_stamp = 1140, .id = 0x71, .length = 8, .data = { 0x3C, 0x00, 0x28, 0x00, 0x00, 0x00, 0x00, 0x00 } },
//  63 |
//  64 |     // 16. Marker Boundary Sync Frame - Pad out array structure validation cleanly
//  65 |     { .time_stamp = 9999, .id = 0xFF, .length = 8, .data = { 0xAA, 0x55, 0xAA, 0x55, 0xAA, 0x55, 0xAA, 0x55 } }
//  66 | };
//  67 |
//  68 | /*
//  69 | THINGS TO FIX:
//  70 | 1.MAKE SURE SD CARD IS VERY RELIABLE
//  71 | 2.UART INFO LOGGING SYSTEM(need to think about it)
//  72 | 3.FIGURE OUT DIAGNOSTIC CAN COMMANDS(need to think about it)
//  73 | */
//  74 |
//  75 | void scheduled_tasks(){
//  76 |     Serial_TypeDef serial;
//  77 |     serial.time_stamp = SysTick_CNT;
//  78 |     serial.id = SERIAL_SYNC_ID;
//  79 |     serial.length = 0;
//  80 |     Serial_Send(&serial);
```

```text
//  84 | int main(){
//  85 |     //uint8_t sd_card_ready = 0;
//  86 |     CAN_Frame_TypeDef rx_frame;
//  87 |     //SD_Card_Frame_TypeDef sd_frame;
//  88 |     Serial_TypeDef serial;
```

```text
//  94 |     CAN_App_Init();
//  95 |     Serial_Init();
//  96 |
//  97 |     // uint32_t last_sync_time=0;
//  98 |
//  99 |     // serial.time_stamp = SysTick_CNT;
// 100 |     // serial.id = SERIAL_LOG_MOUNT_ID;
// 101 |     // serial.length = 1;
// 102 |     // if(Log_Init()){
// 103 |     //     serial.data[0] = LOG_MOUNT_OK;
// 104 |     // }else{
// 105 |     //     serial.data[0] = LOG_MOUNT_FAIL;
// 106 |     // }
// 107 |     Serial_Send(&serial);
// 108 |     SysTick_ISR_Attach(scheduled_tasks);
// 109 |     while(1){
// 110 |         if(CAN_App_Receive(&rx_frame)){
// 111 |             uint8_t id = (uint8_t)rx_frame.id;
// 112 |             uint8_t length = (uint8_t)rx_frame.dlc;
// 113 |
// 114 |             serial.time_stamp = SysTick_CNT;
// 115 |             serial.id = id;
// 116 |             serial.length = length;
// 117 |
// 118 |             for(int i =0;i<8;i++){
// 119 |                 serial.data[i] = rx_frame.data[i];
```

```text
// 121 |
// 122 |             Serial_Send(&serial);
// 123 |
// 124 |             // sd_frame.time_stamp = SysTick_CNT;
// 125 |             // sd_frame.id = id;
// 126 |             // sd_frame.length = length;
// 127 |
// 128 |             // for(int i =0;i<8;i++){
// 129 |             //     sd_frame.data[i] = rx_frame.data[i];
// 130 |             // }
// 131 |
// 132 |             // LogWriteStatus res = Log_Write(&sd_frame,sizeof(sd_frame));
// 133 |             // serial.time_stamp = SysTick_CNT;
// 134 |             // serial.id = SERIAL_LOG_SYNC_ID;
// 135 |             // serial.length = 1;
// 136 |             // if(res==LOG_WRITE_OK){
// 137 |             //     serial.data[0]=LOG_WRITE_OK;
// 138 |             // }
// 139 |             // else if(res==LOG_WRITE_FAIL_RETRYABLE){
// 140 |             //     serial.data[0] = LOG_WRITE_FAIL_RETRYABLE;
// 141 |             // }
// 142 |             // else if(res==LOG_WRITE_FAIL_FATAL){
// 143 |             //     serial.data[0] = LOG_WRITE_FAIL_FATAL;
// 144 |             // }
// 145 |             // Serial_Send(&serial);
// 146 |
```

```text
// 149 |         // if(SysTick_CNT-last_sync_time>1000){
// 150 |         //         last_sync_time= SysTick_CNT;
// 151 |         //         Log_Flush();
// 152 |         // }
```

```text
// 154 |     //Log_Stop();
// 155 |     return 0;
```

## src/app/serial.c

Both SysTick and the foreground enqueue UART frames. The short critical section keeps their bytes together and counts drops when the port is full. The receive decoder now locates the length byte at offset 5 and accepts the original fixed-slot transmit format, with bounded payload lengths.

```text
//  14 | #define SERIAL_LEN_POS (SERIAL_TIMESTAMP_SIZE_BYTES+SERIAL_ID_SIZE_BYTES-1)
```

```text
//  49 |     uint8_t payload_len = (serial->length);
```

```text
//  82 |     static uint8_t frame_ready = 0;
```

```text
// 108 |                 if(idx == raw_bytes[SERIAL_LEN_POS]+SERIAL_NON_PAYLOAD_SIZE_BYTES){
```

```text
// 132 |         idx=0;
// 133 |         Serial_TypeDef* frame = (Serial_TypeDef* )raw_bytes;
// 134 |         uint8_t payload_len = frame->length;
// 135 |         uint8_t frame_len = payload_len+SERIAL_NON_PAYLOAD_SIZE_BYTES-1;
```

```text
// 139 |             serial->id = frame->id;
// 140 |             serial->length = frame->length;
```

```text
// 142 |                 serial->data[i] = frame->data[i];
```

## src/drivers/bsp/bsp_can.c

A peripheral reset with explicit assertion and release precedes CAN initialization. Receive DLC is capped at eight and remote frames carry zero data. Using an unsigned byte mask avoids signed shifts. Direct FIFO release preserves write-one-to-clear status flags for overrun accounting.

```text
//  36 |     CAN1->MCR |= CAN_MCR_RESET;
```

```text
// 195 |     for(int i =0; i < frame->dlc; i++){
```

```text
// 197 |             frame->data[i]= (rxdlr & (0xFF << (8*i))) >> (8*i);
```

```text
// 199 |             frame->data[i]=  (rxdhr & (0xFF << (8*(i-4)))) >> (8*(i-4));
```

```text
// 203 |         CAN1->RF0R |= CAN_RF0R_RFOM0;
```

```text
// 205 |         CAN1->RF1R |= CAN_RF1R_RFOM1;
```

## src/drivers/bsp/bsp_clock.c

The 168 MHz configuration selects regulator scale 1 and waits for it before switching clocks. The full PLL configuration already selects HSI.

```text
//  10 |     RCC->PLLCFGR |= RCC_PLLCFGR_PLLSRC_HSI;
```

## src/drivers/bsp/bsp_sdio.c

Waiting for a card to become ready now has a wall-clock bound. ACMD41 gets a time-based startup window and power-up clocks have an explicit delay. The code computes SDSC capacity from CSD fields and supports sockets with or without a card-detect line.

```text
// 201 |     uint32_t timeout = SDIO_BUSY_TIMEOUT_COUNT;
```

```text
// 203 |     while (timeout--) {
```

```text
// 353 |     for (volatile int i = 0; i < 5000; i++);
```

```text
// 381 |     uint32_t retry = 500;
```

```text
// 383 |     while (retry--) {
```

```text
// 440 |         sd_debug.sector_count = 62521344; /* Default ~32GB fallback */
```

```text
// 489 |     return (sd_debug.sector_count > 0) ? sd_debug.sector_count : 62521344;
```

## src/drivers/bsp/bsp_systick.c

SysTick is a core exception enabled by its own control register. HCLK/8 at 168 MHz needs a reload value of 209999 for a 10 ms tick.

```text
//  12 |     SysTick->LOAD &= ~(0xFFFFFF);
//  13 |     SysTick->LOAD |= 210000;
//  14 |
```

```text
//  16 |
//  17 |     SysTick->CTRL |= 0x2;
//  18 |     SysTick->CTRL |=0x1;
//  19 |
//  20 |     NVIC_EnableIRQ(SysTick_IRQn);
```

## src/drivers/bsp/startup.c

This build uses the hard-float ABI. The startup routine grants access to the FPU before compiled C code executes.


## SD mount diagnostics

```c
// #define SD_USE_CARD_DETECT 1
// res = f_open(&File, file_name, FA_WRITE | FA_CREATE_NEW);
// if (res != FR_OK) return 0;
// return 1;
```

The default now probes the physical card over SDIO because an unconnected switch can report absence. File creation now syncs the directory entry before reporting success, including when the CAN bus is idle. Startup keeps DAT1–DAT3 as pulled-up inputs until the bus-width change. The debugger records individual command flags and the pin sample before CMD0 so a card initialization failure can be distinguished from a FatFs failure.
