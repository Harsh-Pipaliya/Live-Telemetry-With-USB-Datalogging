#include "stm32f446xx.h"
#include "bsp_sdio.h"
#include "bsp_systick.h"
#include "bsp_uart.h"
#include <stddef.h>

/* Global debug snapshot */
volatile SD_DebugInfo_t sd_debug = {
    .last_status = SD_OK,
    .last_cmd = 0,
    .last_sta_reg = 0,
    .last_dma_lisr = 0,
    .rca = 0,
    .sector_count = 0,
    .is_sdhc = 0,
    .card_type = 0
};

/* 4-byte aligned internal scratch buffer for unaligned FatFs buffers */
static uint32_t sdio_scratch_buffer[SD_BLOCK_SIZE / 4] __attribute__((aligned(4)));

/* SD standard commands */
#define CMD0_GO_IDLE_STATE          0U
#define CMD2_ALL_SEND_CID           2U
#define CMD3_SEND_RELATIVE_ADDR     3U
#define CMD6_SWITCH_FUNC            6U
#define CMD7_SELECT_DESELECT_CARD   7U
#define CMD8_SEND_IF_COND           8U
#define CMD9_SEND_CSD               9U
#define CMD12_STOP_TRANSMISSION     12U
#define CMD13_SEND_STATUS           13U
#define CMD16_SET_BLOCKLEN          16U
#define CMD17_READ_SINGLE_BLOCK     17U
#define CMD18_READ_MULTIPLE_BLOCK   18U
#define CMD24_WRITE_BLOCK           24U
#define CMD25_WRITE_MULTIPLE_BLOCK  25U
#define CMD55_APP_CMD               55U
#define ACMD6_SET_BUS_WIDTH         6U
#define ACMD41_SD_SEND_OP_COND      41U

/* Response types */
#define SDIO_RESP_NONE              0U
#define SDIO_RESP_SHORT             1U  /* 48-bit with CRC */
#define SDIO_RESP_LONG              3U  /* 136-bit with CRC */

/* Timeout limits (loop iterations) */
#define SDIO_CMD_TIMEOUT_COUNT      200000UL
#define SDIO_DATA_TIMEOUT_COUNT     2000000UL
#define SDIO_BUSY_TIMEOUT_COUNT     3000000UL

/* Static helper to print debug strings via USART2 */
#if SDIO_DEBUG_LOG
static void sd_uart_putc(char c) {
    uart_transmit((uint8_t*)&c, 1);
}

static void sd_uart_puts(const char *s) {
    while (*s) {
        sd_uart_putc(*s++);
    }
}

static void sd_uart_print_hex(uint32_t val) {
    const char hex_chars[] = "0123456789ABCDEF";
    sd_uart_puts("0x");
    for (int i = 28; i >= 0; i -= 4) {
        sd_uart_putc(hex_chars[(val >> i) & 0x0F]);
    }
}

static void sd_uart_print_dec(uint32_t val) {
    char buf[12];
    int i = 0;
    if (val == 0) {
        sd_uart_putc('0');
        return;
    }
    while (val > 0) {
        buf[i++] = (val % 10) + '0';
        val /= 10;
    }
    while (i > 0) {
        sd_uart_putc(buf[--i]);
    }
}
#endif

const char* SD_GetStatusString(SD_Status_t status) {
    switch (status) {
        case SD_OK:                    return "SD_OK";
        case SD_ERR_NO_CARD:           return "SD_ERR_NO_CARD";
        case SD_ERR_NO_CLK_48M:        return "SD_ERR_NO_CLK_48M";
        case SD_ERR_CMD0_TIMEOUT:      return "SD_ERR_CMD0_TIMEOUT";
        case SD_ERR_CMD8_NO_RESP:      return "SD_ERR_CMD8_NO_RESP";
        case SD_ERR_ACMD41_TIMEOUT:    return "SD_ERR_ACMD41_TIMEOUT";
        case SD_ERR_CMD2_CID:          return "SD_ERR_CMD2_CID";
        case SD_ERR_CMD3_RCA:          return "SD_ERR_CMD3_RCA";
        case SD_ERR_CMD9_CSD:          return "SD_ERR_CMD9_CSD";
        case SD_ERR_CMD7_SELECT:       return "SD_ERR_CMD7_SELECT";
        case SD_ERR_ACMD6_4BIT:        return "SD_ERR_ACMD6_4BIT";
        case SD_ERR_CMD_CRC:           return "SD_ERR_CMD_CRC";
        case SD_ERR_DATA_TIMEOUT:      return "SD_ERR_DATA_TIMEOUT";
        case SD_ERR_DATA_CRC:          return "SD_ERR_DATA_CRC";
        case SD_ERR_RX_OVERRUN:        return "SD_ERR_RX_OVERRUN";
        case SD_ERR_TX_UNDERRUN:       return "SD_ERR_TX_UNDERRUN";
        case SD_ERR_DMA_TIMEOUT:       return "SD_ERR_DMA_TIMEOUT";
        case SD_ERR_CARD_BUSY_TIMEOUT: return "SD_ERR_CARD_BUSY_TIMEOUT";
        case SD_ERR_PARAM:             return "SD_ERR_PARAM";
        case SD_ERR_NOT_READY:         return "SD_ERR_NOT_READY";
        default:                       return "SD_ERR_UNKNOWN";
    }
}

static void SD_RecordError(SD_Status_t status, uint32_t cmd) {
    sd_debug.last_status = status;
    sd_debug.last_cmd = cmd;
    sd_debug.last_sta_reg = SDIO->STA;
    sd_debug.last_dma_lisr = DMA2->LISR;

#if SDIO_DEBUG_LOG
    sd_uart_puts("[SDIO] FAIL: ");
    sd_uart_puts(SD_GetStatusString(status));
    sd_uart_puts(", CMD=");
    sd_uart_print_dec(cmd);
    sd_uart_puts(", STA=");
    sd_uart_print_hex(sd_debug.last_sta_reg);
    sd_uart_puts(", DMA2_LISR=");
    sd_uart_print_hex(sd_debug.last_dma_lisr);
    sd_uart_puts("\r\n");
#endif
}

/* Low-level command send and wait for response */
static SD_Status_t SD_SendCommand(uint32_t cmd, uint32_t arg, uint32_t resp_type, uint32_t *p_resp) {
    /* Clear all command status flags in SDIO->ICR */
    SDIO->ICR = SDIO_ICR_CCRCFAILC | SDIO_ICR_CTIMEOUTC | SDIO_ICR_CMDRENDC | SDIO_ICR_CMDSENTC;

    SDIO->ARG = arg;
    SDIO->CMD = (cmd & SDIO_CMD_CMDINDEX_Msk) |
                ((resp_type & 0x03U) << SDIO_CMD_WAITRESP_Pos) |
                SDIO_CMD_CPSMEN;

    if (resp_type == SDIO_RESP_NONE) {
        uint32_t timeout = SDIO_CMD_TIMEOUT_COUNT;
        while (!(SDIO->STA & SDIO_STA_CMDSENT)) {
            if (--timeout == 0) {
                SD_RecordError(SD_ERR_CMD0_TIMEOUT, cmd);
                return SD_ERR_CMD0_TIMEOUT;
            }
        }
        SDIO->ICR = SDIO_ICR_CMDSENTC;
        return SD_OK;
    }

    uint32_t timeout = SDIO_CMD_TIMEOUT_COUNT;
    while (!(SDIO->STA & (SDIO_STA_CMDREND | SDIO_STA_CTIMEOUT | SDIO_STA_CCRCFAIL))) {
        if (--timeout == 0) {
            SD_RecordError(SD_ERR_CMD0_TIMEOUT, cmd);
            return SD_ERR_CMD0_TIMEOUT;
        }
    }

    uint32_t sta = SDIO->STA;
    if (cmd == CMD8_SEND_IF_COND) sd_debug.cmd8_sta = sta;
    if (cmd == CMD55_APP_CMD) sd_debug.cmd55_sta = sta;
    if (cmd == ACMD41_SD_SEND_OP_COND) sd_debug.acmd41_sta = sta;
    if (sta & SDIO_STA_CTIMEOUT) {
        SDIO->ICR = SDIO_ICR_CTIMEOUTC;
        SD_RecordError(SD_ERR_CMD0_TIMEOUT, cmd);
        return SD_ERR_CMD0_TIMEOUT;
    }

    if (sta & SDIO_STA_CCRCFAIL) {
        SDIO->ICR = SDIO_ICR_CCRCFAILC;
        /* Note: ACMD41 and CMD1 does not include CRC in some SD card responses, but for standard commands it's a CRC fail */
        if (cmd != ACMD41_SD_SEND_OP_COND) {
            SD_RecordError(SD_ERR_CMD_CRC, cmd);
            return SD_ERR_CMD_CRC;
        }
    }

    SDIO->ICR = SDIO_ICR_CMDRENDC;

    if (p_resp) {
        *p_resp = SDIO->RESP1;
    }

    return SD_OK;
}

/* Send App Command: CMD55 followed by ACMD */
static SD_Status_t SD_SendAppCommand(uint32_t acmd, uint32_t arg, uint32_t resp_type, uint32_t *p_resp) {
    uint32_t resp;
    SD_Status_t status = SD_SendCommand(CMD55_APP_CMD, sd_debug.rca << 16U, SDIO_RESP_SHORT, &resp);
    if (status != SD_OK) {
        return status;
    }
    return SD_SendCommand(acmd, arg, resp_type, p_resp);
}

/* Wait for card to return to TRAN (Transmission) state (state 4) */
static SD_Status_t SD_WaitUntilCardReady(void) {
    uint32_t resp;
    uint32_t start = SysTick_CNT;

    while (SysTick_CNT - start < 500U) {
        SD_Status_t status = SD_SendCommand(CMD13_SEND_STATUS, sd_debug.rca << 16U, SDIO_RESP_SHORT, &resp);
        if (status == SD_OK) {
            /* Bit 8 is READY_FOR_DATA, Bits 12:9 are CURRENT_STATE (4 = TRAN) */
            uint32_t state = (resp >> 9U) & 0x0FU;
            if ((resp & (1U << 8U)) && (state == 4U)) {
                return SD_OK;
            }
        }
    }
    SD_RecordError(SD_ERR_CARD_BUSY_TIMEOUT, CMD13_SEND_STATUS);
    return SD_ERR_CARD_BUSY_TIMEOUT;
}

/* Configure GPIO pins for SDIO:
 * PC8  -> SDIO_D0 (AF12)
 * PC9  -> SDIO_D1 (AF12)
 * PC10 -> SDIO_D2 (AF12)
 * PC11 -> SDIO_D3 (AF12)
 * PC12 -> SDIO_CK (AF12)
 * PD2  -> SDIO_CMD (AF12)
 */
static void SD_GPIO_Init(void) {
    /* Clocks enabled: GPIOC, GPIOD, SDIO, DMA2 */
    RCC->AHB1ENR |= RCC_AHB1ENR_GPIOCEN | RCC_AHB1ENR_GPIODEN | RCC_AHB1ENR_DMA2EN;
    RCC->APB2ENR |= RCC_APB2ENR_SDIOEN;

    /* Ensure SDIOCLK is enabled from 48MHz PLLQ */
    /* STM32F446xx has DCKCFGR2 bit 28 (SDIOSEL): 0 = 48MHz from PLL48CK (PLLQ), 1 = SYSCLK */
    RCC->DCKCFGR2 &= ~RCC_DCKCFGR2_SDIOSEL;

    /* Reset SDIO peripheral */
    RCC->APB2RSTR |= RCC_APB2RSTR_SDIORST;
    for (volatile int i = 0; i < 500; i++);
    RCC->APB2RSTR &= ~RCC_APB2RSTR_SDIORST;

    /* Configure PC8, PC9, PC10, PC11, PC12 to Alternate Function 12 */
    /* MODER: Alternate function mode = 10 */
    GPIOC->MODER &= ~(GPIO_MODER_MODE8 | GPIO_MODER_MODE9 | GPIO_MODER_MODE10 | GPIO_MODER_MODE11 | GPIO_MODER_MODE12);
    GPIOC->MODER |= (2U << GPIO_MODER_MODE8_Pos) |
                    (2U << GPIO_MODER_MODE9_Pos) |
                    (2U << GPIO_MODER_MODE10_Pos) |
                    (2U << GPIO_MODER_MODE11_Pos) |
                    (2U << GPIO_MODER_MODE12_Pos);

    /* OSPEEDR: Very High Speed = 11 */
    GPIOC->OSPEEDR |= (3U << GPIO_OSPEEDR_OSPEED8_Pos) |
                      (3U << GPIO_OSPEEDR_OSPEED9_Pos) |
                      (3U << GPIO_OSPEEDR_OSPEED10_Pos) |
                      (3U << GPIO_OSPEEDR_OSPEED11_Pos) |
                      (3U << GPIO_OSPEEDR_OSPEED12_Pos);

    /* OTYPER: Push-Pull = 0 */
    GPIOC->OTYPER &= ~(GPIO_OTYPER_OT8 | GPIO_OTYPER_OT9 | GPIO_OTYPER_OT10 | GPIO_OTYPER_OT11 | GPIO_OTYPER_OT12);

    /* PUPDR: Pull-up (01) on D0-D3, No pull-up (00) on CLK (PC12) */
    GPIOC->PUPDR &= ~(GPIO_PUPDR_PUPD8 | GPIO_PUPDR_PUPD9 | GPIO_PUPDR_PUPD10 | GPIO_PUPDR_PUPD11 | GPIO_PUPDR_PUPD12);
    GPIOC->PUPDR |= (1U << GPIO_PUPDR_PUPD8_Pos) |
                    (1U << GPIO_PUPDR_PUPD9_Pos) |
                    (1U << GPIO_PUPDR_PUPD10_Pos) |
                    (1U << GPIO_PUPDR_PUPD11_Pos);

    /* AFR: AF12 (0xC) on PC8..PC12 (PC8..PC12 are in AFR[1]) */
    GPIOC->AFR[1] &= ~((0xFUL << ((8 - 8) * 4)) |
                       (0xFUL << ((9 - 8) * 4)) |
                       (0xFUL << ((10 - 8) * 4)) |
                       (0xFUL << ((11 - 8) * 4)) |
                       (0xFUL << ((12 - 8) * 4)));
    GPIOC->AFR[1] |= (12UL << ((8 - 8) * 4)) |
                     (12UL << ((9 - 8) * 4)) |
                     (12UL << ((10 - 8) * 4)) |
                     (12UL << ((11 - 8) * 4)) |
                     (12UL << ((12 - 8) * 4));

    /* Configure PD2: SDIO_CMD (AF12) */
    GPIOD->MODER &= ~GPIO_MODER_MODE2;
    GPIOD->MODER |= (2U << GPIO_MODER_MODE2_Pos);

    GPIOD->OSPEEDR |= (3U << GPIO_OSPEEDR_OSPEED2_Pos);
    GPIOD->OTYPER &= ~GPIO_OTYPER_OT2;

    /* Pull-up (01) on CMD */
    GPIOD->PUPDR &= ~GPIO_PUPDR_PUPD2;
    GPIOD->PUPDR |= (1U << GPIO_PUPDR_PUPD2_Pos);

    /* AFR: AF12 (0xC) on PD2 (in AFR[0]) */
    GPIOD->AFR[0] &= ~(0xFUL << (2 * 4));
    GPIOD->AFR[0] |= (12UL << (2 * 4));

    /* Leave D1..D3 as pulled-up inputs during one-bit identification.
     * DAT3 is also the SPI chip select sampled by the card during CMD0. */
    GPIOC->MODER &= ~(GPIO_MODER_MODE9 | GPIO_MODER_MODE10 | GPIO_MODER_MODE11);

    /* Configure Card Detect (CD) pin */
    SD_CD_Init();
}

void SD_CD_Init(void) {
    if (!SD_USE_CARD_DETECT) return;
    RCC->AHB1ENR |= SD_CD_RCC_AHB1ENR;

    /* Input mode (00) with internal pull-up (01) */
    SD_CD_GPIO_PORT->MODER &= ~(3U << (SD_CD_GPIO_PIN * 2U));
    SD_CD_GPIO_PORT->PUPDR &= ~(3U << (SD_CD_GPIO_PIN * 2U));
    SD_CD_GPIO_PORT->PUPDR |= (1U << (SD_CD_GPIO_PIN * 2U));
}

bool SD_IsCardDetected(void) {
    if (!SD_USE_CARD_DETECT) return true;
    uint32_t pin_state = (SD_CD_GPIO_PORT->IDR >> SD_CD_GPIO_PIN) & 0x1U;
#if SD_CD_ACTIVE_LOW
    return (pin_state == 0U);
#else
    return (pin_state != 0U);
#endif
}

/* Set SDIO clock frequency via CLKDIV */
static void SD_SetClock(uint32_t clkdiv, uint32_t bus_wide) {
    uint32_t clkcr = SDIO->CLKCR;
    clkcr &= ~(SDIO_CLKCR_CLKDIV | SDIO_CLKCR_WIDBUS | SDIO_CLKCR_BYPASS);
    clkcr |= (clkdiv & SDIO_CLKCR_CLKDIV_Msk);
    clkcr |= ((bus_wide & 0x03U) << SDIO_CLKCR_WIDBUS_Pos);
    clkcr |= SDIO_CLKCR_CLKEN;
    SDIO->CLKCR = clkcr;
}

/* Hardware SDIO Initialization */
SD_Status_t SD_Init(void) {
    uint32_t resp = 0;
    SD_Status_t status;

    sd_debug.last_status = SD_OK;
    sd_debug.last_cmd = 0;
    sd_debug.last_sta_reg = 0;
    sd_debug.last_dma_lisr = 0;
    sd_debug.rca = 0;
    sd_debug.sector_count = 0;
    sd_debug.is_sdhc = 0;

    sd_debug.cmd8_sta = sd_debug.cmd55_sta = sd_debug.acmd41_sta = sd_debug.ocr = 0;

    /* 1. Init GPIOs and Peripheral clocks */
    SD_GPIO_Init();

    /* Check Card Detect pin before powering SDIO */
    if (!SD_IsCardDetected()) {
        SD_RecordError(SD_ERR_NO_CARD, 0);
        return SD_ERR_NO_CARD;
    }

    /* 2. Power on SDIO */
    SDIO->POWER = SDIO_POWER_PWRCTRL_0 | SDIO_POWER_PWRCTRL_1; /* Power-on */

    /* 3. Start at <= 400 kHz: 48 MHz / (118 + 2) = 400 kHz, 1-bit bus */
    SD_SetClock(118, 0);

    /* Supply at least 74 clock cycles before sending CMD0 */
    SysTick_DelayMs(20);

    sd_debug.data_lines_before_cmd0 = (GPIOC->IDR >> 8) & 15;

    /* 4. CMD0: GO_IDLE_STATE (Reset all cards to idle state) */
    status = SD_SendCommand(CMD0_GO_IDLE_STATE, 0, SDIO_RESP_NONE, NULL);
    if (status != SD_OK) {
        SD_RecordError(status, CMD0_GO_IDLE_STATE);
        return status;
    }

    /* Small delay */
    for (volatile int i = 0; i < 1000; i++);

    /* 5. CMD8: SEND_IF_COND (Voltage 2.7-3.6V: 0x1AA) */
    status = SD_SendCommand(CMD8_SEND_IF_COND, 0x000001AA, SDIO_RESP_SHORT, &resp);
    if (status == SD_OK && (resp & 0xFF) == 0xAA) {
        /* V2.0 or later card */
        sd_debug.card_type = 2;
    } else {
        /* V1.x or non-standard card */
        sd_debug.card_type = 1;
    }

    /* 6. ACMD41: Initialize card and poll OCR busy bit */
    uint32_t acmd41_arg = 0x00300000; /* 3.2V-3.4V */
    if (sd_debug.card_type == 2) {
        acmd41_arg |= 0x40000000; /* HCS = 1 (High Capacity Support) */
    }

    uint32_t start = SysTick_CNT;
    bool card_ready = false;
    while (SysTick_CNT - start < 1000U) {
        status = SD_SendAppCommand(ACMD41_SD_SEND_OP_COND, acmd41_arg, SDIO_RESP_SHORT, &resp);
        if (status == SD_OK) sd_debug.ocr = resp;
        if (status == SD_OK && (resp & 0x80000000U)) {
            /* Card power-up status bit is 1: card ready */
            card_ready = true;
            if (resp & 0x40000000U) {
                sd_debug.is_sdhc = 1; /* SDHC or SDXC card */
            } else {
                sd_debug.is_sdhc = 0; /* Standard capacity card */
            }
            break;
        }
        for (volatile int i = 0; i < 2000; i++);
    }

    if (!card_ready) {
        SD_RecordError(SD_ERR_ACMD41_TIMEOUT, ACMD41_SD_SEND_OP_COND);
        return SD_ERR_ACMD41_TIMEOUT;
    }

    /* 7. CMD2: ALL_SEND_CID (Get Card Identification) */
    status = SD_SendCommand(CMD2_ALL_SEND_CID, 0, SDIO_RESP_LONG, NULL);
    if (status != SD_OK) {
        SD_RecordError(SD_ERR_CMD2_CID, CMD2_ALL_SEND_CID);
        return SD_ERR_CMD2_CID;
    }

    /* 8. CMD3: SEND_RELATIVE_ADDR (Get RCA) */
    status = SD_SendCommand(CMD3_SEND_RELATIVE_ADDR, 0, SDIO_RESP_SHORT, &resp);
    if (status != SD_OK) {
        SD_RecordError(SD_ERR_CMD3_RCA, CMD3_SEND_RELATIVE_ADDR);
        return SD_ERR_CMD3_RCA;
    }
    sd_debug.rca = (resp >> 16U) & 0xFFFFU;

    /* 9. CMD9: SEND_CSD (Read Card Specific Data for capacity) */
    status = SD_SendCommand(CMD9_SEND_CSD, sd_debug.rca << 16U, SDIO_RESP_LONG, NULL);
    if (status != SD_OK) {
        SD_RecordError(SD_ERR_CMD9_CSD, CMD9_SEND_CSD);
        return SD_ERR_CMD9_CSD;
    }
    /* Calculate capacity from CSD registers:
     * Note: In 128-bit response (RESP1-4), RESP1 contains bits 127:96 of CSD.
     * CSD structure is in bits 127:126.
     */
    uint32_t csd0 = SDIO->RESP1;
    uint32_t csd1 = SDIO->RESP2;
    uint32_t csd2 = SDIO->RESP3;
    uint32_t csd_ver = (csd0 >> 30U) & 0x03U;

    if (csd_ver == 1) {
        /* CSD V2.0: C_SIZE is 22 bits [69:48] in csd1 and csd2 */
        /* In STM32: csd1 has [95:64], csd2 has [63:32] */
        uint32_t c_size = ((csd1 & 0x3FU) << 16U) | ((csd2 >> 16U) & 0xFFFFU);
        sd_debug.sector_count = (c_size + 1) * 1024U;
    } else {
        /* CSD V1.0 standard capacity */
        uint32_t c_size = ((csd1 & 0x3FFU) << 2) | (csd2 >> 30);
        uint32_t mult = (csd2 >> 15) & 7U;
        uint32_t read_bl_len = (csd1 >> 16) & 15U;
        sd_debug.sector_count = (uint32_t)(((uint64_t)(c_size + 1) << (mult + 2 + read_bl_len)) >> 9);
    }

    /* 10. CMD7: SELECT_DESELECT_CARD (Transition card to TRAN state) */
    status = SD_SendCommand(CMD7_SELECT_DESELECT_CARD, sd_debug.rca << 16U, SDIO_RESP_SHORT, &resp);
    if (status != SD_OK) {
        SD_RecordError(SD_ERR_CMD7_SELECT, CMD7_SELECT_DESELECT_CARD);
        return SD_ERR_CMD7_SELECT;
    }

    /* Wait for card to be in transfer state */
    status = SD_WaitUntilCardReady();
    if (status != SD_OK) {
        return status;
    }

    /* 11. If SDSC card, force block length to 512 bytes with CMD16 */
    if (!sd_debug.is_sdhc) {
        status = SD_SendCommand(CMD16_SET_BLOCKLEN, SD_BLOCK_SIZE, SDIO_RESP_SHORT, &resp);
        if (status != SD_OK) {
            return status;
        }
    }

    /* 12. Switch to 4-bit bus mode: ACMD6 with arg 0x02 */
    status = SD_SendAppCommand(ACMD6_SET_BUS_WIDTH, 0x02, SDIO_RESP_SHORT, &resp);
    if (status != SD_OK) {
        SD_RecordError(SD_ERR_ACMD6_4BIT, ACMD6_SET_BUS_WIDTH);
        return SD_ERR_ACMD6_4BIT;
    }

    /* 13. Switch SDIO clock to high speed (4-bit mode) */
    /* WIDBUS = 01 (4-bit bus), CLKDIV = SDIO_CLKDIV */
    GPIOC->MODER |= (2U << GPIO_MODER_MODE9_Pos) | (2U << GPIO_MODER_MODE10_Pos) |
                    (2U << GPIO_MODER_MODE11_Pos);
    SD_SetClock(SDIO_CLKDIV, 1);

#if SDIO_DEBUG_LOG
    sd_uart_puts("[SDIO] Init OK: ");
    sd_uart_puts(sd_debug.is_sdhc ? "SDHC/SDXC" : "SDSC");
    sd_uart_puts(", Sectors=");
    sd_uart_print_dec(sd_debug.sector_count);
    sd_uart_puts(", CLKDIV=");
    sd_uart_print_dec(SDIO_CLKDIV);
    sd_uart_puts("\r\n");
#endif

    return SD_OK;
}

uint32_t SD_GetSectorCount(void) {
    return sd_debug.sector_count;
}

/* Configure DMA2 Stream 3 Channel 4 for SDIO
 * Direction: 0 = Periph to Memory (Read), 1 = Memory to Periph (Write)
 */
static void SD_DMA_Config(uint32_t mem_addr, uint32_t byte_count, uint32_t dir_to_card) {
    (void)byte_count;
    /* Disable DMA2 Stream 3 */
    DMA2_Stream3->CR &= ~DMA_SxCR_EN;
    uint32_t timeout = SDIO_CMD_TIMEOUT_COUNT;
    while ((DMA2_Stream3->CR & DMA_SxCR_EN) && (--timeout > 0U));

    /* Clear all Stream 3 interrupt flags in LIFCR */
    DMA2->LIFCR = DMA_LIFCR_CTCIF3 | DMA_LIFCR_CHTIF3 | DMA_LIFCR_CTEIF3 | DMA_LIFCR_CDMEIF3 | DMA_LIFCR_CFEIF3;

    /* Peripheral address is SDIO Data FIFO */
    DMA2_Stream3->PAR = (uint32_t)&SDIO->FIFO;
    DMA2_Stream3->M0AR = mem_addr;

    /* Configure DMA Stream 3:
     * Channel 4 (CHSEL = 4)
     * Peripheral flow controller (PFCTRL = 1) -> peripheral controls transfer end
     * Priority Very High (PL = 11)
     * Memory increment (MINC = 1)
     * Peripheral no increment (PINC = 0)
     * Data size: 32-bit (PSIZE = 10, MSIZE = 10)
     * Memory burst 4-beat (MBURST = 01 -> INCR4)
     * Peripheral burst 4-beat (PBURST = 01 -> INCR4)
     * Direction: DIR = dir_to_card ? 01 (Mem-to-Periph) : 00 (Periph-to-Mem)
     */
    uint32_t cr = (4U << DMA_SxCR_CHSEL_Pos) |
                  DMA_SxCR_PFCTRL |
                  (3U << DMA_SxCR_PL_Pos) |
                  (2U << DMA_SxCR_MSIZE_Pos) |
                  (2U << DMA_SxCR_PSIZE_Pos) |
                  DMA_SxCR_MINC |
                  (1U << DMA_SxCR_MBURST_Pos) |
                  (1U << DMA_SxCR_PBURST_Pos);

    if (dir_to_card) {
        cr |= (1U << DMA_SxCR_DIR_Pos); /* Memory-to-peripheral */
    }

    DMA2_Stream3->CR = cr;

    /* Enable FIFO and set threshold to full (FTH = 11) */
    DMA2_Stream3->FCR = DMA_SxFCR_DMDIS | (3U << DMA_SxFCR_FTH_Pos);

    /* Enable DMA Stream */
    DMA2_Stream3->CR |= DMA_SxCR_EN;
}

/* Stop DMA and disable SDIO data path */
static void SD_StopTransfer(void) {
    SDIO->DCTRL = 0;
    DMA2_Stream3->CR &= ~DMA_SxCR_EN;
    uint32_t timeout = SDIO_CMD_TIMEOUT_COUNT;
    while ((DMA2_Stream3->CR & DMA_SxCR_EN) && (--timeout > 0U));
    DMA2->LIFCR = DMA_LIFCR_CTCIF3 | DMA_LIFCR_CHTIF3 | DMA_LIFCR_CTEIF3 | DMA_LIFCR_CDMEIF3 | DMA_LIFCR_CFEIF3;
}

/* Read blocks with DMA2 Stream 3 */
SD_Status_t SD_ReadBlocks(uint32_t block_addr, uint8_t *buffer, uint32_t block_count) {
    if (buffer == NULL || block_count == 0) {
        return SD_ERR_PARAM;
    }
    if (!SD_IsCardDetected()) {
        SD_RecordError(SD_ERR_NO_CARD, 0);
        return SD_ERR_NO_CARD;
    }

    /* Wait until card is in TRAN state */
    SD_Status_t status = SD_WaitUntilCardReady();
    if (status != SD_OK) {
        return status;
    }

    /* Byte address vs Block address */
    uint32_t card_addr = sd_debug.is_sdhc ? block_addr : (block_addr * SD_BLOCK_SIZE);

    for (uint32_t b = 0; b < block_count; b++) {
        uint8_t *cur_buf = buffer + (b * SD_BLOCK_SIZE);
        uint32_t *dma_target;
        bool is_unaligned = (((uint32_t)cur_buf & 0x03U) != 0);

        if (is_unaligned) {
            dma_target = sdio_scratch_buffer;
        } else {
            dma_target = (uint32_t*)cur_buf;
        }

        /* 1. Clear SDIO data flags */
        SDIO->ICR = SDIO_ICR_DCRCFAILC | SDIO_ICR_DTIMEOUTC | SDIO_ICR_DATAENDC |
                    SDIO_ICR_RXOVERRC | SDIO_ICR_DBCKENDC;

        /* 2. Configure DMA2 Stream 3 for Read (Periph to Memory) */
        SD_DMA_Config((uint32_t)dma_target, SD_BLOCK_SIZE, 0);

        /* 3. Setup SDIO Data registers: 512 bytes, block size = 2^9 = 512 */
        SDIO->DTIMER = 0xFFFFFF; /* Maximum data timeout */
        SDIO->DLEN = SD_BLOCK_SIZE;

        /* DCTRL: DTDIR = 1 (Card to controller), DMAEN = 1, DBLOCKSIZE = 9 (512 bytes), DTEN = 1 */
        SDIO->DCTRL = SDIO_DCTRL_DTDIR |
                      SDIO_DCTRL_DMAEN |
                      (9U << SDIO_DCTRL_DBLOCKSIZE_Pos) |
                      SDIO_DCTRL_DTEN;

        /* 4. Send CMD17: READ_SINGLE_BLOCK */
        uint32_t resp;
        status = SD_SendCommand(CMD17_READ_SINGLE_BLOCK, card_addr, SDIO_RESP_SHORT, &resp);
        if (status != SD_OK) {
            SD_StopTransfer();
            SD_RecordError(status, CMD17_READ_SINGLE_BLOCK);
            return status;
        }

        /* 5. Wait for SDIO data transfer completion or error */
        uint32_t timeout = SDIO_DATA_TIMEOUT_COUNT;
        while (!(SDIO->STA & (SDIO_STA_DBCKEND | SDIO_STA_DCRCFAIL | SDIO_STA_DTIMEOUT | SDIO_STA_RXOVERR))) {
            if (--timeout == 0) {
                SD_StopTransfer();
                SD_RecordError(SD_ERR_DATA_TIMEOUT, CMD17_READ_SINGLE_BLOCK);
                return SD_ERR_DATA_TIMEOUT;
            }
        }

        uint32_t sta = SDIO->STA;
        SDIO->ICR = SDIO_ICR_DBCKENDC | SDIO_ICR_DATAENDC;

        if (sta & SDIO_STA_DTIMEOUT) {
            SDIO->ICR = SDIO_ICR_DTIMEOUTC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_DATA_TIMEOUT, CMD17_READ_SINGLE_BLOCK);
            return SD_ERR_DATA_TIMEOUT;
        }
        if (sta & SDIO_STA_DCRCFAIL) {
            SDIO->ICR = SDIO_ICR_DCRCFAILC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_DATA_CRC, CMD17_READ_SINGLE_BLOCK);
            return SD_ERR_DATA_CRC;
        }
        if (sta & SDIO_STA_RXOVERR) {
            SDIO->ICR = SDIO_ICR_RXOVERRC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_RX_OVERRUN, CMD17_READ_SINGLE_BLOCK);
            return SD_ERR_RX_OVERRUN;
        }

        /* Wait for DMA transfer complete flag (TCIF3) */
        timeout = SDIO_DATA_TIMEOUT_COUNT;
        while (!(DMA2->LISR & DMA_LISR_TCIF3)) {
            if (--timeout == 0) {
                SD_StopTransfer();
                SD_RecordError(SD_ERR_DMA_TIMEOUT, CMD17_READ_SINGLE_BLOCK);
                return SD_ERR_DMA_TIMEOUT;
            }
        }

        /* Clean up DMA and SDIO data path */
        SD_StopTransfer();

        /* If unaligned, copy from scratch buffer to target */
        if (is_unaligned) {
            uint8_t *src_byte = (uint8_t*)sdio_scratch_buffer;
            for (int i = 0; i < SD_BLOCK_SIZE; i++) {
                cur_buf[i] = src_byte[i];
            }
        }

        /* Next block address */
        card_addr += sd_debug.is_sdhc ? 1 : SD_BLOCK_SIZE;
    }

    return SD_OK;
}

/* Write blocks with DMA2 Stream 3 */
SD_Status_t SD_WriteBlocks(uint32_t block_addr, const uint8_t *buffer, uint32_t block_count) {
    if (buffer == NULL || block_count == 0) {
        return SD_ERR_PARAM;
    }
    if (!SD_IsCardDetected()) {
        SD_RecordError(SD_ERR_NO_CARD, 0);
        return SD_ERR_NO_CARD;
    }

    /* Wait until card is in TRAN state */
    SD_Status_t status = SD_WaitUntilCardReady();
    if (status != SD_OK) {
        return status;
    }

    /* Byte address vs Block address */
    uint32_t card_addr = sd_debug.is_sdhc ? block_addr : (block_addr * SD_BLOCK_SIZE);

    for (uint32_t b = 0; b < block_count; b++) {
        const uint8_t *cur_buf = buffer + (b * SD_BLOCK_SIZE);
        const uint32_t *dma_source;
        bool is_unaligned = (((uint32_t)cur_buf & 0x03U) != 0);

        if (is_unaligned) {
            uint8_t *scratch_bytes = (uint8_t*)sdio_scratch_buffer;
            for (int i = 0; i < SD_BLOCK_SIZE; i++) {
                scratch_bytes[i] = cur_buf[i];
            }
            dma_source = sdio_scratch_buffer;
        } else {
            dma_source = (const uint32_t*)cur_buf;
        }

        /* 1. Send CMD24: WRITE_BLOCK */
        uint32_t resp;
        status = SD_SendCommand(CMD24_WRITE_BLOCK, card_addr, SDIO_RESP_SHORT, &resp);
        if (status != SD_OK) {
            SD_RecordError(status, CMD24_WRITE_BLOCK);
            return status;
        }

        /* 2. Clear SDIO data flags */
        SDIO->ICR = SDIO_ICR_DCRCFAILC | SDIO_ICR_DTIMEOUTC | SDIO_ICR_DATAENDC |
                    SDIO_ICR_TXUNDERRC | SDIO_ICR_DBCKENDC;

        /* 3. Configure DMA2 Stream 3 for Write (Memory to Periph) */
        SD_DMA_Config((uint32_t)dma_source, SD_BLOCK_SIZE, 1);

        /* 4. Setup SDIO Data registers: 512 bytes, block size = 2^9 = 512 */
        SDIO->DTIMER = 0xFFFFFF; /* Maximum data timeout */
        SDIO->DLEN = SD_BLOCK_SIZE;

        /* DCTRL: DTDIR = 0 (Controller to card), DMAEN = 1, DBLOCKSIZE = 9 (512 bytes), DTEN = 1 */
        SDIO->DCTRL = SDIO_DCTRL_DMAEN |
                      (9U << SDIO_DCTRL_DBLOCKSIZE_Pos) |
                      SDIO_DCTRL_DTEN;

        /* 5. Wait for SDIO data block transfer complete or error */
        uint32_t timeout = SDIO_DATA_TIMEOUT_COUNT;
        while (!(SDIO->STA & (SDIO_STA_DBCKEND | SDIO_STA_DCRCFAIL | SDIO_STA_DTIMEOUT | SDIO_STA_TXUNDERR))) {
            if (--timeout == 0) {
                SD_StopTransfer();
                SD_RecordError(SD_ERR_DATA_TIMEOUT, CMD24_WRITE_BLOCK);
                return SD_ERR_DATA_TIMEOUT;
            }
        }

        uint32_t sta = SDIO->STA;
        SDIO->ICR = SDIO_ICR_DBCKENDC | SDIO_ICR_DATAENDC;

        if (sta & SDIO_STA_DTIMEOUT) {
            SDIO->ICR = SDIO_ICR_DTIMEOUTC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_DATA_TIMEOUT, CMD24_WRITE_BLOCK);
            return SD_ERR_DATA_TIMEOUT;
        }
        if (sta & SDIO_STA_DCRCFAIL) {
            SDIO->ICR = SDIO_ICR_DCRCFAILC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_DATA_CRC, CMD24_WRITE_BLOCK);
            return SD_ERR_DATA_CRC;
        }
        if (sta & SDIO_STA_TXUNDERR) {
            SDIO->ICR = SDIO_ICR_TXUNDERRC;
            SD_StopTransfer();
            SD_RecordError(SD_ERR_TX_UNDERRUN, CMD24_WRITE_BLOCK);
            return SD_ERR_TX_UNDERRUN;
        }

        /* 6. Wait for DMA transfer complete (TCIF3) */
        timeout = SDIO_DATA_TIMEOUT_COUNT;
        while (!(DMA2->LISR & DMA_LISR_TCIF3)) {
            if (--timeout == 0) {
                SD_StopTransfer();
                SD_RecordError(SD_ERR_DMA_TIMEOUT, CMD24_WRITE_BLOCK);
                return SD_ERR_DMA_TIMEOUT;
            }
        }

        /* Clean up DMA and SDIO data path */
        SD_StopTransfer();

        /* 7. Poll CMD13 until card leaves PRG state and returns to TRAN state (state 4) */
        status = SD_WaitUntilCardReady();
        if (status != SD_OK) {
            return status;
        }

        /* Next block address */
        card_addr += sd_debug.is_sdhc ? 1 : SD_BLOCK_SIZE;
    }

    return SD_OK;
}
