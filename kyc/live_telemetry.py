"""Live telemetry workspace for Bullz KYC. Serial I/O stays in the app's link classes."""
import time
import tkinter as tk
from tkinter import ttk

INK = "#edf2f7"
MUTED = "#aebacc"
GOLD = "#e0bd79"
BLUE = "#78c6ff"
GREEN = "#65dfb6"
RED = "#ff938c"
BASE = "#090e15"
PANEL = "#141d29"
FIELD = "#233146"
PAD_ID = 0x1FFFFFEF
KEYS = {"W": "Forward", "A": "Left", "S": "Back", "D": "Right", "-": "Neutral"}


def decode_pad(record):
    # A distinctive marker keeps ordinary radio records out of the pad display.
    if not record.extended or record.remote or record.can_id != PAD_ID:
        return None
    data = record.data
    if len(data) != 8 or data[:3] != b"KY1" or chr(data[3]) not in KEYS:
        return None
    key = chr(data[3])
    flags = data[4]
    sequence = int.from_bytes(data[5:], "little")
    return (f"{KEYS[key]}  [{key}]     Lights {'on' if flags & 1 else 'off'}"
            f"     Fan {'on' if flags & 2 else 'off'}     #{sequence}")


def custom_frame(identifier, mode, payload, extended):
    identifier = identifier.strip().lower().removeprefix("0x")
    if not identifier or any(c not in "0123456789abcdef" for c in identifier):
        raise ValueError("Enter a hexadecimal CAN ID, for example 700.")
    can_id = int(identifier, 16)
    if can_id > (0x1FFFFFFF if extended else 0x7FF):
        raise ValueError("Maximum ID is 1FFFFFFF for extended frames." if extended
                         else "Maximum standard ID is 7FF. Choose Extended for larger IDs.")
    if extended and can_id == PAD_ID:
        raise ValueError("Extended ID 1FFFFFEF is reserved for the WASD pad.")
    if mode == "Hex":
        try:
            data = bytes.fromhex(payload)
        except ValueError:
            raise ValueError("Use pairs of hex digits, for example AA 01 7D 55.") from None
    else:
        try:
            data = payload.encode("ascii")
        except UnicodeEncodeError:
            raise ValueError("Text accepts ASCII characters only.") from None
    if not 1 <= len(data) <= 8:
        raise ValueError("Enter 1 to 8 bytes per message.")
    return can_id, data, extended


def label(parent, text, color=INK, size=10, bold=False, **options):
    return tk.Label(parent, text=text, fg=color, bg=parent["bg"], anchor="w",
                    justify="left", font=("Bahnschrift", size, "bold" if bold else "normal"),
                    **options)


def button(parent, text, action, primary=False):
    return tk.Button(parent, text=text, command=action, bg=GOLD if primary else FIELD,
                     fg=BASE if primary else INK, activebackground=BLUE, activeforeground=BASE,
                     relief="flat", bd=0, highlightthickness=1, highlightcolor=BLUE,
                     highlightbackground=parent["bg"], padx=12, pady=7, cursor="hand2",
                     font=("Bahnschrift", 10, "bold"))


class LiveTelemetry(tk.Frame):
    def __init__(self, app, list_ports, rates):
        super().__init__(app, bg=BASE)
        self.app = app
        self.list_ports = list_ports
        self.rate = tk.StringVar(value="5 Hz")
        self.waveforms = tk.BooleanVar(value=True)
        self.key = "-"
        self.flags = self.sequence = 0
        self.armed = False
        self.held = set()
        self.canvas = tk.Canvas(self, bg=BASE, highlightthickness=0, yscrollincrement=36)
        scrollbar = ttk.Scrollbar(self, orient="vertical", command=self.canvas.yview)
        scrollbar.pack(side="right", fill="y")
        self.canvas.configure(yscrollcommand=scrollbar.set)
        self.canvas.pack(fill="both", expand=True)
        self.body = tk.Frame(self.canvas, bg=BASE, padx=22, pady=16)
        window = self.canvas.create_window(0, 0, anchor="nw", window=self.body)
        self.canvas.bind("<Configure>", lambda e: self.canvas.itemconfigure(window, width=e.width))
        self.body.bind("<Configure>", self._resize)

        # Keep both connection rows legible on narrow or scaled laptop screens.

        head = tk.Frame(self.body, bg=BASE)
        head.pack(fill="x")
        label(head, "Live telemetry", size=20, bold=True).pack(side="left")
        button(head, "Packet monitor", app._open_radio_monitor).pack(side="right")
        label(self.body, "Connect only the boards plugged into this computer. Either side can run alone.",
              MUTED).pack(fill="x", pady=(2, 12))
        links = tk.Frame(self.body, bg=BASE)
        links.pack(fill="x")
        links.columnconfigure((0, 1), weight=1, uniform="links")
        self.usb_port, self.usb_button, self.usb_info = self._connection(
            links, 0, "Car   /   STM32", app.usb_port_var, app._toggle_usb)
        self.pit_port, self.pit_button, self.pit_info = self._connection(
            links, 1, "Pit   /   ESP32-WROOM", app.radio_port_var, app._toggle_radio)

        metrics = tk.Frame(self.body, bg=BASE)
        metrics.pack(fill="x", pady=10)
        self.values = []
        for i, title in enumerate(("STM32 accepted", "Ra-02 TxDone", "Radio faults", "Pit packets")):
            metrics.columnconfigure(i, weight=1, uniform="metrics")
            box = tk.Frame(metrics, bg=PANEL, padx=12, pady=6)
            box.grid(row=0, column=i, sticky="ew", padx=(0 if i == 0 else 4, 0 if i == 3 else 4))
            label(box, title, MUTED, 9).pack(fill="x")
            value = label(box, "—", size=16, bold=True)
            value.pack(fill="x")
            self.values.append(value)

        tabs = self.tabs = ttk.Notebook(self.body)
        tabs.pack(fill="x")
        demo, pad, custom = [tk.Frame(tabs, bg=PANEL, padx=16, pady=12) for _ in range(3)]
        self.pad = pad
        for page, title in ((demo, "Sensor demo"), (pad, "WASD & toggles"), (custom, "Custom frame")):
            tabs.add(page, text=title)
        tabs.bind("<<NotebookTabChanged>>", self._tab_changed)
        self._demo(demo, rates)
        self._pad(pad)
        self._custom(custom)
        self.feedback = label(self.body, "Demo frames go to the radio only. CAN and SD logging are separate.", MUTED)
        self.feedback.pack(fill="x", pady=(8, 10))
        rx = tk.Frame(self.body, bg=PANEL, padx=16, pady=10)
        rx.pack(fill="x")
        label(rx, "Last received at the pit", BLUE, 11, True).pack(fill="x")
        self.received = label(rx, "Connect the ESP32 here to see incoming bytes.")
        self.received.pack(fill="x", pady=(4, 0))
        self.pad_received = label(rx, "", GREEN)
        self.pad_received.pack(fill="x")
        self.bind("<Unmap>", self.disarm)

    def _resize(self, event):
        self.canvas.configure(scrollregion=self.canvas.bbox("all"))
        car, pit = self.usb_port.master.master, self.pit_port.master.master
        narrow = event.width < 2 * max(car.winfo_reqwidth(), pit.winfo_reqwidth()) + 64
        if narrow != getattr(self, "_narrow", None):
            self._narrow = narrow
            car.grid_configure(columnspan=2 if narrow else 1, padx=0 if narrow else (0, 6))
            pit.grid_configure(row=1 if narrow else 0, column=0 if narrow else 1,
                               columnspan=2 if narrow else 1, padx=0 if narrow else (6, 0),
                               pady=(8, 0) if narrow else 0)

    def scroll(self, event):
        if self.body.winfo_height() > self.canvas.winfo_height():
            units = {4: -1, 5: 1}.get(event.num, -int(event.delta / 120))
            self.canvas.yview_scroll(units, "units")

    def _connection(self, parent, col, title, variable, action):
        area = tk.Frame(parent, bg=PANEL, padx=14, pady=10)
        area.grid(row=0, column=col, sticky="nsew", padx=(6, 0) if col else (0, 6))
        label(area, title, BLUE, 12, True).pack(fill="x")
        row = tk.Frame(area, bg=PANEL)
        row.pack(fill="x", pady=6)
        port = ttk.Combobox(row, textvariable=variable, width=9)
        port.configure(postcommand=lambda: port.configure(values=[p.device for p in self.list_ports()]))
        port.pack(side="left", fill="x", expand=True)
        if col == 0:
            self.baud = ttk.Entry(row, width=7, textvariable=self.app.usb_baud_var)
            self.baud.pack(side="left", padx=(6, 0))
        else:
            label(row, "115200", MUTED).pack(side="left", padx=(6, 0))
        connect = button(row, "CONNECT", action)
        connect.pack(side="right", padx=(6, 0))
        info = label(area, "", MUTED, 9)
        info.pack(fill="x")
        return port, connect, info

    def _demo(self, page, rates):
        label(page, "Simulated sensor data", size=13, bold=True).pack(fill="x")
        label(page, "Send a link probe each tick. Add waveforms for the configured sensors.", MUTED).pack(fill="x")
        row = tk.Frame(page, bg=PANEL)
        row.pack(fill="x", pady=12)
        rate = ttk.Combobox(row, state="readonly", width=7, textvariable=self.rate,
                            values=[f"{r} Hz" for r in rates])
        rate.pack(side="left")
        rate.bind("<<ComboboxSelected>>", lambda e: self.apply_options())
        tk.Checkbutton(row, text="Sensor waveforms", variable=self.waveforms, command=self.apply_options,
                       bg=PANEL, fg=INK, activebackground=PANEL, activeforeground=INK,
                       selectcolor=FIELD, font=("Bahnschrift", 10)).pack(side="left", padx=10)
        self.test = button(row, "Start demo", self.toggle_demo, True)
        self.test.pack(side="right")
        self.demo_info = label(page, "", GOLD)
        self.demo_info.pack(fill="x")

    def apply_options(self):
        rate, waves = int(self.rate.get().split()[0]), self.waveforms.get()
        monitor = self.app.radio_monitor
        monitor.rate_hz, monitor.include_sensors = rate, waves
        thread = self.app.loopback_thread
        if thread:
            thread.rate_hz, thread.include_sensors = rate, waves

    def toggle_demo(self):
        if self.app.loopback_thread:
            self.app._stop_loopback()
        else:
            self.apply_options()
            self.app._start_loopback(self.app.radio_monitor.rate_hz, self.waveforms.get())
        self.app._update_radio_bar()

    def _pad(self, page):
        self.enable = button(page, "Enable keyboard", self._focus_pad, True)
        self.enable.pack(anchor="w")
        self.enable.bind("<FocusOut>", self.disarm)
        self.enable.bind("<KeyPress>", self._press)
        self.enable.bind("<KeyRelease>", lambda e: self.held.discard(e.keysym.upper()))
        self.enable.bind("<Escape>", lambda e: self.pad.focus_set())
        row = tk.Frame(page, bg=PANEL)
        row.pack(fill="x", pady=6)
        self.directions = {}
        for i, key in enumerate("WASD"):
            control = button(row, key + "   " + KEYS[key], lambda k=key: self.send_pad(k, self.flags))
            control.grid(row=0, column=i, padx=(0, 6), sticky="ew")
            self.directions[key] = control
        button(row, "Clear", lambda: self.send_pad("-", 0)).grid(row=0, column=4)
        switches = tk.Frame(page, bg=PANEL)
        switches.pack(fill="x")
        self.switches = []
        for bit, name in enumerate(("Lights", "Fan")):
            control = button(switches, name + "   OFF",
                             lambda mask=1 << bit: self.send_pad(self.key, self.flags ^ mask))
            control.pack(side="left", padx=(0, 8))
            self.switches.append((control, name))
        label(page, "One frame per press. Clear sends neutral with both switches off.", MUTED, 9).pack(
            fill="x", pady=(6, 0))

    def _focus_pad(self):
        self.enable.focus_set()
        self.armed = True
        self.enable.configure(text="WASD active  /  Esc to exit", bg=GREEN)

    def disarm(self, event=None):
        self.armed = False
        self.held.clear()
        self.enable.configure(text="Enable keyboard", bg=GOLD)

    def _tab_changed(self, event):
        if self.tabs.select() != str(self.pad) and self.focus_get() == self.enable:
            self.tabs.focus_set()
        self.held.clear()

    def _press(self, event):
        key = event.keysym.upper()
        if key in {"W", "A", "S", "D"} and not event.state & 0xC:
            if key not in self.held and self.enable.winfo_ismapped() and self.armed:
                self.held.add(key)
                self.send_pad(key, self.flags)
            return "break"

    def send_pad(self, key, flags):
        # Keep all switches in each packet. The radio may replace a pending
        # record with a newer one, so a lost toggle must not invert later state.
        seq = (self.sequence + 1) & 0xFFFFFF
        data = b"KY1" + bytes([ord(key), flags]) + seq.to_bytes(3, "little")
        if self._send(PAD_ID, data, True):
            self.sequence, self.key, self.flags = seq, key, flags
            for k, control in self.directions.items():
                control.configure(bg=BLUE if key == k else FIELD, fg=BASE if key == k else INK)
            for i, (control, name) in enumerate(self.switches):
                on = flags & (1 << i)
                control.configure(text=name + ("   ON" if on else "   OFF"),
                                  bg=GREEN if on else FIELD, fg=BASE if on else INK)

    def _custom(self, page):
        label(page, "Single radio test frame", size=13, bold=True).pack(fill="x")
        row = tk.Frame(page, bg=PANEL)
        row.pack(fill="x", pady=(6, 10))
        label(row, "ID (hex)", MUTED).pack(side="left")
        self.identifier = ttk.Entry(row, width=11)
        self.identifier.insert(0, "700")
        self.identifier.pack(side="left", padx=8)
        self.format = ttk.Combobox(row, values=("Standard", "Extended"), state="readonly", width=11)
        self.format.current(0)
        self.format.pack(side="left")
        self.mode = ttk.Combobox(row, values=("Text", "Hex"), state="readonly", width=7)
        self.mode.current(0)
        self.mode.pack(side="left", padx=8)
        entry = tk.Frame(page, bg=PANEL)
        entry.pack(fill="x")
        self.payload = ttk.Entry(entry)
        self.payload.insert(0, "BULLZ")
        self.payload.pack(side="left", fill="x", expand=True, padx=(0, 10))
        self.payload.bind("<Return>", lambda e: self.send_custom())
        button(entry, "Send once", self.send_custom, True).pack(side="right")
        label(page, "1–8 ASCII characters or hex bytes such as AA 01 7D 55.", MUTED, 9).pack(fill="x", pady=6)

    def send_custom(self):
        try:
            args = custom_frame(self.identifier.get(), self.mode.get(), self.payload.get(),
                                self.format.get() == "Extended")
        except ValueError as exc:
            self.feedback.configure(text=str(exc), fg=RED)
            return
        self._send(*args)

    def _send(self, can_id, data, extended):
        try:
            self.app.send_manual(can_id, data, extended)
        except ValueError as exc:
            self.feedback.configure(text=str(exc), fg=RED)
            return False
        self.feedback.configure(text=f"USB sent   {time.strftime('%H:%M:%S')}     0x{can_id:X}     "
                                     f"{data.hex(' ').upper()}     {len(data)} bytes", fg=GREEN)
        return True

    def refresh(self, snap, states, timeout):
        usb, pit = snap["usb_connected"], snap["pit_connected"]
        for field, connected in ((self.usb_port, usb), (self.baud, usb), (self.pit_port, pit)):
            field.configure(state="disabled" if connected else "normal")
        car = snap["car"] if usb and snap["car_age"] is not None and snap["car_age"] <= timeout else None
        if car:
            state = car["state"]
            self.usb_info.configure(text="USB synced   /   " + states[state], fg=RED if state == 5 else GREEN)
        else:
            self.usb_info.configure(text="Waiting for STM32 status" if usb else "Connect to send demo frames", fg=MUTED)
        status = snap["pit_status"]
        if not pit:
            info, color = "Connect to receive radio data", MUTED
        elif status and snap["pit_status_age"] < 6 and not status.ready:
            info, color = "ESP32 radio offline · check SPI", RED
        elif snap["packet_age"] is not None and snap["packet_age"] <= snap["link_timeout"]:
            info, color = f"Receiving   /   {snap['rssi']:.0f} dBm   /   SNR {snap['snr']:.1f} dB", GREEN
        elif status and snap["pit_status_age"] < 6:
            info, color = "Receiver ready · waiting for packets", GOLD
        else:
            info, color = "Waiting for ESP32 status", MUTED
        self.pit_info.configure(text=info, fg=color)
        counts = [car[k] for k in ("tests", "done", "faults")] if car else ["—"] * 3
        counts.append(snap["packets"] if pit else "—")
        for field, count in zip(self.values, counts):
            field.configure(text=str(count))
        running = snap["test_running"]
        self.test.configure(text="Stop demo" if running else "Start demo")
        self.tabs.tab(0, text="Demo running" if running else "Sensor demo")
        self.demo_info.configure(text=f"{'Running' if running else 'Stopped'}    /    "
                                      f"{snap['sent_frames']} USB frames incl. manual    /    "
                                      f"{snap['verified']} matched at pit")
        last = snap["last_received"] if pit else None
        if last:
            when, rec = last
            stamp = time.strftime("%H:%M:%S", time.localtime(when))
            ascii_text = rec.data.decode("ascii") if rec.data and all(32 <= b < 127 for b in rec.data) else ""
            self.received.configure(text=f"{stamp}     0x{rec.can_id:X}     {rec.data.hex(' ').upper()}     {ascii_text}")
        else:
            self.received.configure(text="Waiting for packets" if pit else "Connect the ESP32 here to see incoming bytes.")
        pad = snap["last_pad"] if pit else None
        self.pad_received.configure(text=time.strftime("%H:%M:%S", time.localtime(pad[0])) + "     " + pad[1]
                                    if pad else "")
