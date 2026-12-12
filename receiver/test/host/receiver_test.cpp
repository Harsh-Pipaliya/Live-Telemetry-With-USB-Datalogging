// Runs the real receiver sketch (src/main.cpp) against a simulated SX1278.
// From this project folder, with a host C++ compiler:
//   cc -std=c11 -Iinclude -c src/packet.c -o packet.o
//   c++ -std=c++17 -DCONFIG_IDF_TARGET_ESP32=1 -Itest/host/mock -Iinclude
//       -I../include src/main.cpp test/host/receiver_test.cpp packet.o
// Omit -DCONFIG_IDF_TARGET_ESP32=1 to check the ESP32-S3 pin set instead.
#include <cassert>
#include <cstring>
#include <string>
#include "Arduino.h"
#include "SPI.h"

void setup();
void loop();

unsigned long mockMillis = 0;
MockSerial Serial;
SPIClass SPI;

namespace {
uint8_t reg[128], fifo[256], address;
bool expectAddress, selected;
uint32_t busHz;
uint32_t maxWorkingHz = 4000000;

void deliver(const uint8_t *bytes, uint8_t length, uint8_t irq, bool crcOn, int8_t snrQuarters,
             uint8_t rssi) {
    const uint8_t base = 0x40;  // Non-zero so the FIFO pointer setup is exercised.
    memcpy(fifo + base, bytes, length);
    reg[0x10] = base;
    reg[0x13] = length;
    reg[0x12] = irq;
    reg[0x1C] = crcOn ? 0x40 : 0;
    reg[0x19] = uint8_t(snrQuarters);
    reg[0x1A] = rssi;
}

std::string take() {
    std::string out = Serial.out;
    Serial.out.clear();
    return out;
}

void expect(const std::string &wanted) {
    const std::string got = take();
    if (got != wanted) {
        fprintf(stderr, "expected:\n%s\ngot:\n%s\n", wanted.c_str(), got.c_str());
        assert(false);
    }
}
}  // namespace

void digitalWrite(int pin, int level) {
    if (pin == SPI.ss) selected = level == LOW;
}

void SPIClass::beginTransaction(const SPISettings &settings) {
    expectAddress = true;
    busHz = settings.hz;
}

uint8_t SPIClass::transfer(uint8_t value) {
    assert(selected);
    if (expectAddress) {
        expectAddress = false;
        address = value;
        return 0;
    }
    const uint8_t r = address & 0x7F;
    if (address & 0x80) {
        if (r == 0x00) fifo[reg[0x0D]++] = value;
        else if (r == 0x12) reg[r] &= uint8_t(~value);  // Write one to clear.
        else reg[r] = value;
        return 0;
    }
    if (r == 0x00) return fifo[reg[0x0D]++];  // Burst read follows the FIFO pointer.
    if (r == 0x42) return busHz <= maxWorkingHz ? 0x12 : 0x00;
    return reg[r];
}

int main() {
    setup();
    const unsigned long booted = mockMillis;  // Radio reset delays happen in setup().
#if CONFIG_IDF_TARGET_ESP32
    assert(SPI.sck == 18 && SPI.miso == 19 && SPI.mosi == 23 && SPI.ss == 5);
#else
    assert(SPI.sck == 12 && SPI.miso == 13 && SPI.mosi == 11 && SPI.ss == 10);
#endif
    assert(reg[0x01] == 0x8D);  // RX continuous.
    expect("STATUS,ready,0,0,0,0,0\n");
    reg[0x18] = 0;   // No LoRa signal detected.
    reg[0x1B] = 46;  // -118 dBm channel level.

    const uint8_t golden[] = {0x46, 0x42, 1, 0, 0, 1, 0x78, 0x56, 0x34, 0x12, 0xde, 0xbc,
                              0x1a, 0, 0x82, 0xab, 0xcd, 0, 0, 0, 0, 0, 0};
    const std::string goldenHex = "46420100000178563412DEBC1A0082ABCD000000000000";
    deliver(golden, sizeof golden, 0x40, true, 40, 120);
    loop();
    assert(reg[0x12] == 0);
    expect("RAW,ok,23," + goldenHex + ",-44.00,10.00\n"
           "CAN,0,305419896,001ABCDE,X,D,2,ABCD,-44.00,10.00\n");

    deliver(golden, sizeof golden, 0x60, true, -8, 60);  // RxDone + PayloadCrcError.
    loop();
    expect("RAW,crc,23," + goldenHex + ",-106.00,-2.00\n");

    deliver(golden, sizeof golden, 0x40, false, 0, 100);  // Header says no CRC.
    loop();
    expect("RAW,nocrc,23," + goldenHex + ",-64.00,0.00\n");

    const uint8_t junk[] = {'B', 'A', 'D', '!'};
    deliver(junk, sizeof junk, 0x40, true, 0, 100);
    loop();
    expect("RAW,format,4,42414421,-64.00,0.00\n");

    uint8_t later[sizeof golden];
    memcpy(later, golden, sizeof golden);
    later[3] = 2;  // Sequence 1 is missing.
    deliver(later, sizeof later, 0x40, true, 40, 120);
    loop();
    assert(take().rfind("RAW,ok,23,", 0) == 0);

    reg[0x18] = 1;    // A LoRa signal is being received: peak only.
    reg[0x1B] = 124;  // -40 dBm.
    loop();
    reg[0x18] = 0;
    reg[0x1B] = 46;
    while (mockMillis <= booted + 2000) loop();  // First two-second status.
    expect("STATUS,ready,2,2,2,1,1\nNOISE,-118.0,-40\n");

    // After a lost RX mode, a marginal SPI link should recover on the
    // slower clock. A missing radio must never report ready at any speed.
    maxWorkingHz = 1000000;
    reg[0x01] = 0;
    mockMillis += 2000;
    loop();
    assert(busHz == 1000000 && reg[0x01] == 0x8D);
    expect("DIAG,SPI,4000000,reg=0x42,read=0x00,expected=0x12\n"
           "DIAG,SPI,1000000,ready\nSTATUS,ready,2,2,2,1,1\nNOISE,-118.0,-118\n");
    maxWorkingHz = 0;
    reg[0x01] = 0;
    mockMillis += 2000;
    loop();
    assert(take().find("STATUS,offline,2,2,2,1,1") != std::string::npos);
    maxWorkingHz = 4000000;
    mockMillis += 2000;
    loop();
    assert(busHz == 4000000);
    expect("STATUS,ready,2,2,2,1,1\n");
    return 0;
}
