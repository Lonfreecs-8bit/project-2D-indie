"""Découpe le GIF en calques : python3 tools/extract.py creature.gif  -> assets/
Grille de 200 x 200 cellules de 4 px. Vérifie la recomposition des 79 images."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageSequence
from scipy.ndimage import label

OUT = Path(__file__).parent.parent / "assets"
PAD = 10  # cellules de marge à gauche et à droite, pour la parallaxe
BOX = {"creature": (93, 15, 200, 142), "perso": (62, 94, 100, 157), "feu": (16, 82, 40, 116), "flaque": (96, 150, 162, 170)}

full = np.stack([np.array(f.convert("RGB")) for f in ImageSequence.Iterator(Image.open(sys.argv[1]))])
n = len(full)
ys = np.clip(np.arange(200) * 4 + 2, 0, 799); xs = np.clip(np.arange(200) * 4 + 1, 0, 799)
g = full[:, ys][:, :, xs].astype(int)
dist = lambda p, q: np.abs(p - q).sum(-1)


def poses(box):
    x0, y0, x1, y1 = box
    s = g[:, y0:y1, x0:x1]; keys = []; idx = []
    for i in range(n):
        k = next((k for k, j in enumerate(keys) if (dist(s[i], s[j]) > 40).mean() < .006), None)
        if k is None: keys.append(i); k = len(keys) - 1
        idx.append(k)
    return keys, idx


SKY, SKY2, FAR, NEAR = (np.array(c) for c in ((0x44, 0x5d, 0x73), (0x4b, 0x63, 0x7b), (0x35, 0x4c, 0x5b), (0x2c, 0x3e, 0x4d)))
cityish = lambda s: (s[..., 2] > s[..., 0] + 14) & (s.max(-1) > 50)   # bleu de la ville ou du ciel


def background():
    """Décor sans créature, personnage ni signature (retirée du jeu)."""
    up, down = np.median(g[:29], 0).astype(int), np.median(g[45:66], 0).astype(int)
    # debout si dégagé, sinon penchée : évite le halo orange, présent seulement quand elle se penche
    bg = np.where(cityish(up)[..., None], up, down)
    out = np.ones((200, 200), bool); x0, y0, x1, y1 = BOX["creature"]; out[y0:y1, x0:x1] = False
    bg[out] = up[out]
    hole = ((g.max(-1) < 40) & (g[..., 2] - g[..., 0] < 10)).mean(0) > .97   # toujours couvert par la créature
    hole[127:] = False; hole[:78] = False; hole[:, :125] = False
    part = ~out & (bg.max(-1) < 40) & (bg[..., 2] - bg[..., 0] < 10) & (np.indices((200, 200))[0] < 127)
    yy, xx = np.indices((200, 200))
    for y, x in np.argwhere(part & ~hole):            # visible seulement pendant une transition
        i = np.argmax(np.where(cityish(g[:, y, x]), g[:, y, x].sum(-1), -1))
        if cityish(g[i, y, x]): bg[y, x] = g[i, y, x]
        else: hole[y, x] = True
    bg[hole] = np.where((yy[hole] >= 94)[:, None], NEAR, FAR)
    x0, y0, x1, y1 = BOX["perso"]                     # personnage et parapluie
    who = np.zeros((200, 200), bool); who[y0:126, x0:x1] = up[y0:126, x0:x1].max(-1) < 70
    who[94:106, 64:95] = True; who[106:126, 73:98] = True
    bg[who & (xx >= 70)] = FAR; bg[who & (xx < 70)] = np.where((yy[who & (xx < 70)] >= 105)[:, None], NEAR, FAR)
    flat = (xx >= 46) & (xx < 160) & (yy < 126)       # aplats : ramène chaque cellule à sa teinte d'origine
    pal = np.array([SKY, SKY2, FAR, NEAR])
    spot = (bg.max(-1) < 40) & (yy >= 84) & (yy < 94) & (xx >= 164) & (xx < 177); bg[spot] = SKY2
    bg[flat] = pal[np.abs(bg[flat][:, None] - pal).sum(-1).argmin(1)]
    for x in list(range(70, 92)) + [x for x in range(123, 200) if not 151 <= x <= 160]:
        bg[126:150, x] = up[126:150, 102 + (x - 102) % 6]     # barreaux : motif de 6 cellules
    post = up[120:150, 38:48]; m = (post.max(-1) < 40) | (np.arange(120, 150)[:, None] >= 143)
    bg[120:150, 92:102][m] = post[m]
    bg[150:157, 70:97] = up[150:157, 66:67]
    bg[179:187, 78:122] = up[179:187, 33:77]
    return bg


def rgba(rgb, mask):
    return np.dstack([rgb, np.where(mask, 255, 0)]).astype("uint8")


def save(name, img, pad=None):
    if pad: img = np.pad(img, ((0, 0), (PAD, PAD), (0, 0)), mode=pad)
    Image.fromarray(img).save(OUT / f"{name}.png")


bg = background()
lum = bg.max(-1)
yy, xx = np.indices((200, 200))
front = (yy >= 143) | ((yy >= 122) & (lum < 35)) | ((xx < 46) & (yy >= 45) & (lum < 26))
front |= (xx >= 11) & (xx < 17) & (yy >= 47) & (yy < 126) & (lum < 50)                       # haut du poteau
front |= (xx < 46) & (yy >= 45) & (yy < 126) & (bg[..., 0] > bg[..., 2] + 4)                  # reflets du feu
x0, y0, x1, y1 = BOX["feu"]; front[y0:y1, x0:x1] = ~cityish(bg[y0:y1, x0:x1])
clean = bg.copy()                                     # décor sans premier plan
for y in range(200):
    ok = np.flatnonzero(~front[y] & (bg[y, :, 2] > bg[y, :, 0]))
    if len(ok):
        for x in np.flatnonzero(front[y]): clean[y, x] = clean[y, ok[np.abs(ok - x).argmin()]]
    else: clean[y] = clean[y - 1]
sky = clean.max(-1) >= 107
near = clean.max(-1) < 84
skyrgb = clean.copy()
for y in range(200):
    ok = np.flatnonzero(sky[y])
    for x in np.flatnonzero(~sky[y]): skyrgb[y, x] = skyrgb[y, ok[np.abs(ok - x).argmin()]] if len(ok) else skyrgb[y - 1, x]
farrgb = np.where(near[..., None], FAR, clean)

OUT.mkdir(exist_ok=True)
save("ciel", rgba(skyrgb, np.ones_like(sky)), "reflect")
save("ville", rgba(farrgb, ~sky), "reflect")
save("ruine", rgba(clean, near), "reflect")
save("sol", rgba(bg, front), "reflect")

meta = {}
sheet = {}
rec = np.repeat(bg[None], n, 0)
for name, box in BOX.items():
    x0, y0, x1, y1 = box; keys, idx = poses(box); part = bg[y0:y1, x0:x1]
    Y, X = yy[y0:y1, x0:x1], xx[y0:y1, x0:x1]
    img = [g[k, y0:y1, x0:x1].copy() for k in keys]
    msk = [dist(s, part) > 24 for s in img]
    if name == "feu": msk = [~cityish(s) for s in img]
    if name == "flaque": msk = [np.ones_like(m) for m in msk]
    if name == "perso":
        ok = [m & ~cityish(s) & (X < 97) & ((Y < 142) | (s.max(-1) <= 14)) for s, m in zip(img, msk)]
        lab, c = label(np.any(ok, 0)); size = np.bincount(lab.ravel()); size[0] = 0
        msk = [size[lab] > 25] * len(img)             # même silhouette pour toutes les lumières
    if name == "creature":
        for s, m in zip(img, msk):
            m &= ~cityish(s) & ((X >= 97) | (s[..., 0] > s[..., 2]) | (s.max(-1) < 20)) & ((X < 170) | (s[..., 2] - s[..., 0] < 10))
            lab, c = label(m[:111], np.ones((3, 3))); size = np.bincount(lab.ravel()); size[0] = 0; m[:111] = size[lab] > 30
            for r in range(y1 - y0 - 1, 110, -1):             # derrière la barrière : corps plein, sans trou entre les barreaux
                a = np.flatnonzero((s[r].max(-1) < 34) & (part[r].max(-1) > 50) & (X[r] > 122))
                m[r] = X[r] >= a.min() + x0 if len(a) and r > 112 else m[r + 1] if r < 126 else False
                s[r][m[r]] = (7, 7, 7)
    if name == "perso":                               # ombre au sol : noir plus ou moins transparent
        a = np.clip(1 - img[0].sum(-1) / np.maximum(part.sum(-1), 1), 0, 1) * (Y >= 142) * ~msk[0] * (dist(img[0], part) > 24)
        save("ombre", np.dstack([np.zeros((*a.shape, 3)), a * 255]).astype("uint8"))
        shade = a
        # le personnage du jeu vient de tools/perso.py : on ne garde du dessin d'origine que l'ombre et l'orange
        orange = [((s[..., 0] - s[..., 2]) * (m & (s[..., 0] > s[..., 2] + 25))).sum() for s, m in zip(img, msk)]
        glow = [round(float(orange[k] / max(orange)), 2) for k in idx]
    strip = [rgba(s, m) for s, m in zip(img, msk)]
    if name == "creature":                            # prolonge le corps hors de l'image à droite
        strip = [np.pad(s, ((0, 0), (0, PAD), (0, 0)), mode="edge") for s in strip]
    sheet[name] = np.concatenate(strip, 1)
    if name != "perso": save(name, sheet[name])
    meta[name] = {"x": x0, "y": y0, "w": strip[0].shape[1], "h": y1 - y0, "frames": idx}
for i in range(n):                                    # recomposition dans l'ordre du jeu
    def put(name):
        x0, y0, x1, y1 = BOX[name]; k = poses_cache[name][1][i]; s = atlas[name][k][:, :x1 - x0]
        m = s[..., 3] > 0; rec[i, y0:y1, x0:x1][m] = s[m][:, :3]
    if i == 0:
        atlas = {}; poses_cache = {}
        for name in BOX:
            img = sheet[name]; w = meta[name]["w"]
            atlas[name] = [img[:, a:a + w] for a in range(0, img.shape[1], w)]; poses_cache[name] = (None, meta[name]["frames"])
    put("creature"); rec[i][front] = bg[front]; put("flaque"); put("feu")
    x0, y0, x1, y1 = BOX["perso"]; rec[i, y0:y1, x0:x1] = (rec[i, y0:y1, x0:x1] * (1 - shade[..., None])).astype(int); put("perso")
for px in (180, 192, 512):                             # icône : le visage
    Image.fromarray(g[0, 15:55, 103:143].astype("uint8")).resize((px, px), Image.NEAREST).save(OUT.parent / f"icon-{px}.png")
del meta["perso"]
meta["ombre"] = {"x": 66, "y": 94, "w": 38, "h": 63}   # décalée de 4 cellules : sous les bottes de la nouvelle silhouette
meta["lueur"] = glow
(OUT / "poses.json").write_text(json.dumps(meta))

skip = np.zeros((200, 200), bool); skip[179:187, 78:122] = True
err = (dist(rec, g) > 40) & ~skip
pct = err.mean((1, 2)) * 100
print(f"cellules fausses : moyenne {pct.mean():.2f} %, max {pct.max():.2f} % (image {pct.argmax()})", {k: len(set(v["frames"])) for k, v in meta.items() if "frames" in v})
if len(sys.argv) > 2:
    e = err.mean(0); Image.fromarray(np.clip(e * 255, 0, 255).astype("uint8")).resize((800, 800), 0).save(sys.argv[2] + "/err.png")
    Image.fromarray(bg.astype("uint8")).resize((800, 800), 0).save(sys.argv[2] + "/bg.png")
    Image.fromarray(np.hstack([rec[0], rec[42]]).astype("uint8")).resize((1600, 800), 0).save(sys.argv[2] + "/rec2.png")
