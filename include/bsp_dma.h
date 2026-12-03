#ifndef BSP_DMA_H

#define BSP_DMA_H
#include "stm32f446xx.h"
#include <stdint.h>

typedef struct{
    DMA_TypeDef* DMA;
    DMA_Stream_TypeDef* Stream;
    volatile uint32_t* m0ar;
    volatile uint32_t* m1ar;
    volatile uint32_t* par;
    uint8_t stream_num:3;
    uint8_t channel_num:3;
    uint8_t dir :2;
    uint8_t msize : 2;
    uint8_t psize :2;
    uint8_t mburst:2;
    uint8_t pburst:2;
    uint8_t pl :2;
    uint8_t minc :1;
    uint8_t pinc :1;
    uint8_t pincos:1;
    uint8_t dbm :1;
    uint8_t ct :1;
    uint8_t circ :1;
    uint8_t pfctrl :1;
    uint8_t tcie :1;
    uint8_t htie :1;
    uint8_t teie :1;
    uint8_t dmeie :1;
    uint8_t feie : 1;
    uint8_t dmdis: 1;
    uint8_t fth : 2;
}DMA_Config_TypeDef;

void DMA_Init();
void DMA_Set_Config(DMA_Config_TypeDef* config);
void DMA_Clear_Flags(DMA_Config_TypeDef* config);

#endif