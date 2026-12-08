# Laptop radio test frames

Two USB serial frames let the team check the Ra-02 link on the bench without a CAN bus. Both use the existing wired framing: start byte `AA`, the 14-byte record, one CRC-8 byte, end byte `55`, with `AA`, `7D` and `55` escaped as `7D` followed by the byte XOR `50`. The record is a little-endian four-byte time field, one ID byte, one length byte and eight data bytes. The KYC app (`main5.py`) sends and decodes both frames.

## Laptop to car: simulated CAN frame, ID 0x50

| Record bytes | Meaning |
|---|---|
| 0–3 | CAN ID word, little-endian. Bit 31 extended, bit 30 remote, bit 29 zero, bits 28–0 the arbitration ID |
| 4 | `50` |
| 5 | DLC, 0–8 |
| 6–13 | Data in CAN byte order. Remote frames are sent with zero data |

The car puts the frame into the radio queue with the current uptime as its timestamp. The frame is never echoed to USB and never written to the SD card. A standard ID above `7FF`, a set bit 29 or a DLC above 8 increments `radio_test_rejects` and nothing is queued. Accepted frames increment `radio_test_frames`. The radio still sends only the newest sample per ID, so a fast stream of one ID is thinned to the packet rate.

## Car to laptop: radio status, ID 0x40, once per second

| Data byte | Meaning |
|---|---|
| 0–1 | `radio_completed`, local TxDone count, low 16 bits |
| 2–3 | `radio_faults`, low 16 bits |
| 4 | Modem state: 0 reset, 1 settling, 2 ready, 3 on air, 4 duty-cycle gap, 5 offline and waiting to retry |
| 5–6 | `radio_test_frames`, accepted laptop frames, low 16 bits |
| 7 | `telemetry_overflow`, saturated at 255 |

The time field is car uptime in milliseconds. A rising TxDone count proves that the Ra-02 finished transmissions. Comparing it with the packets the pit receiver decodes gives the delivery ratio. A rising fault count with no TxDone means the STM32 cannot talk to the module over SPI. Older laptop software ignores ID 0x40 unless a sensor is defined on that ID.

[Main loop](../src/app/main.c) · [Host test](../tests/radio_link_test.c) · [Radio packet](radio-packet.md)
