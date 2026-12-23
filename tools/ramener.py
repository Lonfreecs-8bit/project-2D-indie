"""Ramène une image générée sur la grille et dans la palette du jeu :
  python3 tools/ramener.py entree.png sortie.png LARGEURxHAUTEUR [--orange] [--perso] [--riche] [--monter=N]
  python3 tools/ramener.py --test
--orange : autorise l'orange (créature, feux du pont, reflets). --perso : le fond magenta #FF00FF devient transparent.
--riche : garde les 96 couleurs principales de l'image, au lieu de la palette du jeu. Pour les décors, dont la lumière a besoin de nuances.
--monter=N : remonte le dessin de N cases et prolonge le sol en miroir, pour que Maud (pieds à la case 122) marche dessus.
Chaque case prend la médiane de son cœur (les bords flous sont ignorés), puis la couleur la plus proche en Lab. Aucun tramage."""
import sys
import numpy as np
from PIL import Image

FROIDES = "070707 0b0e12 171e26 212b33 293845 374c5a 445d73 4b637b 6b8596 c4ba9a b0ac98 73736d"
CHAUDES = "e8701a f59a34 ffb84a ffd980"
rgb = lambda s: np.array([[int(h[i:i + 2], 16) for i in (0, 2, 4)] for h in s.split()], float)


def lab(c):
    c = np.asarray(c, float) / 255
    c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92) @ np.array([[.4124, .2126, .0193], [.3576, .7152, .1192], [.1805, .0722, .9505]]) / [.9505, 1, 1.089]
    f = np.where(c > .008856, np.cbrt(c), 7.787 * c + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def ramener(im, w, h, orange=False, perso=False, riche=False):
    a = np.asarray(im.convert("RGB"), float); H, W = a.shape[:2]
    # au bon format : on coupe les côtés, ou le haut. Le sol reste toujours.
    if W / H > w / h: k = round(H * w / h); a = a[:, (W - k) // 2:(W - k) // 2 + k]
    else: a = a[H - round(W * h / w):]
    H, W = a.shape[:2]
    out = np.zeros((h, w, 3))
    for j in range(h):
        y0, y1 = (j + .25) * H / h, (j + .75) * H / h; bande = a[int(y0):max(int(y0) + 1, int(np.ceil(y1)))]
        for i in range(w):
            x0, x1 = (i + .25) * W / w, (i + .75) * W / w
            out[j, i] = np.median(bande[:, int(x0):max(int(x0) + 1, int(np.ceil(x1)))].reshape(-1, 3), 0)
    fond = np.minimum(out[..., 0], out[..., 2]) - out[..., 1] > 40 if perso else np.zeros((h, w), bool)   # le magenta, et ses bords mélangés
    if perso: out[..., 0] = np.minimum(out[..., 0], np.maximum(out[..., 1] + 3, out[..., 0] * (out[..., 2] < out[..., 1]))); out[..., 2] = np.minimum(out[..., 2], out[..., 1] + 14)   # le rose qui reste sur les bords
    if riche:
        out[fond] = 0; res = np.asarray(Image.fromarray(out.astype("uint8")).quantize(96, Image.Quantize.MEDIANCUT, kmeans=8, dither=Image.Dither.NONE).convert("RGB"))
    else:
        pal = rgb(FROIDES + (" " + CHAUDES if orange else ""))
        d = ((lab(out)[:, :, None] - lab(pal)[None, None]) ** 2).sum(-1); res = pal[d.argmin(-1)]
    return Image.fromarray(np.dstack([res, np.where(fond, 0, 255)]).astype("uint8"), "RGBA")


def monter(im, n):
    a = np.asarray(im)
    return Image.fromarray(np.vstack([a[n:], a[len(a) - n:][::-1]]))


def test():                                  # une image connue, agrandie et abîmée, doit revenir identique
    rng = np.random.default_rng(4); pal = rgb(FROIDES + " " + CHAUDES); vrai = pal[rng.integers(0, len(pal), (30, 40))]
    gros = np.asarray(Image.fromarray(vrai.astype("uint8")).resize((400, 300), Image.NEAREST), float) + rng.normal(0, 3, (300, 400, 3))
    rendu = np.asarray(ramener(Image.fromarray(gros.clip(0, 255).astype("uint8")), 40, 30, orange=True))[..., :3]
    assert (rendu == vrai).mean() > .97, (rendu == vrai).mean()
    froid = np.asarray(ramener(Image.new("RGB", (80, 60), "#f59a34"), 8, 6))[0, 0, :3]
    assert "%02x%02x%02x" % tuple(froid) in FROIDES
    assert np.asarray(ramener(Image.new("RGB", (80, 60), "#ff00ff"), 8, 6, perso=True))[..., 3].max() == 0
    assert monter(Image.new("RGB", (4, 9)), 3).size == (4, 9)
    assert len(ramener(Image.fromarray(gros.clip(0, 255).astype("uint8")), 40, 30, riche=True).getcolors()) <= 96
    print("outil d'image : 5 vérifications passées")


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    if "--test" in sys.argv: test()
    elif len(a) != 3: sys.exit(__doc__)
    else: monter(ramener(Image.open(a[0]), *map(int, a[2].split("x")), "--orange" in sys.argv, "--perso" in sys.argv, "--riche" in sys.argv), next((int(x[9:]) for x in sys.argv if x.startswith("--monter=")), 0)).save(a[1], optimize=True); print("écrit :", a[1])
