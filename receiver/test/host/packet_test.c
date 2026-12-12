#include "packet.h"
#include <assert.h>
#include <string.h>

int main(void) {
    // Golden vector from the car firmware's radio_test.c.
    const uint8_t golden[] = {0x46, 0x42, 1, 0, 0, 1, 0x78, 0x56, 0x34, 0x12,
                              0xde, 0xbc, 0x1a, 0, 0x82, 0xab, 0xcd, 0, 0, 0, 0, 0, 0};
    Packet packet;
    assert(decodePacket(golden, sizeof golden, &packet));
    const CanRecord *first = &packet.records[0];
    assert(packet.sequence == 0 && packet.count == 1);
    assert(first->timestamp == 0x12345678 && first->id == 0x1abcde);
    assert(first->extended && !first->remote && first->dlc == 2);
    assert(first->data[0] == 0xab && first->data[1] == 0xcd);
    for (unsigned n = 0; n < sizeof golden; ++n) assert(!decodePacket(golden, n, &packet));

    uint8_t batch[6 + 14 * 17] = {0};
    memcpy(batch, golden, sizeof golden);
    batch[3] = batch[4] = 0xff;
    batch[5] = 14;
    uint8_t *last = batch + 6 + 13 * 17;
    last[4] = 0xff;
    last[5] = 7;
    last[8] = 0x48;  // Standard remote frame requesting eight bytes.
    assert(decodePacket(batch, sizeof batch, &packet));
    assert(packet.sequence == 65535 && packet.count == 14);
    assert(packet.records[13].remote && packet.records[13].dlc == 8);
    assert(!packet.records[13].extended && packet.records[13].id == 0x7ff);
    last[5] = 8;
    assert(!decodePacket(batch, sizeof batch, &packet));  // Invalid standard ID.
    last[5] = 7;
    last[9] = 1;
    assert(!decodePacket(batch, sizeof batch, &packet));  // Remote payload.
    last[8] = 0x20;
    assert(!decodePacket(batch, sizeof batch, &packet));  // Reserved bits.
    last[8] = 9;
    assert(!decodePacket(batch, sizeof batch, &packet));  // DLC.
    last[8] = 0x88;
    last[7] = 0x20;
    assert(!decodePacket(batch, sizeof batch, &packet));  // Invalid extended ID.
    last[7] = 0x1f;
    assert(decodePacket(batch, sizeof batch, &packet));
    batch[5] = 15;
    assert(!decodePacket(batch, sizeof batch, &packet));
    batch[5] = 0;
    assert(!decodePacket(batch, 6, &packet));
    batch[5] = 14;
    batch[2] = 2;
    assert(!decodePacket(batch, sizeof batch, &packet));
    batch[2] = 1;
    batch[0] = 0;
    assert(!decodePacket(batch, sizeof batch, &packet));
}
