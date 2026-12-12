#include <Arduino.h>
#include <SPI.h>
#include "packet.h"
#include "telemetry_config.h"  // The car and pit share the on-air profile.

namespace {
#if CONFIG_IDF_TARGET_ESP32
// Classic ESP32-WROOM-32 DevKit, default VSPI pins. GPIO 6-11 belong to the
// module's flash and GPIO 12 sets the flash voltage at boot, so avoid them.
constexpr int PinSck = 18, PinMiso = 19, PinMosi = 23, PinNss = 5, PinReset = 14;
#else
// ESP32-S3 DevKitM-1 / DevKitC-1.
constexpr int PinSck = 12, PinMiso = 13, PinMosi = 11, PinNss = 10, PinReset = 9;
#endif
constexpr unsigned long Baud = 115200;
// SPI is local to this board. Slowing it down does not change LoRa airtime.
constexpr uint32_t SpiRates[] = {4000000, 1000000, 250000, 100000};
unsigned spiRateIndex = 0;

enum Register : uint8_t {
    Fifo = 0x00, OpMode = 0x01, FrfMsb = 0x06, FrfMid, FrfLsb,
    FifoPtr = 0x0D, RxBase = 0x0F, RxCurrent = 0x10, Irq = 0x12,
    RxLength = 0x13, ModemStat = 0x18, PacketSnr = 0x19, PacketRssi, RssiValue,
    HopChannel = 0x1C,
    Modem1 = 0x1D, Modem2, PreambleMsb = 0x20, PreambleLsb,
    Modem3 = 0x26, SyncWord = 0x39, Version = 0x42
};
constexpr uint8_t RxContinuous = 0x8D, RxDone = 0x40, CrcError = 0x20;
bool online = false;
uint32_t packets = 0, frames = 0, crcRejected = 0, formatRejected = 0, sequenceBreaks = 0;
uint16_t expectedSequence;
bool haveSequence = false;
uint32_t lastCheck;
// RF level between status lines. The floor skips samples taken while the
// modem detects a LoRa signal; the peak includes everything heard.
uint32_t floorSum = 0, floorCount = 0;
int peakLevel = -1;

void selectRegister(uint8_t address) {
    SPI.beginTransaction(SPISettings(SpiRates[spiRateIndex], MSBFIRST, SPI_MODE0));
    digitalWrite(PinNss, LOW);
    SPI.transfer(address);
}

void deselect() {
    digitalWrite(PinNss, HIGH);
    SPI.endTransaction();
}

uint8_t readRegister(Register reg) {
    selectRegister(reg);
    uint8_t result = SPI.transfer(0);
    deselect();
    return result;
}

void writeRegister(Register reg, uint8_t value) {
    selectRegister(reg | 0x80);
    SPI.transfer(value);
    deselect();
}

bool checkRegister(Register reg, uint8_t expected) {
    const uint8_t actual = readRegister(reg);
    if (actual == expected) return true;
    Serial.printf("DIAG,SPI,%lu,reg=0x%02X,read=0x%02X,expected=0x%02X\n",
                  (unsigned long)SpiRates[spiRateIndex], unsigned(reg),
                  unsigned(actual), unsigned(expected));
    return false;
}

bool configureRadio() {
    digitalWrite(PinReset, LOW);
    delay(10);
    digitalWrite(PinReset, HIGH);
    delay(20);
    if (!checkRegister(Version, 0x12)) return false;

    writeRegister(OpMode, 0x08);  // FSK sleep, LF port
    writeRegister(OpMode, 0x88);  // Switch modem in sleep.
    writeRegister(OpMode, 0x89);  // LoRa standby, reset defaults select normal IQ.
    constexpr uint32_t frf = (uint64_t(LORA_FREQUENCY_HZ) << 19) / 32000000UL;
    writeRegister(FrfMsb, uint8_t(frf >> 16));
    writeRegister(FrfMid, uint8_t(frf >> 8));
    writeRegister(FrfLsb, uint8_t(frf));
    writeRegister(Modem1, (LORA_BW_CODE << 4) | ((LORA_CODING_RATE - 4) << 1));
    writeRegister(Modem2, (LORA_SPREADING_FACTOR << 4) | (LORA_PAYLOAD_CRC << 2));
    writeRegister(Modem3, 0x04 | (LORA_LDRO << 3));
    writeRegister(PreambleMsb, LORA_PREAMBLE_SYMBOLS >> 8);
    writeRegister(PreambleLsb, uint8_t(LORA_PREAMBLE_SYMBOLS));
    writeRegister(SyncWord, LORA_SYNC_WORD);
    writeRegister(RxBase, 0);
    writeRegister(FifoPtr, 0);
    writeRegister(Irq, 0xFF);
    writeRegister(OpMode, RxContinuous);
    delay(5);  // Allow the synthesizer and RX mode to settle before readback.
    return checkRegister(OpMode, RxContinuous) &&
           checkRegister(FrfMsb, uint8_t(frf >> 16)) &&
           checkRegister(FrfMid, uint8_t(frf >> 8)) &&
           checkRegister(FrfLsb, uint8_t(frf)) &&
           checkRegister(Modem1, (LORA_BW_CODE << 4) | ((LORA_CODING_RATE - 4) << 1)) &&
           checkRegister(Modem2, (LORA_SPREADING_FACTOR << 4) | (LORA_PAYLOAD_CRC << 2)) &&
           checkRegister(SyncWord, LORA_SYNC_WORD);
}

bool startRadio() {
    // Keep the working speed on reconnect. Each attempt starts with a clean
    // radio reset so partially written registers cannot leak into the retry.
    for (; spiRateIndex < sizeof(SpiRates) / sizeof(SpiRates[0]); ++spiRateIndex) {
        if (configureRadio()) {
            if (spiRateIndex != 0)
                Serial.printf("DIAG,SPI,%lu,ready\n", (unsigned long)SpiRates[spiRateIndex]);
            return true;
        }
    }
    spiRateIndex = 0;
    return false;
}

void printFrame(uint16_t sequence, const CanRecord &frame, float rssi, float snr) {
    const char hex[] = "0123456789ABCDEF";
    char payload[17] = {};
    for (unsigned j = 0; !frame.remote && j < frame.dlc; ++j) {
        payload[2 * j] = hex[frame.data[j] >> 4];
        payload[2 * j + 1] = hex[frame.data[j] & 0x0F];
    }
    Serial.printf("CAN,%u,%lu,%0*lX,%c,%c,%u,%s,%.2f,%.2f\n",
                  unsigned(sequence), (unsigned long)frame.timestamp,
                  frame.extended ? 8 : 3, (unsigned long)frame.id,
                  frame.extended ? 'X' : 'S', frame.remote ? 'R' : 'D',
                  unsigned(frame.dlc), payload, rssi, snr);
}

// Every packet the modem completes, before any check, so the pit can see
// whether bytes arrive at all: RAW,<ok|crc|nocrc|format>,<length>,<hex>,<rssi>,<snr>
void printRaw(const char *result, const uint8_t *raw, uint8_t length, float rssi, float snr) {
    const char hex[] = "0123456789ABCDEF";
    char text[2 * 255 + 1];
    for (unsigned i = 0; i < length; ++i) {
        text[2 * i] = hex[raw[i] >> 4];
        text[2 * i + 1] = hex[raw[i] & 0x0F];
    }
    text[2 * length] = '\0';
    Serial.printf("RAW,%s,%u,", result, unsigned(length));
    Serial.print(text);
    Serial.printf(",%.2f,%.2f\n", rssi, snr);
}

void receivePacket() {
    uint8_t flags = readRegister(Irq);
    if (flags == 0xFF) { online = false; return; }
    if (!(flags & RxDone)) return;
    writeRegister(Irq, flags);

    // The FIFO and packet RSSI/SNR are valid after RxDone even with a CRC error.
    uint8_t raw[255];
    const uint8_t length = readRegister(RxLength);
    writeRegister(FifoPtr, readRegister(RxCurrent));
    selectRegister(Fifo);
    for (unsigned i = 0; i < length; ++i) raw[i] = SPI.transfer(0);
    deselect();
    const float snr = int8_t(readRegister(PacketSnr)) * 0.25f;
    const float rssi = -164 + readRegister(PacketRssi) + (snr < 0 ? snr : 0);

    if (flags & CrcError) {
        ++crcRejected;
        printRaw("crc", raw, length, rssi, snr);
        return;
    }
    if (LORA_PAYLOAD_CRC && !(readRegister(HopChannel) & 0x40)) {
        ++crcRejected;  // The car always sends a CRC, so this packet is not trusted.
        printRaw("nocrc", raw, length, rssi, snr);
        return;
    }
    Packet packet;
    if (!decodePacket(raw, length, &packet)) {
        ++formatRejected;
        printRaw("format", raw, length, rssi, snr);
        return;
    }
    printRaw("ok", raw, length, rssi, snr);
    if (haveSequence && packet.sequence != expectedSequence) ++sequenceBreaks;
    haveSequence = true;
    expectedSequence = uint16_t(packet.sequence + 1);
    ++packets;
    frames += packet.count;
    for (unsigned i = 0; i < packet.count; ++i) printFrame(packet.sequence, packet.records[i], rssi, snr);
}

void printStatus() {
    Serial.printf("STATUS,%s,%lu,%lu,%lu,%lu,%lu\n", online ? "ready" : "offline",
                  (unsigned long)packets, (unsigned long)frames, (unsigned long)crcRejected,
                  (unsigned long)formatRejected, (unsigned long)sequenceBreaks);
}

// Instantaneous RF level, LF port: dBm = -164 + RegRssiValue.
void sampleLevel() {
    const bool signal = readRegister(ModemStat) & 0x01;  // Signal detected
    const int value = readRegister(RssiValue);
    if (!signal) {
        floorSum += value;
        ++floorCount;
    }
    if (value > peakLevel) peakLevel = value;
}

// NOISE,<floor dBm>,<peak dBm>. A peak far above the floor with no decoded
// packets means RF arrives on this channel but the LoRa settings differ.
void printLevel() {
    if (peakLevel >= 0) {
        const float floorDbm = floorCount ? -164 + float(floorSum) / floorCount : -164 + peakLevel;
        Serial.printf("NOISE,%.1f,%d\n", floorDbm, -164 + peakLevel);
    }
    floorSum = floorCount = 0;
    peakLevel = -1;
}
}  // namespace

void setup() {
    Serial.begin(Baud);
    pinMode(PinNss, OUTPUT);
    digitalWrite(PinNss, HIGH);
    pinMode(PinReset, OUTPUT);
    SPI.begin(PinSck, PinMiso, PinMosi, PinNss);
    online = startRadio();
    lastCheck = millis();
    printStatus();
}

void loop() {
    if (online) receivePacket();
    if (online) sampleLevel();
    if (millis() - lastCheck >= 2000) {
        lastCheck = millis();
        if (online) online = readRegister(OpMode) == RxContinuous;
        if (!online) online = startRadio();
        printStatus();
        printLevel();
    }
    delay(1);
}
