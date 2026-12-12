#include "packet.h"
#include <string.h>

static uint32_t readU32(const uint8_t *p) {
    return (uint32_t)p[0] | ((uint32_t)p[1] << 8) |
           ((uint32_t)p[2] << 16) | ((uint32_t)p[3] << 24);
}

bool decodePacket(const uint8_t *bytes, size_t length, Packet *packet) {
    if (length < 6 || bytes[0] != 'F' || bytes[1] != 'B' || bytes[2] != 1) return false;

    const unsigned count = bytes[5];
    if (count < 1 || count > 14 || length != 6 + 17 * count) return false;
    packet->sequence = bytes[3] | ((uint16_t)bytes[4] << 8);
    packet->count = count;
    for (unsigned i = 0; i < count; ++i) {
        const uint8_t *p = bytes + 6 + 17 * i;
        const uint8_t flags = p[8];
        CanRecord *frame = &packet->records[i];
        frame->timestamp = readU32(p);
        frame->id = readU32(p + 4);
        frame->extended = flags & 0x80;
        frame->remote = flags & 0x40;
        frame->dlc = flags & 0x0F;
        if ((flags & 0x30) || frame->dlc > 8 ||
            frame->id > (frame->extended ? 0x1FFFFFFFu : 0x7FFu)) return false;
        memcpy(frame->data, p + 9, sizeof(frame->data));
        for (unsigned j = frame->remote ? 0 : frame->dlc; j < 8; ++j) {
            if (frame->data[j] != 0) return false;
        }
    }
    return true;
}
