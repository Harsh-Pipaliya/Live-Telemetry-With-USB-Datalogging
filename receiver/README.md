# ESP32 pit station

The ESP32 receives the car's Ra-02 LoRa packets and sends each CAN record to the pit laptop over USB. The default build targets the team's classic ESP32-WROOM-32 DevKit. An ESP32-S3 build is kept as a second environment. The desktop viewer shows raw CAN data, radio signal quality and receiver status. The car sends sampled frames. Several arrivals of the same CAN ID and frame type can collapse into one radio sample before transmission. Named signals and engineering units require the team's DBC or equivalent CAN signal definitions.

## Wire the pit radio

With power off, connect an Ra-02 (SX1278) as follows. Fit a matching antenna before power-up. The firmware picks the pin set from the chip it is built for. Both sets are at the top of [main.cpp](src/main.cpp).

| Ra-02 | Classic ESP32-WROOM-32 DevKit | ESP32-S3 DevKitM-1 / DevKitC-1 |
|---|---|---|
| VCC | 3V3 | 3V3 |
| GND | GND | GND |
| SCK | GPIO18 | GPIO12 |
| MISO | GPIO19 | GPIO13 |
| MOSI | GPIO23 | GPIO11 |
| NSS | GPIO5 | GPIO10 |
| RESET | GPIO14 | GPIO9 |
| DIO0–DIO5 | Leave open. The receiver polls over SPI. | Leave open |

Do not use the S3 pin numbers on a classic ESP32. Its GPIO 6–11 connect to the module's flash and GPIO 12 sets the flash voltage at boot. Connect the laptop to the DevKit's micro-USB port. On an S3 board use the connector labeled **UART**. [Espressif board layout](https://docs.espressif.com/projects/esp-idf/en/v5.0/esp32s3/hw-reference/esp32s3/user-guide-devkitm-1.html)

## Upload and open the viewer

1. Open this folder in PlatformIO and click **Upload**, or run `pio run -t upload` from this folder. That builds the default `esp32dev` environment for the classic ESP32. For an ESP32-S3 board, run `pio run -e esp32-s3-devkitm-1 -t upload`. The upload log prints the detected chip, for example `Chip is ESP32-D0WD-V3`, and stops with an error if it does not match. Keep this folder inside the transmitter repository. Both firmwares read its [radio configuration](../include/telemetry_config.h). The defaults are 433.92 MHz, 125 kHz, SF7, 4/5 coding, eight preamble symbols, sync word 0x12, explicit header, normal IQ and payload CRC. Rebuild and upload both ends after changing the profile.
2. Close the PlatformIO serial monitor so the viewer can open the port. Run the following from a terminal in this project. The viewer uses Python 3.8+ with Tk and pySerial. On this Linux workstation the PlatformIO Python environment already includes both.

   ```sh
   ~/.platformio/penv/bin/python gui/pit_viewer.py
   ```

   With another desktop Python installation, install pySerial and launch the viewer with the same interpreter. On Linux, install the distribution's Python Tk package if the interpreter lacks Tk.

   ```sh
   python -m pip install pyserial
   python gui/pit_viewer.py
   ```

3. Choose the ESP32's COM or tty port and click **Connect**. The receiver reports its status every two seconds. **Radio ready** means the ESP32 configured the radio. Power the car transmitter and supply CAN traffic to see frames. **Radio offline** means the SPI probe or mode check failed. Check power, common ground, NSS, reset and SPI pin assignments. The receiver retries automatically.
4. The newest frames appear at the top. Each row includes the packet sequence, car uptime at CAN reception (ms), full CAN ID, standard/extended format, data/remote type, DLC, data bytes and packet RSSI/SNR. A remote frame has an empty payload even when its requested DLC is nonzero. The table retains 2,000 rows. Click **Record CSV** before a run to save every subsequent displayed frame in arrival order until recording stops.

Receiver counters start at ESP32 boot. A sequence break counts one discontinuity between valid packets. Loss, a duplicate or a car restart can each cause a break. A normal 65535-to-0 wrap preserves continuity. CRC rejects include packets missing the required payload CRC. Format rejects count packets that fail the car's version, layout or CAN field checks. [Car packet specification](../docs/radio-packet.md)

## Bench check

Send standard ID `0x143`, DLC 2 and bytes `48 0D` on the car's bench CAN bus. Expect a **Standard / Data** row with the same ID, DLC and bytes. Stop the CAN source and the last-frame age should increase while the receiver keeps reporting status. To inspect the same stream as text, disconnect the viewer and use `pio device monitor -b 115200`.

## Serial output

For normal operation, release BOOT before pressing EN. If the terminal says `waiting for download`, release BOOT and tap EN once. Select the ESP32's local USB port at 115200 baud in Bullz KYC or the serial monitor. Only one program can open it at a time.

The receiver starts at 4 MHz SPI and checks the radio version, receive mode, frequency, modem settings and sync word. A failed check prints a line such as `DIAG,SPI,4000000,reg=0x42,read=0x00,expected=0x12`. Register 0x42 identifies the chip and register 0x01 reports its mode. The receiver retries at 1 MHz, 250 kHz and 100 kHz and keeps the first working speed. These speeds affect only the local SPI connection. `STATUS,ready` confirms radio setup. Look for `RAW,ok` and `CAN` lines to verify reception from the car.

Each line is comma-separated ASCII at 115200 baud. Unknown line types are boot messages and can be skipped.

| Line | Fields | When |
|---|---|---|
| `CAN` | Packet sequence, car time (ms), CAN ID (hex), `S`/`X`, `D`/`R`, DLC, data hex, RSSI dBm, SNR dB | Each record of a valid packet |
| `STATUS` | `ready`/`offline`, packets, frames, CRC rejects, format rejects, sequence breaks | Every two seconds |
| `RAW` | `ok`, `crc`, `nocrc` or `format`, length, packet hex, RSSI dBm, SNR dB | Every completed reception, before its `CAN` lines |
| `NOISE` | Channel floor dBm, peak dBm since the last status | Every two seconds while the radio is ready |

`RAW` shows whether bytes arrive at all, including packets that fail the CRC or the packet format. `nocrc` means the packet header announced no CRC, which the car never sends. The floor skips samples taken while the modem detects a LoRa signal. A peak far above the floor with no decoded packets means RF reaches the receiver but the frequency, spreading factor, bandwidth or sync word differ from the car. `pit_viewer.py` ignores `RAW` and `NOISE`. The KYC app (`main5.py`) shows all four.

## Host tests

The native decoder test covers the transmitter's reference vector, truncated input, maximum batches, standard and extended IDs, remote frames and malformed records. The receiver test runs the real sketch against a simulated SX1278 and checks the `RAW`, `CAN`, `STATUS` and `NOISE` lines and the pin set. Run from this folder with a host C/C++ compiler.

```sh
cc -std=c11 -Iinclude src/packet.c test/host/packet_test.c -o /tmp/pit-packet-test
/tmp/pit-packet-test
cc -std=c11 -Iinclude -c src/packet.c -o /tmp/packet.o
c++ -std=c++17 -DCONFIG_IDF_TARGET_ESP32=1 -Itest/host/mock -Iinclude -I../include \
    src/main.cpp test/host/receiver_test.cpp /tmp/packet.o -o /tmp/pit-receiver-test
/tmp/pit-receiver-test
```

Leave out `-DCONFIG_IDF_TARGET_ESP32=1` to check the ESP32-S3 pin set.
