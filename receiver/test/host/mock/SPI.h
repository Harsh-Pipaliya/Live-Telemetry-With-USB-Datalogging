// SPI stand-in backed by a simulated SX1278 register file (test/host/receiver_test.cpp).
#pragma once
#include <cstdint>

struct SPISettings {
    uint32_t hz;
    SPISettings(uint32_t clock, uint8_t, uint8_t) : hz(clock) {}
};

struct SPIClass {
    int sck = -1, miso = -1, mosi = -1, ss = -1;
    void begin(int s, int mi, int mo, int n) { sck = s; miso = mi; mosi = mo; ss = n; }
    void beginTransaction(const SPISettings &);
    void endTransaction() {}
    uint8_t transfer(uint8_t value);
};
extern SPIClass SPI;
