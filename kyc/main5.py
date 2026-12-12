import csv
import webbrowser
from pit_dashboard import Dashboard
from live_telemetry import LiveTelemetry, decode_pad
import json
import math
import os
from pathlib import Path
import random
import struct
import threading
import time
import uuid
import binascii
import sys
from collections import OrderedDict, deque, namedtuple
from datetime import datetime

try:
    import serial as pyserial
    from serial.tools import list_ports as pyserial_list_ports
    PYSERIAL_AVAILABLE = True
except ImportError:
    PYSERIAL_AVAILABLE = False

import tkinter as tk
from tkinter import ttk, messagebox, filedialog, simpledialog

from matplotlib.figure import Figure
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg

from matplotlib.figure import Figure
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg, NavigationToolbar2Tk

import matplotlib as mpl
mpl.rcParams['path.simplify'] = True
mpl.rcParams['path.simplify_threshold'] = 1.0
mpl.rcParams['agg.path.chunksize'] = 10000

from openpyxl import Workbook

try:
    from PIL import Image, ImageSequence, ImageTk
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False

try:
    import cv2
    CV2_AVAILABLE = True
except ImportError:
    CV2_AVAILABLE = False

VIDEO_EXTENSIONS = (".mp4", ".avi", ".mov", ".mkv", ".webm")

# ----------------------------------------------------------------------------
# Theming
# ----------------------------------------------------------------------------
BG = "#000000"
PANEL = "#10151d"
CARD = "#1a2029"
FG = "#e7e9ee"
MUTED = "#8a90a2"
ACCENT = "#b89b5e"
GOOD = "#32a83e"
WARN = "#eab308"
BAD = "#FF0000"

HISTORY_LEN = 2000  # points kept per sensor for charting

# ----------------------------------------------------------------------------
# BIN frame format
# ----------------------------------------------------------------------------
# Each frame is a fixed 16-byte little-endian record, 14 bytes of which are
# meaningful and the last 2 are always zero (padding/reserved):
#   bytes 0-3   -> uint32   timestamp, milliseconds
#   byte  4     -> uint8    frame ID
#   byte  5     -> uint8    data length (present in the frame, not used for
#                            decoding -- see SensorSpec below)
#   bytes 6-13  -> 8 bytes  data field -- one frame can carry MULTIPLE named
#                            sensors, each occupying its own byte range
#                            within these 8 bytes (see SensorSpec)
#   bytes 14-15 -> 2 bytes  always zero
HEADER_STRUCT = struct.Struct("<IBB")      # timestamp, frame ID, data length -> 6 bytes
DATA_FIELD_SIZE = 8                        # bytes 6-13
PAD_SIZE = 2                                # bytes 14-15, always zero
FRAME_SIZE = HEADER_STRUCT.size + DATA_FIELD_SIZE + PAD_SIZE   # 16 bytes


# ----------------------------------------------------------------------------
# Live serial link (STM32 Serial_TypeDef framing -- see serial.c / crc.c)
# ----------------------------------------------------------------------------
# Wire framing: 0xAA start byte, byte-stuffed body (0x7D escape, XOR 0x50),
# 0x55 end byte. The stuffed body is the raw Serial_TypeDef struct
# (timestamp[4] + id[1] + length[1] + data[8] = 14 bytes) followed by one
# CRC8 byte computed over those 14 bytes -- Serial_Send() in serial.c always
# transmits the full 14 bytes regardless of the "length" field's value, so
# the frame size on the wire is fixed, not variable.
SERIAL_START_BYTE = 0xAA
SERIAL_ESC_BYTE = 0x7D
SERIAL_END_BYTE = 0x55
SERIAL_ESC_XOR = 0x50

SERIAL_RAW_FRAME_LEN = HEADER_STRUCT.size + DATA_FIELD_SIZE  # 14 bytes, pre-CRC
SERIAL_TOTAL_LEN = SERIAL_RAW_FRAME_LEN + 1                  # +1 CRC byte

# Special (non-CAN) Serial_TypeDef frame IDs the STM32 sends -- mirrors the
# #defines in serial.h. These carry SD-card / link status, not sensor data,
# so they're intercepted before reaching the sensor decode path.
SERIAL_SYNC_ID = 0x10
SERIAL_LOG_MOUNT_ID = 0x20
SERIAL_LOG_SYNC_ID = 0x30

# Status byte values carried in data[0] of the frames above -- mirrors log.h.
LOG_MOUNT_OK = 0
LOG_MOUNT_FAIL = 1
LOG_WRITE_OK = 0
LOG_WRITE_FAIL_RETRYABLE = 1
LOG_WRITE_FAIL_FATAL = 2

# Laptop radio test frames -- mirrors serial.h and
# updated-code-with-live-tele/docs/laptop-radio-test.md.
#   0x40 car -> laptop once a second: TxDone, faults, modem state, accepted
#        test frames and queue overflow (data bytes 0-1, 2-3, 4, 5-6, 7).
#   0x50 laptop -> car: one simulated CAN frame that the car sends ONLY over
#        the Ra-02 (no USB echo, no SD record). The 4-byte time field carries
#        the CAN ID word: bit 31 extended, bit 30 remote, bits 28-0 the ID.
SERIAL_RADIO_STATUS_ID = 0x40
SERIAL_RADIO_TEST_ID = 0x50
CAR_RADIO_STATES = {0: "Resetting", 1: "Starting", 2: "Ready", 3: "On air",
                    4: "Duty-cycle gap", 5: "OFFLINE (no SPI reply)"}

# CRC8 table copied verbatim from crc.c (crc8_table[256]) so results match
# the STM32 firmware's crc8_cal() exactly, byte-for-byte.
CRC8_TABLE = (
    0x00, 0x07, 0x0E, 0x09, 0x1C, 0x1B, 0x12, 0x15, 0x38, 0x3F, 0x36, 0x31, 0x24, 0x23, 0x2A, 0x2D,
    0x70, 0x77, 0x7E, 0x79, 0x6C, 0x6B, 0x62, 0x65, 0x48, 0x4F, 0x46, 0x41, 0x54, 0x53, 0x5A, 0x5D,
    0xE0, 0xE7, 0xEE, 0xE9, 0xFC, 0xFB, 0xF2, 0xF5, 0xD8, 0xDF, 0xD6, 0xD1, 0xC4, 0xC3, 0xCA, 0xCD,
    0x90, 0x97, 0x9E, 0x99, 0x8C, 0x8B, 0x82, 0x85, 0xA8, 0xAF, 0xA6, 0xA1, 0xB4, 0xB3, 0xBA, 0xBD,
    0xC7, 0xC0, 0xC9, 0xCE, 0xDB, 0xDC, 0xD5, 0xD2, 0xFF, 0xF8, 0xF1, 0xF6, 0xE3, 0xE4, 0xED, 0xEA,
    0xB7, 0xB0, 0xB9, 0xBE, 0xAB, 0xAC, 0xA5, 0xA2, 0x8F, 0x88, 0x81, 0x86, 0x93, 0x94, 0x9D, 0x9A,
    0x27, 0x20, 0x29, 0x2E, 0x3B, 0x3C, 0x35, 0x32, 0x1F, 0x18, 0x11, 0x16, 0x03, 0x04, 0x0D, 0x0A,
    0x57, 0x50, 0x59, 0x5E, 0x4B, 0x4C, 0x45, 0x42, 0x6F, 0x68, 0x61, 0x66, 0x73, 0x74, 0x7D, 0x7A,
    0x89, 0x8E, 0x87, 0x80, 0x95, 0x92, 0x9B, 0x9C, 0xB1, 0xB6, 0xBF, 0xB8, 0xAD, 0xAA, 0xA3, 0xA4,
    0xF9, 0xFE, 0xF7, 0xF0, 0xE5, 0xE2, 0xEB, 0xEC, 0xC1, 0xC6, 0xCF, 0xC8, 0xDD, 0xDA, 0xD3, 0xD4,
    0x69, 0x6E, 0x67, 0x60, 0x75, 0x72, 0x7B, 0x7C, 0x51, 0x56, 0x5F, 0x58, 0x4D, 0x4A, 0x43, 0x44,
    0x19, 0x1E, 0x17, 0x10, 0x05, 0x02, 0x0B, 0x0C, 0x21, 0x26, 0x2F, 0x28, 0x3D, 0x3A, 0x33, 0x34,
    0x4E, 0x49, 0x40, 0x47, 0x52, 0x55, 0x5C, 0x5B, 0x76, 0x71, 0x78, 0x7F, 0x6A, 0x6D, 0x64, 0x63,
    0x3E, 0x39, 0x30, 0x37, 0x22, 0x25, 0x2C, 0x2B, 0x06, 0x01, 0x08, 0x0F, 0x1A, 0x1D, 0x14, 0x13,
    0xAE, 0xA9, 0xA0, 0xA7, 0xB2, 0xB5, 0xBC, 0xBB, 0x96, 0x91, 0x98, 0x9F, 0x8A, 0x8D, 0x84, 0x83,
    0xDE, 0xD9, 0xD0, 0xD7, 0xC2, 0xC5, 0xCC, 0xCB, 0xE6, 0xE1, 0xE8, 0xEF, 0xFA, 0xFD, 0xF4, 0xF3,
)


def crc8_cal(data: bytes) -> int:
    """Bit-for-bit port of crc8_cal() in crc.c: remainder = table[remainder ^ byte]."""
    remainder = 0
    for b in data:
        remainder = CRC8_TABLE[remainder ^ b]
    return remainder


def encode_serial_frame(time_word, frame_id, length, data=b""):
    """Builds one wire frame exactly as Serial_Send() in serial.c does: 0xAA,
    the byte-stuffed 14-byte record plus its CRC8, 0x55. Serial_Receive() on
    the STM32 accepts this fixed-size form."""
    body = (HEADER_STRUCT.pack(time_word & 0xFFFFFFFF, frame_id & 0xFF, length & 0xFF)
            + bytes(data[:DATA_FIELD_SIZE]).ljust(DATA_FIELD_SIZE, b"\x00"))
    out = bytearray([SERIAL_START_BYTE])
    for b in body + bytes([crc8_cal(body)]):
        if b in (SERIAL_START_BYTE, SERIAL_ESC_BYTE, SERIAL_END_BYTE):
            out += bytes((SERIAL_ESC_BYTE, b ^ SERIAL_ESC_XOR))
        else:
            out.append(b)
    out.append(SERIAL_END_BYTE)
    return bytes(out)


def encode_radio_test_frame(can_id, data=b"", extended=False, remote=False, dlc=None):
    """Laptop -> car ID 0x50 frame asking the STM32 to transmit one CAN frame
    over the Ra-02. Raises ValueError for anything the firmware would reject."""
    dlc = len(data) if dlc is None else dlc
    if not 0 <= dlc <= 8 or len(data) > 8:
        raise ValueError("DLC must be 0-8")
    if not 0 <= can_id <= (0x1FFFFFFF if extended else 0x7FF):
        raise ValueError("CAN ID out of range")
    word = (int(bool(extended)) << 31) | (int(bool(remote)) << 30) | can_id
    return encode_serial_frame(word, SERIAL_RADIO_TEST_ID, dlc, b"" if remote else data)


# ----------------------------------------------------------------------------
# Pit receiver (ESP32) text lines -- see "ESP32 pit station/README.md"
# ----------------------------------------------------------------------------
PitRecord = namedtuple("PitRecord", "seq ts can_id extended remote dlc data rssi snr")
PitStatus = namedtuple("PitStatus", "ready packets frames crc_rejected format_rejected sequence_breaks")
PitRaw = namedtuple("PitRaw", "result length data rssi snr")
PitNoise = namedtuple("PitNoise", "floor peak")
RAW_RESULTS = ("ok", "crc", "nocrc", "format")


def _finite(text):
    value = float(text)
    if not math.isfinite(value):
        raise ValueError("not a finite number")
    return value


def parse_pit_line(line):
    """Parses one line printed by the pit receiver:
        CAN,<seq>,<car ms>,<id hex>,<S|X>,<D|R>,<dlc>,<data hex>,<rssi>,<snr>
        STATUS,<ready|offline>,<packets>,<frames>,<crc rej>,<format rej>,<seq breaks>
        RAW,<ok|crc|nocrc|format>,<length>,<packet hex>,<rssi>,<snr>
        NOISE,<floor dBm>,<peak dBm>
    Returns a PitRecord / PitStatus / PitRaw / PitNoise, or None for ESP32 boot
    text, partial lines and anything malformed. CAN and STATUS validation
    matches gui/pit_viewer.py."""
    fields = line.strip().split(",")
    try:
        kind = fields[0]
        if kind == "CAN" and len(fields) == 10:
            _, seq, ts, can_id, fmt, frame, dlc, payload, rssi, snr = fields
            extended = {"S": False, "X": True}[fmt]
            remote = {"D": False, "R": True}[frame]
            seq, ts, dlc, can_id = int(seq), int(ts), int(dlc), int(can_id, 16)
            data = bytes.fromhex(payload)
            if (0 <= seq <= 0xFFFF and 0 <= ts <= 0xFFFFFFFF and 0 <= dlc <= 8
                    and 0 <= can_id <= (0x1FFFFFFF if extended else 0x7FF)
                    and len(data) == (0 if remote else dlc)):
                return PitRecord(seq, ts, can_id, extended, remote, dlc, data,
                                 _finite(rssi), _finite(snr))
        elif kind == "STATUS" and len(fields) == 7 and fields[1] in ("ready", "offline"):
            counts = [int(v) for v in fields[2:]]
            if min(counts) >= 0:
                return PitStatus(fields[1] == "ready", *counts)
        elif kind == "RAW" and len(fields) == 6 and fields[1] in RAW_RESULTS:
            length, data = int(fields[2]), bytes.fromhex(fields[3])
            if length == len(data):
                return PitRaw(fields[1], length, data, _finite(fields[4]), _finite(fields[5]))
        elif kind == "NOISE" and len(fields) == 3:
            return PitNoise(_finite(fields[1]), _finite(fields[2]))
    except (ValueError, KeyError):
        pass
    return None


# ----------------------------------------------------------------------------
# Laptop loopback test content
# ----------------------------------------------------------------------------
# Every loopback tick also sends one "probe" on this extended ID. Its payload
# is [counter u32][session u16][0x5A][CRC8 of bytes 0-6], so the monitor can
# prove that the bytes crossed USB -> STM32 -> Ra-02 -> air -> ESP32 intact,
# and time how long that took. The ID is outside the team's 0x01-0x7F range.
PROBE_CAN_ID = 0x1FFFFFF0
PROBE_MARKER = 0x5A


def make_probe_payload(counter, session):
    body = struct.pack("<IHB", counter & 0xFFFFFFFF, session & 0xFFFF, PROBE_MARKER)
    return body + bytes([crc8_cal(body)])


def parse_probe_payload(data):
    """(counter, session) for an intact probe payload, otherwise None."""
    if len(data) != 8 or data[6] != PROBE_MARKER or crc8_cal(data[:7]) != data[7]:
        return None
    counter, session, _ = struct.unpack("<IHB", data[:7])
    return counter, session


def _encode_test_value(dtype, width, wave, t):
    """Raw bytes for one sensor field, from wave in [-1, 1]. Ranges stay small
    enough to read naturally after the usual multipliers (e.g. +-1 g for an
    int16 with x0.001, 0-20 bar for a uint16 with x0.01)."""
    if dtype == "str":
        return f"{int(t * 10) % (10 ** width):0{width}d}".encode("ascii")
    if dtype == "float" and width == 4:
        return struct.pack("<f", 100.0 * wave)
    if dtype == "float" and width == 8:
        return struct.pack("<d", 100.0 * wave)
    if dtype == "uint":
        top = min((1 << (8 * width)) - 1, 2000)
        return int(round((wave + 1.0) / 2.0 * top)).to_bytes(width, "little")
    amplitude = min((1 << (8 * width - 1)) - 1, 1000)  # int, and odd-width floats
    return int(round(wave * amplitude)).to_bytes(width, "little", signed=True)


def build_test_frames(sensor_defs, t):
    """One simulated CAN data frame per frame ID that has sensors defined,
    sent on the standard CAN ID equal to that frame ID. Every sensor gets its
    own slow sine wave in its byte range, so each chart shows a recognisable
    shape once the radio delivers it. Returns [(can_id, data), ...]."""
    frames = []
    for frame_id in sorted(sensor_defs):
        if not 0 <= frame_id <= 0x7FF:
            continue
        data = bytearray(DATA_FIELD_SIZE)
        dlc = 0
        for index, spec in enumerate(sensor_defs[frame_id]):
            start, end = spec.byte_start, spec.byte_end
            if not 0 <= start <= end < DATA_FIELD_SIZE:
                continue
            period = 4.0 + 1.7 * ((frame_id + index) % 5)
            wave = math.sin(2.0 * math.pi * t / period + index)
            data[start:end + 1] = _encode_test_value(spec.dtype, end - start + 1, wave, t)
            dlc = max(dlc, end + 1)
        if dlc:
            frames.append((frame_id, bytes(data[:dlc])))
    return frames


class SensorSpec:
    """Describes one named sensor packed into a byte range of a frame's
    8-byte data field. A single frame ID can have several of these (e.g.
    frame 0x12 carries Battery Voltage, Gear, ECT and Engine RPM together).

    byte_start/byte_end are 0-indexed and inclusive, within the 8-byte data
    field (so valid values are 0-7). physical_value = raw * multiplier
    (raw is a plain little-endian int for "int"/"uint", or a float32/float64
    for "float" when the range is exactly 4 or 8 bytes wide; "str" reads the
    bytes as ASCII text and ignores the multiplier).
    """

    def __init__(self, frame_id, name, dtype, multiplier, unit, byte_start, byte_end,
                 vmin=0.0, vmax=100.0):
        self.frame_id = frame_id
        self.name = name
        self.dtype = dtype              # "int" | "uint" | "float" | "str"
        self.multiplier = multiplier
        self.unit = unit
        self.byte_start = byte_start
        self.byte_end = byte_end
        self.vmin = vmin
        self.vmax = vmax

    @property
    def length(self):
        return self.byte_end - self.byte_start + 1


def decode_sensor_bytes(raw_slice, dtype, multiplier):
    """Decodes one sensor's raw byte range into a physical value.

    "int"/"uint" accept any width from 1-8 bytes (plain little-endian
    integer). "float" requires exactly 4 (float32) or 8 (float64) bytes --
    anything else falls back to a signed integer read. "str" decodes the
    bytes as ASCII text (stopping at the first NUL byte) and ignores the
    multiplier entirely.
    """
    if dtype == "str":
        text = raw_slice.split(b"\x00", 1)[0]
        return text.decode("ascii", errors="replace")

    if dtype == "float":
        if len(raw_slice) == 4:
            return struct.unpack("<f", raw_slice)[0] * multiplier
        if len(raw_slice) == 8:
            return struct.unpack("<d", raw_slice)[0] * multiplier
        # not a standard float width -- fall back to a signed int read
        return int.from_bytes(raw_slice, byteorder="little", signed=True) * multiplier

    signed = (dtype != "uint")
    return int.from_bytes(raw_slice, byteorder="little", signed=signed) * multiplier


# Subsystem grouping: the LOWER NIBBLE of the frame ID denotes which
# subsystem it belongs to (confirmed against the real capture -- every
# frame ID ending in 1 is Vehicle Dynamics, every one ending in 2 is
# Powertrain). Clusters in the left panel are grouped by this, not by raw
# frame ID, so all VD frames (0x01, 0x11, 0x21, 0x31, 0x41, 0x51, ...) land
# in one "Vehicle Dynamics" cluster and all PT frames (0x02, 0x12, ...) in
# "Powertrain". Unrecognised nibbles fall back to a generic label.
SUBSYSTEM_NIBBLES = {
    0x1: "Vehicle Dynamics",
    0x2: "Powertrain",
}


def subsystem_name(frame_id):
    nibble = frame_id & 0x0F
    return SUBSYSTEM_NIBBLES.get(nibble, f"Subsystem 0x{nibble:X}")



DEFAULT_SENSOR_DEFS = []

# Point this at either a .gif or a video file (.mp4, .avi, .mov, .mkv, .webm).
# Change the filename below to whichever asset you actually have.

def get_resource_path(relative_path):
    """ Get the absolute path to a resource, works for dev and PyInstaller """
    try:
        # PyInstaller creates a temp folder and stores path in _MEIPASS
        base_path = sys._MEIPASS
    except Exception:
        base_path = os.path.dirname(os.path.abspath(__file__))
        
    return os.path.join(base_path, relative_path)

# A one-file build unpacks its bundled defaults into a temporary directory.
# Save dashboard edits in the user's profile so they survive the next launch.
DEFAULT_SENSOR_CONFIG = Path(get_resource_path("sensors_config.json"))
if getattr(sys, "frozen", False):
    SENSOR_CONFIG = Path(os.environ.get("LOCALAPPDATA") or Path.home()) / "Bullz KYC" / "sensors_config.json"
else:
    SENSOR_CONFIG = DEFAULT_SENSOR_CONFIG

SPLASH_MEDIA_PATH = get_resource_path("loadanim.mp4")

# ----------------------------------------------------------------------------
# Splash / initialisation screen
# ----------------------------------------------------------------------------
class SplashScreen(tk.Toplevel):
    """Borderless splash window that plays a GIF or a video, with no text."""

    def __init__(self, parent, media_path=SPLASH_MEDIA_PATH, size=(640, 480)):
        super().__init__(parent)
        self.overrideredirect(True)  # no title bar / borders
        self.configure(bg=BG)

        # Store the target size so we can scale the image to fill the exact window size
        self.art_size = size 

        width, height = size
        screen_width = self.winfo_screenwidth()
        screen_height = self.winfo_screenheight()
        x = (screen_width - width) // 2
        y = (screen_height - height) // 2
        self.geometry(f"{width}x{height}+{x}+{y}")

        # subtle border so the borderless window doesn't look "floating"
        border = tk.Frame(self, bg=ACCENT)
        border.pack(fill="both", expand=True, padx=1, pady=1)
        inner = tk.Frame(border, bg=BG)
        inner.pack(fill="both", expand=True)

        self.art_area = tk.Label(inner, bg=BG)
        # Added fill="both" and removed pady to make it stretch edge-to-edge
        self.art_area.pack(fill="both", expand=True)

        # GIF playback state (frames preloaded)
        self._gif_frames = []
        self._gif_delays = []
        self._gif_index = 0

        # Video playback state (streamed on the fly)
        self._video_capture = None
        self._current_frame_img = None  # keep a reference so Tk doesn't GC it

        self._animation_job = None
        self._mode = "spinner"  # "gif" | "video" | "spinner"
        self._spinner_angle = 0

        ext = os.path.splitext(media_path)[1].lower()

        if PIL_AVAILABLE and ext == ".gif" and os.path.isfile(media_path):
            self._load_gif(media_path)
            self._mode = "gif"
        elif CV2_AVAILABLE and ext in VIDEO_EXTENSIONS and os.path.isfile(media_path):
            self._video_capture = cv2.VideoCapture(media_path)
            if self._video_capture.isOpened():
                self._mode = "video"
            else:
                self._video_capture = None

        if self._mode == "spinner":
            self._spinner_canvas = tk.Canvas(self.art_area, width=80, height=80,
                                              bg=BG, highlightthickness=0)
            self._spinner_canvas.pack(expand=True) # Center the fallback spinner

        self.is_finished = False
        self.animate()

    def _load_gif(self, gif_path):
        gif = Image.open(gif_path)
        for frame in ImageSequence.Iterator(gif):
            # Scale to self.art_size instead of hardcoded ART_SIZE
            rgba = frame.convert("RGBA").resize(self.art_size)
            self._gif_frames.append(ImageTk.PhotoImage(rgba))
            self._gif_delays.append(frame.info.get("duration", 80))

    def _next_video_frame(self):
        ok, frame = self._video_capture.read()
        if not ok:  # Reached end of clip
            self.is_finished = True
            return 100  # Freeze and wait

        frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        pil_img = Image.fromarray(frame_rgb).resize(self.art_size)
        self._current_frame_img = ImageTk.PhotoImage(pil_img)
        self.art_area.configure(image=self._current_frame_img)

        fps = self._video_capture.get(cv2.CAP_PROP_FPS) or 25
        return max(15, int(1000 / fps))

    def animate(self):
        if self._mode == "gif":
            self.art_area.configure(image=self._gif_frames[self._gif_index])
            delay = self._gif_delays[self._gif_index]
            self._gif_index += 1
            if self._gif_index >= len(self._gif_frames):
                self.is_finished = True
                self._gif_index = len(self._gif_frames) - 1  # Freeze on last frame
                
        elif self._mode == "video":
            delay = self._next_video_frame()
        else:
            delay = 100
            c = self._spinner_canvas
            c.delete("all")
            c.create_arc(6, 6, 74, 74, start=self._spinner_angle, extent=270,
                         outline=ACCENT, width=5, style="arc")
            self._spinner_angle = (self._spinner_angle + 8) % 360

        self._animation_job = self.after(delay, self.animate)
        
    def set_status(self, text):
        # We commented this out so it doesn't crash the app since status_var is removed
        pass 

    def destroy(self):
        if self._animation_job is not None:
            self.after_cancel(self._animation_job)
        if self._video_capture is not None:
            self._video_capture.release()
        super().destroy()

# ----------------------------------------------------------------------------
# Data model
# ----------------------------------------------------------------------------
LIVE_TIMEOUT_S = 2.0  # a sensor is considered "live" if it got data within this long
SERIAL_SYNC_TIMEOUT_S = 2.0  # serial link is considered "synced" if a frame arrived within this long

# Pit radio. The car sends only the newest sample per CAN ID, roughly three
# records a second at SF7, so each ID refreshes every few seconds over the air.
RADIO_LIVE_TIMEOUT_S = 8.0      # sensor dot stays green this long on radio data
RADIO_LINK_TIMEOUT_S = 5.0      # Radio Link badge turns amber after this long without a packet
CAR_STATUS_TIMEOUT_S = 3.0      # the car reports radio status once a second
RADIO_REBOOT_BACKSTEP_MS = 20000  # car time going back this far means the car restarted
LOOPBACK_RATES_HZ = (1, 2, 5, 10, 20)  # loopback test ticks per second (probe + sensor frames)


class Sensor:
    # Seconds without data before the tree dot turns red. The app raises it
    # while the dashboard is fed by the pit radio (RADIO_LIVE_TIMEOUT_S).
    live_timeout_s = LIVE_TIMEOUT_S

    def __init__(self, sensor_id, name, unit, vmin, vmax, cluster_id=None, from_bin=False,
                 frame_id=None, byte_start=None, byte_end=None, dtype="int", multiplier=1.0):
        self.id = sensor_id
        self.name = name
        self.unit = unit
        self.vmin = vmin
        self.vmax = vmax
        self.cluster_id = cluster_id
        self.from_bin = from_bin  # True if fed by BIN playback instead of the random walk

        # Decoding info: which frame ID and byte range (0-indexed, inclusive,
        # within the frame's 8-byte data field) this sensor is read from.
        self.frame_id = frame_id
        self.byte_start = byte_start
        self.byte_end = byte_end
        self.dtype = dtype
        self.multiplier = multiplier
        self.is_text = (dtype == "str")

        self.value = "" 
        # each entry: (datetime, value) -- value is str for text sensors
        self.history = deque(maxlen=HISTORY_LEN)
        self.last_update_time = 0.0

    def step(self):
        pass

    def is_live(self):
        """True (green indicator) if this sensor is BIN-sourced and actually
        received data within the last LIVE_TIMEOUT_S seconds -- i.e. its
        frame ID is genuinely showing up in the loaded file's playback right
        now, not just defined. False (red) if it's never received data, or
        playback has stalled/moved past it, or it's a non-BIN demo sensor."""
        if not self.history or self.last_update_time == 0.0:
            return False
        # Compare pure system wall-clock floats instead of mixing datetimes and floats
        return (time.time() - self.last_update_time) <= self.live_timeout_s


class Cluster:
    def __init__(self, cluster_id, name):
        self.id = cluster_id
        self.name = name


def _format_sensor_value(sensor):
    """Formats a sensor's current value for the tree view, handling both
    numeric and text-type sensors."""
    if sensor.is_text:
        return f"{sensor.value} {sensor.unit}".strip()
    try:
        return f"{sensor.value:.1f} {sensor.unit}"
    except (TypeError, ValueError):
        return f"{sensor.value} {sensor.unit}"


class DataModel:
    """Thread-safe container for sensors, clusters and vehicle stats."""

    def __init__(self):
        self.lock = threading.Lock()
        self.sensors = {}   # id -> Sensor
        self.clusters = {}  # id -> Cluster
        # "USB", "BIN File" or "Radio" (charts fed by the pit ESP32). While the
        # radio drives the charts, the STM32's USB link stays open for its
        # status frames and the loopback test but does not touch the charts.
        self.data_source = "USB"
        self.bin_file_path = None
        self.paused = False

        # Serial link sync state. The STM32 side streams live CAN frames
        # over USB/serial (see serial.c / serial.h -- Serial_TypeDef frames,
        # start/end/escape-byte framing, CRC8-checked). mark_serial_frame()
        # should be called every time a real frame is successfully decoded
        # off the wire; is_serial_synced() reports green as long as frames
        # keep arriving within SERIAL_SYNC_TIMEOUT_S. When USB isn't active
        # (or nothing has arrived yet) this stays red -- the STM32 is still
        # logging everything to the SD card in that case, it just isn't
        # reaching the plots live.
        self.last_serial_frame_time = 0.0

        # Live USB playback state (mirrors bin_playback_start_ts/_wall below,
        # but for real-time frames coming off the serial link)
        self.live_start_ts = None    # timestamp_ms of the first live frame seen
        self.live_start_wall = None  # time.time() when that first frame arrived
        self.live_last_ts_ms = None    # raw ts_ms of the last frame seen (for reset detection)
        self.live_last_elapsed = 0.0   # elapsed_seconds of the last frame seen

        # Pit radio playback state. Records arrive newest-per-ID, so car time
        # is not monotonic across IDs; the newest car time seen is tracked.
        self.radio_start_ts = None
        self.radio_max_ts = None
        self.radio_last_seq = None
        self.radio_last_elapsed = 0.0

        # BIN playback state
        self.bin_frames = []          # list of (timestamp_ms, frame_id, raw_8_bytes), sorted
        self.bin_playback_index = 0
        self.bin_playback_start_wall = None  # time.time() when playback last (re)started
        self.bin_playback_start_ts = None    # timestamp_ms of frame 0, playback reference point

        # frame_id -> list of SensorSpec (seeded from DEFAULT_SENSOR_DEFS via
        # seed_default_sensors(), extended by add_sensor_definition())
        self.sensor_defs = {}

        self.car_stats = {
            "RPM": 1000.0,
            "SPEED": 0.0,
            "GEAR": 1,
            "BATTERY": 12.6,
            "ENGINE TEMP": 70.0,
        }

    # ---- sensors -----------------------------------------------------
    def add_sensor(self, name, unit, vmin, vmax, cluster_id=None):
        sid = uuid.uuid4().hex[:8].upper()
        with self.lock:
            self.sensors[sid] = Sensor(sid, name, unit, vmin, vmax, cluster_id)
        self.save_custom_sensors()
        return sid

    def remove_sensor(self, sid):
        with self.lock:
            # 1. Pop the sensor instance out of memory
            sensor = self.sensors.pop(sid, None)
            
            # 2. If it exists and has a definition, remove it from sensor_defs
            if sensor and sensor.frame_id in self.sensor_defs:
                self.sensor_defs[sensor.frame_id] = [
                    spec for spec in self.sensor_defs[sensor.frame_id]
                    if not (spec.name == sensor.name and 
                            spec.byte_start == sensor.byte_start and 
                            spec.byte_end == sensor.byte_end)
                ]
                
                # Clean up the frame ID key entirely if no sensors are left under it
                if not self.sensor_defs[sensor.frame_id]:
                    del self.sensor_defs[sensor.frame_id]
                    
        # 3. Save the newly cleared configurations back to 'sensors_config.json'
        self.save_custom_sensors()

    # ---- clusters ------------------------------------------------------
    def add_cluster(self, name):
        cid = uuid.uuid4().hex[:6].upper()
        with self.lock:
            self.clusters[cid] = Cluster(cid, name)
        return cid

    def sensors_in_cluster(self, cid):
        with self.lock:
            return [s for s in self.sensors.values() if s.cluster_id == cid]

    def unassigned_sensors(self):
        with self.lock:
            return [s for s in self.sensors.values() if s.cluster_id is None]

    def full_sensor_history(self, sensor):
        """Decodes EVERY frame in the loaded BIN file that matches this
        sensor's frame ID / byte range, regardless of playback position or
        the HISTORY_LEN cap used for charting. This is what "export
        everything in the bin" should read from instead of sensor.history,
        which only holds the most recent HISTORY_LEN points that have been
        played back so far.

        Falls back to the live (possibly truncated) sensor.history when no
        BIN file is loaded (e.g. pure live/demo data with nothing else to
        pull from).
        """
        with self.lock:
            # A BIN file loaded earlier stays in memory after switching to USB
            # or radio; export what the charts show in that case.
            if not self.bin_frames or self.data_source != "BIN File":
                return list(sensor.history)

            base_ts = self.bin_frames[0][0]
            frame_id = sensor.frame_id
            b_start, b_end = sensor.byte_start, sensor.byte_end
            dtype, multiplier = sensor.dtype, sensor.multiplier
            frames = self.bin_frames

        # Decode outside the lock -- this can be a large file and shouldn't
        # block the background playback/sim thread while it runs.
        out = []
        for ts, fid, _dlen, raw in frames:
            if fid != frame_id:
                continue
            chunk = raw[b_start:b_end + 1]
            val = decode_sensor_bytes(chunk, dtype, multiplier)
            elapsed_seconds = (ts - base_ts) / 1000.0
            out.append((elapsed_seconds, val))
        return out

    def save_custom_sensors(self):
        # Prevent saving empty dict during boot load sequence
        if getattr(self, '_loading_config', False):
            return
        serializable_defs = {}
        for fid, specs in self.sensor_defs.items():
            serializable_defs[str(fid)] = [
                [spec.name, spec.dtype, spec.multiplier, spec.unit, spec.byte_start, spec.byte_end]
                for spec in specs
            ]
        SENSOR_CONFIG.parent.mkdir(parents=True, exist_ok=True)
        with SENSOR_CONFIG.open("w", encoding="utf-8") as f:
            json.dump(serializable_defs, f, indent=4)

    def load_custom_sensors(self):
        config = SENSOR_CONFIG if SENSOR_CONFIG.exists() else DEFAULT_SENSOR_CONFIG
        if not config.exists():
            return
        try:
            self._loading_config = True  # Block save callbacks during loops
            with config.open("r", encoding="utf-8") as f:
                saved = json.load(f)
                
            for fid_str, specs in saved.items():
                fid = int(fid_str)
                for spec in specs:
                    name, dtype, multiplier, unit, byte_start, byte_end = spec

                    # Register the decoding specification structure. This
                    # already creates (or reuses) the subsystem cluster and
                    # the Sensor instance, including BIN backfill if
                    # applicable -- no further steps needed here.
                    self.add_sensor_definition(fid, name, dtype, multiplier, unit, byte_start, byte_end)
        except Exception as e:
            print(f"Error loading persistent configuration: {e}")
        finally:
            self._loading_config = False

    # ---- serial link sync ----------------------------------------------
    def mark_serial_frame(self):
        """Call this whenever a real frame is received/decoded from the
        STM32 over USB serial. Keeps the sync indicator green."""
        self.last_serial_frame_time = time.time()

    def is_serial_synced(self):
        """Green (True) only while the STM32's USB frames are actually
        arriving (live USB mode, or alongside the pit radio); red (False) if
        we're on BIN playback, USB was just selected but nothing has come in
        yet, or the stream stalled."""
        if self.data_source == "BIN File" or self.last_serial_frame_time == 0.0:
            return False
        return (time.time() - self.last_serial_frame_time) <= SERIAL_SYNC_TIMEOUT_S

    def reset_live_playback(self):
        """Call this whenever the USB link is (re)started so elapsed-time
        history is relative to the first frame of the new session instead of
        a previous run."""
        with self.lock:
            self.live_start_ts = None
            self.live_start_wall = None
            self.live_last_ts_ms = None
            self.live_last_elapsed = 0.0
            for sensor in self.sensors.values():
                sensor.history.clear()

    def ingest_live_frame(self, ts_ms, frame_id, length, data8):
        """Applies one decoded, CRC-verified live frame from the STM32 to
        every Sensor registered against that frame ID -- same decode path
        bin_tick() uses, just driven by the serial thread instead of file
        playback. Safe to call from the serial reader's background thread.
        Only USB mode feeds the charts; with BIN playback or the pit radio in
        charge, the frame just keeps the Serial Sync badge current.
        """
        with self.lock:
            if self.data_source != "USB":
                self.last_serial_frame_time = time.time()
                return
            if self.live_start_ts is None:
                self.live_start_ts = ts_ms
                self.live_start_wall = time.time()
            elif ts_ms < self.live_last_ts_ms:
                # ts_ms (SysTick_CNT on the STM32) just went backwards --
                # the board reset/rebooted (power blip, watchdog, brief
                # physical disconnect) without the host ever reconnecting
                # the serial port, so reset_live_playback() never ran to
                # rebase the timeline. Left alone, elapsed_seconds would
                # jump back near zero while sensor.history (a deque) keeps
                # appending in arrival order -- the plot then draws a line
                # back to the old x range and forward again, which is the
                # zigzag/sawtooth pattern. Splice the new session onto the
                # end of the existing timeline instead of restarting it.
                self.live_start_ts = ts_ms - int(round(self.live_last_elapsed * 1000.0))

            elapsed_seconds = (ts_ms - self.live_start_ts) / 1000.0
            self.live_last_ts_ms = ts_ms
            self.live_last_elapsed = elapsed_seconds

            for sensor in self.sensors.values():
                if sensor.frame_id != frame_id:
                    continue
                chunk = data8[sensor.byte_start:sensor.byte_end + 1]
                value = decode_sensor_bytes(chunk, sensor.dtype, sensor.multiplier)
                sensor.value = value
                sensor.history.append((elapsed_seconds, value))
                sensor.last_update_time = time.time()

        self.mark_serial_frame()

    # ---- pit radio ------------------------------------------------------
    def set_live_source(self, source):
        """Switches the charts between "USB" and "Radio" and starts them from
        an empty timeline. Done under the lock, so a frame already being
        ingested from the other link can't leave a stray point behind."""
        with self.lock:
            self.data_source = source
            self.live_start_ts = None
            self.live_start_wall = None
            self.live_last_ts_ms = None
            self.live_last_elapsed = 0.0
            self.radio_start_ts = None
            self.radio_max_ts = None
            self.radio_last_seq = None
            self.radio_last_elapsed = 0.0
            for sensor in self.sensors.values():
                sensor.history.clear()

    def ingest_radio_record(self, seq, ts_ms, frame_id, data):
        """Applies one CAN record decoded by the pit receiver to every sensor
        on that frame ID (the low byte of the CAN ID, as in the USB and SD
        formats). Only used while data_source is "Radio"."""
        data8 = bytes(data[:DATA_FIELD_SIZE]).ljust(DATA_FIELD_SIZE, b"\x00")
        with self.lock:
            if self.data_source != "Radio":
                return
            restarted = (seq == 0 and self.radio_last_seq is not None
                         and 0 < self.radio_last_seq < 0xFF00)
            if self.radio_start_ts is None:
                self.radio_start_ts = ts_ms
                self.radio_max_ts = ts_ms
            elif restarted or ts_ms + RADIO_REBOOT_BACKSTEP_MS < self.radio_max_ts:
                # The car restarted: continue the timeline instead of jumping
                # back to zero (same idea as ingest_live_frame()).
                self.radio_start_ts = ts_ms - int(round(self.radio_last_elapsed * 1000.0))
                self.radio_max_ts = ts_ms
            self.radio_last_seq = seq
            self.radio_max_ts = max(self.radio_max_ts, ts_ms)

            # Samples are sent newest-per-ID, so one can be older than the
            # first record seen; keep it at the start instead of before it.
            elapsed_seconds = max(0.0, (ts_ms - self.radio_start_ts) / 1000.0)
            self.radio_last_elapsed = max(self.radio_last_elapsed, elapsed_seconds)

            for sensor in self.sensors.values():
                if sensor.frame_id != frame_id:
                    continue
                if sensor.history and elapsed_seconds < sensor.history[-1][0]:
                    continue  # two CAN IDs share this low byte; keep the chart in time order
                chunk = data8[sensor.byte_start:sensor.byte_end + 1]
                value = decode_sensor_bytes(chunk, sensor.dtype, sensor.multiplier)
                sensor.value = value
                sensor.history.append((elapsed_seconds, value))
                sensor.last_update_time = time.time()

    # ---- simulation tick ------------------------------------------------
    def tick(self):
        pass

    def refresh_interval(self):
        return 0.02

    # ---- sensor definitions (frame ID -> byte-range sensors) ---------
    def _get_or_create_cluster(self, cluster_by_name, name):
        cid = cluster_by_name.get(name)
        if cid is None:
            cid = uuid.uuid4().hex[:6].upper()
            self.clusters[cid] = Cluster(cid, name)
            cluster_by_name[name] = cid
        return cid

    def seed_default_sensors(self):
        """Populates the dashboard from DEFAULT_SENSOR_DEFS at startup (one
        cluster per frame ID). These run as live random-walk demo sensors
        until a matching BIN file is loaded."""
        with self.lock:
            cluster_by_name = {c.name: c.id for c in self.clusters.values()}
            for frame_id, name, dtype, mult, unit, b_start, b_end, vmin, vmax in DEFAULT_SENSOR_DEFS:
                self.sensor_defs.setdefault(frame_id, []).append(
                    SensorSpec(frame_id, name, dtype, mult, unit, b_start, b_end, vmin, vmax))
                cid = self._get_or_create_cluster(cluster_by_name, subsystem_name(frame_id))
                sid = uuid.uuid4().hex[:8].upper()
                self.sensors[sid] = Sensor(sid, name, unit, vmin, vmax, cid, from_bin=False,
                                            frame_id=frame_id, byte_start=b_start, byte_end=b_end,
                                            dtype=dtype, multiplier=mult)

    def add_sensor_definition(self, frame_id, name, dtype, multiplier, unit, byte_start, byte_end):
        """Registers a new sensor from the "+ Add Sensor" dialog: a frame ID
        plus the byte range (within that frame's 8-byte data field) to read
        it from. If a BIN file with matching frames is already loaded, the
        sensor is backfilled from the most recent matching frames already
        read (up to HISTORY_LEN, scanned from the end so this stays fast
        even on very large files) and immediately driven by BIN playback;
        otherwise it starts as a live demo sensor (random-walk over a
        generic 0-100 range) until real data with that frame ID shows up.
        """
        with self.lock:
            self.sensor_defs.setdefault(frame_id, []).append(
                SensorSpec(frame_id, name, dtype, multiplier, unit, byte_start, byte_end))
            self.save_custom_sensors()

            cluster_by_name = {c.name: c.id for c in self.clusters.values()}
            cid = self._get_or_create_cluster(cluster_by_name, subsystem_name(frame_id))

            # CHANGE IT TO THIS:
            from_bin = False
            vmin, vmax = 0.0, 100.0
            backfill = []
            recent_raw = []
            
            base_ts = self.bin_frames[0][0] if self.bin_frames else 0

            
            played_frames = self.bin_frames[:self.bin_playback_index] if self.data_source == "BIN File" else self.bin_frames

            for ts, fid, _dlen, raw_bytes in reversed(played_frames):
                if fid == frame_id:
                    recent_raw.append((ts, raw_bytes))
                    if len(recent_raw) >= HISTORY_LEN:
                        break

            if recent_raw:
                from_bin = True
                recent_raw.reverse()
                for ts, raw_bytes in recent_raw:
                    chunk = raw_bytes[byte_start:byte_end + 1]
                    val = decode_sensor_bytes(chunk, dtype, multiplier)
                    # Calculate true elapsed seconds relative to the start of the file
                    elapsed_seconds = (ts - base_ts) / 1000.0
                    backfill.append((elapsed_seconds, val))
                    
                numeric = [v for _, v in backfill if isinstance(v, (int, float))]
                if numeric:
                    vmin, vmax = min(numeric), max(numeric)
                    if vmax <= vmin:
                        vmax = vmin + 1.0

            sid = uuid.uuid4().hex[:8].upper()
            sensor = Sensor(sid, name, unit, vmin, vmax, cid, from_bin=from_bin,
                             frame_id=frame_id, byte_start=byte_start, byte_end=byte_end,
                             dtype=dtype, multiplier=multiplier)
            
            # Append using the true elapsed time instead of float(i)
            for ts_sec, val in backfill[-HISTORY_LEN:]:
                sensor.history.append((ts_sec, val))
                
            if backfill:
                sensor.value = backfill[-1][1]
                sensor.last_update_time = time.time()
            self.sensors[sid] = sensor

        return sid

    def modify_sensor_definition(self, sid, frame_id, name, dtype, multiplier, unit, byte_start, byte_end):
        with self.lock:
            sensor = self.sensors.get(sid)
            if not sensor:
                return

            # 1. Remove the old spec from the tracking dictionary
            old_fid = sensor.frame_id
            if old_fid in self.sensor_defs:
                self.sensor_defs[old_fid] = [
                    s for s in self.sensor_defs[old_fid]
                    if not (s.name == sensor.name and s.byte_start == sensor.byte_start and s.byte_end == sensor.byte_end)
                ]
                if not self.sensor_defs[old_fid]:
                    del self.sensor_defs[old_fid]

            # 2. Add the new spec
            self.sensor_defs.setdefault(frame_id, []).append(
                SensorSpec(frame_id, name, dtype, multiplier, unit, byte_start, byte_end))

            # 3. Update the existing sensor object properties
            sensor.frame_id = frame_id
            sensor.name = name
            sensor.dtype = dtype
            sensor.multiplier = multiplier
            sensor.unit = unit
            sensor.byte_start = byte_start
            sensor.byte_end = byte_end
            sensor.is_text = (dtype == "str")
            
            # Wipe history so scaling changes don't cause massive chart jumps
            sensor.history.clear()
            sensor.value = "" if sensor.is_text else 0.0

            # 4. Re-evaluate cluster (in case the frame_id / subsystem was changed)
            cluster_by_name = {c.name: c.id for c in self.clusters.values()}
            sensor.cluster_id = self._get_or_create_cluster(cluster_by_name, subsystem_name(frame_id))

            self.save_custom_sensors()

    # ---- BIN file loading -------------------------------------------------
    def load_bin_file(self, path):
        """Parses a BIN file and, for every frame ID it contains, creates
        (or re-activates) Sensor objects for every SensorSpec registered
        against that frame ID (seeded at startup from DEFAULT_SENSOR_DEFS,
        plus anything added via "+ Add Sensor"). Frame IDs with no known
        definition still get a fallback sensor, sized to that frame's real
        data-length byte (not always all 8 bytes), grouped by subsystem
        (see subsystem_name()) so nothing silently disappears.

        Returns (sensor_count, frame_count). Raises ValueError if the file
        has no complete 16-byte frames.
        """
        raw_frames = parse_bin_file(path)
        if not raw_frames:
            raise ValueError(
                f"No complete {FRAME_SIZE}-byte frames found (file size must be a "
                f"multiple of {FRAME_SIZE} bytes: 4 timestamp + 1 frame ID + 1 "
                f"data-length + 8 data + 2 zero padding).")

        # Single pass grouping frames by frame ID -- avoids rescanning the
        # (potentially multi-million-row) full frame list once per sensor.
        frames_by_id = {}
        for ts, fid, dlen, raw in raw_frames:
            frames_by_id.setdefault(fid, []).append((dlen, raw))

        with self.lock:
            for s in self.sensors.values():
                s.history.clear()
                s.value = "" if s.is_text else 0.0

            cluster_by_name = {c.name: c.id for c in self.clusters.values()}

            def find_sensor(frame_id, b_start, b_end):
                for s in self.sensors.values():
                    if (s.frame_id == frame_id and s.byte_start == b_start
                            and s.byte_end == b_end):
                        return s
                return None

            new_sensor_count = 0
            for frame_id, id_frames in frames_by_id.items():
                specs = self.sensor_defs.get(frame_id)

                if not specs:
                    continue

                for spec in specs:
                    values = [decode_sensor_bytes(raw[spec.byte_start:spec.byte_end + 1],
                                                   spec.dtype, spec.multiplier)
                              for _dlen, raw in id_frames]
                    numeric = [v for v in values if isinstance(v, (int, float))]
                    vmin, vmax = spec.vmin, spec.vmax
                    if numeric:
                        vmin, vmax = min(vmin, min(numeric)), max(vmax, max(numeric))
                    if vmax <= vmin:
                        vmax = vmin + 1.0

                    sensor = find_sensor(frame_id, spec.byte_start, spec.byte_end)
                    if sensor is None:
                        cid = self._get_or_create_cluster(cluster_by_name, subsystem_name(frame_id))
                        sid = uuid.uuid4().hex[:8].upper()
                        sensor = Sensor(sid, spec.name, spec.unit, vmin, vmax, cid, from_bin=True,
                                         frame_id=frame_id, byte_start=spec.byte_start,
                                         byte_end=spec.byte_end, dtype=spec.dtype,
                                         multiplier=spec.multiplier)
                        self.sensors[sid] = sensor
                        new_sensor_count += 1
                    else:
                        sensor.from_bin = True
                        sensor.vmin, sensor.vmax = vmin, vmax

            self.bin_frames = raw_frames  # raw (ts, frame_id, data_len, 8-byte data) tuples
            self.bin_playback_index = 0
            self.bin_playback_start_wall = None
            self.bin_playback_start_ts = None
            self.data_source = "BIN File"
            self.bin_file_path = path
            self.paused = False  # a previous file may have auto-paused at EOF

        return new_sensor_count, len(raw_frames)

    def bin_tick(self):
        """Advances BIN playback in step with real elapsed time.

        Compares wall-clock time elapsed since playback started to the
        recorded frame timestamps, so frames get applied at (roughly) the
        pace they were originally recorded at. Loops back to the start once
        the last frame has played. Each frame can drive several sensors
        (every Sensor whose frame_id matches gets its own byte range decoded
        out of that frame's data).
        """
        with self.lock:
            if self.paused or not self.bin_frames or self.data_source != "BIN File":
                return

            now = time.time()
            if self.bin_playback_start_wall is None:
                self.bin_playback_start_wall = now
                self.bin_playback_start_ts = self.bin_frames[0][0]

            elapsed_ms = (now - self.bin_playback_start_wall) * 1000.0
            target_ts = self.bin_playback_start_ts + elapsed_ms

            # Group sensors by frame ID once per call rather than scanning
            # all sensors for every single frame processed below.
            sensors_by_frame = {}
            for s in self.sensors.values():
                if s.from_bin:
                    sensors_by_frame.setdefault(s.frame_id, []).append(s)

            while (self.bin_playback_index < len(self.bin_frames)
                   and self.bin_frames[self.bin_playback_index][0] <= target_ts):
                _, frame_id, _dlen, raw_bytes = self.bin_frames[self.bin_playback_index]
                
                elapsed_seconds = (self.bin_frames[self.bin_playback_index][0] - self.bin_playback_start_ts) / 1000.0
                
                for sensor in sensors_by_frame.get(frame_id, ()):
                    chunk = raw_bytes[sensor.byte_start:sensor.byte_end + 1]
                    value = decode_sensor_bytes(chunk, sensor.dtype, sensor.multiplier)
                    sensor.value = value
                    
                    # Store the true absolute duration float instead of a datetime object
                    sensor.history.append((elapsed_seconds, value))
                    sensor.last_update_time = time.time()
                self.bin_playback_index += 1

            if self.bin_playback_index >= len(self.bin_frames):
                # reached the end of the recording -> stop advancing (freeze on
                # the last frame's values) instead of looping back to the start
                self.paused = True


_HEX_DIGITS = set(b"0123456789abcdefABCDEF")


def _looks_like_hex_text(data):
    """True if data appears to be an ASCII hex dump (2 hex chars per byte)
    rather than raw binary -- some loggers export .bin files this way."""
    if not data or len(data) % 2 != 0:
        return False
    sample = data[:8192]  # cheap check, don't scan a huge file byte-by-byte
    return all(b in _HEX_DIGITS for b in sample)


def parse_bin_file(path):
    """Parses a telemetry BIN file into a list of (timestamp_ms, frame_id, data_len, data_bytes).
    """
    with open(path, "rb") as f:
        data = f.read()

    if _looks_like_hex_text(data):
        data = binascii.unhexlify(data)

    usable = len(data) - (len(data) % FRAME_SIZE)
    frames = []
    for off in range(0, usable, FRAME_SIZE):
        ts, frame_id, data_len = HEADER_STRUCT.unpack_from(data, off)
        data_bytes = bytes(data[off + HEADER_STRUCT.size: off + HEADER_STRUCT.size + DATA_FIELD_SIZE])
        frames.append((ts, frame_id, data_len, data_bytes))

    frames.sort(key=lambda fr: fr[0])
    return frames


# ----------------------------------------------------------------------------
# Background simulation thread
# ----------------------------------------------------------------------------
class SimulatorThread(threading.Thread):
    def __init__(self, model: DataModel):
        super().__init__(daemon=True)
        self.model = model
        self._stop = threading.Event()

    def run(self):
        while not self._stop.is_set():
            self.model.tick()  # vehicle stats + any non-BIN sensors
            if self.model.data_source == "BIN File":
                self.model.bin_tick()
            time.sleep(self.model.refresh_interval())

    def stop(self):
        self._stop.set()


class SerialLinkThread(threading.Thread):
    """Reads live Serial_TypeDef frames off a real COM port and feeds them
    into the DataModel. Mirrors the byte-stuffing state machine in
    Serial_Receive() (serial.c): 0xAA start, 0x7D-escaped body (XOR 0x50),
    0x55 end, then a CRC8 check (crc8_cal() in crc.c) before trusting the
    frame.

    This reader expects the *fixed* 14-byte body Serial_Send() actually
    transmits (it always sends the full struct regardless of the length
    field). The same thread also writes the loopback test's ID 0x50 frames
    to the STM32 (send_bytes()) and hands its ID 0x40 radio status to
    on_radio_status.
    """

    def __init__(self, model: DataModel, port: str, baudrate: int = 115200,
                 on_error=None, on_sd_log=None, on_radio_status=None, on_car_frame=None):
        super().__init__(daemon=True)
        self.model = model
        self.port = port
        self.baudrate = baudrate
        self.on_error = on_error  # optional callback(str) for UI logging
        self.on_sd_log = on_sd_log  # optional callback(str, level) for SD-card log status frames
        self.on_radio_status = on_radio_status  # optional callback(ts_ms, data8) for ID 0x40
        self.on_car_frame = on_car_frame        # optional callback(frame_id, payload) for car CAN frames
        self._stop = threading.Event()
        self._ser = None
        self._write_lock = threading.Lock()

    def stop(self):
        self._stop.set()

    def is_open(self):
        ser = self._ser
        return ser is not None and ser.is_open and not self._stop.is_set()

    def send_bytes(self, data):
        """Writes already-framed bytes to the STM32 from any thread. Returns
        None on success, otherwise the error text (the caller decides how
        loudly to report it, so a stalled port doesn't flood the log)."""
        ser = self._ser
        if ser is None or not ser.is_open:
            return "port not open"
        with self._write_lock:
            try:
                ser.write(data)
                return None
            except Exception as exc:
                return str(exc) or exc.__class__.__name__

    def _report(self, msg):
        if self.on_error:
            try:
                self.on_error(msg)
            except Exception:
                pass

    def run(self):
        if not PYSERIAL_AVAILABLE:
            self._report("pyserial is not installed (pip install pyserial) -- cannot open a live COM port.")
            return

        try:
            # serial_for_url() opens a plain port name exactly like Serial()
            # does; the write timeout keeps the loopback test from hanging on
            # a stalled port.
            self._ser = pyserial.serial_for_url(self.port, baudrate=self.baudrate,
                                                timeout=0.05, write_timeout=0.5)
        except Exception as exc:
            self._report(f"Could not open {self.port} @ {self.baudrate}: {exc}")
            return

        if self.model.data_source == "USB":
            self.model.reset_live_playback()

        raw = bytearray()
        started = False
        escaped = False

        try:
            while not self._stop.is_set():
                try:
                    chunk = self._ser.read(256)
                except Exception as exc:
                    self._report(f"Serial read error on {self.port}: {exc}")
                    break

                if not chunk:
                    continue

                for byte in chunk:
                    if not started:
                        if byte == SERIAL_START_BYTE:
                            started = True
                            escaped = False
                            raw.clear()
                        continue

                    if byte == SERIAL_START_BYTE:
                        # Firmware resets mid-frame on a fresh start byte
                        # instead of treating it as an error.
                        escaped = False
                        raw.clear()
                    elif byte == SERIAL_ESC_BYTE:
                        escaped = True
                    elif byte == SERIAL_END_BYTE:
                        if len(raw) == SERIAL_TOTAL_LEN:
                            self._handle_frame(bytes(raw))
                        started = False
                        escaped = False
                        raw.clear()
                    else:
                        value = (byte ^ SERIAL_ESC_XOR) if escaped else byte
                        escaped = False
                        if len(raw) < SERIAL_TOTAL_LEN:
                            raw.append(value)
                        else:
                            # Overrun -- drop this frame and wait for the
                            # next start byte.
                            started = False
                            raw.clear()
        finally:
            try:
                if self._ser is not None:
                    self._ser.close()
            except Exception:
                pass

    def _handle_frame(self, raw: bytes):
        body = raw[:SERIAL_RAW_FRAME_LEN]
        rx_crc = raw[SERIAL_RAW_FRAME_LEN]
        if crc8_cal(body) != rx_crc:
            return  # corrupt frame, silently drop (matches firmware behaviour)

        ts_ms, frame_id, length = HEADER_STRUCT.unpack(body[:HEADER_STRUCT.size])
        data8 = body[HEADER_STRUCT.size:HEADER_STRUCT.size + DATA_FIELD_SIZE]

        if frame_id == SERIAL_LOG_MOUNT_ID:
            self._report_log_mount(data8)
        elif frame_id == SERIAL_LOG_SYNC_ID:
            self._report_log_write(data8)
        elif (frame_id == SERIAL_RADIO_STATUS_ID and length == DATA_FIELD_SIZE
              and data8[4] in CAR_RADIO_STATES and self.on_radio_status):
            try:
                self.on_radio_status(ts_ms, data8)
            except Exception:
                pass
        elif frame_id != SERIAL_SYNC_ID and self.on_car_frame and length <= DATA_FIELD_SIZE:
            try:
                self.on_car_frame(frame_id, bytes(data8[:length]))
            except Exception:
                pass

        self.model.ingest_live_frame(ts_ms, frame_id, length, data8)

    def _report_log_mount(self, data8):
        status = data8[0]
        if status == LOG_MOUNT_OK:
            self._report_sd_log("SD card mounted OK.", "INFO")
        else:
            self._report_sd_log("SD card mount FAILED.", "ERROR")

    def _report_log_write(self, data8):
        # Successful writes are intentionally not logged here to avoid
        # spamming the Logs tab on every CAN frame -- only failures matter.
        status = data8[0]
        if status == LOG_WRITE_FAIL_RETRYABLE:
            self._report_sd_log("SD card write failed (retryable).", "WARN")
        elif status == LOG_WRITE_FAIL_FATAL:
            self._report_sd_log("SD card write failed (FATAL).", "ERROR")

    def _report_sd_log(self, msg, level):
        if self.on_sd_log:
            try:
                self.on_sd_log(msg, level)
            except Exception:
                pass


# ----------------------------------------------------------------------------
# Pit radio: link statistics, receiver thread and laptop loopback test
# ----------------------------------------------------------------------------
def _age(now, wall):
    return (now - wall) if wall else None


def _mean(values):
    return sum(values) / len(values) if values else None


def _median(values):
    ordered = sorted(values)
    return ordered[len(ordered) // 2] if ordered else None


def _intervals(times):
    times = list(times)
    return [b - a for a, b in zip(times, times[1:]) if b > a]


class RadioMonitor:
    """Thread-safe counters behind the Radio Link badge and the Radio Monitor
    window. Fed by RadioLinkThread (pit ESP32 lines), SerialLinkThread (the
    car's ID 0x40 radio status) and RadioLoopbackThread (test frames sent)."""

    MAX_ROWS = 300       # received-record rows kept for the monitor table
    MAX_LOG = 400        # pit receiver log lines kept for the monitor
    MAX_EXPORT = 50000   # records kept for "Export CSV"

    def __init__(self):
        self.lock = threading.RLock()
        self._event_no = 0
        self.rows = deque(maxlen=self.MAX_ROWS)      # (no, row)
        self.log = deque(maxlen=self.MAX_LOG)        # (no, tag, text)
        self.records = deque(maxlen=self.MAX_EXPORT)
        self.sent_payloads = {}  # (can_id, extended) -> recent payloads sent by the test
        self.usb_connected = False
        self.usb_opened_wall = 0.0
        self.pit_connected = False
        self.pit_port = ""
        self.pit_opened_wall = 0.0
        self.session = random.randrange(1, 0x10000)
        self.test_running = False
        self.rate_hz = 5
        self.include_sensors = True
        self._reset_pit()
        self._reset_car()
        self._reset_test()

    # ---- state resets (call with the lock held) -------------------------
    def _reset_pit(self):
        self.rx_window = deque(maxlen=4096)
        self.last_received = None
        self.last_pad = None
        self.last_line_wall = 0.0
        self.last_packet_wall = 0.0
        self.packets = 0
        self.records_rx = 0
        self.lost = 0
        self.last_seq = None
        self.rssi = self.snr = None
        self.signal = deque(maxlen=50)          # (rssi, snr) of recent packets
        self.packet_times = deque(maxlen=20)    # wall time of recent packets
        self.key_seen = {}                      # (can_id, extended) -> wall time last received
        self.raw_counts = dict.fromkeys(RAW_RESULTS, 0)
        self.raw_events = deque(maxlen=400)     # (wall, result)
        self.saw_raw = False
        self.pit_status = None
        self.pit_status_wall = 0.0
        self.noise = None
        self.noise_wall = 0.0
        self.base_packets = 0
        self.base_done = getattr(self, "car_done_total", 0)
        self.packets_at_status = 0              # pit packets when the last car report arrived

    def _reset_car(self):
        self.car_ids = {}                       # wired ID (low byte) -> wall time of the car's last real frame
        self.car_id_clash = False               # a real CAN frame used a simulated sensor's ID
        self.car = None
        self.car_wall = 0.0
        self._car_prev = None                   # (ts, done, faults, tests) as last reported
        self.car_done_total = 0
        self.car_faults_total = 0
        self.car_tests_total = 0
        self.car_hist = deque(maxlen=120)       # (wall, done_total, faults_total)
        self.done_times = deque(maxlen=12)      # wall time of reports where TxDone rose
        self.last_fault_wall = 0.0              # wall time of the last report where faults rose
        self.base_done = 0
        self.base_packets = getattr(self, "packets", 0)
        self.base_tests = 0

    def _reset_test(self):
        self.test_started_wall = 0.0
        self.sent_frames = 0
        self.sent_at_status = 0                 # test frames sent when the last car report arrived
        self.sent_probes = 0
        self.send_errors = 0
        self.last_send_error = ""
        self.probe_sent = OrderedDict()         # counter -> wall time sent
        self.verified = 0
        self.mismatched = 0
        self.other = 0
        self.probes_rx = 0
        self.probes_bad = 0
        self.latency = deque(maxlen=200)
        self.base_tests = self.car_tests_total if hasattr(self, "car_tests_total") else 0

    def _mark_delivery_baseline(self):
        self.base_packets = self.packets_at_status = self.packets
        self.base_done = self.car_done_total

    def _next_no(self):
        self._event_no += 1
        return self._event_no

    def _add_log(self, tag, text, now=None):
        stamp = datetime.fromtimestamp(time.time() if now is None else now).strftime("%H:%M:%S")
        self.log.append((self._next_no(), tag, f"[{stamp}] {text}"))

    # ---- connections (UI thread) ----------------------------------------
    def pit_opened(self, port):
        with self.lock:
            self._reset_pit()
            self.pit_connected = True
            self.pit_port = port
            self.pit_opened_wall = time.time()
            self._mark_delivery_baseline()
            self._add_log("info", f"Listening to the pit receiver on {port}.")

    def pit_closed(self):
        with self.lock:
            if self.pit_connected:
                self._add_log("warn", "Pit receiver disconnected.")
            self.pit_connected = False

    def usb_opened(self):
        with self.lock:
            self._reset_car()
            self.usb_connected = True
            self.usb_opened_wall = time.time()

    CAR_ID_KEEP_S = 30.0  # longer than the slowest profile's queue wait + airtime

    def on_car_frame(self, frame_id, payload, now=None):
        """A real CAN frame the car also sent over USB (serial thread). If the
        car's own bus uses a simulated sensor's ID, records on that ID can't be
        checked against the test (the radio sends whichever came last), so
        they count as car traffic. The probe ID never clashes and the LoRa CRC
        still catches corruption."""
        self.car_ids[frame_id] = time.time() if now is None else now

    def usb_closed(self):
        with self.lock:
            self.usb_connected = False

    def start_test(self, rate_hz, include_sensors):
        with self.lock:
            self._reset_test()
            self.session = random.randrange(1, 0x10000)
            self.test_running = True
            self.rate_hz = rate_hz
            self.include_sensors = include_sensors
            self.test_started_wall = time.time()
            self._mark_delivery_baseline()
            self._add_log("info", f"Loopback test started at {rate_hz} Hz (session {self.session:04X}).")

    def stop_test(self):
        with self.lock:
            if self.test_running:
                self._add_log("info", "Loopback test stopped.")
            self.test_running = False

    def reset_counters(self):
        """Zeroes the counters shown in the monitor, keeping connections."""
        with self.lock:
            status, status_wall = self.pit_status, self.pit_status_wall
            noise, noise_wall = self.noise, self.noise_wall
            last_seq, line_wall = self.last_seq, self.last_line_wall
            self._reset_pit()
            self.pit_status, self.pit_status_wall = status, status_wall
            self.noise, self.noise_wall = noise, noise_wall
            self.last_seq, self.last_line_wall = last_seq, line_wall
            running, started = self.test_running, self.test_started_wall
            self._reset_test()
            self.test_running, self.test_started_wall = running, started
            self.car_hist.clear()
            self._mark_delivery_baseline()
            self.rows.clear()
            self.records.clear()
            self._add_log("info", "Counters reset.")

    # ---- car side (SerialLinkThread) -------------------------------------
    def on_car_status(self, ts_ms, data8, now=None):
        now = time.time() if now is None else now
        done = data8[0] | (data8[1] << 8)
        faults = data8[2] | (data8[3] << 8)
        state, overflow = data8[4], data8[7]
        tests = data8[5] | (data8[6] << 8)
        with self.lock:
            prev = self._car_prev
            if prev is None or ts_ms < prev[0]:
                if prev is not None:
                    self._add_log("warn", "The car restarted (its uptime went back).", now)
                self._mark_delivery_baseline()
            else:
                done_delta = (done - prev[1]) & 0xFFFF
                fault_delta = (faults - prev[2]) & 0xFFFF
                self.car_done_total += done_delta
                self.car_faults_total += fault_delta
                self.car_tests_total += (tests - prev[3]) & 0xFFFF
                if done_delta:
                    self.done_times.append(now)
                if fault_delta:
                    self.last_fault_wall = now
            self._car_prev = (ts_ms, done, faults, tests)
            # The car counts up to a second before this report arrives. Compare
            # it with the laptop-side counts at this same moment, not later ones.
            self.packets_at_status = self.packets
            self.sent_at_status = self.sent_frames
            old_state = self.car["state"] if self.car else None
            self.car = dict(state=state, overflow=overflow, uptime_ms=ts_ms,
                            done=done, faults=faults, tests=tests)
            self.car_wall = now
            self.car_hist.append((now, self.car_done_total, self.car_faults_total))
            if state != old_state and (state == 5 or old_state == 5 or old_state is None):
                self._add_log("bad" if state == 5 else "info",
                              f"Car radio: {CAR_RADIO_STATES.get(state, state)}.", now)

    # ---- pit side (RadioLinkThread) --------------------------------------
    def on_pit_record(self, rec, now=None):
        """Counts one CAN record from the pit receiver and checks it against
        what the loopback test sent. Returns True if it should drive the
        dashboard charts (data frames other than the probe)."""
        now = time.time() if now is None else now
        probe = rec.extended and rec.can_id == PROBE_CAN_ID and not rec.remote
        with self.lock:
            self.last_line_wall = now
            first_record = rec.seq != self.last_seq or now - self.last_packet_wall > 0.5
            if first_record:
                self._count_packet(rec, now)
            # Each LoRa packet may contain several CAN records. Count its
            # sequence just once but include every actual CAN payload byte.
            self.rx_window.append((now, first_record, len(rec.data), 0))
            self.records_rx += 1
            self.last_received = (now, rec)
            pad = decode_pad(rec)
            if pad:
                self.last_pad = (now, pad)
            self.key_seen[(rec.can_id, rec.extended)] = now
            check = self._check_record(rec, now, probe)
            ident = f"0x{rec.can_id:08X}" if rec.extended else f"0x{rec.can_id:03X}"
            kind = ("Ext" if rec.extended else "Std") + (" RTR" if rec.remote else "")
            row = (datetime.fromtimestamp(now).strftime("%H:%M:%S.%f")[:-3], rec.seq, rec.ts,
                   ident, kind, rec.dlc, rec.data.hex(" ").upper(),
                   f"{rec.rssi:.1f}", f"{rec.snr:.2f}", check)
            self.rows.append((self._next_no(), row))
            self.records.append(row)
        return not rec.remote and not probe and not pad

    def _count_packet(self, rec, now):
        if self.last_seq is not None:
            gap = (rec.seq - self.last_seq - 1) & 0xFFFF
            if gap >= 1000:
                self._add_log("warn", "Packet numbering restarted (the car rebooted).", now)
            elif gap:
                self.lost += gap
                self._add_log("warn", f"{gap} packet(s) missed before packet {rec.seq}.", now)
        self.last_seq = rec.seq
        self.packets += 1
        self.last_packet_wall = now
        self.packet_times.append(now)
        self.rssi, self.snr = rec.rssi, rec.snr
        self.signal.append((rec.rssi, rec.snr))

    def _check_record(self, rec, now, probe):
        if probe:
            parsed = parse_probe_payload(rec.data)
            if parsed is None:
                self.probes_bad += 1
                return "PROBE CORRUPTED"
            counter, session = parsed
            if session != self.session:
                return "probe from an earlier test"
            self.probes_rx += 1
            sent = self.probe_sent.get(counter)
            if sent is None:
                return "probe OK"
            self.latency.append(now - sent)
            return f"probe OK, {(now - sent) * 1000:.0f} ms"
        sent = self.sent_payloads.get((rec.can_id, rec.extended))
        if sent is None or rec.remote:
            self.other += 1
            return "car CAN (not a test frame)"
        if rec.data in sent:
            self.verified += 1
            return "test data OK"
        if now - self.car_ids.get(rec.can_id & 0xFF, -1e9) <= self.CAR_ID_KEEP_S:
            self.other += 1
            if not self.car_id_clash:
                self.car_id_clash = True
                self._add_log("warn", "The car's real CAN bus uses the same IDs as the simulated sensors, "
                                      "so the charts mix both. Untick 'Sensor waveforms' to see only real data.", now)
            return "car CAN (same ID as a test frame)"
        self.mismatched += 1
        return "TEST DATA MISMATCH"

    def on_pit_raw(self, raw, now=None):
        now = time.time() if now is None else now
        with self.lock:
            self.last_line_wall = now
            self.saw_raw = True
            self.raw_counts[raw.result] += 1
            if raw.result == "ok":
                self.rx_window.append((now, 0, 0, raw.length))
            self.raw_events.append((now, raw.result))
            tag = {"ok": "ok", "format": "warn"}.get(raw.result, "bad")
            self._add_log(tag, f"RAW {raw.result:<6} {raw.length:3d} B  RSSI {raw.rssi:7.1f} dBm  "
                               f"SNR {raw.snr:6.2f} dB  {raw.data.hex(' ').upper()}", now)

    def on_pit_status(self, status, now=None):
        now = time.time() if now is None else now
        with self.lock:
            self.last_line_wall = now
            if self.pit_status is None or self.pit_status.ready != status.ready:
                if status.ready:
                    self._add_log("ok", "Pit receiver radio ready.", now)
                else:
                    self._add_log("bad", "Pit receiver radio OFFLINE: its Ra-02 does not answer over SPI.", now)
            self.pit_status = status
            self.pit_status_wall = now

    def on_pit_noise(self, noise, now=None):
        now = time.time() if now is None else now
        with self.lock:
            self.last_line_wall = now
            self.noise = noise
            self.noise_wall = now

    def on_pit_text(self, text, now=None):
        now = time.time() if now is None else now
        with self.lock:
            self.last_line_wall = now
            self._add_log("muted", f"ESP32: {text[:200]}", now)

    # ---- loopback test (RadioLoopbackThread) -------------------------------
    def on_test_sent(self, frames, probe_counter, now=None):
        now = time.time() if now is None else now
        with self.lock:
            self.sent_frames += len(frames)
            # Manual frames share the USB path, but carry no latency probe.
            if probe_counter is not None:
                self.sent_probes += 1
                self.probe_sent[probe_counter] = now
            while len(self.probe_sent) > 4096:
                self.probe_sent.popitem(last=False)
            for can_id, data, extended in frames:
                if not (extended and can_id == PROBE_CAN_ID):
                    self.sent_payloads.setdefault((can_id, extended), deque(maxlen=256)).append(data)

    def on_test_error(self, text, now=None):
        with self.lock:
            self.send_errors += 1
            if text != self.last_send_error:
                self._add_log("bad", f"Could not send test frames to the car: {text}", now)
            self.last_send_error = text

    # ---- readers (UI thread) ---------------------------------------------
    def new_events(self, last_row, last_log):
        with self.lock:
            rows = [(n, row) for n, row in self.rows if n > last_row]
            logs = [(n, tag, text) for n, tag, text in self.log if n > last_log]
        return rows, logs

    def export_records(self):
        with self.lock:
            return list(self.records)

    def snapshot(self, now=None):
        now = time.time() if now is None else now
        with self.lock:
            signal = list(self.signal)
            latency = list(self.latency)
            recent_raw = {}
            for wall, result in self.raw_events:
                if now - wall <= 10.0:
                    recent_raw[result] = recent_raw.get(result, 0) + 1
            minute = [h for h in self.car_hist if now - h[0] <= 60.5]
            pit_interval = _median(_intervals(self.packet_times))
            tx_interval = _median(_intervals(self.done_times))
            keys_recent = sum(1 for wall in self.key_seen.values() if now - wall <= 60.0)
            s = dict(
                now=now,
                usb_connected=self.usb_connected,
                usb_age=_age(now, self.usb_opened_wall) if self.usb_connected else None,
                pit_connected=self.pit_connected,
                pit_port=self.pit_port,
                pit_open_age=_age(now, self.pit_opened_wall) if self.pit_connected else None,
                line_age=_age(now, self.last_line_wall),
                packet_age=_age(now, self.last_packet_wall),
                last_received=self.last_received, last_pad=self.last_pad,
                packets=self.packets, records=self.records_rx, lost=self.lost,
                rssi=self.rssi, snr=self.snr,
                rssi_avg=_mean([r for r, _ in signal]), snr_avg=_mean([q for _, q in signal]),
                raw_counts=dict(self.raw_counts), raw_recent=recent_raw, saw_raw=self.saw_raw,
                pit_status=self.pit_status, pit_status_age=_age(now, self.pit_status_wall),
                noise=self.noise, noise_age=_age(now, self.noise_wall),
                car=dict(self.car) if self.car else None, car_age=_age(now, self.car_wall),
                car_done=self.car_done_total, car_faults=self.car_faults_total,
                car_tests=self.car_tests_total,
                done_age=_age(now, self.done_times[-1]) if self.done_times else None,
                fault_age=_age(now, self.last_fault_wall),
                tx_interval=tx_interval,
                pit_interval=pit_interval,
                keys_recent=keys_recent,
                tx_per_min=(60.0 * (minute[-1][1] - minute[0][1]) / (minute[-1][0] - minute[0][0])
                            if len(minute) > 1 and minute[-1][0] > minute[0][0] else None),
                packets_since=self.packets_at_status - self.base_packets,
                done_since=self.car_done_total - self.base_done,
                test_running=self.test_running,
                test_age=_age(now, self.test_started_wall) if self.test_running else None,
                rate_hz=self.rate_hz, include_sensors=self.include_sensors, session=self.session,
                sent_frames=self.sent_frames, sent_at_status=self.sent_at_status,
                sent_probes=self.sent_probes,
                send_errors=self.send_errors,
                accepted=self.car_tests_total - self.base_tests,
                verified=self.verified, mismatched=self.mismatched, other=self.other,
                probes_rx=self.probes_rx, probes_bad=self.probes_bad,
                latency_last=latency[-1] if latency else None,
                latency_avg=_mean(latency),
                latency_min=min(latency) if latency else None,
                latency_max=max(latency) if latency else None,
            )
        # Windows scale with the measured packet spacing, so slow profiles
        # (SF9-SF12, several seconds per packet) don't raise false alarms.
        s["link_timeout"] = max(RADIO_LINK_TIMEOUT_S, 2.5 * (pit_interval or 0.0))
        s["car_window"] = max(10.0, 3.0 * (tx_interval or 0.0))
        s["sensor_timeout"] = max(RADIO_LIVE_TIMEOUT_S,
                                  2.5 * (pit_interval or 0.0) * max(1.0, keys_recent / 4.0))
        heard = s["packets"] + s["lost"]
        s["loss"] = (s["lost"] / heard) if heard else None
        car_fresh = s["car"] is not None and s["car_age"] is not None and s["car_age"] <= CAR_STATUS_TIMEOUT_S
        s["delivery"] = (min(1.0, s["packets_since"] / s["done_since"])
                         if s["pit_connected"] and car_fresh and s["done_since"] >= 3 else None)
        s.setdefault("usb_frames", False)
        return s


ST_LINK_VID = 0x0483  # STMicroelectronics: the Nucleo's ST-LINK virtual COM port
USB_UART_HINTS = ("CP210", "CH340", "CH341", "CH343", "CH9102", "SILICON LABS", "WCH",
                  "FTDI", "FT232", "USB-SERIAL", "USB SERIAL", "USB-TO-UART", "UART")


def list_serial_ports():
    if not PYSERIAL_AVAILABLE:
        return []
    try:
        return list(pyserial_list_ports.comports())
    except Exception:
        return []


def _port_text(port):
    return " ".join(str(x) for x in (port.description, port.manufacturer, port.product, port.hwid)
                    if x).upper()


def is_st_link_port(port):
    text = _port_text(port)
    return port.vid == ST_LINK_VID or "STLINK" in text or "ST-LINK" in text


def pick_pit_port(ports, exclude=""):
    """The pit ESP32's port: a USB-UART bridge that isn't the ST-LINK."""
    candidates = [p for p in ports if p.device != exclude and not is_st_link_port(p)
                  and "BLUETOOTH" not in _port_text(p)]
    for p in candidates:
        if any(hint in _port_text(p) for hint in USB_UART_HINTS):
            return p.device
    return candidates[0].device if candidates else ""


def radio_link_level(s):
    """Badge colour: "good" while packets arrive, "warn" when the pit receiver
    is connected but quiet, "bad" when it isn't connected."""
    if s["pit_connected"] and s["packet_age"] is not None and s["packet_age"] <= s["link_timeout"]:
        return "good"
    return "warn" if s["pit_connected"] else "bad"


def diagnose_radio_link(s):
    """Plain-language verdict for the Radio Monitor from a RadioMonitor
    snapshot (plus "usb_frames": whether the STM32's USB stream is alive).
    Returns (level, headline, advice); level is good, warn, bad or idle."""
    car = s["car"] if s["car_age"] is not None and s["car_age"] <= CAR_STATUS_TIMEOUT_S else None
    test_age = s["test_age"] or 0.0
    window = s["car_window"]
    car_sending = car is not None and s["done_age"] is not None and s["done_age"] <= window

    # The car: STM32 + its Ra-02, known only while its USB port is connected.
    if s["usb_connected"] and car is None:
        if (s["usb_age"] or 0.0) < CAR_STATUS_TIMEOUT_S:
            return ("idle", "Waiting for the car's radio report...", "The STM32 sends one every second.")
        if s["usb_frames"]:
            return ("bad", "The car does not report its radio status",
                    "USB frames arrive, but none carry radio status (ID 0x40). Build and flash the "
                    "updated STM32 firmware in updated-code-with-live-tele (make, then flash).")
        return ("bad", "No data from the car's USB port",
                "Check the STM32 port and 115200 baud in Live telemetry, the ST-LINK USB cable and board power.")
    if car is not None:
        faulting = s["fault_age"] is not None and s["fault_age"] <= window
        if car["state"] == 5 or (faulting and not car_sending):
            return ("bad", "The car's Ra-02 does not respond",
                    "The STM32 gets no valid SPI reply from the car radio. Check the Ra-02 wiring to the "
                    "Nucleo's SPI2 pins, its 3.3 V supply, GND and the RESET line.")
        if s["test_running"] and test_age > 3.0 and s["sent_frames"] and s["accepted"] <= 0:
            return ("bad", "The car is not accepting the test frames",
                    "Frames are written to the STM32's port but its accepted-frame count does not rise. "
                    "Check the car port is the STM32 (ST-LINK) and the updated firmware is flashed.")
        if not car_sending:
            if not s["test_running"]:
                return ("idle", "The car's radio is ready but has nothing to send",
                        "Press START in the loopback test to send simulated CAN frames through the "
                        "car's Ra-02, or connect the car's CAN bus.")
            if test_age < window:
                return ("idle", "Waiting for the car's next transmission...", "")
            return ("bad", "The car accepts test frames but never finishes a transmission",
                    "Its TxDone count is not rising. Check the car's Ra-02 module and antenna, "
                    "then reset the STM32.")

    # The pit receiver.
    if not s["pit_connected"]:
        if car_sending:
            return ("warn", f"The car's Ra-02 is transmitting ({s['car_done']} packets sent)",
                    "Connect the pit ESP32 in Live telemetry to check that the packets are received.")
        if not s["usb_connected"]:
            return ("idle", "Connect both boards in Live telemetry",
                    "With both connected, START the loopback test to check the whole radio link.")
        return ("idle", "Connect the ESP32 in Live telemetry", "")
    if s["line_age"] is None:
        if (s["pit_open_age"] or 0.0) > 4.0:
            return ("bad", "No output from the pit receiver",
                    "Check the ESP32 port, that the pit firmware is flashed, and press the board's "
                    "EN button once.")
        return ("idle", "Waiting for the pit receiver...", "It prints a status line every 2 seconds.")
    status = s["pit_status"] if (s["pit_status_age"] or 99.0) <= 5.0 else None
    if status is not None and not status.ready:
        return ("bad", "The pit ESP32 cannot talk to its Ra-02",
                "Check the receiver wiring: classic ESP32 SCK 18, MISO 19, MOSI 23, NSS 5, "
                "RESET 14, plus 3V3 and GND.")
    if s["packet_age"] is not None and s["packet_age"] <= s["link_timeout"]:
        level, advice = "good", []
        headline = (f"Radio link working: {s['packets']} packets received, "
                    f"RSSI {s['rssi']:.0f} dBm, SNR {s['snr']:.1f} dB")
        if s["delivery"] is not None:
            advice.append(f"{s['delivery'] * 100:.0f}% of the car's transmissions arrived.")
            if s["delivery"] < 0.9:
                level = "warn"
                headline = f"Radio link is losing packets: {s['delivery'] * 100:.0f}% arrive"
        elif s["loss"]:
            advice.append(f"{s['lost']} packet(s) missed ({s['loss'] * 100:.0f}%).")
            if s["loss"] > 0.1:
                level = "warn"
        if s["mismatched"] or s["probes_bad"]:
            level = "bad"
            headline = "Packets arrive but some test data is wrong"
            advice.append(f"{s['mismatched'] + s['probes_bad']} test record(s) differ from what was sent.")
        if s["rssi_avg"] is not None and s["rssi_avg"] > -30.0:
            advice.append("The signal is very strong; keep the radios at least 1 m apart on the bench.")
        elif s["snr_avg"] is not None and s["snr_avg"] < -5.0:
            advice.append("The signal is close to the noise; check both antennas and the line of sight.")
        return (level, headline, " ".join(advice))
    recent = s["raw_recent"]
    if recent.get("crc", 0) + recent.get("nocrc", 0):
        return ("bad", "Packets arrive but fail the CRC check",
                "The pit hears the car but the data is corrupted: interference, or a weak or overloaded "
                "signal. Check both antennas and keep the radios at least 1 m apart on the bench.")
    if recent.get("format", 0):
        return ("bad", "Packets arrive but are not in the car's format",
                "Another LoRa device may share 433.92 MHz and the sync word, or the car runs other firmware.")
    noise = s["noise"] if (s["noise_age"] or 99.0) <= 5.0 else None
    if car_sending and noise is not None and noise.peak - noise.floor >= 15.0:
        return ("bad", "RF from the car arrives but nothing decodes",
                "The car and pit radio settings differ. Both must use the same frequency, spreading "
                "factor, bandwidth, coding rate and sync word (telemetry_config.h).")
    if car_sending:
        return ("bad", "The car transmits but the pit hears nothing",
                "Check the pit Ra-02 and its antenna, the car's antenna, the distance, and that both "
                "radios use 433.92 MHz.")
    if s["packets"]:
        return ("warn", f"No packets for {s['packet_age']:.0f} s",
                "The car may be out of range, switched off or idle.")
    return ("idle", "Pit receiver ready, waiting for the car's packets", "")


class RadioLinkThread(threading.Thread):
    """Reads the pit ESP32's text output (CAN/STATUS/RAW/NOISE lines) and
    feeds RadioMonitor and, while data_source is "Radio", the charts."""

    def __init__(self, model, monitor, port, baudrate=115200, on_error=None, on_exit=None):
        super().__init__(daemon=True)
        self.model = model
        self.monitor = monitor
        self.port = port
        self.baudrate = baudrate
        self.on_error = on_error    # optional callback(str)
        self.on_exit = on_exit      # optional callback(thread) once the port is closed
        self._stop = threading.Event()

    def stop(self):
        self._stop.set()

    def _report(self, msg):
        if self.on_error:
            try:
                self.on_error(msg)
            except Exception:
                pass

    def run(self):
        try:
            self._run()
        finally:
            if self.on_exit:
                try:
                    self.on_exit(self)
                except Exception:
                    pass

    def _run(self):
        if not PYSERIAL_AVAILABLE:
            self._report("pyserial is not installed (pip install pyserial) -- cannot open the pit receiver.")
            return
        try:
            ser = pyserial.serial_for_url(self.port, baudrate=self.baudrate, timeout=0.05,
                                          do_not_open=True)
            # Opening a USB-UART bridge normally asserts DTR/RTS, which the
            # DevKit's auto-reset circuit turns into an ESP32 reset. Keep both
            # released so connecting never restarts the receiver.
            ser.dtr = False
            ser.rts = False
            ser.open()
        except Exception as exc:
            self._report(f"Could not open the pit receiver on {self.port}: {exc}")
            return

        pending = bytearray()
        try:
            while not self._stop.is_set():
                try:
                    chunk = ser.read(512)
                except Exception as exc:
                    self._report(f"Pit receiver read error on {self.port}: {exc}")
                    break
                if not chunk:
                    continue
                pending += chunk
                while True:
                    end = pending.find(b"\n")
                    if end < 0:
                        break
                    line = bytes(pending[:end]).decode("ascii", "replace").strip()
                    del pending[:end + 1]
                    if line:
                        self._handle_line(line)
                if len(pending) > 4096:  # no newline in a long time: not our text
                    pending.clear()
        finally:
            try:
                ser.close()
            except Exception:
                pass

    def _handle_line(self, line):
        now = time.time()
        item = parse_pit_line(line)
        try:
            if isinstance(item, PitRecord):
                if self.monitor.on_pit_record(item, now):
                    self.model.ingest_radio_record(item.seq, item.ts, item.can_id & 0xFF, item.data)
            elif isinstance(item, PitRaw):
                self.monitor.on_pit_raw(item, now)
            elif isinstance(item, PitStatus):
                self.monitor.on_pit_status(item, now)
            elif isinstance(item, PitNoise):
                self.monitor.on_pit_noise(item, now)
            else:
                self.monitor.on_pit_text(line, now)
        except Exception as exc:  # never let one odd line stop the receiver
            self._report(f"Pit receiver line ignored ({exc}): {line[:80]}")


class RadioLoopbackThread(threading.Thread):
    """Plays the car's CAN bus from the laptop. Each tick sends a probe and,
    optionally, one frame per defined frame ID (sine-wave sensor values) to
    the STM32 as USB ID 0x50. The STM32 queues them only for its Ra-02, so
    whatever the pit receiver decodes proves the whole radio path."""

    def __init__(self, model, monitor, get_link, rate_hz=5, include_sensors=True, on_error=None):
        super().__init__(daemon=True)
        self.model = model
        self.monitor = monitor
        self.get_link = get_link          # returns the running SerialLinkThread or None
        self.rate_hz = rate_hz            # may be changed while running
        self.include_sensors = include_sensors
        self.on_error = on_error
        self._stop = threading.Event()

    def stop(self):
        self._stop.set()

    def run(self):
        start = next_tick = time.monotonic()
        counter = 0
        last_report = 0.0
        while not self._stop.is_set():
            counter += 1
            frames = [(PROBE_CAN_ID, make_probe_payload(counter, self.monitor.session), True)]
            if self.include_sensors:
                with self.model.lock:
                    defs = {fid: list(specs) for fid, specs in self.model.sensor_defs.items()}
                frames += [(can_id, data, False)
                           for can_id, data in build_test_frames(defs, time.monotonic() - start)]
            blob = b"".join(encode_radio_test_frame(can_id, data, extended=ext)
                            for can_id, data, ext in frames)
            link = self.get_link()
            error = link.send_bytes(blob) if link is not None else "the car's USB port is not connected"
            now = time.time()
            if error is None:
                self.monitor.on_test_sent(frames, counter, now)
            else:
                self.monitor.on_test_error(error, now)
                if self.on_error and now - last_report > 10.0:
                    last_report = now
                    try:
                        self.on_error(f"Loopback test: could not send to the car ({error}).")
                    except Exception:
                        pass

            period = 1.0 / max(0.1, float(self.rate_hz))
            next_tick += period
            delay = next_tick - time.monotonic()
            if delay < -period:  # fell behind (e.g. a write timeout): don't burst to catch up
                next_tick = time.monotonic()
                delay = 0.0
            self._stop.wait(max(0.0, delay))


# ----------------------------------------------------------------------------
# Small reusable widgets
# ----------------------------------------------------------------------------
class SensorCard(ttk.Frame):
    """A card showing a sensor's name, id, live value and a mini line chart
    (text-type sensors skip the chart and just show the latest string)."""

    def __init__(self, parent, sensor: Sensor,height=4):
        super().__init__(parent, style="Card.TFrame", padding=12)
        self.sensor = sensor

        head = tk.Frame(self, bg=CARD)
        head.pack(fill="x")

        left = tk.Frame(head, bg=CARD)
        left.pack(side="left", anchor="n")
        tk.Label(left, text=sensor.name, bg=CARD, fg=FG, font=("Bahnschrift", 12, "bold")).pack(anchor="w")

        right = tk.Frame(head, bg=CARD)
        right.pack(side="right", anchor="n")
        self.value_lbl = tk.Label(right, text="--", bg=CARD, fg=FG, font=("Cascadia Mono", 20, "bold"),padx=6,width=7,anchor="e")
        self.value_lbl.pack(anchor="e")
        tk.Label(right, text=sensor.unit, bg=CARD, fg=MUTED, font=("Bahnschrift", 9)).pack(anchor="e")

        self.fig = self.ax = self.line = self.canvas = None
        if not sensor.is_text:
            self.fig = Figure(figsize=(5, height), dpi=100, facecolor=CARD, tight_layout=True)
            self.ax = self.fig.add_subplot(111)
            self.fig.subplots_adjust(left=0.05, right=0.98, top=0.95, bottom=0.08)
    
            self._style_axes()
            self.line, = self.ax.plot([], [], color=ACCENT, linewidth=1.6)

            self.canvas = FigureCanvasTkAgg(self.fig, master=self)
            self.canvas.get_tk_widget().configure(bg=CARD, highlightthickness=0)
            self.canvas.get_tk_widget().pack(fill="both", expand=True, pady=(8, 0))

            self.toolbar_frame = tk.Frame(self, bg=CARD)
            self.toolbar_frame.pack(fill="x", side="bottom")
            self.toolbar = NavigationToolbar2Tk(self.canvas, self.toolbar_frame)
            
            # Match container styling to the card background
            self.toolbar.config(background=CARD)
            
            # Custom styling for individual toolbar buttons.
            # Pan/Zoom are rendered by matplotlib as tk.Checkbutton (so they
            # can show a "pressed" state), not tk.Button like Home/Subplots/
            # Save — an isinstance(child, tk.Button) check misses them, which
            # is why they stayed black before.
            for child in self.toolbar.winfo_children():
                widget_class = child.winfo_class()
                if widget_class in ("Button", "Checkbutton"):
                    btn_cfg = dict(
                        bg=CARD,
                        activebackground=CARD,
                        fg="#ffffff",
                        activeforeground="#ffffff",
                        relief="flat",
                        bd=0,
                        highlightthickness=0,
                        padx=3,
                        pady=3
                    )
                    if widget_class == "Checkbutton":
                        # Checkbuttons need their indicator box and select
                        # color suppressed so they look like plain icon
                        # buttons, matching Home/Subplots/Save.
                        btn_cfg.update(
                            selectcolor=CARD,
                            indicatoron=False,
                        )
                    child.config(**btn_cfg)

                    # Re-render the icon via matplotlib's own icon loader
                    # instead of hand-copying pixels into a low-res
                    # PhotoImage (that's what was producing the blurry,
                    # blotchy-gray icons before). _set_image_for_button()
                    # picks the 48x48 "_large" source art (since our
                    # background is dark) and recolors it to the button's
                    # `fg`, which is now always white -- so this both fixes
                    # the resolution and removes the gray/white hover swap.
                    if getattr(child, "_image_file", None):
                        try:
                            NavigationToolbar2Tk._set_image_for_button(self.toolbar, child)
                        except Exception:
                            pass
                else:
                    # Labels / coordinates text in the toolbar
                    try:
                        child.config(bg=CARD, fg=MUTED)
                    except Exception:
                        pass

            self.toolbar.update()

            self._initial_scale_done = False

    def _style_axes(self):
        self.ax.set_facecolor(CARD)
        for spine in self.ax.spines.values():
            spine.set_visible(False)
        self.ax.tick_params(colors=MUTED, labelsize=7)
        self.ax.tick_params(which="minor", length=0)
        self.ax.grid(True, which="both", color="#2a3140", linewidth=0.5)

    def refresh(self,is_paused=False, visible=True):
        if not visible:
            return
        hist = list(self.sensor.history)
        if not hist:
            return
        if self.sensor.is_text:
            self.value_lbl.configure(text=str(hist[-1][1]))
            return

        # Redrawing a chart is the slow part (~140 ms each on a high-DPI
        # screen), so skip charts scrolled out of view or with no new data.
        # The value label is cheap and always kept current.
        self.value_lbl.configure(text=f"{hist[-1][1]:.1f}")
        signature = (len(hist), hist[0], hist[-1], is_paused)
        if signature == getattr(self, "_drawn_signature", None):
            return
        self._drawn_signature = signature

        stride = max(1, len(hist) // 400)
        
        # Sample before splitting the coordinates, keeping the same points.
        sampled = hist[::stride]
        xs = [item[0] for item in sampled]
        ys = [item[1] for item in sampled]
        
        # Drive line plot tracking
        self.line.set_data(xs, ys)
        
        if not is_paused or not self._initial_scale_done:
            # Calculate window pages (e.g., 0-20s, 20-40s, 40-60s) based on the latest data point
            latest_time = xs[-1] if xs else 0.0
            window_size = 20.0
            
            page_index = int(latest_time // window_size)
            x_min = page_index * window_size
            x_max = x_min + window_size
            
            # Clamp bounds to cleanly scale pages
            self.ax.set_xlim(x_min, x_max)
            
            # Label every 5 s; 1 s gridlines stay as minor ticks. (21 labels
            # per chart made text drawing most of the redraw time.)
            import matplotlib.ticker as ticker
            self.ax.xaxis.set_major_locator(ticker.MultipleLocator(5.0))
            self.ax.xaxis.set_minor_locator(ticker.MultipleLocator(1.0))
            
            # Cleanly format numerical labels to string markers (e.g., "14s")
            self.ax.xaxis.set_major_formatter(ticker.FormatStrFormatter('%d'+'s'))
            
            # Dynamically scale the Y range to keep visual data centered nicely
            pad = (max(ys) - min(ys)) * 0.15 or 1
            self.ax.set_ylim(min(ys) - pad, max(ys) + pad)
            
            # Mark the initial scale as complete
            self._initial_scale_done = True
        # -----------------------------------------------------------------------------
        
        self.canvas.draw_idle()


# ----------------------------------------------------------------------------
# Dialogs
# ----------------------------------------------------------------------------
class AddSensorDialog(tk.Toplevel):
    """Dialog for defining a new sensor: which frame ID it comes from, its
    name/type/multiplier/unit, and which byte(s) of that frame's 8-byte data
    field hold its value (click the Byte buttons to toggle them -- the
    selection must be a single contiguous range, e.g. Byte 3-Byte 4)."""

    DTYPE_OPTIONS = [
        ("Signed int", "int"),
        ("Unsigned int", "uint"),
        ("Float", "float"),
        ("String", "str"),
    ]

    def __init__(self, parent,sensor=None):
        super().__init__(parent)
        self.title("Modify Sensor" if sensor else "Add Sensor")
        self.configure(bg=PANEL)
        self.resizable(False, False)
        self.result = None
        self.selected_bytes = set()

        row = 0
        ttk.Label(self, text="Frame ID (hex)", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="w", padx=10, pady=6)
        self.frame_id_entry = ttk.Entry(self, width=24)
        self.frame_id_entry.grid(row=row, column=1, padx=10, pady=6)
        row += 1

        ttk.Label(self, text="Sensor Name", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="w", padx=10, pady=6)
        self.name_entry = ttk.Entry(self, width=24)
        self.name_entry.grid(row=row, column=1, padx=10, pady=6)
        row += 1

        ttk.Label(self, text="Data Type", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="w", padx=10, pady=6)
        self.dtype_var = tk.StringVar(value=self.DTYPE_OPTIONS[0][0])
        ttk.Combobox(self, textvariable=self.dtype_var,
                     values=[label for label, _ in self.DTYPE_OPTIONS],
                     state="readonly", width=22).grid(row=row, column=1, padx=10, pady=6)
        row += 1

        ttk.Label(self, text="Multiplier", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="w", padx=10, pady=6)
        self.multiplier_entry = ttk.Entry(self, width=24)
        self.multiplier_entry.insert(0, "1.0")
        self.multiplier_entry.grid(row=row, column=1, padx=10, pady=6)
        row += 1

        ttk.Label(self, text="Unit", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="w", padx=10, pady=6)
        self.unit_entry = ttk.Entry(self, width=24)
        self.unit_entry.insert(0, "")
        self.unit_entry.grid(row=row, column=1, padx=10, pady=6)
        row += 1

        ttk.Label(self, text="Data Bytes", style="Dialog.TLabel").grid(
            row=row, column=0, sticky="nw", padx=10, pady=6)
        byte_frame = ttk.Frame(self, style="Dialog.TFrame")
        byte_frame.grid(row=row, column=1, sticky="w", padx=10, pady=6)
        self.byte_buttons = []
        for i in range(DATA_FIELD_SIZE):
            btn = tk.Button(byte_frame, text=f"B{i + 1}", width=3, relief="raised",
                             bg=CARD, fg=FG, activebackground=ACCENT,
                             command=lambda i=i: self._toggle_byte(i))
            btn.grid(row=0, column=i, padx=1)
            self.byte_buttons.append(btn)
        row += 1

        self.selection_lbl = ttk.Label(self, text="Select at least one byte",
                                        style="Dialog.TLabel")
        self.selection_lbl.grid(row=row, column=0, columnspan=2, sticky="w", padx=10)
        row += 1

        btns = ttk.Frame(self, style="Dialog.TFrame")
        btns.grid(row=row, column=0, columnspan=2, pady=10)

        btn_text = "Save" if sensor else "Create"
        ttk.Button(btns, text=btn_text, command=self._create).pack(side="left", padx=5)
        ttk.Button(btns, text="Cancel", command=self.destroy).pack(side="left", padx=5)

        if sensor:
            self.frame_id_entry.insert(0, f"0x{sensor.frame_id:02X}")
            self.name_entry.insert(0, sensor.name)
            
            # Reverse lookup dtype label
            for label, val in self.DTYPE_OPTIONS:
                if val == sensor.dtype:
                    self.dtype_var.set(label)
                    break
                    
            self.multiplier_entry.delete(0, "end")
            self.multiplier_entry.insert(0, str(sensor.multiplier))
            
            self.unit_entry.delete(0, "end")
            self.unit_entry.insert(0, sensor.unit)
            
            for i in range(sensor.byte_start, sensor.byte_end + 1):
                self.selected_bytes.add(i)
                self.byte_buttons[i].configure(bg=ACCENT)
            self._update_selection_label()

    def _toggle_byte(self, i):
        if i in self.selected_bytes:
            self.selected_bytes.discard(i)
            self.byte_buttons[i].configure(bg=CARD)
        else:
            self.selected_bytes.add(i)
            self.byte_buttons[i].configure(bg=ACCENT)
        self._update_selection_label()

    def _update_selection_label(self):
        if not self.selected_bytes:
            self.selection_lbl.configure(text="Select at least one byte")
            return
        lo, hi = min(self.selected_bytes), max(self.selected_bytes)
        contiguous = self.selected_bytes == set(range(lo, hi + 1))
        if contiguous:
            span = f"Byte {lo + 1}" if lo == hi else f"Byte {lo + 1} - Byte {hi + 1}"
            self.selection_lbl.configure(text=f"Selected: {span} ({hi - lo + 1} byte(s))")
        else:
            self.selection_lbl.configure(text="Bytes must be contiguous (no gaps)")

    def _create(self):
        dtype = dict(self.DTYPE_OPTIONS).get(self.dtype_var.get(), "int")

        frame_id_text = self.frame_id_entry.get().strip().lower().replace("0x", "")
        name = self.name_entry.get().strip()
        try:
            frame_id = int(frame_id_text, 16)
            if not (0 <= frame_id <= 0xFF):
                raise ValueError
        except ValueError:
            messagebox.showerror("Invalid input", "Frame ID must be a hex byte, e.g. 0x21 or 21.")
            return

        try:
            multiplier = float(self.multiplier_entry.get())
        except ValueError:
            messagebox.showerror("Invalid input", "Multiplier must be a number.")
            return

        if not name:
            messagebox.showerror("Invalid input", "Sensor name can't be empty.")
            return

        if not self.selected_bytes:
            messagebox.showerror("Invalid input", "Select at least one data byte.")
            return
        byte_start, byte_end = min(self.selected_bytes), max(self.selected_bytes)
        if self.selected_bytes != set(range(byte_start, byte_end + 1)):
            messagebox.showerror("Invalid input", "Selected bytes must be contiguous (no gaps).")
            return

        length = byte_end - byte_start + 1
        if dtype == "float" and length not in (4, 8):
            messagebox.showerror(
                "Invalid input",
                "Float values need exactly 4 bytes (float32) or 8 bytes (float64) "
                "selected -- pick int/uint instead, or adjust the byte selection.")
            return

        unit = self.unit_entry.get().strip()
        self.result = (frame_id, name, dtype, multiplier, unit, byte_start, byte_end)
        self.destroy()

        


def _fmt_duration(seconds):
    seconds = int(max(0, seconds))
    if seconds >= 3600:
        return f"{seconds // 3600} h {seconds % 3600 // 60:02d} min"
    if seconds >= 60:
        return f"{seconds // 60} min {seconds % 60:02d} s"
    return f"{seconds} s"


class RadioMonitorWindow(tk.Toplevel):
    """Live view of the whole radio path: the car's transmitter (from its
    once-a-second USB report), the pit receiver, the loopback test, every
    record the pit decodes and the pit's raw packet dump."""

    REFRESH_MS = 300
    MAX_TABLE_ROWS = RadioMonitor.MAX_ROWS
    MAX_LOG_LINES = 600
    LEVEL_COLORS = {"good": GOOD, "warn": WARN, "bad": BAD, "idle": FG}
    CAR_FIELDS = ("USB link", "Radio state", "Transmissions (TxDone)", "Transmit rate",
                  "Radio faults", "Queue overflow", "Test frames accepted", "Car uptime")
    PIT_FIELDS = ("Port", "Receiver radio", "Packets received", "CAN records", "Lost packets",
                  "Delivered vs car TxDone", "Last RSSI / SNR", "Average RSSI / SNR",
                  "Channel floor / peak", "CRC / format rejects", "Last packet")
    TEST_FIELDS = ("Frames sent to car", "Accepted by car", "Probes received",
                   "Latency avg / min / max", "Test records verified", "Wrong data",
                   "Other car frames", "Running for")
    COLUMNS = (("Received", 95, False), ("Packet", 60, False), ("Car time (ms)", 100, False),
               ("CAN ID", 95, False), ("Type", 70, False), ("DLC", 40, False),
               ("Data", 190, True), ("RSSI", 60, False), ("SNR", 55, False), ("Check", 190, True))

    def __init__(self, app):
        super().__init__(app)
        self.app = app
        self.monitor = app.radio_monitor
        self.title("Radio Link Monitor")
        self.configure(bg=BG)
        self.geometry("1180x820")
        self.minsize(900, 620)
        self._last_row = 0
        self._last_log = 0
        self._after_id = None
        self._failed = False
        self.protocol("WM_DELETE_WINDOW", self._close)

        style = ttk.Style(self)
        style.configure("Treeview.Heading", background=CARD, foreground=FG, relief="flat",
                        font=("Bahnschrift", 9, "bold"))
        style.map("Treeview.Heading", background=[("active", ACCENT)])

        head = tk.Frame(self, bg=PANEL, padx=16, pady=12)
        head.pack(fill="x")
        self.verdict = tk.Label(head, text="", bg=PANEL, fg=FG, anchor="w", justify="left",
                                font=("Bahnschrift", 15, "bold"))
        self.verdict.pack(fill="x")
        self.advice = tk.Label(head, text="", bg=PANEL, fg=MUTED, anchor="w", justify="left",
                               font=("Bahnschrift", 10), wraplength=1100)
        self.advice.pack(fill="x", pady=(4, 0))
        head.bind("<Configure>", lambda e: self.advice.configure(wraplength=max(300, e.width - 40)))

        cards = tk.Frame(self, bg=BG)
        cards.pack(fill="x", padx=12, pady=(10, 4))
        for column in range(3):
            cards.grid_columnconfigure(column, weight=1, uniform="cards")
        self.car_vals = self._card(cards, 0, "CAR TRANSMITTER  (STM32 + Ra-02, via USB)", self.CAR_FIELDS)
        self.pit_vals = self._card(cards, 1, "PIT RECEIVER  (ESP32 + Ra-02)", self.PIT_FIELDS)
        self.test_vals = self._card(cards, 2, "LOOPBACK TEST  (laptop plays the CAN bus)",
                                    self.TEST_FIELDS, controls=True)

        panes = tk.PanedWindow(self, orient="vertical", bg=BG, sashwidth=6, bd=0)
        panes.pack(fill="both", expand=True, padx=12, pady=(6, 12))

        table_box = tk.Frame(panes, bg=BG)
        bar = tk.Frame(table_box, bg=BG)
        bar.pack(fill="x", pady=(0, 4))
        tk.Label(bar, text="RECEIVED CAN RECORDS  (newest first)", bg=BG, fg=MUTED,
                 font=("Bahnschrift", 9, "bold")).pack(side="left")
        ttk.Button(bar, text="Export CSV", command=self._export_csv).pack(side="right")
        ttk.Button(bar, text="Reset counters", command=self._reset).pack(side="right", padx=6)
        holder = tk.Frame(table_box, bg=BG)
        holder.pack(fill="both", expand=True)
        names = [f"c{i}" for i in range(len(self.COLUMNS))]
        self.table = ttk.Treeview(holder, columns=names, show="headings", height=9)
        for name, (heading, width, stretch) in zip(names, self.COLUMNS):
            self.table.heading(name, text=heading, anchor="w")
            self.table.column(name, width=width, minwidth=40, stretch=stretch, anchor="w")
        self.table.tag_configure("bad", foreground=BAD)
        self.table.tag_configure("ok", foreground=GOOD)
        table_scroll = ttk.Scrollbar(holder, command=self.table.yview)
        self.table.configure(yscrollcommand=table_scroll.set)
        table_scroll.pack(side="right", fill="y")
        self.table.pack(side="left", fill="both", expand=True)
        panes.add(table_box, minsize=150, height=300)

        log_box = tk.Frame(panes, bg=BG)
        tk.Label(log_box, text="PIT RECEIVER LOG  (every packet's raw bytes, rejects and status changes)",
                 bg=BG, fg=MUTED, font=("Bahnschrift", 9, "bold")).pack(anchor="w", pady=(4, 4))
        log_holder = tk.Frame(log_box, bg=BG)
        log_holder.pack(fill="both", expand=True)
        self.log_text = tk.Text(log_holder, bg=CARD, fg=FG, font=("Cascadia Mono", 9), wrap="char",
                                state="disabled", borderwidth=0, highlightthickness=0, padx=8, pady=6)
        log_scroll = ttk.Scrollbar(log_holder, command=self.log_text.yview)
        self.log_text.configure(yscrollcommand=log_scroll.set)
        log_scroll.pack(side="right", fill="y")
        self.log_text.pack(side="left", fill="both", expand=True)
        for tag, color in (("ok", GOOD), ("warn", WARN), ("bad", BAD), ("muted", MUTED), ("info", FG)):
            self.log_text.tag_configure(tag, foreground=color)
        panes.add(log_box, minsize=120)

        self._refresh()

    def _card(self, parent, column, title, fields, controls=False):
        box = tk.Frame(parent, bg=CARD, padx=12, pady=10)
        box.grid(row=0, column=column, sticky="nsew", padx=4)
        box.grid_columnconfigure(1, weight=1)
        tk.Label(box, text=title, bg=CARD, fg=ACCENT, font=("Bahnschrift", 9, "bold"),
                 anchor="w").grid(row=0, column=0, columnspan=2, sticky="w", pady=(0, 6))
        row = 1
        if controls:
            ctl = tk.Frame(box, bg=CARD)
            ctl.grid(row=row, column=0, columnspan=2, sticky="ew", pady=(0, 8))
            row += 1
            tk.Label(ctl, text="Rate", bg=CARD, fg=MUTED, font=("Bahnschrift", 9)).pack(side="left")
            self.rate_var = self.app.live.rate
            rate_box = ttk.Combobox(ctl, textvariable=self.rate_var, state="readonly", width=6,
                                    values=[f"{r} Hz" for r in LOOPBACK_RATES_HZ])
            rate_box.pack(side="left", padx=(4, 8))
            rate_box.bind("<<ComboboxSelected>>", lambda e: self._apply_test_options())
            self.sensors_var = self.app.live.waveforms
            tk.Checkbutton(ctl, text="Sensor waveforms", variable=self.sensors_var,
                           command=self._apply_test_options, bg=CARD, fg=FG, selectcolor=PANEL,
                           activebackground=CARD, activeforeground=FG, highlightthickness=0,
                           bd=0, font=("Bahnschrift", 9)).pack(side="left")
            self.test_btn = ttk.Button(ctl, text="START TEST", style="Accent.TButton",
                                       command=self._toggle_test)
            self.test_btn.pack(side="right")
        values = {}
        for name in fields:
            tk.Label(box, text=name, bg=CARD, fg=MUTED, font=("Bahnschrift", 9),
                     anchor="w").grid(row=row, column=0, sticky="w", pady=1)
            value = tk.Label(box, text="--", bg=CARD, fg=FG, font=("Cascadia Mono", 9), anchor="e")
            value.grid(row=row, column=1, sticky="e", pady=1, padx=(8, 0))
            values[name] = value
            row += 1
        if controls:
            tk.Label(box, bg=CARD, fg=MUTED, font=("Bahnschrift", 8), justify="left", anchor="w",
                     wraplength=330,
                     text="The car sends only the newest frame per CAN ID (about 3 records a "
                          "second at SF7), so most test frames are replaced before they go on "
                          "air. That is normal.").grid(row=row, column=0, columnspan=2,
                                                       sticky="w", pady=(6, 0))
        return values

    # ---- actions ---------------------------------------------------------
    def _rate(self):
        try:
            return int(self.rate_var.get().split()[0])
        except (ValueError, IndexError):
            return 5

    def _apply_test_options(self):
        self.app.live.apply_options()

    def _toggle_test(self):
        if self.app.loopback_thread is not None:
            self.app._stop_loopback()
        else:
            self.app._start_loopback(self._rate(), bool(self.sensors_var.get()), parent=self)
        self._refresh_now()

    def _reset(self):
        self.monitor.reset_counters()
        self.table.delete(*self.table.get_children())
        self._refresh_now()

    def _export_csv(self):
        records = self.monitor.export_records()
        if not records:
            messagebox.showinfo("Nothing to export", "No CAN records have been received yet.", parent=self)
            return
        path = filedialog.asksaveasfilename(
            parent=self, defaultextension=".csv",
            initialfile=f"radio_records_{datetime.now():%Y%m%d_%H%M%S}.csv",
            filetypes=[("CSV file", "*.csv")])
        if not path:
            return
        try:
            with open(path, "w", newline="", encoding="utf-8") as f:
                writer = csv.writer(f)
                writer.writerow([heading for heading, _, _ in self.COLUMNS])
                writer.writerows(records)
        except OSError as exc:
            messagebox.showerror("Export failed", str(exc), parent=self)
            return
        messagebox.showinfo("Exported", f"Saved {len(records)} records to:\n{path}", parent=self)

    def _close(self):
        if self._after_id is not None:
            self.after_cancel(self._after_id)
            self._after_id = None
        self.app.monitor_window = None
        self.destroy()

    # ---- refresh ---------------------------------------------------------
    def _refresh_now(self):
        if self._after_id is not None:
            self.after_cancel(self._after_id)
        self._refresh()

    def _refresh(self):
        self._after_id = None
        try:
            snap = self.app._radio_snapshot()
            self._show(snap)
            self._append_events()
        except Exception as exc:  # keep refreshing; report once
            if not self._failed:
                self._failed = True
                self.app.log_message(f"Radio monitor display error: {exc}", level="ERROR")
        self._after_id = self.after(self.REFRESH_MS, self._refresh)

    @staticmethod
    def _set(labels, name, text, color=FG):
        label = labels[name]
        if label.cget("text") != text or label.cget("fg") != color:
            label.configure(text=text, fg=color)

    def _show(self, s):
        level, headline, advice = diagnose_radio_link(s)
        self.verdict.configure(text=headline, fg=self.LEVEL_COLORS[level])
        self.advice.configure(text=advice)

        # Car transmitter, from its ID 0x40 report.
        car = s["car"]
        fresh = car is not None and s["car_age"] is not None and s["car_age"] <= CAR_STATUS_TIMEOUT_S
        set_car = lambda n, t, c=FG: self._set(self.car_vals, n, t, c)
        if not s["usb_connected"]:
            set_car("USB link", "not connected", MUTED)
        elif fresh:
            set_car("USB link", "connected, reporting", GOOD)
        else:
            set_car("USB link", "connected, no radio report", WARN)
        if car is None:
            for name in self.CAR_FIELDS[1:]:
                set_car(name, "--", MUTED)
        else:
            state = CAR_RADIO_STATES.get(car["state"], f"code {car['state']}")
            if not fresh:
                state += f" ({s['car_age']:.0f} s ago)"
            set_car("Radio state", state, BAD if car["state"] == 5 else (FG if fresh else MUTED))
            set_car("Transmissions (TxDone)", str(s["car_done"]))
            set_car("Transmit rate", f"{s['tx_per_min']:.0f} per min" if s["tx_per_min"] is not None else "--")
            set_car("Radio faults", str(s["car_faults"]), WARN if s["car_faults"] else FG)
            set_car("Queue overflow", f"{car['overflow']}{'+' if car['overflow'] == 255 else ''}",
                    WARN if car["overflow"] else FG)
            set_car("Test frames accepted", str(s["car_tests"]))
            set_car("Car uptime", _fmt_duration(car["uptime_ms"] / 1000.0))

        # Pit receiver.
        set_pit = lambda n, t, c=FG: self._set(self.pit_vals, n, t, c)
        status = s["pit_status"]
        if not s["pit_connected"]:
            set_pit("Port", "not connected", MUTED)
        else:
            set_pit("Port", s["pit_port"])
        if status is None:
            set_pit("Receiver radio", "--" if not s["pit_connected"] else "waiting for status", MUTED)
        elif not status.ready:
            set_pit("Receiver radio", "OFFLINE (no SPI reply)", BAD)
        elif s["packets"] and not s["saw_raw"]:
            set_pit("Receiver radio", "ready (old firmware: no RAW dump)", WARN)
        else:
            set_pit("Receiver radio", "ready", GOOD)
        set_pit("Packets received", str(s["packets"]))
        set_pit("CAN records", str(s["records"]))
        loss = f" ({s['loss'] * 100:.1f}%)" if s["loss"] else ""
        set_pit("Lost packets", f"{s['lost']}{loss}", WARN if s["lost"] else FG)
        if s["delivery"] is not None:
            set_pit("Delivered vs car TxDone",
                    f"{min(s['packets_since'], s['done_since'])} of {s['done_since']} "
                    f"({s['delivery'] * 100:.0f}%)", GOOD if s["delivery"] >= 0.9 else WARN)
        else:
            set_pit("Delivered vs car TxDone", "needs both ends connected", MUTED)
        if s["rssi"] is not None:
            set_pit("Last RSSI / SNR", f"{s['rssi']:.0f} dBm / {s['snr']:.1f} dB")
            set_pit("Average RSSI / SNR", f"{s['rssi_avg']:.0f} dBm / {s['snr_avg']:.1f} dB")
        else:
            set_pit("Last RSSI / SNR", "--", MUTED)
            set_pit("Average RSSI / SNR", "--", MUTED)
        noise = s["noise"]
        set_pit("Channel floor / peak", f"{noise.floor:.0f} / {noise.peak:.0f} dBm" if noise else "--",
                FG if noise else MUTED)
        if status is not None:
            crc, fmt = status.crc_rejected, status.format_rejected
        else:
            crc = s["raw_counts"]["crc"] + s["raw_counts"]["nocrc"]
            fmt = s["raw_counts"]["format"]
        set_pit("CRC / format rejects", f"{crc} / {fmt}", WARN if crc or fmt else FG)
        set_pit("Last packet", f"{s['packet_age']:.1f} s ago" if s["packet_age"] is not None else "--",
                FG if s["packet_age"] is not None and s["packet_age"] <= s["link_timeout"] else MUTED)

        # Loopback test.
        set_test = lambda n, t, c=FG: self._set(self.test_vals, n, t, c)
        errors = f", {s['send_errors']} failed" if s["send_errors"] else ""
        set_test("Frames sent to car", f"{s['sent_frames']}{errors}", WARN if s["send_errors"] else FG)
        if fresh and s["sent_at_status"]:
            ratio = min(1.0, s["accepted"] / s["sent_at_status"])
            set_test("Accepted by car", f"{s['accepted']} of {s['sent_at_status']} ({ratio * 100:.0f}%)",
                     GOOD if ratio >= 0.98 else WARN)
        else:
            set_test("Accepted by car", str(s["accepted"]) if fresh else "--", FG if fresh else MUTED)
        bad = f", {s['probes_bad']} corrupted" if s["probes_bad"] else ""
        set_test("Probes received", f"{s['probes_rx']}{bad}", BAD if s["probes_bad"] else FG)
        if s["latency_avg"] is not None:
            set_test("Latency avg / min / max", f"{s['latency_avg'] * 1000:.0f} / "
                     f"{s['latency_min'] * 1000:.0f} / {s['latency_max'] * 1000:.0f} ms")
        else:
            set_test("Latency avg / min / max", "--", MUTED)
        set_test("Test records verified", str(s["verified"]), GOOD if s["verified"] else FG)
        wrong = s["mismatched"] + s["probes_bad"]
        set_test("Wrong data", str(wrong), BAD if wrong else FG)
        set_test("Other car frames", str(s["other"]))
        set_test("Running for", _fmt_duration(s["test_age"]) if s["test_running"] else "stopped",
                 FG if s["test_running"] else MUTED)
        want = "STOP TEST" if self.app.loopback_thread is not None else "START TEST"
        if self.test_btn.cget("text") != want:
            self.test_btn.configure(text=want)

    def _append_events(self):
        rows, logs = self.monitor.new_events(self._last_row, self._last_log)
        for number, row in rows:
            check = row[-1]
            tag = "bad" if ("MISMATCH" in check or "CORRUPTED" in check) else ("ok" if "OK" in check else "")
            self.table.insert("", 0, values=row, tags=(tag,) if tag else ())
            self._last_row = number
        if rows:
            children = self.table.get_children()
            if len(children) > self.MAX_TABLE_ROWS:
                self.table.delete(*children[self.MAX_TABLE_ROWS:])
        if not logs:
            return
        at_bottom = self.log_text.yview()[1] >= 0.999
        self.log_text.configure(state="normal")
        for number, tag, text in logs:
            self.log_text.insert("end", text + "\n", tag)
            self._last_log = number
        lines = int(self.log_text.index("end-1c").split(".")[0])
        if lines > self.MAX_LOG_LINES:
            self.log_text.delete("1.0", f"{lines - self.MAX_LOG_LINES}.0")
        self.log_text.configure(state="disabled")
        if at_bottom:
            self.log_text.see("end")


# ----------------------------------------------------------------------------
# Main application
# ----------------------------------------------------------------------------
class App(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("BZR KYC")
        self.geometry("1366x768")
        self.configure(bg=BG)

        self.model = DataModel()
        self.selected_key = ("cluster", None)  # ("cluster", cid) or ("sensor", sid) or ("unassigned", None)
        self.cards = {}  # sensor_id -> SensorCard, for currently displayed view
        self.serial_thread = None  # SerialLinkThread, once USB is connected
        self.radio_monitor = RadioMonitor()
        self.dashboard_server = Dashboard(self.model, self.radio_monitor,
                                          get_resource_path("dashboard/public"))
        self.radio_thread = None     # RadioLinkThread, while the pit ESP32 is connected
        self.loopback_thread = None  # RadioLoopbackThread, while the loopback test runs
        self.monitor_window = None   # RadioMonitorWindow, while open

        # --- Show splash screen and hide the (still empty) main window ----
        self.withdraw()
        self.splash = SplashScreen(self)
        self.update()  # force splash to render immediately

        # Kick off staged initialisation. Each step is scheduled with after()
        # so the splash animation keeps running smoothly while we work.
        self.after(150, self._init_step_style_and_layout)

    # ------------------------------------------------------------------
    # Staged startup (replaces doing everything synchronously in __init__)
    # ------------------------------------------------------------------
    def _init_step_style_and_layout(self):
        self.splash.set_status("Building interface...")
        self._build_style()
        self._build_layout()
        self.after(250, self._init_step_seed_data)

    def _init_step_seed_data(self):
        self.splash.set_status("Loading persistent configurations...")
        self.model.load_custom_sensors()
        self._refresh_tree()
        self._render_main_view()
        self.after(250, self._init_step_start_simulator)

    def _init_step_start_simulator(self):
        self.splash.set_status("Connecting to telemetry feed...")
        self.sim_thread = SimulatorThread(self.model)
        self.sim_thread.start()
        self.after(400, self._finish_init)

    def _finish_init(self):
        self.splash.set_status("Ready.")
        self._wait_for_splash_media()

    def _wait_for_splash_media(self):
        """Waits for the splash video/GIF to finish before revealing the main app."""
        if self.splash._mode != "spinner" and getattr(self.splash, "is_finished", False) == False:
            self.after(50, self._wait_for_splash_media)  # Check again in 50ms
        else:
            self.after(200, self._show_main_window)

    def _show_main_window(self):
        self.splash.destroy()
        self.deiconify()
        
        try:
            # Linux / X11
            self.attributes('-zoomed', True)
        except tk.TclError:
            try:
                # Windows
                self.state('zoomed')
            except tk.TclError:
                # Fallback across any OS: query exact screen dimensions
                w = self.winfo_screenwidth()
                h = self.winfo_screenheight()
                self.geometry(f"{w}x{h}+0+0")

        self.after(700, self._ui_loop)
        self.protocol("WM_DELETE_WINDOW", self._on_close)

    # ------------------------------------------------------------------
    def _build_style(self):
        style = ttk.Style(self)
        style.theme_use("clam")

        style.configure("TFrame", background=BG)
        style.configure("Panel.TFrame", background=PANEL)
        style.configure("Card.TFrame", background=CARD)
        style.configure("Dialog.TFrame", background=PANEL)

        style.configure("TLabel", background=BG, foreground=FG, font=("Bahnschrift", 10))
        style.configure("Dialog.TLabel", background=PANEL, foreground=FG, font=("Bahnschrift", 10))
        style.configure("Muted.TLabel", background=CARD, foreground=MUTED, font=("Bahnschrift", 9))
        style.configure("CardTitle.TLabel", background=CARD, foreground=FG, font=("Bahnschrift", 12))
        style.configure("CardValue.TLabel", background=CARD, foreground=FG, font=("Cascadia Mono", 20, "bold"))

        style.configure("Header.TLabel", background=BG, foreground=FG, font=("Bahnschrift", 13, "bold"))
        style.configure("Stat.TLabel", background=PANEL, foreground=MUTED, font=("Bahnschrift", 8, "bold"))
        style.configure("StatValue.TLabel", background=PANEL, foreground=FG, font=("Cascadia Mono", 16, "bold"))

        style.configure("TButton", background=CARD, foreground=FG, padding=6, borderwidth=0)
        style.map("TButton", background=[("active", ACCENT)])

        style.configure("Accent.TButton", background=ACCENT, foreground="white", padding=6)
        style.map("Accent.TButton", background=[("active", "#2563eb")])

        style.layout("Treeview", [('Treeview.treearea', {'sticky': 'nswe'})])

        style.configure("TEntry", 
                        fieldbackground="#ffffff", 
                        foreground="#000000", 
                        insertcolor="#000000", 
                        bordercolor="#ffffff",
                        lightcolor="#ffffff",
                        darkcolor="#ffffff",
                        padding=(6, 4),
                        font=("Bahnschrift", 10))

        # Ensure the white background and black text persist when focused or active
        style.map("TEntry",
                  fieldbackground=[("focus", "#ffffff"), ("readonly", "#ffffff")],
                  foreground=[("focus", "#000000"), ("readonly", "#000000")])

        style.configure("Treeview", 
                background=PANEL, 
                fieldbackground=PANEL, 
                foreground=FG,
                borderwidth=0, 
                relief="flat", 
                font=("Bahnschrift", 10), 
                rowheight=26)

        style.configure("TCombobox", 
                        fieldbackground=CARD, 
                        background=CARD, 
                        foreground=FG, 
                        arrowcolor=FG,
                        bordercolor=PANEL,
                        darkcolor=CARD,
                        lightcolor=CARD)

        style.map("TCombobox", 
                  fieldbackground=[("readonly", CARD), ("focus", CARD)],
                  foreground=[("readonly", FG), ("focus", FG)])

        style.configure("TRadiobutton", background=BG, foreground=FG)

        style.configure("TNotebook",
                       background=PANEL, 
                       borderwidth=0, 
                       tabmargins=(0, 6, 0, 0),
                       bordercolor=PANEL, 
                       lightcolor=PANEL, 
                       darkcolor=PANEL)
        
        # 2. Set the unselected tabs to blend their borders into their own background (CARD)
        style.configure("TNotebook.Tab", 
                        background=CARD, 
                        foreground=MUTED,
                        padding=(36, 8), 
                        font=("Bahnschrift", 9, "bold"), 
                        borderwidth=0,
                        focuscolor=PANEL,
                        bordercolor=CARD, 
                        lightcolor=CARD, 
                        darkcolor=CARD)
        
        # 3. Map the selected tab to change its background AND its borders to the PANEL color,
        #    and push its top edge up by 2 pixels so it aligns with the unselected tabs.
        style.map("TNotebook.Tab",
                  background=[("selected", PANEL)],
                  foreground=[("selected", FG)],
                  bordercolor=[("selected", PANEL)],
                  lightcolor=[("selected", PANEL)],
                  darkcolor=[("selected", PANEL)],
                  expand=[("selected", [0, 2, 0, 0])])

        

    # ------------------------------------------------------------------
    def _build_layout(self):
        # --- Left: clusters/sensors tree -----------------------------
        left = ttk.Frame(self, style="Panel.TFrame", width=340)
        left.pack(side="left", fill="y")
        left.pack_propagate(False)

        self.live_nav = ttk.Button(left, text="Live telemetry", command=self._show_live)
        self.live_nav.pack(fill="x", padx=12, pady=(16, 6))
        ttk.Button(left, text="Open web dashboard", command=self._open_dashboard,
                   style="Accent.TButton").pack(fill="x", padx=12, pady=(0, 6))
        self.link_status = tk.Label(left, bg=PANEL, fg=MUTED, anchor="w",
                                    font=("Bahnschrift", 10), justify="left")
        self.link_status.pack(fill="x", padx=16, pady=(0, 8))
        ttk.Button(left, text="Radio monitor", command=self._open_radio_monitor).pack(
            fill="x", padx=12, pady=(0, 12))
        self.charts_nav = ttk.Button(left, text="Sensor charts", command=self._show_charts)
        self.charts_nav.pack(fill="x", padx=12, pady=(8, 8))
        btn_row = ttk.Frame(left, style="Panel.TFrame")
        btn_row.pack(fill="x", padx=10, pady=(0, 8))

        # Force all 3 columns to expand equally
        btn_row.grid_columnconfigure(0, weight=1, uniform="group1")
        btn_row.grid_columnconfigure(1, weight=1, uniform="group1")
        btn_row.grid_columnconfigure(2, weight=1, uniform="group1")

        # Add Button
        ttk.Button(btn_row, text="Add", command=self._on_new_sensor, 
                   style="AddSensor.TButton", cursor="hand2").grid(row=0, column=0, sticky="ew", padx=(0, 2))
        
        # Modify Button
        ttk.Button(btn_row, text="Modify", command=self._on_modify_sensor, 
                   cursor="hand2").grid(row=0, column=1, sticky="ew", padx=2)
        
        # Remove Button
        ttk.Button(btn_row, text="Remove", command=self._on_remove_sensor, 
                   style="Destructive.TButton", cursor="hand2").grid(row=0, column=2, sticky="ew", padx=(2, 0))

        self.tree = ttk.Treeview(left, show="tree", selectmode="extended")  
        self.tree.pack(fill="both", expand=True, padx=10, pady=10)
        self.tree.bind("<<TreeviewSelect>>", self._on_tree_select)
        self.tree.bind("<ButtonRelease-1>", self._reopen_selected_chart)

        # Small solid-color dots used as per-sensor live/dead indicators in
        # the tree (green = actively receiving data, red = not). Built with
        # plain tk.PhotoImage.put() so no image library/assets are needed.
        # Kept as attributes so Tk doesn't garbage-collect them.
        self.dot_live = tk.PhotoImage(width=10, height=10)
        self.dot_live.put(GOOD, to=(0, 0, 10, 10))
        self.dot_dead = tk.PhotoImage(width=10, height=10)
        self.dot_dead.put(BAD, to=(0, 0, 10, 10))   

        # --- Center: top bar + card grid -------------------------------
        self.charts_pending = False
        self.dashboard = ttk.Frame(self)
        center = ttk.Frame(self.dashboard)
        center.pack(side="left", fill="both", expand=True)

        topbar = ttk.Frame(center)
        topbar.pack(fill="x", padx=16, pady=14)

    
        ttk.Button(topbar, text="Upload BIN", command=self._on_upload_bin).pack(
            side="left", padx=(0,6))

        ports = list_serial_ports()
        car = next((p.device for p in ports if is_st_link_port(p)), "")
        self.usb_port_var = tk.StringVar(value=car)
        self.usb_baud_var = tk.StringVar(value="115200")
        self.radio_port_var = tk.StringVar(value=pick_pit_port(ports, exclude=car))
        self.live = LiveTelemetry(self, list_serial_ports, LOOPBACK_RATES_HZ)
        self.connect_btn = self.live.usb_button
        self.radio_btn = self.live.pit_button

        # Pause Button
        self.pause_btn = ttk.Button(topbar, text="PAUSE", command=self._on_pause)
        self.pause_btn.pack(side="left", padx=(0, 10))

        ttk.Button(topbar, text="Connections", command=self._show_live).pack(side="left")
        ttk.Button(topbar, text="Export", style="Accent.TButton",
                   command=self._on_export).pack(side="right")

        self._show_live()

        self.view_title = ttk.Label(center, text="", style="Header.TLabel")
        self.view_title.pack(anchor="w", padx=16)

        # scrollable card area
        canvas_wrap = ttk.Frame(center)
        canvas_wrap.pack(fill="both", expand=True, padx=10, pady=10)
        self.grid_canvas = tk.Canvas(canvas_wrap, bg=BG, highlightthickness=0)
        
        self.grid_canvas.pack(side="left", fill="both", expand=True)
        self.grid_canvas.bind_all("<MouseWheel>", self._on_mousewheel)
        self.grid_canvas.bind_all("<Button-4>", self._on_mousewheel)
        self.grid_canvas.bind_all("<Button-5>", self._on_mousewheel)

        self.card_holder = ttk.Frame(self.grid_canvas)
        self.card_holder_id = self.grid_canvas.create_window((0, 0), window=self.card_holder, anchor="nw")
        self.card_holder.bind("<Configure>", lambda e: self.grid_canvas.configure(
            scrollregion=self.grid_canvas.bbox("all")))
        self.grid_canvas.bind("<Configure>", lambda e: self.grid_canvas.itemconfigure(
            self.card_holder_id, width=e.width))

        # --- Right: tabbed panel (Vehicle Stats / Logs / Commands) -----
        right = ttk.Frame(self.dashboard, style="Panel.TFrame", width=420)
        right.pack(side="right", fill="y")
        right.pack_propagate(False)

        self.right_notebook = ttk.Notebook(right, style="TNotebook")
        self.right_notebook.pack(fill="both", expand=True)

        tab_stats = ttk.Frame(self.right_notebook, style="Panel.TFrame")
        tab_logs = ttk.Frame(self.right_notebook, style="Panel.TFrame")
        tab_commands = ttk.Frame(self.right_notebook, style="Panel.TFrame")

        self.right_notebook.add(tab_stats, text="Vehicle Stats")
        self.right_notebook.add(tab_logs, text="Logs")
        self.right_notebook.add(tab_commands, text="Commands")

        self._build_stats_tab(tab_stats)
        self._build_logs_tab(tab_logs)
        self._build_commands_tab(tab_commands)

    # ------------------------------------------------------------------
    def _open_dashboard(self):
        try:
            url = self.dashboard_server.start()
        except OSError as exc:
            messagebox.showerror("Dashboard unavailable", str(exc))
            return
        self.log_message(f"Web dashboard running at {url}")
        if not webbrowser.open_new_tab(url):
            messagebox.showinfo("Web dashboard", f"Open this address in your browser:\n{url}")

    def _show_live(self):
        self.dashboard.pack_forget()
        self.live.pack(side="left", fill="both", expand=True)
        self.live_nav.configure(style="Accent.TButton")
        self.charts_nav.configure(style="TButton")
        self._update_radio_bar()

    def _show_charts(self):
        self.live.disarm()
        self.live.pack_forget()
        self.dashboard.pack(side="left", fill="both", expand=True)
        if self.charts_pending:
            self._render_main_view()
        if not self.cards:
            self.view_title.configure(text="Choose a sensor or group on the left")
        self.live_nav.configure(style="TButton")
        self.charts_nav.configure(style="Accent.TButton")

    def send_manual(self, can_id, data, extended):
        # Use exactly the same radio-only envelope as the waveform demo.
        link = self.serial_thread
        if link is None or not link.is_open():
            raise ValueError("Connect the STM32 on this computer first.")
        snap = self.radio_monitor.snapshot()
        if snap["car_age"] is None or snap["car_age"] > CAR_STATUS_TIMEOUT_S:
            raise ValueError("Waiting for a current STM32 radio report. Check the port and firmware.")
        if extended and can_id == PROBE_CAN_ID:
            raise ValueError("Extended ID 1FFFFFF0 is reserved for link probes.")
        frame = encode_radio_test_frame(can_id, data, extended=extended)
        error = link.send_bytes(frame)
        if error:
            self.radio_monitor.on_test_error(error)
            raise ValueError(error)
        self.radio_monitor.on_test_sent([(can_id, data, extended)], None)

    def _build_stats_tab(self, stats_frame):
        ttk.Label(stats_frame, text="VEHICLE STATS", style="Header.TLabel", background=PANEL).pack(
            anchor="w", padx=14, pady=(14, 10))

        self.stat_labels = {}
        for key in self.model.car_stats:
            box = ttk.Frame(stats_frame, style="Panel.TFrame")
            box.pack(fill="x", padx=14, pady=4)
            ttk.Label(box, text=key, style="Stat.TLabel").pack(anchor="w")
            val = ttk.Label(box, text="--", style="StatValue.TLabel")
            val.pack(anchor="w")
            self.stat_labels[key] = val

        ttk.Label(stats_frame, text="DATA SOURCE", style="Stat.TLabel", background=PANEL).pack(
            anchor="w", padx=14, pady=(10, 2))
        self.source_lbl = ttk.Label(stats_frame, text="USB", style="StatValue.TLabel")
        self.source_lbl.pack(anchor="w", padx=14)

    # ------------------------------------------------------------------
    def _build_logs_tab(self, logs_frame):
        ttk.Label(logs_frame, text="ERROR / WARNING LOGS", style="Header.TLabel", background=PANEL).pack(
            anchor="w", padx=14, pady=(14, 6))

        log_container = ttk.Frame(logs_frame, style="Panel.TFrame")
        log_container.pack(fill="both", expand=True, padx=14, pady=(0, 14))

        scrollbar = ttk.Scrollbar(log_container)
        scrollbar.pack(side="right", fill="y")

        # Replace Listbox with a Text widget for advanced padding and lines
        self.log_text = tk.Text(
            log_container,
            bg=CARD,
            fg=FG,
            highlightthickness=0,
            borderwidth=0,
            font=("Cascadia Mono", 9),
            yscrollcommand=scrollbar.set,
            state="disabled",
            wrap="word",
            padx=10,  # Inner side padding
            pady=10
        )
        self.log_text.pack(side="left", fill="both", expand=True)
        scrollbar.config(command=self.log_text.yview)

        # Configure tags: Much brighter default font (FG instead of MUTED) and top/bottom padding
        self.log_text.tag_configure("INFO", foreground=FG, spacing1=6, spacing3=6)
        self.log_text.tag_configure("WARN", foreground=WARN, spacing1=6, spacing3=6)
        self.log_text.tag_configure("ERROR", foreground=BAD, spacing1=6, spacing3=6)
    # ------------------------------------------------------------------
    def _build_commands_tab(self, commands_frame):
        """Diagnostic commands panel. Sends over the same Serial_TypeDef
        framing the STM32 expects (see serial.c/serial.h) -- wire the
        actual write into _on_send_command() once a real serial port is
        opened; for now it just records what would be sent."""
        ttk.Label(commands_frame, text="LOCAL COMMAND PREVIEW", style="Header.TLabel",
                  background=PANEL).pack(anchor="w", padx=14, pady=(14, 6))

        entry_row = ttk.Frame(commands_frame, style="Panel.TFrame")
        entry_row.pack(fill="x", padx=14, pady=(0, 4))

        ttk.Label(entry_row, text="ID (hex)", style="Stat.TLabel").grid(row=0, column=0, sticky="w")
        ttk.Label(entry_row, text="Data (hex bytes)", style="Stat.TLabel").grid(row=0, column=1, sticky="w", padx=(8, 0))

        self.cmd_id_var = tk.StringVar()
        self.cmd_data_var = tk.StringVar()

        id_entry = ttk.Entry(entry_row, textvariable=self.cmd_id_var, width=8)
        id_entry.grid(row=1, column=0, sticky="w")

        data_entry = ttk.Entry(entry_row, textvariable=self.cmd_data_var, width=20)
        data_entry.grid(row=1, column=1, sticky="w", padx=(8, 0))
        data_entry.bind("<Return>", lambda e: self._on_send_command())

        ttk.Button(commands_frame, text="Preview command", style="Accent.TButton",
                   command=self._on_send_command).pack(fill="x", padx=14, pady=(8, 10))

        ttk.Label(commands_frame, text="COMMAND HISTORY", style="Stat.TLabel", background=PANEL).pack(
            anchor="w", padx=14, pady=(0, 4))

        cmd_container = ttk.Frame(commands_frame, style="Panel.TFrame")
        cmd_container.pack(fill="both", expand=True, padx=14, pady=(0, 14))

        cmd_scrollbar = ttk.Scrollbar(cmd_container)
        cmd_scrollbar.pack(side="right", fill="y")

        self.cmd_listbox = tk.Listbox(
            cmd_container,
            bg=CARD,
            fg=FG,
            selectbackground=CARD,
            highlightthickness=0,
            borderwidth=0,
            font=("Cascadia Mono", 9),
            yscrollcommand=cmd_scrollbar.set
        )
        self.cmd_listbox.pack(side="left", fill="both", expand=True)
        cmd_scrollbar.config(command=self.cmd_listbox.yview)

    def _on_send_command(self):
        id_text = self.cmd_id_var.get().strip()
        data_text = self.cmd_data_var.get().strip()
        if not id_text:
            messagebox.showinfo("Command ID required", "Enter a command/frame ID (hex) to send.")
            return
        try:
            cmd_id = int(id_text, 16)
            data_bytes = bytes.fromhex(data_text.replace(" ", "")) if data_text else b""
            if len(data_bytes) > 8:
                raise ValueError("data must be at most 8 bytes")
        except ValueError as exc:
            messagebox.showerror("Invalid command", f"Could not parse command:\n{exc}")
            return

        # TODO: once a real serial port is wired up, transmit this as a
        # Serial_TypeDef frame (id, length, data[8]) here instead of just
        # logging it -- matches the framing the STM32 firmware parses in
        # Serial_Receive() (serial.c).
        timestamp = datetime.now().strftime("%H:%M:%S")
        data_display = data_bytes.hex(" ") if data_bytes else "--"
        self.cmd_listbox.insert("end", f"[{timestamp}] Preview id=0x{cmd_id:02X} data={data_display}")
        self.cmd_listbox.see("end")
        self.cmd_data_var.set("")

    def log_message(self, text, level="INFO"):
        """Appends a timestamped log message to the Error/Warning log pane."""
        timestamp = datetime.now().strftime("%H:%M:%S")
        formatted_msg = f"[{timestamp}] {text}\n"
        
        # Map the incoming level to our configured text tags
        tag = level if level in ("WARN", "ERROR") else "INFO"
        if level == "BAD": 
            tag = "ERROR"
        
        # Unlock the text widget to inject new lines
        self.log_text.config(state="normal")
        
        # Insert the log text with its spacing and color tag
        self.log_text.insert("end", formatted_msg, tag)
        
        # Create and insert a 1px tall frame as a HORIZONTAL divider
        # Set a fixed width of 380px to perfectly span your 420px panel minus padding
        sep = tk.Frame(self.log_text, bg="#2a3140", height=1, width=380)
        self.log_text.window_create("end", window=sep)
        self.log_text.insert("end", "\n")
        
        # Auto-scroll to the bottom and lock the widget again
        self.log_text.see("end")
        self.log_text.config(state="disabled")

    # ------------------------------------------------------------------
    def _seed_demo_data(self):
        self.model.seed_default_sensors()

    # ------------------------------------------------------------------
    # Tree handling
    # ------------------------------------------------------------------
    def _refresh_tree(self, keep_selection=True):
        prev = self.selected_key
        self.tree.delete(*self.tree.get_children())
        self._tree_live = {}  # tree item -> live state last drawn (see _ui_loop)

        for cid, cluster in self.model.clusters.items():
            sensors = self.model.sensors_in_cluster(cid)
            node = self.tree.insert("", "end", iid=f"cluster::{cid}",
                                     text=f"  {cluster.name}  ({len(sensors)})", open=True)
            for s in sensors:
                self.tree.insert(node, "end", iid=f"sensor::{s.id}",
                                  text=f"    {s.name}  \u2014 {_format_sensor_value(s)}",
                                  image=self.dot_live if s.is_live() else self.dot_dead)

        unassigned = self.model.unassigned_sensors()
        if unassigned:
            node = self.tree.insert("", "end", iid="unassigned::_",
                                     text=f"  Unassigned  ({len(unassigned)})", open=True)
            for s in unassigned:
                self.tree.insert(node, "end", iid=f"sensor::{s.id}",
                                  text=f"    {s.name}  \u2014 {_format_sensor_value(s)}",
                                  image=self.dot_live if s.is_live() else self.dot_dead)

        if keep_selection:
            kind, key = prev
            targets = []
            
            if kind == "cluster" and key and key in self.model.clusters:
                targets.append(f"cluster::{key}")
            elif kind == "sensor" and key and key in self.model.sensors:
                targets.append(f"sensor::{key}")
            elif kind == "unassigned":
                targets.append("unassigned::_")
            elif kind == "multi":
                for sid in key:
                    if sid in self.model.sensors:
                        targets.append(f"sensor::{sid}")
            
            # Re-apply all valid selections
            valid_targets = [t for t in targets if self.tree.exists(t)]
            if valid_targets:
                self.tree.selection_set(valid_targets)

    def _reopen_selected_chart(self, event):
        # Clicking an already-selected row need not fire TreeviewSelect.
        if self.live.winfo_ismapped() and self.tree.identify_row(event.y) in self.tree.selection():
            self._show_charts()

    def _on_tree_select(self, _event):
        sel = self.tree.selection()
        if not sel:
            return

        self.charts_pending = False  # the new selection is rendered below
        self._show_charts()
        if len(sel) == 1:
            item = sel[0]
            if item.startswith("cluster::"):
                self.selected_key = ("cluster", item.split("::", 1)[1])
            elif item.startswith("sensor::"):
                self.selected_key = ("sensor", item.split("::", 1)[1])
            elif item.startswith("unassigned::"):
                self.selected_key = ("unassigned", None)
        else:
            # Handle Ctrl+Click multi-selections
            selected_sids = []
            for item in sel:
                if item.startswith("sensor::"):
                    sid = item.split("::", 1)[1]
                    if sid not in selected_sids:
                        selected_sids.append(sid)
                elif item.startswith("cluster::"):
                    cid = item.split("::", 1)[1]
                    for s in self.model.sensors_in_cluster(cid):
                        if s.id not in selected_sids:
                            selected_sids.append(s.id)
            self.selected_key = ("multi", selected_sids)
            
        self._render_main_view()

    # ------------------------------------------------------------------
    # Main view rendering
    # ------------------------------------------------------------------
    def _render_main_view(self):
        # Source changes invalidate the graphs. Build them when their page
        # has real dimensions, avoiding a full Matplotlib rebuild off-screen.
        self.charts_pending = not self.dashboard.winfo_manager()
        if self.charts_pending:
            return
        for child in self.card_holder.winfo_children():
            child.destroy()
        self.cards = {}

        self.grid_canvas.unbind("<Configure>")
    
        self.grid_canvas.bind("<Configure>", lambda e: (
        self.grid_canvas.itemconfigure(self.card_holder_id, width=e.width),
        self.grid_canvas.configure(scrollregion=self.grid_canvas.bbox("all"))
        ))

        kind, key = self.selected_key
        if kind == "cluster":
            cluster = self.model.clusters.get(key)
            title = cluster.name if cluster else ""
            sensors = self.model.sensors_in_cluster(key)
            cols = 2
        elif kind == "sensor":
            sensor = self.model.sensors.get(key)
            title = subsystem_name(sensor.frame_id) if (sensor and sensor.frame_id is not None) else (sensor.name if sensor else "")
            sensors = [sensor] if sensor else []
            cols = 1
        
        elif kind == "multi":
            title = f"Custom View ({len(key)} Sensors)"
            sensors = [self.model.sensors.get(sid) for sid in key if self.model.sensors.get(sid)]
            cols = 2 if len(sensors) > 1 else 1

        else:
            title = "Unassigned Sensors"
            sensors = self.model.unassigned_sensors()
            cols = 2

        self.view_title.configure(text=title)

        self.card_holder.grid_columnconfigure(0, weight=1)
        self.card_holder.grid_columnconfigure(1, weight=1 if cols == 2 else 0)

        for i, s in enumerate(sensors):
            card_height = 6.5 if cols == 1 else 4.0
            card = SensorCard(self.card_holder, s, height=card_height)
           
            if cols == 1:
                card.grid(row=i, column=0, padx=5, pady=5, sticky="nsew")
                self.card_holder.grid_rowconfigure(i, weight=1)
                self.update_idletasks()
                canvas_height = self.grid_canvas.winfo_height()
                self.grid_canvas.itemconfigure(self.card_holder_id, height=canvas_height - 20)
            else:
                self.grid_canvas.itemconfigure(self.card_holder_id, height=0)
                card.grid(row=i // cols, column=i % cols, padx=10, pady=10, sticky="nsew")
                self.card_holder.grid_rowconfigure(i // cols, weight=1)
                
            self.cards[s.id] = card

        
        


    # ------------------------------------------------------------------
    # Actions
    # ------------------------------------------------------------------
    def _on_upload_bin(self):

        # tk's "*FileDialog*geometry" option only affects Tk's own legacy
        # dialog and is ignored by the modern tk_getOpenFile dialog used on
        # most Linux desktops, which is why the box stays tiny. Instead,
        # watch for the dialog's Toplevel window to appear and force its
        # size directly with wm geometry/minsize.
        before = set(self.tk.call('winfo', 'children', '.'))

        def _enlarge_dialog(attempts=40):
            after = set(self.tk.call('winfo', 'children', '.'))
            new_windows = after - before
            resized = False
            for w in new_windows:
                try:
                    self.tk.call('wm', 'geometry', w, '1100x750')
                    self.tk.call('wm', 'minsize', w, 900, 600)
                    resized = True
                except Exception:
                    pass
            if not resized and attempts > 0:
                self.after(15, lambda: _enlarge_dialog(attempts - 1))

        self.after(15, _enlarge_dialog)

        path = filedialog.askopenfilename(
            title="Upload BIN file",
            filetypes=[("BIN files", "*.bin *.BIN"), ("All files", "*.*")])
        if not path:
            return
        try:
            sensor_count, frame_count = self.model.load_bin_file(path)
        except Exception as exc:
            messagebox.showerror("Failed to load BIN file", f"Could not read this BIN file:\n{exc}")
            return

        self._stop_serial_thread()
        self._stop_radio_thread()
        self.source_lbl.configure(text=os.path.basename(path))
        
        self.selected_key = ("cluster", None)
        self._refresh_tree(keep_selection=False)
        self._render_main_view()
        messagebox.showinfo(
            "BIN file loaded",
            "Loaded data from the .bin file")
        
        if hasattr(self, 'connect_btn'):
            self.connect_btn.configure(text="CONNECT")
            
        self.source_lbl.configure(text=os.path.basename(path))

    def _toggle_usb(self):
        # If we are already connected, disconnect instead
        if self.serial_thread is not None:
            self._stop_serial_thread()
            self.connect_btn.configure(text="CONNECT")
            if self.model.data_source != "Radio":
                self.source_lbl.configure(text="Disconnected")
            self.log_message("Disconnected from USB.", level="WARN")
            return

        # Otherwise, run the connection logic
        if not PYSERIAL_AVAILABLE:
            messagebox.showerror(
                "pyserial not installed",
                "Live USB mode needs pyserial.\n\nInstall it with:\n    pip install pyserial")
            return

        port = self.usb_port_var.get().strip()
        if not port:
            messagebox.showinfo("Select a port", "Enter the COM port the STM32 is on (e.g. COM5 or /dev/ttyACM0).")
            return
        try:
            baud = int(self.usb_baud_var.get().strip())
        except ValueError:
            messagebox.showerror("Invalid baud rate", "Baud rate must be a number.")
            return

        if self.radio_thread is not None and port.casefold() == self.radio_thread.port.casefold():
            messagebox.showerror("Port in use",
                                 f"{port} is the pit receiver's port. Enter the STM32's port here.")
            return

        if baud <= 0:
            messagebox.showerror("Invalid baud rate", "Choose a positive baud rate, normally 115200.")
            return
        self._stop_serial_thread()

        # While the pit radio drives the charts, this link only carries the
        # car's status frames and the loopback test.
        if self.radio_thread is None:
            self.model.data_source = "USB"
            self.source_lbl.configure(text=f"USB ({port})")

        self.radio_monitor.usb_opened()
        self.serial_thread = SerialLinkThread(
            self.model, port, baud,
            on_error=lambda msg: self.after(0, lambda: self.log_message(msg, level="ERROR")),
            on_sd_log=lambda msg, level: self.after(0, lambda: self.log_message(msg, level=level)),
            on_radio_status=self.radio_monitor.on_car_status,
            on_car_frame=self.radio_monitor.on_car_frame)
        self.serial_thread.start()
        
        # Change button text to indicate we are actively connected
        self.connect_btn.configure(text="DISCONNECT")
        self.log_message(f"Connecting to {port} @ {baud} baud for live telemetry.", level="INFO")

    def _stop_serial_thread(self):
        self._stop_loopback()  # it sends through this link
        if self.serial_thread is not None:
            self.serial_thread.stop()
            self.serial_thread = None
        self.radio_monitor.usb_closed()
        self.live.disarm()

    # ------------------------------------------------------------------
    # Pit radio (ESP32 receiver) and the laptop loopback test
    # ------------------------------------------------------------------
    def _toggle_radio(self):
        if self.radio_thread is not None:
            self._stop_radio_thread()
            self.log_message("Disconnected from the pit receiver.", level="WARN")
            return

        if not PYSERIAL_AVAILABLE:
            messagebox.showerror(
                "pyserial not installed",
                "The pit radio needs pyserial.\n\nInstall it with:\n    pip install pyserial")
            return
        port = self.radio_port_var.get().strip()
        if not port:
            messagebox.showinfo("Select a port",
                                "Enter the COM port of the pit ESP32 (e.g. COM7 or /dev/ttyUSB0).")
            return
        if self.serial_thread is not None and port.casefold() == self.serial_thread.port.casefold():
            messagebox.showerror("Port in use",
                                 f"{port} is the car's STM32 port. Pick the pit ESP32's port.")
            return

        # The radio now drives the charts. An open STM32 link stays open for
        # its status frames and the loopback test.
        self.model.set_live_source("Radio")
        Sensor.live_timeout_s = RADIO_LIVE_TIMEOUT_S
        self.radio_monitor.pit_opened(port)
        self.radio_thread = RadioLinkThread(
            self.model, self.radio_monitor, port,
            on_error=lambda msg: self.after(0, lambda: self.log_message(msg, level="ERROR")),
            on_exit=lambda thread: self.after(0, lambda: self._on_radio_thread_exit(thread)))
        self.radio_thread.start()

        self.radio_btn.configure(text="DISCONNECT")
        self.source_lbl.configure(text=f"Radio ({port})")
        self._render_main_view()
        self.log_message(f"Listening to the pit receiver on {port}. The charts now show radio data.",
                         level="INFO")

    def _on_radio_thread_exit(self, thread):
        # The port failed to open or was unplugged: undo the connection.
        if thread is self.radio_thread:
            self._stop_radio_thread()

    def _stop_radio_thread(self, restore=True):
        thread, self.radio_thread = self.radio_thread, None
        if thread is not None:
            thread.stop()
        self.radio_monitor.pit_closed()
        Sensor.live_timeout_s = LIVE_TIMEOUT_S
        if not restore:
            return
        self.radio_btn.configure(text="CONNECT")
        if self.model.data_source == "Radio":
            self.model.set_live_source("USB")
            self.source_lbl.configure(
                text=f"USB ({self.serial_thread.port})" if self.serial_thread else "Disconnected")
            self._render_main_view()

    def _radio_snapshot(self):
        snap = self.radio_monitor.snapshot()
        snap["usb_frames"] = self.model.is_serial_synced()
        return snap

    def _start_loopback(self, rate_hz, include_sensors, parent=None):
        if self.serial_thread is None or not self.serial_thread.is_open():
            messagebox.showinfo(
                "Connect the car first",
                "The loopback test sends simulated CAN frames through the car's STM32 and its "
                "Ra-02.\n\nConnect the STM32's port with CONNECT in Live telemetry first.",
                parent=parent or self)
            return False
        self._stop_loopback()
        self.radio_monitor.start_test(rate_hz, include_sensors)
        self.loopback_thread = RadioLoopbackThread(
            self.model, self.radio_monitor, lambda: self.serial_thread, rate_hz, include_sensors,
            on_error=lambda msg: self.after(0, lambda: self.log_message(msg, level="WARN")))
        self.loopback_thread.start()
        self.log_message(f"Loopback radio test started at {rate_hz} Hz.", level="INFO")
        return True

    def _stop_loopback(self):
        thread, self.loopback_thread = self.loopback_thread, None
        if thread is not None:
            thread.stop()
            self.radio_monitor.stop_test()
            self.log_message("Loopback radio test stopped.", level="INFO")

    def _open_radio_monitor(self):
        if self.monitor_window is not None and self.monitor_window.winfo_exists():
            self.monitor_window.deiconify()
            self.monitor_window.lift()
            return
        self.monitor_window = RadioMonitorWindow(self)

    def _on_new_sensor(self):
        dlg = AddSensorDialog(self)
        self.wait_window(dlg)
        if dlg.result:
            frame_id, name, dtype, multiplier, unit, byte_start, byte_end = dlg.result
            sid = self.model.add_sensor_definition(
                frame_id, name, dtype, multiplier, unit, byte_start, byte_end)
            self.selected_key = ("sensor", sid)
            self._refresh_tree()
            self._render_main_view()

    def _on_modify_sensor(self):
        kind, key = self.selected_key
        if kind != "sensor":
            messagebox.showinfo("Select a sensor", "Select a sensor in the tree to modify its properties.")
            return
            
        sensor = self.model.sensors.get(key)
        if sensor:
            # Pass the existing sensor into the dialog to trigger the pre-fill
            dlg = AddSensorDialog(self, sensor=sensor)
            self.wait_window(dlg)
            
            if dlg.result:
                # Unpack the returned edits
                frame_id, name, dtype, multiplier, unit, byte_start, byte_end = dlg.result
                
                # Apply them to the model
                self.model.modify_sensor_definition(
                    key, frame_id, name, dtype, multiplier, unit, byte_start, byte_end)
                
                # Refresh UI
                self._refresh_tree()
                self._render_main_view()

    def _on_remove_sensor(self):
        kind, key = self.selected_key
        if kind != "sensor":
            messagebox.showinfo("Select a sensor", "Select a sensor in the tree to remove it.")
            return
        sensor = self.model.sensors.get(key)
        if sensor and messagebox.askyesno("Remove sensor", f"Remove sensor '{sensor.name}'?"):
            self.model.remove_sensor(key)
            self.selected_key = ("cluster", None)
            self._refresh_tree(keep_selection=False)
            self._render_main_view()

    def _on_pause(self):
        self.model.paused = not self.model.paused
        self.pause_btn.configure(text="RESUME" if self.model.paused else "PAUSE")
        color = WARN if self.model.paused else GOOD

    def _on_export(self):
        kind, key = self.selected_key
        
        # --- Single Sensor Export ---
        if kind == "sensor":
            sensor = self.model.sensors.get(key)
            if not sensor:
                return
            path = filedialog.asksaveasfilename(
                defaultextension=".xlsx", initialfile=f"{sensor.name}_{sensor.id}.xlsx",
                filetypes=[("Excel workbook", "*.xlsx")])
            if not path:
                return
                
            # Full history from the bin (not just the charting-window cap)
            hist_copy = self.model.full_sensor_history(sensor)

            self._export_sensor_to_sheet(Workbook().active, sensor, hist_copy, save_path=path, standalone=True)
            messagebox.showinfo("Exported", f"Saved {sensor.name} to:\n{path}")

        # --- Group Export (Subsystems, Unassigned, or Custom Multi-Select) ---
        elif kind in ("cluster", "unassigned", "multi"):
            if kind == "cluster":
                sensors = self.model.sensors_in_cluster(key)
                default_name = self.model.clusters[key].name
            elif kind == "unassigned":
                sensors = self.model.unassigned_sensors()
                default_name = "Unassigned"
            else: # kind == "multi"
                sensors = [self.model.sensors.get(sid) for sid in key if self.model.sensors.get(sid)]
                default_name = "Custom_View"

            if not sensors:
                messagebox.showinfo("Nothing to export", "No sensors to export here.")
                return
                
            path = filedialog.asksaveasfilename(
                defaultextension=".xlsx", initialfile=f"{default_name}.xlsx",
                filetypes=[("Excel workbook", "*.xlsx")])
            if not path:
                return
                
            wb = Workbook()
            wb.remove(wb.active)
            for s in sensors:
                # Full history from the bin (not just the charting-window cap)
                hist_copy = self.model.full_sensor_history(s)

                ws = wb.create_sheet(title=s.name[:31] or s.id)
                self._export_sensor_to_sheet(ws, s, hist_copy)
                
            wb.save(path)
            messagebox.showinfo("Exported", f"Saved {len(sensors)} sensor(s) to:\n{path}")
            
        else:
            messagebox.showinfo("Select something", "Select a sensor, cluster, or Custom View first.")
            
    @staticmethod
    def _export_sensor_to_sheet(ws, sensor, history_copy, save_path=None, standalone=False):
        ws.title = ws.title if not standalone else sensor.name[:31]
        ws.append(["Sensor ID", sensor.id])
        ws.append(["Sensor Name", sensor.name])
        ws.append(["Unit", sensor.unit])
        ws.append([])
        ws.append(["Relative Time (s)", f"Value ({sensor.unit})"])
        
        # Iterate over the safe thread-locked copy instead of the live deque
        for ts_sec, val in history_copy:
            val_out = round(val, 3) if isinstance(val, (int, float)) else val
            ws.append([round(ts_sec, 3), val_out])
            
        if standalone and save_path:
            ws.parent.save(save_path)

    # ------------------------------------------------------------------
    # UI refresh loop (runs on the Tk main thread only)
    # ------------------------------------------------------------------
    def _visible_card_band(self):
        """Screen y-range of the scrollable chart area, or None when the
        window is minimised or hidden."""
        canvas = self.grid_canvas
        if not canvas.winfo_viewable():
            return None
        top = canvas.winfo_rooty()
        return top, top + canvas.winfo_height()

    @staticmethod
    def _card_on_screen(card, view):
        if view is None:
            return False
        try:
            top = card.winfo_rooty()
            return top < view[1] and top + card.winfo_height() > view[0]
        except tk.TclError:
            return False

    def _ui_loop(self):
        # Keep the PAUSE/RESUME button and status dot in sync even when the
        # model pauses itself (e.g. BIN playback hitting end of file), not
        # just when the user clicks Pause.
        # (main3 also redrew a "status_dot" canvas here that is never
        # created, so the first pause -- e.g. a BIN file reaching its end --
        # raised AttributeError and stopped this loop for good.)
        want_text = "RESUME" if self.model.paused else "PAUSE"
        if self.pause_btn.cget("text") != want_text:
            self.pause_btn.configure(text=want_text)

        if self.serial_thread is not None and not self.serial_thread.is_alive():
            self._stop_serial_thread()
            self.connect_btn.configure(text="CONNECT")
            if self.model.data_source == "USB":
                self.source_lbl.configure(text="Disconnected")

        try:
            self._update_radio_bar()
        except Exception as exc:  # the radio row must never stop the dashboard refresh
            if not getattr(self, "_radio_bar_failed", False):
                self._radio_bar_failed = True
                self.log_message(f"Radio status display error: {exc}", level="ERROR")

        if self.dashboard.winfo_ismapped():
            view = self._visible_card_band()
            for card in self.cards.values():
                card.refresh(is_paused=self.model.paused, visible=self._card_on_screen(card, view))

        for key, lbl in self.stat_labels.items():
            v = self.model.car_stats[key]
            if key == "GEAR":
                lbl.configure(text=str(int(v)))
            elif key == "BATTERY":
                lbl.configure(text=f"{v:.1f} V")
            elif key == "ENGINE TEMP":
                lbl.configure(text=f"{v:.0f} \u00b0C")
            elif key == "SPEED":
                lbl.configure(text=f"{v:.0f} km/h")
            else:
                lbl.configure(text=f"{v:,.0f}")

        # keep the tree's live numbers current without losing selection/scroll
        for item in self.tree.get_children():
            if item.startswith("cluster::"):
                cid = item.split("::", 1)[1]
                sensors = self.model.sensors_in_cluster(cid)
                self.tree.item(item, text=f"  {self.model.clusters[cid].name}  ({len(sensors)})")
                for child in self.tree.get_children(item):
                    sid = child.split("::", 1)[1]
                    s = self.model.sensors.get(sid)
                    if s:
                        new_text = f"    {s.name}  \u2014 {_format_sensor_value(s)}"
                        current_text = self.tree.item(child, "text")
                        live = s.is_live()

                        # Only repaint if the value or the live dot ACTUALLY
                        # changed (checking the text alone left the dot green
                        # after the data stopped, because the text froze too).
                        if new_text != current_text or self._tree_live.get(child) != live:
                            self._tree_live[child] = live
                            self.tree.item(child, text=new_text, image=self.dot_live if live else self.dot_dead)
            elif item == "unassigned::_":
                for child in self.tree.get_children(item):
                    sid = child.split("::", 1)[1]
                    s = self.model.sensors.get(sid)
                    if s:
                        self.tree.item(child, text=f"    {s.name}  \u2014 {_format_sensor_value(s)}",
                                        image=self.dot_live if s.is_live() else self.dot_dead)

        self.after(700, self._ui_loop)

    def _update_radio_bar(self):
        snap = self._radio_snapshot()
        usb = "Disconnected"
        if snap["usb_connected"]:
            usb = "Synced" if snap["usb_frames"] else "Waiting for data"
        pit = "Disconnected"
        if snap["pit_connected"]:
            pit = "Receiving" if radio_link_level(snap) == "good" else "Listening"
        demo = "   /   Demo running" if snap["test_running"] else ""
        self.link_status.configure(text=f"STM32    {usb}{demo}\nESP32     {pit}")
        if self.live.winfo_manager():
            self.live.refresh(snap, CAR_RADIO_STATES, CAR_STATUS_TIMEOUT_S)

        if self.model.data_source == "Radio":
            Sensor.live_timeout_s = snap["sensor_timeout"]

    def _on_close(self):
        self.dashboard_server.close()
        self.sim_thread.stop()
        self._stop_radio_thread(restore=False)
        self._stop_serial_thread()
        self.destroy()

    def _on_mousewheel(self, event):
        if self.live.winfo_ismapped():
            if event.widget.winfo_toplevel() == self and event.widget.winfo_class() != "TCombobox":
                self.live.scroll(event)
            return
        if not self.grid_canvas.winfo_exists():
            return
            
        if event.num == 4:    # Linux scroll up
            self.grid_canvas.yview_scroll(-1, "units")
        elif event.num == 5:  # Linux scroll down
            self.grid_canvas.yview_scroll(1, "units")
        else:                 # Windows & macOS
            self.grid_canvas.yview_scroll(int(-1 * (event.delta / 120)), "units")

if __name__ == "__main__":
    App().mainloop()
