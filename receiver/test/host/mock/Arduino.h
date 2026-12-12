// Minimal Arduino stand-in so src/main.cpp runs on a PC (test/host/receiver_test.cpp).
#pragma once
#include <cstdarg>
#include <cstdint>
#include <cstdio>
#include <string>

#define LOW 0
#define HIGH 1
#define OUTPUT 1
#define MSBFIRST 1
#define SPI_MODE0 0

extern unsigned long mockMillis;
inline unsigned long millis() { return mockMillis; }
inline void delay(unsigned long ms) { mockMillis += ms; }
inline void pinMode(int, int) {}
void digitalWrite(int pin, int level);

struct MockSerial {
    std::string out;
    void begin(unsigned long) {}
    void print(const char *text) { out += text; }
    void printf(const char *format, ...) {
        char buffer[1024];
        va_list args;
        va_start(args, format);
        vsnprintf(buffer, sizeof buffer, format, args);
        va_end(args);
        out += buffer;
    }
};
extern MockSerial Serial;
