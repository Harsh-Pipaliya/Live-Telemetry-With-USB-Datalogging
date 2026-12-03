#include "stm32f446xx.h"


void Clock_Init()
{

    RCC->CR |= RCC_CR_HSION;
    while (!(RCC->CR & RCC_CR_HSIRDY));

    /* Set voltage scale 1 while the PLL is off for operation at 168 MHz. */
    RCC->APB1ENR |= RCC_APB1ENR_PWREN;
    (void)RCC->APB1ENR;
    PWR->CR |= PWR_CR_VOS;

    /* PLLM = 16, PLLN = 336, PLLP = 0 (divide by 2 -> SYSCLK = 168 MHz), PLLQ = 7 (48 MHz for SDIOCLK) */
    RCC->PLLCFGR = (16 << 0U) | (336 << 6U) | (0 << 16U) | (7 << 24U);

    FLASH->ACR = FLASH_ACR_LATENCY_5WS |FLASH_ACR_ICEN |FLASH_ACR_DCEN |FLASH_ACR_PRFTEN;

    RCC->CR |= RCC_CR_PLLON;

    while (!(RCC->CR & RCC_CR_PLLRDY));

    while (!(PWR->CSR & PWR_CSR_VOSRDY));

    RCC->CFGR &= ~(RCC_CFGR_PPRE1 | RCC_CFGR_PPRE2);
    RCC->CFGR |= RCC_CFGR_PPRE1_DIV4 | RCC_CFGR_PPRE2_DIV2;

    RCC->CFGR &= ~RCC_CFGR_SW;
    RCC->CFGR |= RCC_CFGR_SW_PLL;

    while((RCC->CFGR & RCC_CFGR_SWS_Msk) != RCC_CFGR_SWS_PLL);

}

