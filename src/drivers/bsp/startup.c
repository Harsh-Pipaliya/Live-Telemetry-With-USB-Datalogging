#include <stdint.h> 

extern uint32_t _sidata[];
extern uint32_t _sdata[];
extern uint32_t _edata[];
extern uint32_t _sbss[];
extern uint32_t _ebss[];
extern uint32_t _estack[];

extern int main(void);
void Reset_Handler(void);

void Default_Handler(void)
{
    while (1)
    {
        // stay here for debugging for unhandled interrupts
    }
}

void USART2_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void SysTick_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void CAN1_RX0_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void CAN1_RX1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void NMI_Handler(void) __attribute__((weak, alias("Default_Handler")));
void HardFault_Handler(void) __attribute__((weak, alias("Default_Handler")));
void SDIO_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void DMA2_Stream3_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));
void DMA2_Stream6_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));

__attribute__((section(".isr_vector")))
uint32_t const isr_vector[] = {
    [0] = (uint32_t)_estack,
    [1] = (uint32_t)Reset_Handler,
    [2] = (uint32_t)NMI_Handler,
    [3] = (uint32_t)HardFault_Handler,
    [15] = (uint32_t)SysTick_IRQHandler,
    [36] = (uint32_t)CAN1_RX0_IRQHandler,
    [37] = (uint32_t)CAN1_RX1_IRQHandler,
    [54] = (uint32_t)USART2_IRQHandler,
    [65] = (uint32_t)SDIO_IRQHandler,           /* Vector 65: 16 core exceptions + 49 = position 65 */
    [75] = (uint32_t)DMA2_Stream3_IRQHandler,  /* Vector 75: 16 core exceptions + 59 = position 75 */
    [85] = (uint32_t)DMA2_Stream6_IRQHandler,  /* Vector 85: 16 core exceptions + 69 = position 85 */
};

void Reset_Handler(void)
{
    /* The build targets the hardware FPU. Grant CP10/CP11 access before C code. */
    *(volatile uint32_t *)0xE000ED88UL |= 0xFU << 20;
    __asm volatile ("dsb\n isb" ::: "memory");
    uint32_t *pSrc = _sidata;
    uint32_t *pDst = _sdata;
    while (pDst < _edata)
        *pDst++ = *pSrc++;
    pDst = _sbss;
    while (pDst < _ebss)
        *pDst++ = 0;
    main();
    while (1)
    {
        // be in a loop if main ever choses to return : )
    }
}
