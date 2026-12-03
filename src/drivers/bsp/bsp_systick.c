#include "stm32f446xx.h"
#include "core_cm4.h"
#include "bsp_systick.h"

#define NULL (void *)0

static Systick_ISR_TypeDef systick_callback = NULL;

volatile uint32_t SysTick_CNT;

void SysTick_Init(){
    SysTick->LOAD &= ~(0xFFFFFF);
    SysTick->LOAD |= 210000;

    SysTick->VAL = 0;

    SysTick->CTRL |= 0x2;
    SysTick->CTRL |=0x1;

    NVIC_EnableIRQ(SysTick_IRQn);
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