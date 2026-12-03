#ifndef SX1278_H
#define SX1278_H
#include <stdbool.h>
#include <stdint.h>

void Radio_Init(uint32_t now);
bool Radio_Ready(uint32_t now);
bool Radio_Start(const uint8_t *payload, uint8_t length, uint32_t now);

/* Inspect in the debugger. TxDone is local completion, without a pit ACK. */
extern volatile uint32_t radio_completed, radio_faults;
#endif
