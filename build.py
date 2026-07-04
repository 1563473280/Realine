"""R!line Build Script
===================
Single-file EXE packaging for the R!line writing editor.
Uses pywebview + Edge WebView2 for a native window experience.

Requirements:
    pip install pywebview pyinstaller

Build:
    python build.py

Output:
    dist/Marginalia.exe  (local compatibility name)
"""

import os, sys, subprocess, shutil, importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
HTML_SRC = os.path.join(HERE, 'Marginalia.html')
DIST_DIR = os.path.join(HERE, 'dist')
APP_PY = os.path.join(HERE, '_app.py')
ICON_SRC = os.path.join(HERE, 'assets', 'brand', 'rline.ico')


def write_launcher():
    """Write the minimal pywebview launcher that embeds HTML."""
    code = '''\
"""R!line self-contained editor. Reads embedded HTML, opens native window."""

import os, sys, logging, threading, time, json, base64, urllib.request, urllib.error, tempfile, subprocess, shutil
import webview
from webview.window import FixPoint

try:
    import soundcard as sc
    import numpy as np
except Exception:
    sc = None
    np = None

try:
    import win32crypt
except Exception:
    win32crypt = None


class WindowApi:
    def __init__(self):
        self.window = None
        self.maximized = False
        self.resize_origin = None
        self.audio_running = False
        self.audio_level = 0.0
        self.audio_frame = {"level": 0.0, "low": 0.0, "mid": 0.0, "air": 0.0, "flux": 0.0, "envelope": 0.0}
        self.audio_prev_spectrum = None
        self.audio_error = ""
        self.audio_thread = None

    def bind(self, window):
        self.window = window

    def _app_dir(self):
        root = os.environ.get("APPDATA") or os.path.join(os.path.expanduser("~"), "AppData", "Roaming")
        path = os.path.join(root, "Rline")
        os.makedirs(path, exist_ok=True)
        return path

    def _json_path(self, name):
        return os.path.join(self._app_dir(), name)

    def _read_json_file(self, name, fallback):
        path = self._json_path(name)
        if not os.path.exists(path):
            return fallback
        try:
            with open(path, "r", encoding="utf-8") as handle:
                return json.load(handle)
        except Exception:
            return fallback

    def _write_json_atomic(self, name, data):
        folder = self._app_dir()
        fd, tmp_path = tempfile.mkstemp(prefix=f".{name}.", suffix=".tmp", dir=folder)
        try:
            with os.fdopen(fd, "w", encoding="utf-8", newline="\\n") as handle:
                json.dump(data, handle, ensure_ascii=False, indent=2)
                handle.write("\\n")
            os.replace(tmp_path, os.path.join(folder, name))
        finally:
            if os.path.exists(tmp_path):
                try:
                    os.remove(tmp_path)
                except Exception:
                    pass

    def load_state(self):
        return {"ok": True, "state": self._read_json_file("state.json", {})}

    def save_state(self, payload):
        payload = payload or {}
        state = payload.get("state") if isinstance(payload, dict) else payload
        if not isinstance(state, dict):
            return {"ok": False, "reason": "invalid_state"}
        self._write_json_atomic("state.json", state)
        return {"ok": True}

    def _secret_name(self, payload):
        if isinstance(payload, dict):
            return str(payload.get("name") or payload.get("key") or "")
        return str(payload or "")

    def _load_secret_map(self):
        return self._read_json_file("secrets.json", {})

    def _protect_secret(self, value):
        raw = str(value or "").encode("utf-8")
        if win32crypt:
            blob = win32crypt.CryptProtectData(raw, "Rline", None, None, None, 0)
            return {"dpapi": True, "value": base64.b64encode(blob).decode("ascii")}
        return {"dpapi": False, "value": base64.b64encode(raw).decode("ascii")}

    def _unprotect_secret(self, item):
        if not isinstance(item, dict):
            return ""
        data = base64.b64decode(item.get("value") or "")
        if item.get("dpapi") and win32crypt:
            return win32crypt.CryptUnprotectData(data, None, None, None, 0)[1].decode("utf-8")
        if item.get("dpapi"):
            return ""
        return data.decode("utf-8")

    def _load_secret_value(self, name):
        secrets = self._load_secret_map()
        try:
            return self._unprotect_secret(secrets.get(name) or {})
        except Exception:
            return ""

    def save_secret(self, payload):
        payload = payload or {}
        name = self._secret_name(payload)
        value = payload.get("value") if isinstance(payload, dict) else None
        if not name:
            return {"ok": False, "reason": "missing_name"}
        secrets = self._load_secret_map()
        if value:
            secrets[name] = self._protect_secret(value)
        elif name in secrets:
            del secrets[name]
        self._write_json_atomic("secrets.json", secrets)
        return {"ok": True, "configured": bool(value)}

    def load_secret(self, payload):
        name = self._secret_name(payload)
        if not name:
            return {"ok": False, "reason": "missing_name", "value": ""}
        return {"ok": True, "configured": bool(self._load_secret_value(name)), "value": self._load_secret_value(name)}

    def has_secret(self, payload):
        name = self._secret_name(payload)
        return {"ok": True, "configured": bool(name and self._load_secret_value(name))}

    def minimize(self):
        if self.window:
            self.window.minimize()

    def toggle_maximize(self):
        if not self.window:
            return
        if self.maximized:
            self.window.restore()
            self.maximized = False
        else:
            self.window.maximize()
            self.maximized = True

    def close(self):
        if self.window:
            self.window.destroy()

    def begin_resize(self, edge):
        if not self.window:
            return
        self.resize_origin = {
            "x": self.window.x,
            "y": self.window.y,
            "width": self.window.width,
            "height": self.window.height,
            "edge": edge,
        }

    def resize_window(self, edge, dx, dy):
        if not self.window:
            return
        origin = self.resize_origin or {
            "x": self.window.x,
            "y": self.window.y,
            "width": self.window.width,
            "height": self.window.height,
        }
        min_width, min_height = 860, 500
        width, height = origin["width"], origin["height"]
        fix = FixPoint.NORTH | FixPoint.WEST

        if "w" in edge:
            width = origin["width"] - int(dx)
            fix = (fix & ~FixPoint.WEST) | FixPoint.EAST
        elif "e" in edge:
            width = origin["width"] + int(dx)

        if "n" in edge:
            height = origin["height"] - int(dy)
            fix = (fix & ~FixPoint.NORTH) | FixPoint.SOUTH
        elif "s" in edge:
            height = origin["height"] + int(dy)

        self.window.resize(max(min_width, width), max(min_height, height), fix)

    def end_resize(self):
        self.resize_origin = None

    def start_audio_meter(self):
        if sc is None or np is None:
            self.audio_error = "soundcard_unavailable"
            return {"ok": False, "reason": self.audio_error}
        if self.audio_running:
            return {"ok": True, "reason": "already_running"}
        self.audio_running = True
        self.audio_error = ""
        self.audio_thread = threading.Thread(target=self._audio_meter_loop, daemon=True)
        self.audio_thread.start()
        return {"ok": True, "reason": "started"}

    def stop_audio_meter(self):
        self.audio_running = False
        return {"ok": True}

    def get_audio_level(self):
        frame = dict(self.audio_frame)
        frame.update({"ok": self.audio_error == "", "level": float(self.audio_level), "reason": self.audio_error})
        return frame

    def open_file_dialog(self):
        if not self.window:
            return {"ok": False, "reason": "window_unavailable"}
        paths = self.window.create_file_dialog(
            webview.OPEN_DIALOG,
            allow_multiple=False,
            file_types=("R!line documents (*.md;*.markdown;*.json;*.txt;*.srt)", "All files (*.*)"),
        )
        if not paths:
            return {"ok": False, "reason": "cancelled"}
        path = paths[0]
        for encoding in ("utf-8-sig", "utf-8", "gb18030"):
            try:
                with open(path, "r", encoding=encoding) as f:
                    text = f.read()
                return {"ok": True, "path": path, "name": os.path.basename(path), "text": text}
            except UnicodeDecodeError:
                continue
        with open(path, "r", encoding="utf-8", errors="replace") as f:
            text = f.read()
        return {"ok": True, "path": path, "name": os.path.basename(path), "text": text}

    def save_file_dialog(self, payload):
        payload = payload or {}
        if not self.window:
            return {"ok": False, "reason": "window_unavailable"}
        name = payload.get("name") or "Rline.txt"
        content = payload.get("content") or ""
        ext = payload.get("ext") or os.path.splitext(name)[1] or ".txt"
        file_type = f"R!line export (*{ext})"
        paths = self.window.create_file_dialog(
            webview.SAVE_DIALOG,
            save_filename=name,
            file_types=(file_type, "All files (*.*)"),
        )
        if not paths:
            return {"ok": False, "reason": "cancelled"}
        path = paths[0]
        with open(path, "w", encoding="utf-8", newline="") as f:
            f.write(content)
        return {"ok": True, "path": path}

    def _browser_exe(self):
        candidates = [
            os.path.join(os.environ.get("ProgramFiles(x86)", ""), "Microsoft", "Edge", "Application", "msedge.exe"),
            os.path.join(os.environ.get("ProgramFiles", ""), "Microsoft", "Edge", "Application", "msedge.exe"),
            os.path.join(os.environ.get("ProgramFiles", ""), "Google", "Chrome", "Application", "chrome.exe"),
        ]
        for candidate in candidates:
            if candidate and os.path.exists(candidate):
                return candidate
        return shutil.which("msedge") or shutil.which("chrome")

    def export_pdf_dialog(self, payload):
        payload = payload or {}
        if not self.window:
            return {"ok": False, "reason": "window_unavailable"}
        browser = self._browser_exe()
        if not browser:
            return {"ok": False, "reason": "browser_unavailable"}
        name = payload.get("name") or "Rline.pdf"
        paths = self.window.create_file_dialog(
            webview.SAVE_DIALOG,
            save_filename=name,
            file_types=("PDF (*.pdf)", "All files (*.*)"),
        )
        if not paths:
            return {"ok": False, "reason": "cancelled"}
        pdf_path = paths[0]
        html = payload.get("content") or "<!doctype html><meta charset='utf-8'>"
        with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
            f.write(html)
            html_path = f.name
        try:
            subprocess.check_call([
                browser,
                "--headless",
                "--disable-gpu",
                f"--print-to-pdf={pdf_path}",
                html_path,
            ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return {"ok": True, "path": pdf_path}
        except Exception as exc:
            return {"ok": False, "reason": type(exc).__name__}
        finally:
            try:
                os.remove(html_path)
            except Exception:
                pass

    def _select_loopback_microphone(self):
        errors = []
        speaker_name = ""
        try:
            speaker = sc.default_speaker()
            speaker_name = getattr(speaker, "name", "") or ""
            return sc.get_microphone(speaker_name, include_loopback=True)
        except Exception as exc:
            errors.append(f"default:{type(exc).__name__}:{exc}")

        microphones = []
        try:
            microphones = list(sc.all_microphones(include_loopback=True))
        except Exception as exc:
            errors.append(f"all:{type(exc).__name__}:{exc}")

        speaker_words = [w for w in speaker_name.lower().replace("(", " ").replace(")", " ").replace("-", " ").split() if len(w) > 2]
        scored = []
        for mic in microphones:
            name = getattr(mic, "name", "") or ""
            lower = name.lower()
            score = 0
            if "loopback" in lower or "回放" in lower or "stereo mix" in lower or "立体声混音" in lower:
                score += 40
            if speaker_name and speaker_name.lower() in lower:
                score += 20
            score += sum(2 for word in speaker_words if word in lower)
            scored.append((score, name, mic))
        scored.sort(key=lambda item: item[0], reverse=True)
        if scored:
            return scored[0][2]
        raise RuntimeError("loopback_microphone_unavailable: " + " | ".join(errors))

    def _audio_meter_loop(self):
        def clamp01(value):
            return max(0.0, min(1.0, float(value or 0.0)))

        def db_norm(value, floor=-58.0, span=46.0):
            value = max(float(value or 0.0), 1e-9)
            return clamp01((20.0 * np.log10(value) - floor) / span)

        def band_level(freqs, power, low, high, level):
            mask = (freqs >= low) & (freqs < high)
            if not np.any(mask):
                return 0.0
            band = float(np.sqrt(np.mean(power[mask]))) / 64.0
            return clamp01(db_norm(band) * 0.7 + level * 0.3)

        def smooth(prev, target, rise=0.28, fall=0.12):
            prev = float(prev or 0.0)
            target = clamp01(target)
            mix = rise if target > prev else fall
            return prev * (1.0 - mix) + target * mix

        try:
            mic = self._select_loopback_microphone()
            with mic.recorder(samplerate=48000, channels=1) as recorder:
                low_s = mid_f = air_f = flux_s = envelope = 0.0
                while self.audio_running:
                    data = recorder.record(numframes=1024)
                    if data is None or len(data) == 0:
                        level = 0.0
                        low = mid = air = flux = 0.0
                    else:
                        data = np.asarray(data, dtype=np.float32)
                        if data.ndim > 1:
                            data = np.mean(data, axis=1)
                        data = np.nan_to_num(data, copy=False)
                        rms = float(np.sqrt(np.mean(np.square(data))))
                        level = db_norm(rms, floor=-54.0, span=42.0)
                        if level < 0.018:
                            level = 0.0
                        window = np.hanning(len(data)).astype(np.float32)
                        spectrum = np.abs(np.fft.rfft(data * window))
                        power = np.square(spectrum)
                        freqs = np.fft.rfftfreq(len(data), 1.0 / 48000.0)
                        low = band_level(freqs, power, 20.0, 150.0, level)
                        mid = band_level(freqs, power, 150.0, 2000.0, level)
                        air = band_level(freqs, power, 2000.0, 8000.0, level)
                        total = float(np.sum(power)) or 1.0
                        low = clamp01(low * 0.72 + (float(np.sum(power[(freqs >= 20.0) & (freqs < 150.0)])) / total) * 0.65)
                        mid = clamp01(mid * 0.72 + (float(np.sum(power[(freqs >= 150.0) & (freqs < 2000.0)])) / total) * 0.45)
                        air = clamp01(air * 0.72 + (float(np.sum(power[(freqs >= 2000.0) & (freqs < 8000.0)])) / total) * 0.55)
                        norm_spec = spectrum / (float(np.sum(spectrum)) + 1e-9)
                        if self.audio_prev_spectrum is None or len(self.audio_prev_spectrum) != len(norm_spec):
                            flux = 0.0
                        else:
                            flux = clamp01(float(np.sum(np.maximum(norm_spec - self.audio_prev_spectrum, 0.0))) * 18.0)
                        self.audio_prev_spectrum = norm_spec
                    self.audio_error = ""
                    envelope = smooth(envelope, level, 0.34, 0.16)
                    low_s = smooth(low_s, low, 0.08, 0.035)
                    mid_f = smooth(mid_f, mid, 0.45, 0.18)
                    air_f = smooth(air_f, air, 0.5, 0.22)
                    flux_s = smooth(flux_s, flux, 0.62, 0.28)
                    self.audio_level = envelope
                    self.audio_frame = {
                        "level": float(envelope),
                        "envelope": float(envelope),
                        "low": float(low_s),
                        "low_s": float(low_s),
                        "mid": float(mid_f),
                        "mid_f": float(mid_f),
                        "air": float(air_f),
                        "air_f": float(air_f),
                        "flux": float(flux_s),
                    }
                    time.sleep(0.02)
        except Exception as exc:
            self.audio_error = f"{type(exc).__name__}: {exc}"
            self.audio_level = 0.0
            self.audio_frame = {"level": 0.0, "low": 0.0, "mid": 0.0, "air": 0.0, "flux": 0.0, "envelope": 0.0}
            self.audio_running = False

    def _build_ai_request(self, payload, stream=False):
        payload = payload or {}
        api_key = (payload.get("api_key") or self._load_secret_value("ai.key") or os.getenv("RLINE_AI_API_KEY") or "").strip()
        base_url = (payload.get("base_url") or os.getenv("RLINE_AI_BASE_URL") or "https://api.openai.com/v1").strip().rstrip("/")
        model = (payload.get("model") or os.getenv("RLINE_AI_MODEL") or "gpt-4.1-mini").strip()
        if not api_key:
            return None, "missing_api_key"
        mode = payload.get("mode") or "text"
        title = payload.get("title") or ""
        content = payload.get("content") or ""
        prompt = payload.get("prompt") or ""
        system = (
            "You are an unobtrusive writing-margin assistant for R!line. "
            "Give concise, humane suggestions. Do not rewrite the user's work unless asked. "
            "Respect the current document format. "
            "If you expose reasoning, keep it concise and separate from the final answer."
        )
        user = (
            f"Mode: {mode}\\nTitle: {title}\\n\\n"
            f"Current page content:\\n{content}\\n\\n"
            f"User request:\\n{prompt}"
        )
        request_body = {
            "model": model,
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            "temperature": 0.6,
        }
        if stream:
            request_body["stream"] = True
        if "dashscope.aliyuncs.com" in base_url and model.lower().startswith("qwen"):
            request_body["enable_thinking"] = True
        body = json.dumps(request_body).encode("utf-8")
        endpoint = base_url if base_url.endswith("/chat/completions") else f"{base_url}/chat/completions"
        req = urllib.request.Request(
            endpoint,
            data=body,
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {api_key}",
            },
            method="POST",
        )
        return req, None

    def _emit_ai_stream(self, event):
        if not self.window:
            return
        script = "window.RlineAiStream&&window.RlineAiStream.onEvent(%s)" % json.dumps(event, ensure_ascii=False)
        try:
            self.window.evaluate_js(script)
        except Exception:
            pass

    def _delta_text_parts(self, delta):
        if not isinstance(delta, dict):
            return "", ""
        content = delta.get("content") or ""
        reasoning = (
            delta.get("reasoning_content")
            or delta.get("reasoning")
            or delta.get("reasoningContent")
            or delta.get("thinking")
            or ""
        )
        return str(content or ""), str(reasoning or "")

    def _run_ai_stream(self, stream_id, payload):
        self._emit_ai_stream({"stream_id": stream_id, "type": "start"})
        req, error = self._build_ai_request(payload, stream=True)
        if error:
            self._emit_ai_stream({"stream_id": stream_id, "type": "error", "reason": error})
            return
        try:
            with urllib.request.urlopen(req, timeout=90) as res:
                for raw in res:
                    line = raw.decode("utf-8", errors="replace").strip()
                    if not line or line.startswith(":"):
                        continue
                    if not line.startswith("data:"):
                        continue
                    data = line[5:].strip()
                    if data == "[DONE]":
                        break
                    try:
                        chunk = json.loads(data)
                    except Exception:
                        continue
                    choices = chunk.get("choices") or []
                    if not choices:
                        continue
                    delta = choices[0].get("delta") or choices[0].get("message") or {}
                    content, reasoning = self._delta_text_parts(delta)
                    if reasoning:
                        self._emit_ai_stream({"stream_id": stream_id, "type": "delta", "part": "reasoning", "text": reasoning})
                    if content:
                        self._emit_ai_stream({"stream_id": stream_id, "type": "delta", "part": "content", "text": content})
            self._emit_ai_stream({"stream_id": stream_id, "type": "done"})
        except urllib.error.HTTPError as exc:
            try:
                detail = exc.read().decode("utf-8", errors="replace")[:800]
            except Exception:
                detail = ""
            self._emit_ai_stream({"stream_id": stream_id, "type": "error", "reason": f"HTTPError {exc.code}", "detail": detail})
        except Exception as exc:
            self._emit_ai_stream({"stream_id": stream_id, "type": "error", "reason": type(exc).__name__, "detail": str(exc)})

    def ask_ai_stream(self, payload):
        payload = payload or {}
        stream_id = str(payload.get("stream_id") or f"ai_{int(time.time() * 1000)}")
        thread = threading.Thread(target=self._run_ai_stream, args=(stream_id, payload), daemon=True)
        thread.start()
        return {"ok": True, "stream_id": stream_id}

    def ask_ai(self, payload):
        req, error = self._build_ai_request(payload, stream=False)
        if error:
            return {"ok": False, "reason": error}
        try:
            with urllib.request.urlopen(req, timeout=60) as res:
                data = json.loads(res.read().decode("utf-8"))
            message = data.get("choices", [{}])[0].get("message", {})
            text = message.get("content", "")
            reasoning = (
                message.get("reasoning_content")
                or message.get("reasoning")
                or message.get("reasoningContent")
                or ""
            )
            return {"ok": True, "text": text, "reasoning": reasoning}
        except urllib.error.HTTPError as exc:
            try:
                detail = exc.read().decode("utf-8", errors="replace")[:800]
            except Exception:
                detail = ""
            return {"ok": False, "reason": f"HTTPError {exc.code}", "detail": detail}
        except Exception as exc:
            return {"ok": False, "reason": type(exc).__name__, "detail": str(exc)}


def get_html():
    if getattr(sys, "frozen", False):
        base = sys._MEIPASS
    else:
        base = os.path.dirname(os.path.abspath(__file__))
    p = os.path.join(base, "Marginalia.html")
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8") as f:
            return f.read()
    raise FileNotFoundError(f"Marginalia.html not found at {p}")


def main():
    logging.getLogger("webview").setLevel(logging.WARNING)
    html = get_html()
    api = WindowApi()
    webview.settings['DRAG_REGION_DIRECT_TARGET_ONLY'] = True
    window = webview.create_window(
        title="R!line",
        html=html,
        js_api=api,
        width=1400,
        height=820,
        x=64,
        y=48,
        min_size=(860, 500),
        frameless=True,
        easy_drag=False,
        background_color="#F7F2E7",
        text_select=True,
    )
    api.bind(window)
    webview.start(gui="edgechromium", debug=False, http_server=False)


if __name__ == "__main__":
    main()
'''
    with open(APP_PY, 'w', encoding='utf-8') as f:
        f.write(code)
    print(f'  [OK] Launcher written ({len(code.splitlines())} lines)')


def build():
    if not os.path.exists(HTML_SRC):
        raise FileNotFoundError(
            f"Marginalia.html not found at {HTML_SRC}\n"
            "Place the HTML editor in this folder before building."
        )
    if not os.path.exists(ICON_SRC):
        raise FileNotFoundError(
            f"R!line icon not found at {ICON_SRC}\n"
            "Run: python tools/generate_rline_assets.py"
        )

    write_launcher()

    print(f'  Building EXE with PyInstaller...')
    cmd = [
        sys.executable, '-m', 'PyInstaller',
        '--onefile',
        '--name', 'Marginalia',
        '--icon', ICON_SRC,
        '--add-data', f'Marginalia.html{os.pathsep}.',
        '--noconsole',
        '--clean',
        '--exclude-module', 'PyQt5',
        '--exclude-module', 'PyQt6',
        '--exclude-module', 'PySide2',
        '--exclude-module', 'PySide6',
        '--exclude-module', 'qtpy',
        '--exclude-module', 'tkinter',
        APP_PY,
    ]
    if importlib.util.find_spec('soundcard'):
        cmd[3:3] = ['--collect-all', 'soundcard']
    subprocess.check_call(cmd, cwd=HERE)

    exe = os.path.join(DIST_DIR, 'Marginalia.exe')
    if os.path.exists(exe):
        size_mb = os.path.getsize(exe) / (1024 * 1024)
        dest = os.path.join(HERE, 'Marginalia.exe')
        shutil.copy2(exe, dest)
        print(f'  [OK] Built: {dest} ({size_mb:.1f} MB)')
        return dest
    else:
        print('  [FAIL] EXE not found in dist/')
        return None


def clean():
    for f in [APP_PY]:
        if os.path.exists(f):
            os.remove(f)
    for d in ['build', 'dist', '__pycache__']:
        p = os.path.join(HERE, d)
        if os.path.exists(p):
            shutil.rmtree(p)
    spec = os.path.join(HERE, 'Marginalia.spec')
    if os.path.exists(spec):
        os.remove(spec)


if __name__ == '__main__':
    print('=== R!line Build ===')
    try:
        result = build()
        if result:
            print(f'\nDone → {result}')
    finally:
        clean()
