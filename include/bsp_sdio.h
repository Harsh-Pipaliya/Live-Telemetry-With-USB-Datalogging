#ifndef BSP_SDIO_H
#define BSP_SDIO_H

#include <stdint.h>
#include <stdbool.h>

/* Transfer clock divider selection:
 * SDIOCLK = 48 MHz
 * SDIO_CK = SDIOCLK / (CLKDIV + 2)
 * CLKDIV = 4  -> 48 / 6 = 8 MHz (default conservative & reliable for jumper wires)
 * CLKDIV = 2  -> 48 / 4 = 12 MHz
 * CLKDIV = 1  -> 48 / 3 = 16 MHz
 * CLKDIV = 0  -> 48 / 2 = 24 MHz
 */
#define SDIO_CLKDIV          4
#define SDIO_TRANSFER_CLKDIV SDIO_CLKDIV

/* Set to 1 to enable human-readable debug prints over USART2; 0 for zero overhead */
#define SDIO_DEBUG_LOG       0
#define SDIO_DEBUG_PRINT     SDIO_DEBUG_LOG

#define SD_BLOCK_SIZE        512

/* Card Detect (CD) GPIO configuration (Active-Low: shorted to GND when card inserted) */
#define SD_USE_CARD_DETECT   0 /* Probe the card over SDIO. Set to 1 for a verified PC7 switch. */
#define SD_CD_GPIO_PORT      GPIOC
#define SD_CD_GPIO_PIN       7U
#define SD_CD_RCC_AHB1ENR    RCC_AHB1ENR_GPIOCEN
#define SD_CD_ACTIVE_LOW     1

/* Granular Error Codes for bring-up and diagnostics */
typedef enum {
    SD_OK = 0,
    SD_ERR_NO_CARD,
    SD_ERR_NO_CLK_48M,
    SD_ERR_CMD0_TIMEOUT,
    SD_ERR_CMD8_NO_RESP,
    SD_ERR_ACMD41_TIMEOUT,
    SD_ERR_CMD2_CID,
    SD_ERR_CMD3_RCA,
    SD_ERR_CMD9_CSD,
    SD_ERR_CMD7_SELECT,
    SD_ERR_ACMD6_4BIT,
    SD_ERR_CMD_CRC,
    SD_ERR_DATA_TIMEOUT,
    SD_ERR_DATA_CRC,
    SD_ERR_RX_OVERRUN,
    SD_ERR_TX_UNDERRUN,
    SD_ERR_DMA_TIMEOUT,
    SD_ERR_CARD_BUSY_TIMEOUT,
    SD_ERR_PARAM,
    SD_ERR_NOT_READY
} SD_Status_t;

/* Last-error context struct for live debugging / post-mortem */
typedef struct {
    SD_Status_t last_status;
    uint32_t    last_cmd;
    uint32_t    last_sta_reg;   /* SDIO->STA snapshot at failure */
    uint32_t    last_dma_lisr;  /* DMA2->LISR snapshot */
    uint32_t    rca;            /* Relative Card Address */
    uint32_t    sector_count;   /* Card capacity in 512-byte sectors */
    uint8_t     is_sdhc;        /* 1: SDHC/SDXC (block addr), 0: SDSC (byte addr) */
    uint8_t     card_type;      /* Card type detected */
    /* Last initialization attempt, before command flags were cleared. */
    uint32_t    cmd8_sta, cmd55_sta, acmd41_sta, ocr;
    uint32_t    data_lines_before_cmd0; /* PC8..PC11 in bits 0..3. */
} SD_DebugInfo_t;

extern volatile SD_DebugInfo_t sd_debug;

/* Public SDIO functions */
void        SD_CD_Init(void);
bool        SD_IsCardDetected(void);
SD_Status_t SD_Init(void);
SD_Status_t SD_ReadBlocks(uint32_t block_addr, uint8_t *buffer, uint32_t block_count);
SD_Status_t SD_WriteBlocks(uint32_t block_addr, const uint8_t *buffer, uint32_t block_count);
uint32_t    SD_GetSectorCount(void);
const char* SD_GetStatusString(SD_Status_t status);

#endif /* BSP_SDIO_H */
