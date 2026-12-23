"""Planche de marche (4 poses sur fond magenta, une ligne) -> assets/marche.png.
python3 tools/walk.py planche.jpg
Seules les jambes sont gardées : le jeu reprend le buste du dessin d'origine."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

W, H, LEGS = 38, 63, 35   # case du personnage ; première ligne des jambes
a = np.array(Image.open(sys.argv[1]).convert("RGB")).astype(int)


def grid(axis):
    """Taille et décalage d'un pixel du dessin, d'après la périodicité des contours."""
    d = np.abs(np.diff(a.sum(2), axis=axis)).sum(1 - axis).astype(float)
    n = np.arange(len(d)) + 1
    waves = [(np.sum(d * np.exp(2j * np.pi * n / p)), p) for p in np.arange(8, 40, .005)]
    z, p = max(waves, key=lambda w: abs(w[0]))
    off = np.angle(z) / (2 * np.pi) * p % p
    return np.arange(off + p / 2, a.shape[axis] - 3, p).astype(int)


xs, ys = grid(1), grid(0)
s = np.array([[np.median(a[max(y - 3, 0):y + 4, max(x - 3, 0):x + 4].reshape(-1, 3), 0) for x in xs] for y in ys])
ink = ~((s[..., 0] > 110) & (s[..., 2] > 110) & (s[..., 1] < 100))
cols = np.flatnonzero(ink.any(0))
poses = np.split(cols, np.flatnonzero(np.diff(cols) > 1) + 1)
assert len(poses) == 4, f"4 poses attendues, {len(poses)} trouvées"
out = np.zeros((H, W * 4, 4), np.uint8)
for i, c in enumerate(poses):
    y, x = np.nonzero(ink[:, c[0]:c[-1] + 1])
    keep = y + 1 >= LEGS                                   # +3, +1 : alignement sur assets/perso.png
    out[y[keep] + 1, i * W + x[keep] + 3, :3] = s[y[keep], c[0] + x[keep]]
    out[y[keep] + 1, i * W + x[keep] + 3, 3] = 255
feet = [int(np.flatnonzero(out[:, i * W:(i + 1) * W, 3].any(1))[-1]) for i in range(4)]
assert len(set(feet)) == 1, f"pieds à des hauteurs différentes : {feet}"
Image.fromarray(out).save(Path(__file__).parent.parent / "assets" / "marche.png")
print("marche.png", out.shape[1], "x", H, "| ligne des pieds", feet[0])
