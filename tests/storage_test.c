/* Exercise the production logger and FatFs on a small disposable FAT16 disk. */
#include <assert.h>
#include <string.h>
#include "ff.h"
#include "diskio.h"
#include "log.h"
#include "sd_card.h"

#include "fat16.h"

int main(void)
{
    FormatTestDisk();
    SD_Card_Frame_TypeDef frame = {.time_stamp = 1000, .id = 0x43, .length = 2,
                                   .data = {0x48,0x0d}};
    inserted = 0;
    assert(!Log_Init());
    inserted = 1;
    assert(Log_Init());
    /* Read the backing medium directly, bypassing the FatFs directory cache.
     * This test volume starts its data area at sector 65. RUNS is cluster 2,
     * whose first two directory entries are dot and dot-dot. */
    BYTE directory[512];
    assert(disk_read(0, directory, 65, 1) == RES_OK);
    assert(!memcmp(directory + 64, "RUN1    BIN", 11));
    for (unsigned i = 0; i < 64; ++i) assert(Log_Write(&frame, sizeof frame) == LOG_WRITE_OK);
    assert(Log_Flush());
    Log_Stop();
    assert(Log_Init());
    FILINFO info;
    assert(f_stat("run1.bin", &info) == FR_OK && info.fsize == 1024);
    assert(f_stat("run2.bin", &info) == FR_OK && info.fsize == 0);
    FIL verify;
    assert(f_open(&verify, "run1.bin", FA_READ) == FR_OK);
    const BYTE expected[16] = {0xe8,3,0,0,0x43,2,0x48,0x0d};
    for (unsigned i = 0; i < 64; ++i) {
        BYTE data[16]; UINT n;
        assert(f_read(&verify, data, sizeof data, &n) == FR_OK && n == sizeof data);
        assert(!memcmp(data, expected, n));
    }
    f_close(&verify);
    assert(Log_Write(&frame, sizeof frame) == LOG_WRITE_OK);
    inserted = 0;
    assert(!Log_Flush());
    inserted = 1;
    assert(Log_Init());
    assert(f_stat("run3.bin", &info) == FR_OK);
    return 0;
}
