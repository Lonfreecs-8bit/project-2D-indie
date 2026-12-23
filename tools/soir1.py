"""Prépare les images reçues du soir 1 : gouttes figées effacées, sol prolongé, portes de la loge, taille de Suzanne.
python3 tools/soir1.py   (lit docs/gemini/recues/, écrit assets/decors/)"""
import numpy as np
from PIL import Image
from ramener import ramener

R, D = "docs/gemini/recues/", "assets/decors/"
lire = lambda n: np.asarray(Image.open(R + n + ".jpg").convert("RGB"))
grille = lambda a, w, h=145, **k: ramener(Image.fromarray(a.astype("uint8")), w, h, **k)


def prolonger(a, cases, h=145, periode=.05, pente=0.):   # recopie les dernières lattes en suivant la pente de la lumière ; l'outil coupera le haut
    H = len(a); p = round(H * periode)
    return np.vstack([a, np.stack([np.roll(a[H - p + k % p], round(pente * p), 0) for k in range(round(cases * H / h))])])


def sans_pluie(a, gouttes, l=13):                         # gouttes : (x, haut, bas) dans une image de 2000 de large
    a = a.astype(float); e = a.shape[1] / 2000
    for x, y0, y1 in gouttes:
        g, d = max(0, int((x - l) * e)), int((x + l) * e); y = slice(max(0, int(y0 * e)), int(y1 * e)); t = np.linspace(0, 1, d - g)[None, :, None]
        a[y, g:d] = np.median(a[y, max(0, g - 4):g + 1], 1)[:, None] * (1 - t) + np.median(a[y, d:d + 5], 1)[:, None] * t
    return a


def echelle(im):                                          # la règle de crue dépasse la tête de Maud, comme le dit le texte
    a = np.asarray(im).copy(); a[49:79, 131:141] = a[77:107, 131:141]; return Image.fromarray(a)


def loge(fond, quai):                                     # 48 cases de mur en plus de chaque côté, et la porte du quai dans chacune
    a = np.asarray(fond).copy(); q = np.asarray(quai); bord = lambda t: np.hstack([t, t[:, ::-1], t, t[:, ::-1]])[:, :48]
    a = np.hstack([bord(a[:, 0:12][:, ::-1])[:, ::-1], a, bord(a[:, -16:][:, ::-1])])
    haut = 125 - 85; porte = q[36:121, 337:393]           # linteau, montants, marche
    for x in (24, 312): a[haut:125, x - 28 if x > 50 else 0:x + 28 if x < 300 else 336] = porte[:, (4 if x < 50 else 0):(56 if x < 300 else 52)]
    return Image.fromarray(a)


def personnage(n, taille=1.):                             # quatre cases, pieds en bas ; taille < 1 : plus petit que la planche
    a = lire(n); H, W = a.shape[:2]; a = a[:round(H * .994)]; H = len(a); w = W // 4; out = []
    for i in range(4):
        case = np.full((round(H / taille), round(w / taille), 3), (255, 0, 255), "uint8"); g = round((case.shape[1] - w) * .4)
        case[len(case) - H:, g:g + w] = a[:, i * w:(i + 1) * w]
        out.append(np.asarray(Image.fromarray(case).resize((w, H), Image.NEAREST)))
    ramener(Image.fromarray(np.hstack(out)), 140, 53, perso=True, riche=True).save(D + n + ".png", optimize=True)


if __name__ == "__main__":
    grille(prolonger(lire("s1-chambre"), 6, periode=.0489, pente=-1), 215, riche=True).save(D + "s1-chambre.png", optimize=True)
    pluie = [(175, 22, 86), (348, 100, 150), (444, 146, 186), (262, 230, 284), (196, 228, 266), (606, 284, 322), (561, 336, 384), (626, 100, 162), (932, 0, 28), (930, 86, 118), (842, 148, 206), (1201, 34, 64), (1204, 88, 128), (1341, 16, 54), (1341, 122, 176), (1404, 392, 412)]
    quai = grille(prolonger(sans_pluie(lire("s1-quai"), pluie), 5, periode=.075), 420, riche=True); quai = echelle(quai); quai.save(D + "s1-quai.png", optimize=True)
    loge(grille(prolonger(lire("s1-loge"), 5, periode=.056), 240, riche=True), quai).save(D + "s1-loge.png", optimize=True)
    personnage("p-loisel"); personnage("p-basile"); personnage("p-suzanne", .9)
    print("soir 1 : 6 images écrites dans", D)
