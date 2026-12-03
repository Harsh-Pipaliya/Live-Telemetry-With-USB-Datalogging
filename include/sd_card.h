#ifndef SD_CARD_H
#define SD_CARD_H

#include <stdint.h>

typedef struct {
    uint32_t time_stamp;
    uint8_t id;
    uint8_t length;
    uint8_t data[8];
    uint8_t reserved[2]; /* Existing 16-byte ARM record has two tail padding bytes. */
} SD_Card_Frame_TypeDef;
_Static_assert(sizeof(SD_Card_Frame_TypeDef) == 16, "Legacy SD record size");

#endif /* SD_CARD_H */
