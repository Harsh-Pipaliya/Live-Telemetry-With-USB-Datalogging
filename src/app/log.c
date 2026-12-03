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
static uint32_t log_bytes_written = 0;
uint8_t file_ready = 1;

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
        res = f_stat(file_name,&fno);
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
    res = f_mount(&FatFs,STORAGE_DRIVE, 1);
    if (res != FR_OK) {
        return 0;
    }
    f_chdrive(STORAGE_DRIVE);
    
    res= f_chdir(STORAGE_FOLDER);
    if(res==FR_NO_PATH){
        res = f_mkdir(STORAGE_FOLDER);
        if(res!=FR_OK){
            return 0;
        }
        res = f_chdir(STORAGE_FOLDER);
        if(res!=FR_OK){
            return 0;
        }
    }else if(res!=FR_OK){
        return 0;
    }

    if(!Log_Get_File(file_name)){
        return 0;
    }
    res = f_open(&File,file_name,FA_WRITE | FA_CREATE_ALWAYS);
    if(res!=FR_OK){
        return 0;
    }
    log_bytes_written = 0;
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
    FRESULT res;
    UINT bw;
    const uint8_t max_attempts = 3;

    for(int attempts=0; attempts< max_attempts;attempts++) {

        if(file_ready){
            res = f_write(&File, data_ptr, data_size, &bw);
        if (res == FR_OK && bw == data_size) {
            log_bytes_written+=bw;
            return LOG_WRITE_OK; 
        }

        if(Log_IsFatalError(res)){
            return LOG_WRITE_FAIL_FATAL;
        }
        
        SysTick_DelayMs(30*(attempts+1));
        f_close(&File);
        }
        
        file_ready=0;

        if(f_mount(&FatFs,STORAGE_DRIVE,1)==FR_OK &&
           f_chdrive(STORAGE_DRIVE)==FR_OK &&
           f_chdir(STORAGE_FOLDER)==FR_OK &&
           f_open(&File,file_name,FA_WRITE|FA_OPEN_ALWAYS)==FR_OK){

            FSIZE_t actual_size = f_size(&File);
            log_bytes_written = actual_size;

            if(f_lseek(&File,log_bytes_written)==FR_OK){
                file_ready=1;
            }
        }
        
    }
    return LOG_WRITE_FAIL_RETRYABLE;
}

void Log_Stop(){
    f_close(&File);
}

void Log_Flush(){
    f_sync(&File);
}

