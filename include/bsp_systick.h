#ifndef BSP_SYSTICK_H
#define BSP_SYSTICK_H

#include <stdint.h>

extern volatile uint32_t SysTick_CNT;

typedef void (*Systick_ISR_TypeDef)(void);

void SysTick_Init();
void SysTick_DelayMs(uint8_t ms);
void SysTick_ISR_Attach(Systick_ISR_TypeDef callback);
int systick_timeout();

#endif