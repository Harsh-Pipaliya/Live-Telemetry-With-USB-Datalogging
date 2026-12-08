#include <stddef.h>
#include "radio_spi.h"
#include "telemetry_config.h"
#include "sx1278.h"

enum Register {
    FIFO = 0x00, OP_MODE = 0x01, FRF_MSB = 0x06, FRF_MID, FRF_LSB,
    PA_CONFIG = 0x09, FIFO_PTR = 0x0D, FIFO_TX_BASE = 0x0E, IRQ_FLAGS = 0x12,
    MODEM_1 = 0x1D, MODEM_2, PREAMBLE_MSB = 0x20, PREAMBLE_LSB, PAYLOAD_LEN,
    MODEM_3 = 0x26, SYNC_WORD = 0x39, VERSION = 0x42
};
enum { LF_SLEEP = 0x08, LORA_SLEEP = 0x88, LORA_STANDBY = 0x89,
       LORA_TX = 0x8B, TX_DONE = 0x08 };
static enum { RESET_LOW, RESET_SETTLING, IDLE, ON_AIR, GAP, OFFLINE } state;
static uint32_t since, tx_limit, last_poll, silence_ms, retry_ms;
volatile uint32_t radio_completed, radio_faults;

static bool write_reg(uint8_t address, uint8_t value)
{
    return RadioSPI_Transfer(address | 0x80, &value, NULL, 1);
}
static bool read_reg(uint8_t address, uint8_t *value)
{
    return RadioSPI_Transfer(address, NULL, value, 1);
}

void Radio_Init(uint32_t now)
{
    RadioSPI_Reset();
    state = RESET_LOW;
    since = now;
}

static bool configure(void)
{
    /* LoRa/FSK selection is only writable in sleep. FRF is in steps of
     * crystal_frequency / 2^19. Constant arithmetic happens at build time. */
    const uint32_t frf = ((uint64_t)LORA_FREQUENCY_HZ << 19) / 32000000UL;
    const uint8_t modem1 = (LORA_BW_CODE << 4) | ((LORA_CODING_RATE - 4) << 1);
    uint8_t v;
    return read_reg(VERSION, &v) && v == 0x12 &&
           write_reg(OP_MODE, LF_SLEEP) && write_reg(OP_MODE, LORA_SLEEP) &&
           write_reg(OP_MODE, LORA_STANDBY) &&
           write_reg(FRF_MSB, frf >> 16) && write_reg(FRF_MID, (uint8_t)(frf >> 8)) &&
           write_reg(FRF_LSB, (uint8_t)frf) &&
           write_reg(PA_CONFIG, 0x80 | (LORA_TX_DBM - 2)) &&
           write_reg(MODEM_1, modem1) &&
           write_reg(MODEM_2, (LORA_SPREADING_FACTOR << 4) | (LORA_PAYLOAD_CRC << 2)) &&
           write_reg(MODEM_3, 0x04 | (LORA_LDRO << 3)) &&
           write_reg(PREAMBLE_MSB, LORA_PREAMBLE_SYMBOLS >> 8) &&
           write_reg(PREAMBLE_LSB, (uint8_t)LORA_PREAMBLE_SYMBOLS) &&
           write_reg(SYNC_WORD, LORA_SYNC_WORD) && write_reg(FIFO_TX_BASE, 0) &&
           read_reg(OP_MODE, &v) && v == LORA_STANDBY &&
           read_reg(MODEM_1, &v) && v == modem1;
}

static void offline(uint32_t now)
{
    retry_ms = 5000;
    if (state == ON_AIR && tx_limit + silence_ms > retry_ms)
        retry_ms = tx_limit + silence_ms;
    ++radio_faults;
    state = OFFLINE;
    since = now;
}

bool Radio_Ready(uint32_t now)
{
    uint32_t elapsed = now - since; /* Wrap-safe for the 32-bit uptime clock. */
    uint8_t flags;
    switch (state) {
    case RESET_LOW:
        if (elapsed >= 20) {
            RadioSPI_ReleaseReset();
            state = RESET_SETTLING;
            since = now;
        }
        break;
    case RESET_SETTLING:
        if (elapsed >= 20) {
            if (configure()) state = IDLE;
            else offline(now);
        }
        break;
    case ON_AIR:
        if (now == last_poll) break;
        last_poll = now;
        if (!read_reg(IRQ_FLAGS, &flags) || flags == 0xFF) offline(now);
        else if (flags & TX_DONE) {
            if (!write_reg(IRQ_FLAGS, TX_DONE)) offline(now);
            else {
                ++radio_completed;
                state = GAP;
                since = now;
            }
        } else if (elapsed >= tx_limit) offline(now);
        break;
    case GAP:
        if (elapsed >= silence_ms) state = IDLE;
        break;
    case OFFLINE:
        if (elapsed >= retry_ms) Radio_Init(now);
        break;
    case IDLE:
        break;
    }
    return state == IDLE;
}

uint8_t Radio_State(void)
{
    return (uint8_t)state;
}

bool Radio_Start(const uint8_t *payload, uint8_t length, uint32_t now)
{
    if (state != IDLE || !length) return false;
    if (!write_reg(FIFO_PTR, 0) || !RadioSPI_Transfer(0x80 | FIFO, payload, NULL, length) ||
        !write_reg(PAYLOAD_LEN, length) || !write_reg(IRQ_FLAGS, 0xFF) ||
        !write_reg(OP_MODE, LORA_TX)) {
        offline(now);
        return false;
    }
    /* Semtech explicit-header airtime in quarter symbols. Preamble adds
     * 4.25 symbols and the payload begins with eight symbols. Round up to ms
     * for the watchdog and off-time, including an extra tick for clock granularity. */
    int numerator = 8 * length - 4 * LORA_SPREADING_FACTOR + 28 + 16 * LORA_PAYLOAD_CRC;
    unsigned denom = 4 * (LORA_SPREADING_FACTOR - 2 * LORA_LDRO);
    unsigned blocks = numerator > 0 ? ((unsigned)numerator + denom - 1) / denom : 0;
    unsigned quarters = 4 * (LORA_PREAMBLE_SYMBOLS + 8 + blocks * LORA_CODING_RATE) + 17;
    uint64_t duration = (uint64_t)quarters * (1UL << LORA_SPREADING_FACTOR) * 1000;
    uint32_t airtime_ms = (duration + 4 * LORA_BANDWIDTH_HZ - 1) / (4 * LORA_BANDWIDTH_HZ);
    tx_limit = airtime_ms + 100;
    silence_ms = (airtime_ms * (100 - TELEMETRY_DUTY_PERCENT) + TELEMETRY_DUTY_PERCENT - 1)
                 / TELEMETRY_DUTY_PERCENT + 10;
    if (silence_ms < TELEMETRY_GAP_MS) silence_ms = TELEMETRY_GAP_MS;
    since = last_poll = now;
    state = ON_AIR;
    return true;
}
