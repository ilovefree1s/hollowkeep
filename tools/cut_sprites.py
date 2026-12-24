"""Turns raw art sheets into game sprites. Needs: pip install pillow numpy opencv-python-headless

  python3 tools/cut_sprites.py walk  art/originals/codex/walk_wolf.png   img/walk_wolf.webp
  python3 tools/cut_sprites.py poses art/originals/codex/thief_m_poses.png img/thief_m

walk:  a 4x4 sheet (down, left, right, up by 4 frames) becomes 300x280 cells, feet on one line.
poses: a row of 5 painted poses becomes PREFIX_ready, _wind, _strike, _block and _hit, all on the
       same size canvas so the hero does not jump when the pose changes.
"""
import sys
import numpy as np, cv2
from PIL import Image

def walk(src, out):
    a = np.array(Image.open(src).convert("RGBA")); c = a.shape[0] // 4
    sheet = Image.new("RGBA", (1200, 1120))
    for r in range(4):
        row = [a[r*c:(r+1)*c, k*c:(k+1)*c] for k in range(4)]
        base = max(np.where(q[..., 3] > 60)[0].max() for q in row)
        for k, q in enumerate(row):
            y, x = np.where(q[..., 3] > 60); solid = q[..., 3] > 60
            if x.max() - x.min() > 230: cx = (x.min() + x.max()) // 2          # wide creatures
            else: cx = int(np.median(np.where(solid[int(y.min() + .4*(y.max()-y.min())):])[1]))
            cell = Image.new("RGBA", (300, 280)); cell.paste(Image.fromarray(q), (150 - cx, 275 - base))
            sheet.paste(cell, (k*300, r*280))
    sheet.save(out, quality=92); print(out)

def poses(src, prefix):
    a = np.array(Image.open(src).convert("RGBA")); al = a[..., 3]
    for e in (1, 3, 5, 7, 9, 13, 17, 21):                # shrink until the five figures separate
        n, lab, st, cen = cv2.connectedComponentsWithStats(cv2.erode((al > 128).astype(np.uint8), np.ones((e, e), np.uint8)))
        big = sorted((i for i in range(1, n) if st[i, 4] > 5000), key=lambda i: cen[i][0])
        if len(big) >= 5: break
    assert len(big) == 5, f"expected 5 poses, found {len(big)}"
    seed = np.zeros(al.shape, np.uint8)
    for j, i in enumerate(big): seed[lab == i] = j + 1
    _, near = cv2.distanceTransformWithLabels((seed == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.where(seed > 0); lut = np.zeros(near.max() + 1, np.uint8); lut[near[ys, xs]] = seed[ys, xs]
    own = np.where(al > 40, lut[near], 0); base = max(np.where(own == i + 1)[0].max() for i in range(5)); parts = []
    for i, name in enumerate(("ready", "wind", "strike", "block", "hit")):
        yy, xx = np.where(own == i + 1); x0, x1, y0, y1 = xx.min(), xx.max() + 1, yy.min(), yy.max() + 1
        o = Image.fromarray(np.dstack([a[..., :3], np.where(own == i + 1, al, 0).astype(np.uint8)])).crop((x0, y0, x1, y1))
        m = np.array(o)[..., 3] > 60; parts.append((name, o, np.where(m[int(m.shape[0]*.88):])[1].mean(), base - y1))
    L = max(int(f) for _, _, f, _ in parts) + 4; R = max(o.width - int(f) for _, o, f, _ in parts) + 4; H = max(o.height + g for _, o, _, g in parts) + 2
    for name, o, f, g in parts:
        c = Image.new("RGBA", (L + R, H)); c.alpha_composite(o, (L - int(f), H - o.height - max(g, 0))); c.save(f"{prefix}_{name}.webp", quality=88)
    print(f"canvas {L+R}x{H}, feet at {L/(L+R):.3f} of the width: use that in FIT in index.src.html")

if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("walk", "poses"): sys.exit(__doc__)
    globals()[sys.argv[1]](sys.argv[2], sys.argv[3])
