# Formula Bharat car transmitter

The NUCLEO-F446RE receives classic CAN at 500 kbit/s, records frames on a four-bit SDIO card, streams the existing binary format over ST-LINK USB serial, and sends sampled raw CAN over an Ra-02. The [pit receiver](receiver/README.md) defaults to the classic ESP32-WROOM-32. Sensor names, scaling and units can be added there when the team has a CAN database.

The first commit contains the supplied **copy** project. Its application had SD logging commented out. This build enables that SD driver and retains the wired record layouts. Replaced code and the reason for each change are in [the commented source notes](docs/previous-code.md).

## Bullz KYC pit dashboard

From the `kyc` folder, run `python -m pip install -r requirements.txt` and `python main5.py`. Click **Open web dashboard** for the local React dashboard. The compiled site is bundled in `dashboard/public`. Use **Preview** with both boards disconnected. To rebuild after editing web sources, run `npm ci` and `npm run build` inside `kyc/dashboard`.

For a bench test, connect the STM32 and ESP32 on their respective local ports at 115200 baud. Select **Sensor demo** and **Start demo**. The **WASD & toggles** and **Custom frame** tabs send radio-only test events. At the track, connect only the pit ESP32 to the laptop. Rates use a trailing 10-second window.

![Dashboard preview](kyc/dashboard/preview.png)

## Wiring the car

| Function | STM32 pin | Connection |
|---|---|---|
| CAN1 RX / TX | PB8 / PB9 | Existing transceiver RXD / TXD |
| USART2 TX / RX | PA2 / PA3 | ST-LINK virtual COM port, 115200 8N1 |
| SDIO D0 / D1 / D2 / D3 | PC8 / PC9 / PC10 / PC11 | Socket data lines in that order |
| SDIO CK / CMD | PC12 / PD2 | Socket clock and command |
| SD card detect | PC7 | Active-low switch, internal pull-up |
| Ra-02 SCK | PB13 | CN10 pin 30 |
| Ra-02 MISO | PB14 | CN10 pin 28 |
| Ra-02 MOSI | PB15 | CN10 pin 26 |
| Ra-02 NSS | PB12 | CN10 pin 16 |
| Ra-02 RESET | PB1 | CN10 pin 24 |
| Ra-02 VCC / GND | 3.3 V / common ground | Regulated supply with TX current headroom |
| Ra-02 DIO0–DIO5 | Unconnected | Firmware reads TxDone over SPI |

Connect a matching antenna before powering the module. Ai-Thinker specifies up to 105 mA for the module. Allow for simultaneous radio transmission and SD writes. The current firmware probes the card directly. Set SD_USE_CARD_DETECT to 1 only when the socket has a verified active-low switch on PC7. [SD configuration](include/bsp_sdio.h) · [Nucleo header pinout](https://www.st.com/resource/en/user_manual/dm00105823.pdf#page=59) · [Ra-02 specifications](https://docs.ai-thinker.com/en/Ra-02/index.html)

For a GMOD-MICROSD breakout exposing all native card signals, check the following mapping with the power off. The labels reflect the shared SD/SPI names on the card contacts. Verify continuity on the assembled board. The GLYPH SPI example leaves D1 and D2 unused and assigns CS to a GLYPH pin called RX.

| GMOD label | Four-bit SD function | NUCLEO-F446RE destination |
|---|---|---|
| SCK | CLK | PC12, CN7 pin 3 |
| MO | Bidirectional CMD | PD2, CN7 pin 4 |
| MI | DAT0 | PC8, CN10 pin 2 |
| D1 | DAT1 | PC9, CN10 pin 1 |
| D2 | DAT2 | PC10, CN7 pin 1 |
| CS | DAT3 | PC11, CN7 pin 2 |
| 3V3, GND | Power | 3.3 V and common ground |

## Build and flash

Use GNU Make and Arm GNU GCC with the included CMSIS and FatFs sources. The Makefile uses POSIX shell utilities. On Windows, use Git Bash with Arm GCC and GNU Make on PATH. If GNU Make is installed as `mingw32-make`, use that command name.

```sh
make -j4
make flash
```

The first command builds `build/bin/bzr_live_tele_f446re.bin` and its ELF. The second uses OpenOCD and ST-LINK to program and verify the connected Nucleo. To use STM32CubeProgrammer, select ST-LINK, load the binary at `0x08000000` and enable verification. Use the ELF for source debugging. [Versioned bench-build binary](https://github.com/Harsh-Pipaliya/updated-code-with-live-tele/releases)

## How a CAN frame reaches the pits

1. The CAN interrupt timestamps each frame and places it in a queue with room for 255 frames. Timestamps have 10 ms resolution. The original CAN sync frame (ID 0x000, DLC 0) still goes onto the bus every 10 ms.
2. The main loop sends each dequeued frame to the existing USB serial output and, when mounted, to the SD card. Both formats carry the low eight bits of the CAN ID. IDs such as 0x043 and 0x143 therefore have the same wired ID. Both records use the receive timestamp.
3. The radio queue stores the complete ID, frame type, DLC, timestamp and bytes. A newer sample of the same ID and type replaces its pending predecessor. Round-robin selection shares packets among pending IDs. The STM32 fills the radio FIFO over SPI2 and returns to logging while the SX1278 transmits.
4. The driver polls TxDone, enforces a gap, then starts the next packet. A missing or faulted radio is reprobed automatically. SD errors close the current segment and schedule a fresh mount with a new numbered file. SD operations are synchronous and all queues are finite. Check the counters at the intended car bus load.

A quiet CAN bus produces no radio packets. Local TxDone counts completed transmissions. The receiver will use sequence numbers to measure delivery. [Main loop](src/app/main.c) · [Packet encoder](src/app/telemetry.c) · [Radio driver](src/drivers/bsp/sx1278.c) · [SPI pins](src/drivers/bsp/radio_spi.c) · [ESP32 packet specification and test vector](docs/radio-packet.md)

## Testing the radio from the laptop

The KYC app can act as the car's CAN bus. Connect the Nucleo's ST-LINK port and the pit ESP32 to the same laptop. In `main5.py`, connect both ports and start the loopback test in the Radio Monitor. The app sends simulated frames to the Nucleo as USB ID 0x50. The Nucleo puts them only into the radio queue. They are not echoed to USB and not written to the SD card. The app then checks every record the ESP32 decodes against what it sent.

Once a second the Nucleo also reports its TxDone count, fault count, modem state and accepted test frames on USB ID 0x40. That shows from the laptop whether the Ra-02 actually completed transmissions, even when nothing reaches the pits. Real CAN traffic, logging and the radio sampling rules are unchanged. [Frame formats](docs/laptop-radio-test.md)

## Tuning for 900 m

Edit the [telemetry configuration](include/telemetry_config.h) and rebuild. The initial profile is **433.92 MHz, 125 kHz bandwidth, SF7, coding rate 4/5, payload CRC enabled, eight preamble symbols, sync word 0x12 and +8 dBm conducted output**. Use explicit headers and normal IQ at the receiver. The transmitter supports SF7–12, four bandwidths from 62.5 to 500 kHz, coding rates 4/5–4/8, power 2–17 dBm, and configurable preamble, frequency, sync word, CRC, queue size and packet capacity.

The default holds up to 32 pending keys and puts up to four records in a packet. At these settings a full 74-byte packet takes about **133 ms on air**. The 10% airtime setting and timer margin give approximately **one full packet per 1.35 seconds**, or about three samples per second across all IDs. Smaller packets have shorter airtime. The SD path operates independently of this sampling rate.

- For range, compare the default profile with SF9 while holding antenna placement, power and bandwidth steady. Log sequence gaps and sample age at successive distances through the 900 m point.
- For faster updates, try a wider bandwidth at both ends or increase the batch size. Change one setting per run. The firmware enables low-data-rate optimization when symbol time exceeds 16 ms.
- The transmitter calculates silence from packet airtime and `TELEMETRY_DUTY_PERCENT`. It also applies `TELEMETRY_GAP_MS` as a minimum. India's 2022 notification lists an operating condition of 10 mW ERP and up to 10% duty cycle in 433.05–434.79 MHz. Include antenna gain and cable loss when checking ERP, and confirm the venue's channel and operating conditions. [Department of Telecommunications notification, table row 1](https://www.eservices.dot.gov.in/sites/default/files/circular-notifications/the-use-of-low-power-radio-frequency-devices-in-the-frequency-band-433.05-to-434.79-mhz-exemption-from-license-rules-2022.pdf#page=5)

## SD operation and fault isolation

1. With logger power off, seat a FAT16/FAT32 card in the car logger. Power up. FatFs mounts drive 0, creates or enters RUNS, chooses the first unused RUN1.BIN through RUN999.BIN and syncs the new entry immediately. With no received CAN frames a healthy run file has zero bytes.
2. Feed CAN frames and check the file grows by 16 bytes for each recorded frame. Stop the CAN source, allow the receive queue to drain and at least two seconds for the one-second sync interval on a healthy card. Power down the logger including any external supply, then remove the card and inspect it in a PC card reader. The NOD_F446RE ST-LINK drive on the PC is the programmer volume. Use the actual SD card to inspect RUNS.
3. For debugging, attach ST-LINK over SWD using the matching ELF. COM6 carries binary UART telemetry. Watch log_init_stage (1 mount, 2 directory, 3 filename, 4 open, 5 initial sync, 6 ready), log_fs_result, file_name, sd_records_written and sd_flush_failures. The main loop retries a failed mount about five seconds after the prior attempt completes.
4. At stage 1 with FR_NOT_READY, inspect sd_debug. A value of 0x4 in cmd8_sta or cmd55_sta means command timeout. If acmd41_sta and ocr are both zero, check whether CMD55 received a response. A data_lines_before_cmd0 value of 0x7 means PC8–PC10 read high and PC11/DAT3 reads low. Check power and ground at the socket, continuity of CLK (PC12) and CMD (PD2), and the DAT3 pull-up and routing (PC11). Compare socket pin labels to the wiring table. Power-cycle the card after correcting the wiring. At FR_NO_FILESYSTEM with successful card identification, check the card's filesystem in a reader and use a known FAT16/FAT32 test card.

## Bench verification

1. Fit a FAT16/FAT32 card. Use a correctly terminated 500 kbit/s bench CAN bus with a second active node. Send standard ID `0x143`, DLC 2, bytes `48 0D` at 10 Hz. Account for the Nucleo's outgoing CAN sync when counting traffic.
2. Open the ST-LINK COM port with the team's binary decoder at 115200 8N1. Expect the sensor record to have ID `43`, length 2 and bytes `48 0D`. The mount-status frame has ID `20`, length 1 and value 0 on success or 1 on failure. SD errors use ID `30`.
3. Stop the source and allow at least two seconds for a healthy card to flush. Power down and inspect `runs/runN.bin`. Each 16-byte record holds a little-endian four-byte timestamp, one ID byte, one length byte, eight data bytes and two zero bytes. Compare count and contents with the injected frames. Directory timestamps use the legacy fixed date. Use record timestamps for elapsed time.
4. Repeat with the radio disconnected before power-up. USB and SD should still record the frames. Repeat with the radio and antenna connected and watch `radio_completed` increase. Actual RF delivery and the 900 m range need a second radio and track measurements.
5. In the debugger, inspect `can_queue_drops`, `can_fifo_overruns`, `serial_tx_drops`, `sd_records_written`, `sd_records_missed`, `sd_flush_failures`, `radio_faults`, `telemetry_replaced` and `telemetry_overflow`. A radio replacement counts an intentionally superseded sample. A CAN input drop affects all three outputs. SD writes count FatFs acceptance and the once-per-second sync commits buffered data. A failed write can leave an incomplete final record in its segment.

Run `python tests/run.py` with a native GCC on PATH. The tests exercise two modem profiles, the packet vector, CAN/UART queue wraparound, USB escaping and CRC, real FatFs on an in-memory FAT16 volume, the transmitter main loop with independent SD and radio outages, and the laptop radio test path. Hardware SDIO timing, vehicle load and track range require physical measurements.
