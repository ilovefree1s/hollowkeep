"""Records the music in compose.html into music.js. Run from the repo root: python3 tools/music/render.py
Needs node with playwright, Chrome, ffmpeg and numpy."""
import base64, json, subprocess, tempfile
from pathlib import Path
import numpy as np
here = Path(__file__).resolve().parent; root = here.parents[1]
LOUD = dict(plains=-21, town=-21, cave=-22, battle=-18, boss=-17)     # average level in dB
with tempfile.TemporaryDirectory() as t:
    subprocess.run(["node", str(here / "render.js"), t], check=True); out = {}
    for k, db in LOUD.items():
        raw = np.fromfile(f"{t}/{k}.f32", np.float32); L = round(float(Path(f"{t}/{k}.txt").read_text()) * 44100); s = 8820
        loop = raw[s:s+L].copy(); n = 3500; f = np.linspace(0, 1, n, dtype=np.float32)
        loop[:n] = loop[:n] * f + raw[s+L:s+L+n] * (1 - f)               # the end now flows straight into the start
        a = np.concatenate([loop[-s:], loop, loop[:s*2]]); a = a * 10 ** ((db - 20*np.log10(np.sqrt((a**2).mean()))) / 20)
        a = np.tanh(a * 1.05) / 1.05                                    # soft limit
        (Path(t) / "x.f32").write_bytes(a.astype(np.float32).tobytes())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "44100", "-ac", "1", "-i", f"{t}/x.f32", "-c:a", "libmp3lame", "-b:a", "64k", f"{t}/{k}.mp3"], check=True)
        d = Path(f"{t}/{k}.mp3").read_bytes(); out[k] = dict(l=L / 44100, d=base64.b64encode(d).decode()); print(k, len(d)//1024, "KB, peak", round(float(abs(a).max()), 2))
(root / "music.js").write_text("window.MUSIC=" + json.dumps(out, separators=(",", ":")) + ";\n")
