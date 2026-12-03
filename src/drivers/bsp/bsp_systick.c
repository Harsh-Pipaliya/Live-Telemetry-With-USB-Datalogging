#include "stm32f446xx.h"
#include "core_cm4.h"
#include "bsp_systick.h"

#define NULL (void *)0

static Systick_ISR_TypeDef systick_callback = NULL;

volatile uint32_t SysTick_CNT;

void SysTick_Init(){
    /* 168 MHz / 8; 210000 clocks per 10 ms. SysTick is a core exception. */
    SysTick->LOAD = 210000U - 1U;
    SysTick->VAL = 0;
    SysTick->CTRL = SysTick_CTRL_TICKINT_Msk | SysTick_CTRL_ENABLE_Msk;
}

void SysTick_ISR_Attach(Systick_ISR_TypeDef callback){
    systick_callback = callback;
}

void SysTick_IRQHandler(){
    SysTick_CNT+=10;
    if(systick_callback!=NULL){
        systick_callback();
    }
}

void SysTick_DelayMs(uint8_t ms){
    uint32_t start = SysTick_CNT;
    while((SysTick_CNT - start) < ms);
}

int systick_timeout(){
    return (SysTick->CTRL & (1 << 16));
}