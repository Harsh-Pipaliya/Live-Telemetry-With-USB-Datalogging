"""Read-only dashboard served by KYC on this PC. Only KYC opens the serial ports."""
import json
import math
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from itertools import islice
from pathlib import Path


def safe_value(value):
    return None if isinstance(value, float) and not math.isfinite(value) else value


def dashboard_snapshot(model, monitor):
    now = time.time()
    # Take short copies under the two independent locks. JSON encoding, chart
    # formatting and slow browser requests never run inside the serial locks.
    with model.lock:
        source = model.data_source
        paused = model.paused
        sensors = [
            (sensor.id, sensor.name, sensor.unit, sensor.frame_id, sensor.byte_start,
             sensor.last_update_time, sensor.is_live(), list(islice(reversed(sensor.history), 180)))
            for sensor in model.sensors.values()
        ]

    with monitor.lock:
        link = monitor.snapshot(now)
        # Rates use a fixed trailing 10-second window, including quiet periods.
        recent = [event for event in monitor.rx_window if now - event[0] < 10]
    status = link["pit_status"]
    pit = link["pit_connected"]
    fresh = pit and status is not None and link["pit_status_age"] <= 6
    heard = pit and link["packet_age"] is not None and link["packet_age"] <= link["link_timeout"]
    if not pit:
        state = "Disconnected"
    elif fresh and not status.ready:
        state = "Offline"
    elif heard:
        state = "Receiving"
    elif fresh:
        state = "Listening"
    else:
        state = "Waiting"
    noise = link["noise"]
    car = link["car"] if link["usb_connected"] and link["car_age"] is not None and link["car_age"] <= 3 else None
    active = (heard and state == "Receiving") if source == "Radio" else (
        source == "BIN File" or (link["usb_connected"] and model.is_serial_synced()))
    channels = []
    for sid, name, unit, frame, start, last, live, history in sensors:
        channels.append(dict(
            id=sid, name=name, unit=unit, frame=frame, start=start,
            fresh=bool(active and live and not (source == "BIN File" and paused)),
            age=round(max(0, now - last), 2) if last and history else None,
            samples=[(round(t, 3), safe_value(v)) for t, v in reversed(history)]
        ))
    return dict(
        channels=channels, source=source, paused=paused, demo=link["test_running"],
        usb=link["usb_connected"], car=car, pit=state, port=link["pit_port"] if pit else "",
        rssi=link["rssi"] if pit else None, snr=link["snr"] if pit else None,
        noise=noise.floor if pit and noise and link["noise_age"] <= 6 else None,
        packets=link["packets"] if pit else None, lost=link["lost"] if pit else None,
        loss=link["loss"] if pit else None, age=link["packet_age"] if pit else None,
        crc=status.crc_rejected if fresh else None, rejected=status.format_rejected if fresh else None,
        records=link["records"] if pit else None, latency=link["latency_avg"] if pit else None,
        pps=sum(event[1] for event in recent) / 10 if pit else None,
        bps=sum(event[2] for event in recent) * 8 / 10 if pit else None,
        rawBps=sum(event[3] for event in recent) * 8 / 10 if pit and link["saw_raw"] else None
    )


class LocalServer(ThreadingHTTPServer):
    # Windows permits two SO_REUSEADDR listeners on the same active port.
    # A second KYC instance must serve its own data on a different port.
    allow_reuse_address = False

    def server_bind(self):
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


class Dashboard:
    """One loopback server per desktop instance. The OS frees its port at exit."""
    def __init__(self, model, monitor, directory):
        self.model = model
        self.monitor = monitor
        self.directory = Path(directory)
        self.server = None

    def start(self):
        if self.server:
            return self.url
        # Explicit file list: the HTTP handler cannot browse the project or logs.
        types = {"index.html": "text/html; charset=utf-8", "app.css": "text/css",
                 "app.js": "text/javascript", "car.png": "image/png",
                 "licenses.txt": "text/plain; charset=utf-8"}
        files = {"/" + name: (mime, (self.directory / name).read_bytes())
                 for name, mime in types.items()}
        files["/"] = files["/index.html"]
        dashboard = self

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass  # PyInstaller windowed builds have no stderr.

            def do_GET(self):
                if self.headers.get("Host") not in dashboard.hosts:
                    self.send_error(403)
                    return
                if self.path == "/api/telemetry":
                    payload = dashboard_snapshot(dashboard.model, dashboard.monitor)
                    data = json.dumps(payload, allow_nan=False, separators=(",", ":")).encode()
                    mime = "application/json"
                elif self.path in files:
                    mime, data = files[self.path]
                else:
                    self.send_error(404)
                    return
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                self.send_header("X-Content-Type-Options", "nosniff")
                self.send_header("Cross-Origin-Resource-Policy", "same-origin")
                self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; font-src data:; img-src 'self' data:; frame-ancestors 'none'")
                self.end_headers()
                try:
                    self.wfile.write(data)
                except ConnectionError:
                    pass

        try:
            self.server = LocalServer(("127.0.0.1", 8765), Handler)
        except OSError:
            self.server = LocalServer(("127.0.0.1", 0), Handler)
        port = self.server.server_port
        self.hosts = (f"127.0.0.1:{port}", f"localhost:{port}")
        self.url = f"http://127.0.0.1:{port}/"
        threading.Thread(target=self.server.serve_forever, args=(0.1,), daemon=True).start()
        return self.url

    def close(self):
        if self.server:
            self.server.shutdown()
            self.server.server_close()
            self.server = None

