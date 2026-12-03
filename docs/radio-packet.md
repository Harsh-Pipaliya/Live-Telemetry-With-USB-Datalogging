# Car-to-pit radio packet, version 1

One explicit-header, normal-IQ LoRa packet carries one message. Set the pit Ra-02 to the transmitter profile. Check the hardware CRC result when enabled. Decode unsigned multi-byte integers in little-endian order. Reading bytes explicitly avoids dependencies on ESP32-S3 compiler alignment.

| Byte offset | Size | Meaning |
|---|---|---|
| 0 | 2 | ASCII FB, hex 46 42 |
| 2 | 1 | Protocol version, currently 1 |
| 3 | 2 | Packet sequence, first 0 after reset, wraps after 65535 |
| 5 | 1 | Record count N, 1–14, default maximum 4 |
| 6 | 17 × N | CAN records, packed consecutively |

Each record uses the following offsets.

| Record offset | Size | Meaning |
|---|---|---|
| 0 | 4 | Uptime when the CAN interrupt received the frame, milliseconds, 10 ms resolution, unsigned wrap |
| 4 | 4 | CAN arbitration ID, 11 bits for standard or 29 for extended |
| 8 | 1 | Bit 7 IDE, bit 6 RTR, bits 5–4 zero, bits 3–0 DLC (0–8) |
| 9 | 8 | Data in CAN byte order, zero after DLC. Remote-frame payload bytes are all zero |

Validate the magic, version, count, exact length `6 + 17 × N`, ID range, reserved bits and DLC before displaying values. The optional CRC belongs to the LoRa physical layer. Sequence numbers advance when the car starts a packet. A gap may reflect RF loss or a transmitter fault. Replacing a pending sample does not consume a sequence number. Keep sample timestamps and raw bytes when saving packets for future DBC decoding.

## Known-good payload

```text
46 42 01 00 00 01  78 56 34 12  DE BC 1A 00  82  AB CD 00 00 00 00 00 00
```

The 23 bytes above encode sequence 0 with one extended data frame. Its ID is 0x1ABCDE, its timestamp is 0x12345678 ms, and its two data bytes are AB CD. The host test checks the production encoder byte for byte. [Encoder](../src/app/telemetry.c) · [Radio test](../tests/radio_test.c) · [Semtech SX1278 documentation](https://www.semtech.com/products/wireless-rf/lora-connect/sx1278)
