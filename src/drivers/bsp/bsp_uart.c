#include "stm32f446xx.h"
#include "ring_buffer.h"

#define UART_BUFF_SIZE 512

uint8_t uart_tx_buffer[UART_BUFF_SIZE];
uint8_t uart_rx_buffer[UART_BUFF_SIZE];

RingBuffer_TypeDef tx_buffer = {.head =0,.tail=0,.buffer_ptr=uart_tx_buffer,.buffer_size=UART_BUFF_SIZE};
RingBuffer_TypeDef rx_buffer = {.head =0,.tail=0,.buffer_ptr=uart_rx_buffer,.buffer_size=UART_BUFF_SIZE};

void UART_Init(){

    RCC->AHB1ENR |= RCC_AHB1ENR_GPIOAEN;
    RCC->APB1ENR |= RCC_APB1ENR_USART2EN;

    GPIOA->MODER &= ~(0x3 << 4U | 0x3 << 6U);
    GPIOA->MODER |=  (0x2 << 4U | 0x2 << 6U);

    GPIOA->AFR[0] &= ~(0xF << 12U | 0xF << 8U);
    GPIOA->AFR[0] |= (0x7 << 12U | 0x7 << 8U );

    USART2->BRR = (22 << 4U | 13 << 0U);
    USART2->CR1  |= USART_CR1_TE | USART_CR1_RE | USART_CR1_UE | USART_CR1_RXNEIE;

    NVIC_EnableIRQ(USART2_IRQn);
}

void USART2_IRQHandler(){
    if((USART2->SR & USART_SR_TXE) && (USART2->CR1 & USART_CR1_TXEIE)){
        int tx_byte = RB_Get(&tx_buffer);
        if(tx_byte >= 0){
            USART2->DR = tx_byte;
        }
        else{
            USART2->CR1 &= ~USART_CR1_TXEIE;
        }
    }
    else if((USART2->SR & USART_SR_RXNE) && (USART2->CR1 & USART_CR1_RXNEIE)){
        int rx_byte = USART2->DR;
        if(!RB_Insert(&rx_buffer,rx_byte)){
            // have to throw some error somehow
        }
    }
}

int uart_transmit_space(void){
    return RB_Space(&tx_buffer);
}

int uart_transmit_byte(uint8_t byte){
    if(!RB_Insert(&tx_buffer,byte)){
        return 0;
    } 
    USART2->CR1 |= USART_CR1_TXEIE;
    return 1;
}

int uart_receive_byte(){
    return RB_Get(&rx_buffer);
}

uint8_t uart_receive(uint8_t* data,uint32_t size){
    for(uint32_t i = 0; i<size; i++){
        int rx_byte = uart_receive_byte();
        if(rx_byte>=0){
            data[i] = rx_byte; 
        }
        else{
            return i;
        }
    }
    return 0;
}

void uart_transmit(uint8_t* const data,uint32_t size){
    uint8_t* ptr = data;
    uint8_t* end = data+size;
    while(ptr<end){
        if(!uart_transmit_byte(*ptr)){
           return; 
        }
        ptr++;
    }
}

