#ifndef SD_CARD_H
#define SD_CARD_H

#include <stdint.h>

typedef struct {
    uint32_t time_stamp;
    uint8_t id;
    uint8_t length;
    uint8_t data[8];
} SD_Card_Frame_TypeDef;

#endif /* SD_CARD_H */
