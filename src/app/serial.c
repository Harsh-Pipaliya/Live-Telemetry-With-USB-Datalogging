#include "stm32f446xx.h"
#include "bsp_uart.h"
volatile uint32_t serial_tx_drops;
#include "serial.h"
#include "crc.h"

#define MAX_FRAME_SIZE 50

#define SERIAL_START_BYTE 0xAA
#define SERIAL_ESC_BYTE 0x7D
#define SERIAL_END_BYTE 0x55

#define SERIAL_TIMESTAMP_SIZE_BYTES 4
#define SERIAL_ID_SIZE_BYTES 1
#define SERIAL_LEN_SIZE_BYTES 1
#define SERIAL_LEN_POS (SERIAL_TIMESTAMP_SIZE_BYTES+SERIAL_ID_SIZE_BYTES)
#define SERIAL_PAYLOAD_BYTES 8
#define SERIAL_CRC_SIZE_BYTES 1
#define SERIAL_NON_PAYLOAD_SIZE_BYTES (SERIAL_TIMESTAMP_SIZE_BYTES+SERIAL_ID_SIZE_BYTES+SERIAL_LEN_SIZE_BYTES+SERIAL_CRC_SIZE_BYTES)

void Serial_Init(){
    UART_Init();
}

uint8_t Serial_StuffedSize(uint8_t byte){
    return ((byte==SERIAL_START_BYTE)|(byte==SERIAL_ESC_BYTE)|(byte==SERIAL_END_BYTE)) ? 2 : 1;
}

void Serial_SendStuffedBytes(uint8_t byte){
    switch (byte)
    {
    case SERIAL_START_BYTE:
        uart_transmit_byte(SERIAL_ESC_BYTE);
        uart_transmit_byte(SERIAL_START_BYTE^0x50);
        break;
    case SERIAL_ESC_BYTE:
        uart_transmit_byte(SERIAL_ESC_BYTE);
        uart_transmit_byte(SERIAL_ESC_BYTE^0x50);
        break;
    case SERIAL_END_BYTE:
        uart_transmit_byte(SERIAL_ESC_BYTE);
        uart_transmit_byte(SERIAL_END_BYTE^0x50);
        break;
    default:
        uart_transmit_byte(byte);
        break;
    }
}

void Serial_Send(const Serial_TypeDef* serial){
    /* Wire payload is fixed at eight bytes even for short DLCs. */
    // -1 excluding the crc byte
    uint8_t frame_len = SERIAL_PAYLOAD_BYTES+SERIAL_NON_PAYLOAD_SIZE_BYTES-1;

    uint8_t* raw_bytes = (uint8_t*)serial;
    uint8_t crc = crc8_cal(raw_bytes,frame_len);

    uint16_t needed = 2;
    for(int i = 0; i < frame_len; i++){
        needed += Serial_StuffedSize(raw_bytes[i]);
    }
    needed += Serial_StuffedSize(crc);

    /* Main and SysTick share one TX queue. Reserve and publish one whole frame. */
    uint32_t previous_mask = __get_PRIMASK();
    __disable_irq();
    if(uart_transmit_space() < needed){
        ++serial_tx_drops;
        __set_PRIMASK(previous_mask);
        return; 
    }

    uart_transmit_byte(SERIAL_START_BYTE);

    for(int i = 0; i < frame_len; i++){
        Serial_SendStuffedBytes(raw_bytes[i]);
    }
    Serial_SendStuffedBytes(crc);
    uart_transmit_byte(SERIAL_END_BYTE);
    __set_PRIMASK(previous_mask);
}


uint8_t Serial_Receive(Serial_TypeDef* serial){
    static uint8_t raw_bytes[MAX_FRAME_SIZE];
    static uint8_t idx = 0;
    static uint8_t started=0;
    static uint8_t escaped=0;

    uint8_t frame_ready = 0;
    uint8_t ret=0;
    
    while(1){
        int rx_byte = uart_receive_byte();

        if(rx_byte<0){
            break;
        }

        uint8_t byte = (uint8_t)rx_byte;
        if(!started){
            if(byte==SERIAL_START_BYTE){
                started = 1;
                escaped = 0;
                idx = 0;
            }
            continue;
        }else if(started){
            if(byte==SERIAL_START_BYTE){
                escaped=0;
                idx=0;
            }else if(byte==SERIAL_ESC_BYTE){
                escaped=1;
            }
            else if(byte==SERIAL_END_BYTE){
                if(idx >= SERIAL_NON_PAYLOAD_SIZE_BYTES && raw_bytes[SERIAL_LEN_POS] <= 8 &&
                   (idx == 8 + SERIAL_NON_PAYLOAD_SIZE_BYTES ||
                    idx == raw_bytes[SERIAL_LEN_POS]+SERIAL_NON_PAYLOAD_SIZE_BYTES)){
                    frame_ready=1;
                }else{
                    idx=0;
                }
                started=0;
                escaped=0;
                break;
            }
            else{
                if(idx<MAX_FRAME_SIZE){
                    raw_bytes[idx++] = escaped ? byte^0x50: byte;
                    escaped=0;
                }else{
                    idx=0;
                    started=0;
                    escaped=0;
                    frame_ready=0;
                }
            }
        }
    }
    
    if(frame_ready && idx>1){
        uint8_t frame_len = idx - 1;
        uint8_t payload_len = raw_bytes[SERIAL_LEN_POS];
        idx = 0;
        uint8_t rx_crc = *(raw_bytes+frame_len);
        uint8_t cal_crc = crc8_cal(raw_bytes,frame_len);
        if(cal_crc==rx_crc){
            serial->time_stamp = (uint32_t)raw_bytes[0] | ((uint32_t)raw_bytes[1] << 8) |
                ((uint32_t)raw_bytes[2] << 16) | ((uint32_t)raw_bytes[3] << 24);
            serial->id = raw_bytes[4];
            serial->length = payload_len;
            for(int i=0;i<payload_len;i++){
                serial->data[i] = raw_bytes[6+i];
            }
        ret=1;
        }
    }
    return ret;
}
