#ifndef LOG_H
#define LOG_H

#include <stdint.h>
#include "ff.h"


typedef enum {
    LOG_WRITE_OK = 0,
    LOG_WRITE_FAIL_RETRYABLE,
    LOG_WRITE_FAIL_FATAL
} LogWriteStatus;

typedef enum {
    LOG_MOUNT_OK = 0,
    LOG_MOUNT_FAIL = 1
} LogMountStatus;

uint8_t Log_Init();
LogWriteStatus Log_Write(const void* data_ptr,UINT data_size);
void Log_Stop();
uint8_t Log_Flush(void);

#endif