/* A disposable FAT16 disk for the host tests. No physical media is accessed. */
#include <string.h>
#include "ff.h"
#include "diskio.h"
#include "fat16.h"

#define SECTORS 8192
static BYTE media[SECTORS][512];
int inserted = 1;
DSTATUS disk_status(BYTE drive) { return drive || !inserted ? STA_NOINIT : 0; }
DSTATUS disk_initialize(BYTE drive) { return disk_status(drive); }
DRESULT disk_read(BYTE d, BYTE *p, LBA_t lba, UINT n)
{
    if (disk_status(d) || lba >= SECTORS || n > SECTORS - lba) return RES_ERROR;
    memcpy(p, media[lba], n * 512); return RES_OK;
}
DRESULT disk_write(BYTE d, const BYTE *p, LBA_t lba, UINT n)
{
    if (disk_status(d) || lba >= SECTORS || n > SECTORS - lba) return RES_ERROR;
    memcpy(media[lba], p, n * 512); return RES_OK;
}
DRESULT disk_ioctl(BYTE d, BYTE cmd, void *p)
{
    (void)p;
    return !disk_status(d) && cmd == CTRL_SYNC ? RES_OK : RES_ERROR;
}

void FormatTestDisk(void)
{
    BYTE *boot = media[0];
    boot[0] = 0xeb; boot[1] = 0x3c; boot[2] = 0x90;
    memcpy(boot+3, "MSDOS5.0", 8);
    boot[12] = 2; boot[13] = 1; boot[14] = 1; boot[16] = 1;
    boot[18] = 2; boot[20] = 32; boot[21] = 0xf8; boot[22] = 32;
    boot[510] = 0x55; boot[511] = 0xaa;
    media[1][0] = 0xf8;
    memset(media[1]+1, 0xff, 3);
}
