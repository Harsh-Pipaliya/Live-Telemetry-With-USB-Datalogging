#include "stm32f446xx.h"
#include "radio_spi.h"

/* PB12 = manual chip select. PB13/14/15 = SPI2 clock/MISO/MOSI (AF5).
 * PB1 drives RESET. The radio latches TxDone until cleared, so DIO0 is optional. */
#define NSS (1U << 12)
#define RESET_PIN (1U << 1)
/* At PCLK1 = 42 MHz, division by 16 gives 2.625 MHz, SPI mode 0.
 * Every wait has a fixed bound, including when the peripheral misbehaves. */
static bool wait_flag(uint32_t mask, bool set)
{
    for (unsigned i = 0; i < 512; ++i)
        if (((SPI2->SR & mask) != 0) == set) return true;
    return false;
}

static bool exchange(uint8_t out, uint8_t *in)
{
    if (!wait_flag(SPI_SR_TXE, true)) return false;
    *(volatile uint8_t *)&SPI2->DR = out;
    if (!wait_flag(SPI_SR_RXNE, true)) return false;
    *in = *(volatile uint8_t *)&SPI2->DR;
    return true;
}

/* Bit 7 of the address selects a write. Hold NSS low through the whole
 * operation, including a burst of payload bytes into the radio FIFO. */
bool RadioSPI_Transfer(uint8_t address, const uint8_t *out, uint8_t *in, unsigned n)
{
    uint8_t received;
    GPIOB->BSRR = NSS << 16;
    bool ok = exchange(address, &received);
    for (unsigned i = 0; ok && i < n; ++i) {
        ok = exchange(out ? out[i] : 0, &received);
        if (ok && in) in[i] = received;
    }
    ok = wait_flag(SPI_SR_BSY, false) && ok;
    GPIOB->BSRR = NSS;
    return ok;
}

void RadioSPI_Reset(void)
{
    RCC->AHB1ENR |= RCC_AHB1ENR_GPIOBEN;
    RCC->APB1ENR |= RCC_APB1ENR_SPI2EN;
    (void)RCC->APB1ENR;
    RCC->APB1RSTR |= RCC_APB1RSTR_SPI2RST;
    RCC->APB1RSTR &= ~RCC_APB1RSTR_SPI2RST;
    GPIOB->BSRR = NSS | (RESET_PIN << 16);
    GPIOB->AFR[1] = (GPIOB->AFR[1] & 0x000FFFFFU) | 0x55500000U;
    GPIOB->MODER = (GPIOB->MODER & ~((3U << 2) | (0xFFU << 24))) |
                   (1U << 2) | (1U << 24) | (0x2AU << 26);
    GPIOB->OSPEEDR |= (3U << 26) | (3U << 30);
    SPI2->CR1 = SPI_CR1_MSTR | SPI_CR1_SSM | SPI_CR1_SSI |
                (3U << SPI_CR1_BR_Pos) | SPI_CR1_SPE;
}

void RadioSPI_ReleaseReset(void)
{
    GPIOB->BSRR = RESET_PIN;
}
