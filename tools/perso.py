"""Planches Gemini (fond magenta) -> assets/perso.png, assets/ferme.png et assets/lueur.png.
python3 tools/perso.py marche.jpg idle.jpg     # marche : 3 x 2 poses ; idle : 2 x 2
perso.png : 10 poses de 35 x 53 en ligne. lueur.png : leur contour orange, 1re ligne côté droit, 2e côté gauche.
ferme.png : les mêmes poses, parapluie fermé, puis les mêmes contours orange."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_fill_holes, label

W, H, LEGS = 35, 53, 45
DROP = (2, 5, 7, 8)             # poses où le parapluie descend d'une cellule (oscillation)
OUT = Path(__file__).parent.parent / "assets"


def load(path, cols, rows):
    full = np.array(Image.open(path).convert("RGB")).astype(float)

    def pitch(im, axis, ps):
        """Taille d'un pixel du dessin le long d'un axe, et décalage, d'après la périodicité des contours."""
        d = np.abs(np.diff(im, axis=axis)).sum(axis=(2, 1 - axis)); d -= d.mean(); x = np.arange(len(d))
        z = [np.exp(-2j * np.pi * x / p) @ d for p in ps]
        k = int(np.argmax(np.abs(z)))
        return ps[k], (-np.angle(z[k]) / (2 * np.pi) * ps[k] + 1) % ps[k]

    height, width, _ = full.shape
    search = np.arange(width / (cols * 75), width / (cols * 30), .01)
    # les deux axes à part : Gemini étire parfois l'image
    size = {axis: pitch(full, axis, search)[0] for axis in (1, 0)}
    cells = []
    for r in range(rows):
        for c in range(cols):
            im = full[r * height // rows:(r + 1) * height // rows, c * width // cols:(c + 1) * width // cols]
            (px, ox), (py, oy) = (pitch(im, a, np.array([size[a]])) for a in (1, 0))
            g = np.zeros((int((im.shape[0] - oy) // py), int((im.shape[1] - ox) // px), 4), np.uint8)
            for j, i in np.ndindex(g.shape[:2]):
                m = np.median(im[int(oy + j * py + py * .25):int(oy + j * py + py * .75) + 1,
                                 int(ox + i * px + px * .25):int(ox + i * px + px * .75) + 1].reshape(-1, 3), 0)
                if not (m[0] > 150 and m[2] > 150 and m[1] < 110): g[j, i] = (*m, 255)
            y, x = np.nonzero(g[..., 3])
            assert len(y), f"{path} : case {len(cells) + 1} vide"
            cells.append((g[y.min():y.max() + 1, x.min():x.max() + 1], round((ox + x.min() * px) / px)))
    left = min(x for _, x in cells)
    out = []
    for n, (c, x) in enumerate(cells):
        h, w = c.shape[:2]
        assert H - 1 <= h <= H and x - left + w <= W + 1, f"{path} : pose {n + 1} de taille {w} x {h}, attendu {W} x {H}"
        a = np.zeros((H, W + 1, 4), np.uint8); a[H - h:, x - left:x - left + w] = c   # alignées sur les pieds
        out.append(a[:, :W])
    return out


def canopy(a):
    """Toile et manche, à gauche de la capuche."""
    top = int(np.flatnonzero(a[..., 3].any(1))[0]); m = np.zeros((H, W), bool); todo = [(top, 18)]
    while todo:
        y, x = todo.pop(); r = y - top
        lim = 21 if r < 8 else 16 if r < 12 else 14
        if not (0 <= y < H and 0 <= x < lim) or m[y, x] or not a[y, x, 3] or r > 19 or (r > 14 and x + r > 24): continue
        m[y, x] = True
        todo += [(y + i, x + j) for i in (-1, 0, 1) for j in (-1, 0, 1)]
    return m


def rim(a, side):
    """Contour tourné vers la créature (side : 1 à droite, -1 à gauche), sans les jambes ni les trous."""
    ink = binary_fill_holes(a[..., 3] > 0)
    nxt = np.zeros_like(ink)
    if side > 0: nxt[:, :-1] = ink[:, 1:]
    else: nxt[:, 1:] = ink[:, :-1]
    edge = (a[..., 3] > 0) & ~nxt
    edge[LEGS:] = False
    out = np.zeros_like(a); out[edge] = (184, 113, 47, 255)
    return out


def fold(a):
    """Parapluie fermé : la toile devient un fuseau le long du manche."""
    # shortcut: fuseau dessiné par le code, à remplacer par les poses de la planche « parapluie fermé »
    top = int(np.flatnonzero(a[..., 3].any(1))[0]); m = canopy(a); a = a.copy(); a[m] = 0
    for i in range(34):
        t = i / 33; x, y = 2 + 13 * t, top + 3 + 11 * t
        r = 0 if t < .12 else 1 if t < .35 or t > .85 else 2
        for k in range(-r, r + 1):
            j = int(round(y + k * .75)); c = int(round(x - k * .65))
            if a[j, c, 3] == 0 or m[j, c]: a[j, c] = (52, 70, 86, 255) if k == -r and r else (22, 32, 44, 255) if k <= 0 else (12, 17, 27, 255)
    return a


poses = load(sys.argv[1], 3, 2) + load(sys.argv[2], 2, 2)
# pose 4 de la planche de marche : bras libre dessiné devant ET derrière ; on efface celui de derrière
for y in range(26, 35): poses[3][y, :np.argmax(poses[4][y, :, 3] > 0)] = 0
for n in DROP:
    mask = canopy(poses[n]); y, x = np.nonzero(mask); px = poses[n][y, x]
    poses[n][mask] = 0; poses[n][y + 1, x] = px
assert len({np.flatnonzero(p[..., 3].any(1))[-1] for p in poses}) == 1, "pieds à des hauteurs différentes"
Image.fromarray(np.concatenate(poses, 1)).save(OUT / "perso.png")
Image.fromarray(np.concatenate([np.concatenate([rim(p, s) for p in poses], 1) for s in (1, -1)])).save(OUT / "lueur.png")
folded = [fold(p) for p in poses]
Image.fromarray(np.concatenate([np.concatenate(row, 1) for row in (folded, *([rim(p, s) for p in folded] for s in (1, -1)))])).save(OUT / "ferme.png")
print("perso.png, ferme.png et lueur.png écrits")
