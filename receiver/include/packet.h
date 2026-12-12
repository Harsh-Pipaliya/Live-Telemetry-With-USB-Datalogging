#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint32_t timestamp;
    uint32_t id;
    bool extended;
    bool remote;
    uint8_t dlc;
    uint8_t data[8];
} CanRecord;

typedef struct {
    uint16_t sequence;
    uint8_t count;
    CanRecord records[14];
} Packet;

#ifdef __cplusplus
extern "C" {
#endif

// Only consume the output if the entire packet passed validation.
bool decodePacket(const uint8_t *bytes, size_t length, Packet *packet);

#ifdef __cplusplus
}
#endif
