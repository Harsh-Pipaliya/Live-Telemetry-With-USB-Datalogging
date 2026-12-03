/*-----------------------------------------------------------------------*/
/* Low level disk I/O module for FatFs with STM32 SDIO Driver           */
/*-----------------------------------------------------------------------*/

#include "ff.h"			/* Basic definitions of FatFs */
#include "diskio.h"		/* Declarations FatFs MAI */

#include "bsp_systick.h"
#include "bsp_sdio.h"

#define DEV_MMC		0	/* Map MMC/SD card to physical drive 0 */

static volatile DSTATUS Stat = STA_NOINIT;

/*-----------------------------------------------------------------------*/
/* Get Drive Status                                                      */
/*-----------------------------------------------------------------------*/
DSTATUS disk_status (
	BYTE pdrv		/* Physical drive number to identify the drive */
)
{
	if (pdrv != DEV_MMC) return STA_NOINIT;
    SD_CD_Init();
    if (!SD_IsCardDetected()) {
        Stat = STA_NOINIT | STA_NODISK;
    }
    return Stat;
}

/*-----------------------------------------------------------------------*/
/* Initialize a Drive                                                    */
/*-----------------------------------------------------------------------*/
DSTATUS disk_initialize (
	BYTE pdrv		/* Physical drive number to identify the drive */
)
{
	if (pdrv != DEV_MMC) return STA_NOINIT;

    SD_CD_Init();
    if (!SD_IsCardDetected()) {
        Stat = STA_NOINIT | STA_NODISK;
        return Stat;
    }

    uint8_t attempts = 0;
    const uint8_t max_attempts = 5;

    while (attempts < max_attempts) {
        if (SD_Init() == SD_OK) {
            Stat &= ~(STA_NOINIT | STA_NODISK);
            return Stat;
        }
        attempts++;
        SysTick_DelayMs(50);
    }

    Stat = STA_NOINIT;
    return Stat;
}

/*-----------------------------------------------------------------------*/
/* Read Sector(s)                                                        */
/*-----------------------------------------------------------------------*/
DRESULT disk_read (
	BYTE pdrv,		/* Physical drive number to identify the drive */
	BYTE *buff,		/* Data buffer to store read data */
	LBA_t sector,	/* Start sector in LBA */
	UINT count		/* Number of sectors to read */
)
{
	if (pdrv != DEV_MMC || !count) return RES_PARERR;
    if (!SD_IsCardDetected()) {
        Stat = STA_NOINIT | STA_NODISK;
        return RES_NOTRDY;
    }
    if (Stat & STA_NOINIT) return RES_NOTRDY;

    if (SD_ReadBlocks(sector, buff, count) == SD_OK) {
        return RES_OK;
    }

    return RES_ERROR;
}

/*-----------------------------------------------------------------------*/
/* Write Sector(s)                                                       */
/*-----------------------------------------------------------------------*/
#if FF_FS_READONLY == 0

DRESULT disk_write (
	BYTE pdrv,			/* Physical drive number to identify the drive */
	const BYTE *buff,	/* Data to be written */
	LBA_t sector,		/* Start sector in LBA */
	UINT count			/* Number of sectors to write */
)
{
	if (pdrv != DEV_MMC || !count) return RES_PARERR;
    if (!SD_IsCardDetected()) {
        Stat = STA_NOINIT | STA_NODISK;
        return RES_NOTRDY;
    }
    if (Stat & STA_NOINIT) return RES_NOTRDY;

    if (SD_WriteBlocks(sector, buff, count) == SD_OK) {
        return RES_OK;
    }

    return RES_ERROR;
}

#endif

/*-----------------------------------------------------------------------*/
/* Miscellaneous Functions                                               */
/*-----------------------------------------------------------------------*/
DRESULT disk_ioctl (
	BYTE pdrv,		/* Physical drive number (0..) */
	BYTE cmd,		/* Control code */
	void *buff		/* Buffer to send/receive control data */
)
{
	if (pdrv != DEV_MMC) return RES_PARERR;
    if (!SD_IsCardDetected()) {
        Stat = STA_NOINIT | STA_NODISK;
        return RES_NOTRDY;
    }
    if (Stat & STA_NOINIT) return RES_NOTRDY;

    switch (cmd) {
        case CTRL_SYNC:
            return RES_OK;

        case GET_SECTOR_COUNT:
            *(LBA_t*)buff = (LBA_t)SD_GetSectorCount();
            return RES_OK;

        case GET_SECTOR_SIZE:
            *(WORD*)buff = SD_BLOCK_SIZE;
            return RES_OK;

        case GET_BLOCK_SIZE:
            *(DWORD*)buff = 1;
            return RES_OK;

        default:
            return RES_PARERR;
    }
}
