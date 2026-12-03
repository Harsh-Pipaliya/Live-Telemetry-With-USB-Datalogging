#ifndef CRC_H
#define CRC_H

#include <stdint.h>

extern const uint8_t crc8_table[256]; 

uint8_t crc8_cal(uint8_t* data,uint32_t size);

#endif