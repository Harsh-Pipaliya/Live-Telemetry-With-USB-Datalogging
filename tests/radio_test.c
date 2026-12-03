/* Host test substitutes the SPI wire. The real modem and packet code run. */
#include <assert.h>
#include <string.h>
#include "radio_spi.h"
#include "sx1278.h"
#include "telemetry.h"
#include "telemetry_config.h"

static uint8_t regs[128], packet[255], length;
static bool present, released;
void RadioSPI_Reset(void) { released = false; memset(regs, 0, sizeof regs); }
void RadioSPI_ReleaseReset(void) { released = true; }
bool RadioSPI_Transfer(uint8_t address, const uint8_t *out, uint8_t *in, unsigned n)
{
    if (!present || !released) return false;
    unsigned reg = address & 127;
    if (reg == 0 && out) {
        assert(n <= sizeof packet);
        memcpy(packet, out, n);
        length = n;
    } else if (in) *in = reg == 0x42 ? 0x12 : regs[reg];
    else if (reg == 0x12) regs[reg] &= ~*out;
    else regs[reg] = *out;
    return true;
}

int main(void)
{
    /* Missing module across uptime rollover. CAN samples can still be queued. */
    uint32_t start = 0xfffffff0u;
    Radio_Init(start);
    assert(!Radio_Ready(start + 20));
    assert(!Radio_Ready(start + 40) && radio_faults == 1);
    CAN_Frame_TypeDef f = {.id = 0x1abcde, .ide = 1, .dlc = 2, .data = {0xab, 0xcd}};
    Telemetry_Observe(&f, 1);
    Telemetry_Observe(&f, 0x12345678);
    assert(telemetry_replaced == 1);
    uint32_t t = start + 5040;
    present = true;
    assert(!Radio_Ready(t));
    assert(!Radio_Ready(t + 20));
    assert(Radio_Ready(t + 40));
    assert(regs[0x1d] == ((LORA_BW_CODE << 4) | ((LORA_CODING_RATE-4) << 1)));
    assert(regs[0x1e] == ((LORA_SPREADING_FACTOR << 4) | (LORA_PAYLOAD_CRC << 2)));
    assert(regs[0x26] == (4 | (LORA_LDRO << 3)));
    assert(regs[0x39] == LORA_SYNC_WORD && regs[0x09] == (0x80 | (LORA_TX_DBM-2)));
    uint32_t frf = ((uint64_t)LORA_FREQUENCY_HZ << 19) / 32000000UL;
    assert(((uint32_t)regs[6] << 16 | regs[7] << 8 | regs[8]) == frf);
    Telemetry_Service(t + 40);
    const uint8_t golden[] = {0x46,0x42,1,0,0,1,0x78,0x56,0x34,0x12,
        0xde,0xbc,0x1a,0,0x82,0xab,0xcd,0,0,0,0,0,0};
    assert(length == sizeof golden && memcmp(packet, golden, length) == 0);
    assert(regs[1] == 0x8b && regs[0x22] == length);

    /* Prepare more keys than one packet can carry while the first is on air. */
    f.ide = 0; f.rtr = 1;
    for (unsigned i = 0; i <= TELEMETRY_SLOTS; ++i) {
        f.id = i;
        Telemetry_Observe(&f, 123);
    }
    assert(telemetry_overflow == 1);
    for (unsigned sent = 0, seq = 1; sent < TELEMETRY_SLOTS; ++seq) {
        regs[0x12] = 8;
        t += 50;
        Telemetry_Service(t);
        assert(radio_completed == seq);
        assert(!Radio_Ready(t + 1));
        /* For a 23-byte default packet the datasheet gives 61.696 ms,
         * hence at least 558 ms of silence at ten percent duty. */
        if (seq == 1 && LORA_SPREADING_FACTOR == 7 && LORA_BANDWIDTH_HZ == 125000 &&
            TELEMETRY_DUTY_PERCENT == 10 && LORA_CODING_RATE == 5 && LORA_PAYLOAD_CRC)
            assert(!Radio_Ready(t + 557));
        unsigned attempts = 0;
        do {
            t += 10;
            Telemetry_Service(t);
            assert(++attempts < 100000);
        } while (packet[3] != seq);
        assert(packet[3] == seq && packet[5] > 0 && packet[5] <= TELEMETRY_BATCH);
        assert(length == 6 + 17 * packet[5]);
        for (unsigned i = 0; i < packet[5]; ++i) {
            assert(packet[6+17*i+8] == 0x42);
            for (unsigned j = 0; j < 8; ++j) assert(packet[6+17*i+9+j] == 0);
        }
        sent += packet[5];
    }
    assert(!Radio_Ready(t + 600000) && radio_faults == 2); /* stuck TxDone */
    return 0;
}
