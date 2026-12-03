#ifndef BSP_UART_H
#define BSP_UART_H

#include <stdint.h>

void UART_Init();
void uart_transmit(uint8_t* data,uint32_t size);
int uart_transmit_space(void);
int uart_transmit_byte(uint8_t byte);
int uart_receive_byte(void);
uint8_t uart_receive(uint8_t* data,uint32_t size);

#endif