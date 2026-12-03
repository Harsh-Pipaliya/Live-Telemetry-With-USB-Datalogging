#ifndef TELEMETRY_CONFIG_H
#define TELEMETRY_CONFIG_H

/* Rebuild and flash after editing. Copy the on-air settings to the pit radio.
 * Explicit header, normal IQ and a 32 MHz module crystal are used throughout. */
#ifndef LORA_FREQUENCY_HZ
#define LORA_FREQUENCY_HZ      433920000UL
#endif
#ifndef LORA_BANDWIDTH_HZ
#define LORA_BANDWIDTH_HZ      125000UL   /* 62500, 125000, 250000 or 500000 */
#endif
#ifndef LORA_SPREADING_FACTOR
#define LORA_SPREADING_FACTOR  7          /* 7..12. Higher SF takes more airtime. */
#endif
#ifndef LORA_CODING_RATE
#define LORA_CODING_RATE       5          /* Denominator of 4/5, 4/6, 4/7 or 4/8 */
#endif
#ifndef LORA_PAYLOAD_CRC
#define LORA_PAYLOAD_CRC       1
#endif
#ifndef LORA_PREAMBLE_SYMBOLS
#define LORA_PREAMBLE_SYMBOLS  8
#endif
#ifndef LORA_SYNC_WORD
#define LORA_SYNC_WORD         0x12
#endif
#ifndef LORA_TX_DBM
#define LORA_TX_DBM            8          /* PA_BOOST normal DAC mode, 2..17 dBm */
#endif
#ifndef TELEMETRY_GAP_MS
#define TELEMETRY_GAP_MS       250U       /* Minimum silence after local TxDone */
#endif
#ifndef TELEMETRY_DUTY_PERCENT
#define TELEMETRY_DUTY_PERCENT 10         /* Maximum nominal transmit airtime, 1..100 */
#endif
#ifndef TELEMETRY_BATCH
#define TELEMETRY_BATCH        4          /* Maximum CAN records in a packet */
#endif
#ifndef TELEMETRY_SLOTS
#define TELEMETRY_SLOTS        32         /* Max distinct pending (ID, IDE, RTR) keys */
#endif

#if LORA_FREQUENCY_HZ < 410000000UL || LORA_FREQUENCY_HZ > 525000000UL
#error "Frequency outside Ra-02 module range"
#endif
#if LORA_BANDWIDTH_HZ == 62500
#define LORA_BW_CODE 6
#elif LORA_BANDWIDTH_HZ == 125000
#define LORA_BW_CODE 7
#elif LORA_BANDWIDTH_HZ == 250000
#define LORA_BW_CODE 8
#elif LORA_BANDWIDTH_HZ == 500000
#define LORA_BW_CODE 9
#else
#error "Unsupported bandwidth"
#endif
#if LORA_SPREADING_FACTOR < 7 || LORA_SPREADING_FACTOR > 12 || LORA_CODING_RATE < 5 || LORA_CODING_RATE > 8
#error "Unsupported explicit-header modem profile"
#endif
#if LORA_PREAMBLE_SYMBOLS < 6 || LORA_PREAMBLE_SYMBOLS > 4096 || LORA_SYNC_WORD > 255 || LORA_SYNC_WORD < 0
#error "Invalid preamble or sync word"
#endif
#if LORA_TX_DBM < 2 || LORA_TX_DBM > 17 || (LORA_PAYLOAD_CRC != 0 && LORA_PAYLOAD_CRC != 1)
#error "Invalid power or CRC selection"
#endif
#if TELEMETRY_DUTY_PERCENT < 1 || TELEMETRY_DUTY_PERCENT > 100 || TELEMETRY_GAP_MS > 3600000UL
#error "Invalid pacing settings"
#endif
#if TELEMETRY_BATCH < 1 || TELEMETRY_BATCH > 14 || TELEMETRY_SLOTS < TELEMETRY_BATCH || TELEMETRY_SLOTS > 128
#error "Batch must fit the SX1278 FIFO and the pending sample array"
#endif

/* Semtech requires low-data-rate optimization for symbols longer than 16 ms. */
#define LORA_LDRO (((1UL << LORA_SPREADING_FACTOR) * 1000UL) > (16UL * LORA_BANDWIDTH_HZ))
#endif
