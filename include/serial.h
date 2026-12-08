#ifndef UART_APP_H
#define UART_APP_H

#include <stdint.h>

#define SERIAL_SYNC_ID 0x10
#define SERIAL_LOG_MOUNT_ID 0x20
#define SERIAL_LOG_SYNC_ID 0x30
/* Car to laptop once a second: radio counters (docs/laptop-radio-test.md). */
#define SERIAL_RADIO_STATUS_ID 0x40
/* Laptop to car: one simulated CAN frame for the radio queue only. */
#define SERIAL_RADIO_TEST_ID 0x50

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