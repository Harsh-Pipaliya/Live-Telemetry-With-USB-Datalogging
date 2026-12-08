"""Run host-side checks with Python 3 and GCC from the repository root."""
import os
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
with tempfile.TemporaryDirectory() as temp:
    tmp = Path(temp)

    def run(name, sources, extra=()):
        exe = tmp / (name + (".exe" if os.name == "nt" else ""))
        subprocess.run([os.environ.get("HOST_CC", "gcc"), "-std=c11", "-Wall", "-Wextra",
                        *extra, "-Itests/mock", "-Iinclude", "-Ilib/include/fatfs",
                        *sources.split(), "-o", str(exe)], check=True)
        subprocess.run([str(exe)], check=True)
        print(f"PASS {name}", flush=True)

    radio = "tests/radio_test.c src/app/telemetry.c src/drivers/bsp/sx1278.c"
    run("radio_default", radio)
    # Exercise a slow experimental profile and low-data-rate optimization.
    run("radio_long_airtime", radio, ["-DLORA_SPREADING_FACTOR=12", "-DLORA_BANDWIDTH_HZ=62500",
                                      "-DLORA_PAYLOAD_CRC=0", "-DLORA_CODING_RATE=8"])
    run("wired_and_can", "tests/logger_test.c src/app/can_app.c src/app/serial.c "
                         "src/utilities/ring_buffer.c src/utilities/crc.c")
    run("sd_fat16", "tests/storage_test.c tests/fat16.c src/app/log.c lib/src/fatfs/ff.c")
    run("transmitter_integration", "tests/transmitter_test.c tests/fat16.c src/app/log.c "
                                   "lib/src/fatfs/ff.c src/app/telemetry.c src/drivers/bsp/sx1278.c")
    run("laptop_radio_test", "tests/radio_link_test.c src/app/telemetry.c src/drivers/bsp/sx1278.c")
