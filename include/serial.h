#ifndef UART_APP_H
#define UART_APP_H

#include <stdint.h>

#define SERIAL_SYNC_ID 0x10
#define SERIAL_LOG_MOUNT_ID 0x20
#define SERIAL_LOG_SYNC_ID 0x30

typedef struct{
    uint32_t time_stamp;
    uint8_t id;
    uint8_t length;
    uint8_t data[8];
}Serial_TypeDef;

void Serial_Init();
void Serial_Send(const Serial_TypeDef* serial);
uint8_t Serial_Receive(Serial_TypeDef* serial);

#endif