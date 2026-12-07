#include <stdio.h>

#include "bsp_systick.h"

#include "ff.h"
#include "log.h"

FATFS FatFs;          
FIL File;         

#define STORAGE_DRIVE "0:"
#define STORAGE_FOLDER "runs"
#define MAX_LOG_FILES 1000

char file_name[20];
/* Inspect over SWD, including when a mount attempt fails before any file exists. */
volatile FRESULT log_fs_result;
volatile uint32_t log_init_stage; /* 1 mount, 2 folder, 3 find name, 4 open, 5 sync, 6 ready */


DWORD get_fattime(void) {
    
    return ((DWORD)(2026 - 1980) << 25) | // Year
           ((DWORD)7 << 21)              | // Month
           ((DWORD)29 << 16)             | // Day
           ((DWORD)11 << 11)             | // Hour
           ((DWORD)30 << 5)              | // Minute
           ((DWORD)0 >> 1);                // Second
}

void Log_Format_Name(char* file_name,uint32_t count){
    char digits[10];
    int i = 0;
    while(count){
        digits[i++] = (count%10) + '0';
        count /=10;
    }
    *file_name++ = 'r';
    *file_name++ = 'u';
    *file_name++ = 'n';

    while(i>0){
        *file_name++ = digits[--i];
    }

    *file_name++ = '.';
    *file_name++ = 'b';
    *file_name++ = 'i';
    *file_name++ = 'n';
    *file_name++ = '\0';
}

uint8_t Log_Get_File(char* file_name){
    FRESULT res;
    FILINFO fno;
    uint32_t count=1;
    while(count< MAX_LOG_FILES){
        Log_Format_Name(file_name,count);
        res = log_fs_result = f_stat(file_name,&fno);
        if(res==FR_NO_FILE){
            return 1;
        }else if(res!=FR_OK){
            return 0;
        }
        count++;
    }
    return 0;
}

uint8_t Log_Init(){
    FRESULT res;
    log_init_stage = 1;
    res = log_fs_result = f_mount(&FatFs,STORAGE_DRIVE, 1);
    if (res != FR_OK) {
        return 0;
    }
    log_init_stage = 2;
    log_fs_result = f_chdrive(STORAGE_DRIVE);
    if (log_fs_result != FR_OK) return 0;
    
    res = log_fs_result = f_chdir(STORAGE_FOLDER);
    if(res==FR_NO_PATH){
        res = log_fs_result = f_mkdir(STORAGE_FOLDER);
        if(res!=FR_OK){
            return 0;
        }
        res = log_fs_result = f_chdir(STORAGE_FOLDER);
        if(res!=FR_OK){
            return 0;
        }
    }else if(res!=FR_OK){
        return 0;
    }

    log_init_stage = 3;
    if(!Log_Get_File(file_name)){
        return 0;
    }
    log_init_stage = 4;
    res = log_fs_result = f_open(&File,file_name,FA_WRITE | FA_CREATE_NEW);
    if(res!=FR_OK){
        return 0;
    }

    /* Previously returned success before FatFs had committed the directory entry. */
    log_init_stage = 5;
    log_fs_result = f_sync(&File);
    if (log_fs_result != FR_OK) {
        f_close(&File);
        return 0;
    }
    log_init_stage = 6;
    return 1;
}

static uint8_t Log_IsFatalError(FRESULT res) {
    switch (res) {
        case FR_WRITE_PROTECTED:
        case FR_NO_FILESYSTEM:
        case FR_DENIED:
        case FR_INVALID_DRIVE:
        case FR_NOT_ENABLED:
            return 1;
        default:
            return 0;
    }
}

LogWriteStatus Log_Write(const void* data_ptr,UINT data_size){
    UINT written = 0;
    FRESULT result = f_write(&File, data_ptr, data_size, &written);
    if (result == FR_OK && written == data_size) return LOG_WRITE_OK;
    /* A partial record may already exist. Do not blindly append it again.
     * Close this segment; the main loop opens a fresh numbered file on retry. */
    f_close(&File);
    return Log_IsFatalError(result) ? LOG_WRITE_FAIL_FATAL : LOG_WRITE_FAIL_RETRYABLE;
}

void Log_Stop(void) { f_close(&File); }

uint8_t Log_Flush(void)
{
    if (f_sync(&File) == FR_OK) return 1;
    f_close(&File);
    return 0;
}
