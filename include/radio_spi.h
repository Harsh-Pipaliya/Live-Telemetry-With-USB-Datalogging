#ifndef RADIO_SPI_H
#define RADIO_SPI_H
#include <stdbool.h>
#include <stdint.h>
void RadioSPI_Reset(void);
void RadioSPI_ReleaseReset(void);
bool RadioSPI_Transfer(uint8_t address, const uint8_t *out, uint8_t *in, unsigned n);
#endif
