#include <stdbool.h>
#include <stddef.h>
#include "telemetry.h"
#include "telemetry_config.h"
#include "sx1278.h"

/* This queue belongs only to the main loop. Logging consumes every dequeued
 * CAN frame independently. The pit stream needs the latest sample per key. */
typedef struct {
    CAN_Frame_TypeDef frame;
    uint32_t timestamp;
    bool pending;
} Sample;
static Sample slots[TELEMETRY_SLOTS];
static unsigned cursor;
static uint16_t sequence;
volatile uint32_t telemetry_replaced, telemetry_overflow;

void Telemetry_Observe(const CAN_Frame_TypeDef *frame, uint32_t timestamp)
{
    Sample *target = NULL;
    for (unsigned i = 0; i < TELEMETRY_SLOTS; ++i) {
        Sample *s = &slots[i];
        if (!s->pending) {
            if (!target) target = s;
        } else if (s->frame.id == frame->id && s->frame.ide == frame->ide &&
                   s->frame.rtr == frame->rtr) {
            target = s;
            ++telemetry_replaced;
            break;
        }
    }
    if (!target) {
        ++telemetry_overflow;
        return;
    }
    target->frame = *frame;
    target->timestamp = timestamp;
    target->pending = true;
}

static void put_u32(uint8_t *p, uint32_t value)
{
    for (unsigned i = 0; i < 4; ++i) p[i] = (uint8_t)(value >> (8 * i));
}

void Telemetry_Service(uint32_t now)
{
    /* Poll even without CAN traffic so a radio fault can recover on its own. */
    if (!Radio_Ready(now)) return;
    uint8_t packet[6 + 17 * TELEMETRY_BATCH] = {'F', 'B', 1,
        (uint8_t)sequence, (uint8_t)(sequence >> 8), 0};
    unsigned selected[TELEMETRY_BATCH];
    unsigned count = 0;
    for (unsigned i = 0; i < TELEMETRY_SLOTS && count < TELEMETRY_BATCH; ++i) {
        unsigned index = (cursor + i) % TELEMETRY_SLOTS;
        const Sample *s = &slots[index];
        if (!s->pending) continue;
        uint8_t *p = &packet[6 + 17 * count];
        put_u32(p, s->timestamp);
        put_u32(p + 4, s->frame.id);
        p[8] = (s->frame.ide << 7) | (s->frame.rtr << 6) | s->frame.dlc;
        for (unsigned j = 0; !s->frame.rtr && j < s->frame.dlc && j < 8; ++j)
            p[9 + j] = s->frame.data[j];
        selected[count++] = index;
    }
    if (!count) return;
    packet[5] = (uint8_t)count;
    /* A failed SPI load leaves pending samples available. Once TX starts,
     * later samples may immediately reuse those slots, without waiting for RF. */
    if (Radio_Start(packet, (uint8_t)(6 + 17 * count), now)) {
        for (unsigned i = 0; i < count; ++i) slots[selected[i]].pending = false;
        cursor = (selected[count - 1] + 1) % TELEMETRY_SLOTS;
        ++sequence;
    }
}
