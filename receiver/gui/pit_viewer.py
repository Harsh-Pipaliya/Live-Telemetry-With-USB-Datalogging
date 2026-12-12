"""Live CAN telemetry from the ESP32 pit receiver's USB-to-UART port."""
import csv
import math
import time
import tkinter as tk
from collections import deque
from tkinter import filedialog, ttk

import serial
from serial.tools import list_ports


HEADINGS = ("Packet", "Car time (ms)", "CAN ID", "Format", "Frame", "DLC",
            "Data (hex)", "RSSI (dBm)", "SNR (dB)")
WIDTHS = (65, 110, 110, 85, 80, 45, 200, 95, 85)
MAX_ROWS = 2000


def frame_values(fields):
    _, seq, stamp, can_id, fmt, kind, dlc, payload, rssi, snr = fields
    seq, stamp, dlc = int(seq), int(stamp), int(dlc)
    extended = {"S": False, "X": True}[fmt]
    remote = {"D": False, "R": True}[kind]
    ident = int(can_id, 16)
    data = bytes.fromhex(payload)
    if not (0 <= seq <= 65535 and 0 <= stamp <= 0xFFFFFFFF and 0 <= dlc <= 8
            and 0 <= ident <= (0x1FFFFFFF if extended else 0x7FF)
            and len(data) == (0 if remote else dlc)
            and math.isfinite(float(rssi)) and math.isfinite(float(snr))):
        raise ValueError("Invalid CAN record")
    return (seq, stamp, f"0x{ident:0{8 if extended else 3}X}",
            "Extended" if extended else "Standard", "Remote" if remote else "Data",
            dlc, data.hex(" ").upper(), rssi, snr)


class PitViewer:
    def __init__(self, root):
        self.root = root
        self.port = None
        self.pending = bytearray()
        self.history = deque()
        self.capture = None
        self.writer = None
        self.last_frame = None
        self.last_message = None
        self.radio_state = None

        root.title("Pit station • Live CAN telemetry")
        root.geometry("1000x560")
        panel = ttk.Frame(root, padding=16)
        panel.pack(fill="both", expand=True)
        toolbar = ttk.Frame(panel)
        toolbar.pack(fill="x")
        ttk.Label(toolbar, text="Serial port").pack(side="left")
        self.ports = ttk.Combobox(toolbar, width=24)
        self.ports.pack(side="left", padx=8)
        ttk.Button(toolbar, text="Refresh", command=self.refresh).pack(side="left")
        self.connect_button = ttk.Button(toolbar, text="Connect", command=self.toggle_port)
        self.connect_button.pack(side="left", padx=8)
        self.record_button = ttk.Button(toolbar, text="Record CSV", command=self.toggle_capture)
        self.record_button.pack(side="right")
        self.record_button.state(["disabled"])

        self.status = tk.StringVar(value="Disconnected")
        ttk.Label(panel, textvariable=self.status).pack(anchor="w", pady=(14, 3))
        self.stats = tk.StringVar()
        ttk.Label(panel, textvariable=self.stats).pack(anchor="w", pady=(0, 10))
        table = ttk.Frame(panel)
        table.pack(fill="both", expand=True)
        self.tree = ttk.Treeview(table, columns=HEADINGS, show="headings", selectmode="browse")
        for heading, width in zip(HEADINGS, WIDTHS):
            self.tree.heading(heading, text=heading, anchor="w")
            self.tree.column(heading, width=width, minwidth=width, anchor="w")
        vertical = ttk.Scrollbar(table, orient="vertical", command=self.tree.yview)
        horizontal = ttk.Scrollbar(table, orient="horizontal", command=self.tree.xview)
        self.tree.configure(yscrollcommand=vertical.set, xscrollcommand=horizontal.set)
        self.tree.grid(row=0, column=0, sticky="nsew")
        vertical.grid(row=0, column=1, sticky="ns")
        horizontal.grid(row=1, column=0, sticky="ew")
        table.columnconfigure(0, weight=1)
        table.rowconfigure(0, weight=1)
        self.notice = tk.StringVar()
        ttk.Label(panel, textvariable=self.notice).pack(anchor="w", pady=(6, 0))
        self.refresh()
        root.protocol("WM_DELETE_WINDOW", self.close)
        root.after(50, self.poll)

    def refresh(self):
        ports = sorted(p.device for p in list_ports.comports())
        self.ports["values"] = ports
        if not self.port and ports and self.ports.get() not in ports:
            self.ports.set(ports[0])

    def toggle_port(self):
        if self.port:
            self.disconnect("Disconnected")
            return
        name = self.ports.get().strip()
        if not name:
            self.status.set("Select or enter the receiver's serial port.")
            return
        try:
            self.port = serial.Serial(name, 115200, timeout=0)
        except (OSError, ValueError) as exc:
            self.status.set(f"Could not open {name} • {exc}")
            return
        self.pending.clear()
        self.last_frame = self.last_message = self.radio_state = None
        self.tree.delete(*self.tree.get_children())
        self.history.clear()
        self.stats.set("")
        self.notice.set("")
        self.ports.configure(state="disabled")
        self.connect_button.configure(text="Disconnect")
        self.record_button.state(["!disabled"])
        self.update_status()

    def stop_capture(self):
        file = self.capture
        self.capture = self.writer = None
        self.record_button.configure(text="Record CSV")
        if file:
            try:
                file.close()
                self.notice.set(f"Saved {file.name}")
            except OSError as exc:
                self.notice.set(f"CSV close failed • {exc}")

    def toggle_capture(self):
        if self.capture:
            self.stop_capture()
            return
        path = filedialog.asksaveasfilename(defaultextension=".csv",
                                            filetypes=[("CSV files", "*.csv")])
        if path:
            try:
                self.capture = open(path, "w", newline="", encoding="utf-8")
                self.writer = csv.writer(self.capture)
                self.writer.writerow(HEADINGS)
                self.capture.flush()
                self.record_button.configure(text="Stop recording")
                self.notice.set(f"Recording to {path}")
            except OSError as exc:
                self.stop_capture()
                self.notice.set(f"CSV recording failed • {exc}")

    def disconnect(self, message):
        self.stop_capture()
        if self.port:
            self.port.close()
            self.port = None
        self.ports.configure(state="normal")
        self.record_button.state(["disabled"])
        self.connect_button.configure(text="Connect")
        self.status.set(message)

    def consume(self, line):
        fields = line.decode("ascii").strip().split(",")
        if fields[0] == "STATUS":
            _, state, packets, frames, crc, invalid, breaks = fields
            if state not in ("ready", "offline"):
                return
            counts = tuple(map(int, (packets, frames, crc, invalid, breaks)))
            self.stats.set("Packets  %d     Frames  %d     CRC rejects  %d     "
                           "Format rejects  %d     Sequence breaks  %d" % counts)
            self.radio_state = state
        elif fields[0] == "CAN":
            values = frame_values(fields)
            item = self.tree.insert("", 0, values=values)
            self.history.append(item)
            if len(self.history) > MAX_ROWS:
                self.tree.delete(self.history.popleft())
            if self.capture:
                try:
                    self.writer.writerow(values)
                    self.capture.flush()
                except OSError as exc:
                    self.stop_capture()
                    self.notice.set(f"CSV recording interrupted • {exc}")
            self.last_frame = time.monotonic()
            self.radio_state = "ready"
        else:
            return  # ESP boot messages can share this port.
        self.last_message = time.monotonic()

    def update_status(self):
        now = time.monotonic()
        if self.last_message is None:
            state = "Waiting for receiver status"
        elif now - self.last_message > 6:
            state = "Receiver status interrupted"
        elif self.radio_state == "offline":
            state = "Radio offline • Check Ra-02 power and SPI wiring"
        elif self.last_frame is None:
            state = "Radio ready • Waiting for car data"
        else:
            age = int(now - self.last_frame)
            state = f"Radio ready • Last car frame {age} s ago"
        self.status.set(f"{self.port.port}  |  {state}")

    def poll(self):
        if self.port:
            try:
                self.pending.extend(self.port.read(min(self.port.in_waiting, 16384)))
                while b"\n" in self.pending:
                    end = self.pending.index(b"\n")
                    line = self.pending[:end]
                    del self.pending[:end + 1]
                    try:
                        self.consume(line)
                    except (ValueError, KeyError):
                        continue  # Partial line at attach, boot chatter or serial corruption.
                if len(self.pending) > 512:
                    self.pending.clear()
                self.update_status()
            except OSError as exc:
                self.disconnect(f"Serial connection lost • {exc}")
        self.root.after(50, self.poll)

    def close(self):
        self.disconnect("Disconnected")
        self.root.destroy()


if __name__ == "__main__":
    window = tk.Tk()
    PitViewer(window)
    window.mainloop()
