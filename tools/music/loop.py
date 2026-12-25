"""Turns full songs into seamless loops for the game. Run from the repo root: python3 tools/music/loop.py
Reads art/originals/suno/NAME.mp3, finds the two moments that sound most alike, blends them, matches the
volume and writes music/NAME.js. Needs ffmpeg and numpy."""
import base64, json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
root = Path(__file__).resolve().parents[2]; SR = 44100
LOUD = dict(plains=-21, town=-21, cave=-22, wood=-22, crypt=-22, inn=-20, battle=-18, boss=-17)
MAXLEN = 100                                                             # seconds
def bands(m, hop):                                                       # loudness in 24 pitch bands per hop
    n = 4096; w = np.hanning(n); k = (len(m) - n) // hop; f = np.fft.rfftfreq(n, 1/SR); e = np.geomspace(50, 9000, 25)
    s = np.stack([np.abs(np.fft.rfft(m[i*hop:i*hop+n] * w)) for i in range(k)])
    return np.log1p(np.stack([s[:, (f >= a) & (f < b)].mean(1) for a, b in zip(e[:-1], e[1:])], 1))
for f in sorted((root / "art/originals/suno").glob("*.mp3")):
    k = f.stem
    if k not in LOUD or len(sys.argv) > 1 and k not in sys.argv[1:]: continue
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    m = a.mean(1); hop = 1024; B = bands(m, hop); lvl = np.array([np.sqrt((m[i*hop:i*hop+SR]**2).mean()) for i in range(len(B) - SR//hop)]); mid = np.median(lvl)
    ok = np.where(lvl > mid * .55)[0]; first, last = ok[0], ok[-1]; W = int(2.5 * SR / hop); best = None; Z = (B - B.mean(0)) / (B.std(0) + 1e-6)
    lo = int(min(35, (last - first) * hop / SR * .55) * SR / hop); hi = int(MAXLEN * SR / hop)
    for s in range(first + 4, min(first + int(20 * SR / hop), last - lo), 6):                  # start point
        x = Z[s:s+W].ravel(); x = x / np.linalg.norm(x)
        for e in range(s + lo, min(s + hi, last - W), 3):
            y = Z[e:e+W].ravel(); c = float(x @ y) / np.linalg.norm(y)
            if best is None or c > best[0]: best = (c, s, e)
    c, s, e = best; s *= hop; e *= hop; r = 6000; x = m[s:s+SR]                              # fine tune to the sample
    y = m[e-r:e+r+SR]; n = 1 << 18; q = np.fft.irfft(np.fft.rfft(y, n) * np.conj(np.fft.rfft(x, n)), n)[:2*r]; e += int(q.argmax()) - r
    L = e - s; X = int(1.2 * SR); loop = a[s:s+L].copy(); t = np.linspace(0, np.pi/2, X, dtype=np.float32)[:, None]
    loop[:X] = loop[:X] * np.sin(t) + a[e:e+X] * np.cos(t); p = int(.2 * SR); out = np.concatenate([loop[-p:], loop, loop[:2*p]])
    out = out * 10 ** ((LOUD[k] - 20*np.log10(np.sqrt((out**2).mean()))) / 20); out = np.tanh(out * 1.02) / 1.02
    with tempfile.TemporaryDirectory() as d:
        Path(d, "x").write_bytes(out.astype(np.float32).tobytes())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", f"{d}/x", "-c:a", "libmp3lame", "-b:a", "96k", f"{d}/x.mp3"], check=True); z = Path(d, "x.mp3").read_bytes()
    (root / f"music/{k}.js").write_text(f'(window.MUSIC=window.MUSIC||{{}}).{k}=' + json.dumps(dict(l=L / SR, d=base64.b64encode(z).decode()), separators=(",", ":")) + ";\n")
    print(f"{k}: song {len(a)/SR:.0f}s, loop {s/SR:.1f} to {e/SR:.1f} = {L/SR:.1f}s, match {c:.2f}, {len(z)//1024} KB, peak {abs(out).max():.2f}, quiet/loud {np.percentile(lvl,5)/mid:.2f}/{np.percentile(lvl,95)/mid:.2f}")
