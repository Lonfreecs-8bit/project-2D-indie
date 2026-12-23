"""Cadre de la note et touches -> assets/note-0.png à note-2.png, couverture.png, papier.png, tache.png et touches.png (Pillow).
python3 tools/interface.py
note-N.png : cadre de 32 x 32, bords de 8 (11 en bas, avec les coulures). Plus la créature est mal comprise, plus le noir gagne.
touches.png : 7 touches de 16 x 16 : gauche, gauche tenue, parapluie ouvert, fermé, son, son coupé, carnet."""
import random
from pathlib import Path
from PIL import Image

OUT = Path(__file__).parent.parent / "assets"
NOIR, FER, FER_CLAIR, FER_SOMBRE = (7, 8, 11), (38, 50, 62), (75, 99, 116), (22, 30, 39)
PAPIER, PAPIER_USE, FEU, FEU_CLAIR = (176, 172, 152), (143, 142, 128), (201, 107, 36), (255, 195, 90)


def note(niveau):
    r = random.Random(4); im = Image.new("RGBA", (32, 32)); px = im.load()
    use = [r.random() for _ in range(128)]
    for y in range(32):
        for x in range(32):
            d = min(x, y, 31 - x, 28 - y)                        # 3 lignes libres en bas pour les coulures
            if d < 0 or (d == 0 and (x in (0, 31)) and (y in (0, 28))): continue
            haut = y <= x and y <= 31 - x or x <= y and x < 16
            if d == 0: c = NOIR
            elif d == 1: c = FER_CLAIR if haut else FER
            elif d == 2: c = FER if haut else FER_SOMBRE
            elif d == 3: c = NOIR
            elif d == 4: c = NOIR if use[(x * 7 + y * 13) % 128] < .22 else PAPIER_USE
            elif d == 5: c = PAPIER_USE if use[(x * 11 + y * 5) % 128] < .4 else PAPIER
            else: c = PAPIER
            px[x, y] = (*c, 255)
    for x, y in ((3, 3), (28, 3), (3, 25), (28, 25)):             # rivets, couleur du feu
        for i, j, c in ((0, 0, FEU_CLAIR), (1, 0, FEU), (0, 1, FEU), (1, 1, NOIR)): px[x - 1 + i, y - 1 + j] = (*c, 255)
    # la matière de la créature ronge le cadre par le bas et la droite, puis coule. Motifs de 16 : ils se répètent sans coupure.
    ronge = [0, 1, 3, 5, 6, 4, 2, 1, 0, 0, 2, 4, 3, 1, 0, 0]
    coule = [0, 0, 1, 3, 1, 0, 0, 0, 0, 1, 0, 2, 0, 0, 0, 0]
    for i in range(32):
        h = ronge[i % 16] + niveau - 1 if niveau else 0
        for k in range(h): px[i, 28 - k] = (*NOIR, 255)
        for k in range(coule[i % 16] if niveau or i % 16 == 3 else 0): px[i, 29 + k] = (*NOIR, 255)
        if i < 29:
            for k in range(ronge[(i + 5) % 16] + niveau - 2 if niveau else 0): px[31 - k, i] = (*NOIR, 255)
    return im


FLECHE = ["....#...", "...##...", "..######", ".#######", "..######", "...##...", "....#..."]
OUVERT = ["....#....", "..#####..", ".#######.", "#########", "#.#.#.#.#", "....#....", "....#....", "....#.#..", "....##..."]
FERME = ["....#....", "....#....", "...###...", "...###...", "...###...", "...###...", "....#....", "....#.#..", "....##..."]
SON = ["...#.....", "..##...#.", "####.#..#", "####..#.#", "####..#.#", "####.#..#", "..##...#.", "...#....."]
MUET = ["...#.....", "..##.....", "####.#.#.", "####.#.#.", "####..#..", "####.#.#.", "..##.#.#.", "...#....."]

CARNET = [".########.", "#..#.....#", "##.#.###.#", "#..#.....#", "##.#.##..#", "#..#.....#", "##.#.....#", ".########."]


def touche(dessin, tenue, cadre=True):
    im = Image.new("RGBA", (16, 16)); px = im.load(); b = 1 if tenue else 0
    if cadre:
        for y in range(b, 16):
            for x in range(16):
                if x in (0, 15) and y in (b, 15): continue
                bord = x in (0, 15) or y in (b, 15)
                c = NOIR if bord else FER_CLAIR if y == b + 1 and not tenue else FER_SOMBRE if y >= 13 + b or tenue else FER
                px[x, y] = (*c, 255)
        for x in (2, 13): px[x, 3 + b] = (*(FEU_CLAIR if tenue else FEU), 255)
    ox, oy = (16 - len(dessin[0])) // 2, (15 - len(dessin)) // 2 + b
    for j, l in enumerate(dessin):
        for i, c in enumerate(l):
            if c == "#": px[ox + i, oy + j] = (*(FEU_CLAIR if tenue and cadre else PAPIER), 255)
    return im


def papier():
    """Texture de page, 96 x 96, qui se répète : grain, fibres et rousseurs."""
    r = random.Random(9); im = Image.new("RGBA", (96, 96), (*PAPIER, 255)); px = im.load()
    for _ in range(420): px[r.randrange(96), r.randrange(96)] = (168, 164, 143, 255)
    for _ in range(26):
        x, y = r.randrange(96), r.randrange(96)
        for k in range(r.randint(2, 5)): px[(x + k) % 96, (y + k // 3) % 96] = (160, 154, 132, 255)
    for _ in range(9):
        x, y = r.randrange(96), r.randrange(96)
        for i, j in ((0, 0), (1, 0), (0, 1)): px[(x + i) % 96, (y + j) % 96] = (150, 136, 108, 255)
    return im


def couverture():
    """Cadre de 24 x 24, bords de 6 : cuir usé, tranche des pages, coins rongés par la matière de la créature."""
    im = Image.new("RGBA", (24, 24)); px = im.load()
    for y in range(24):
        for x in range(24):
            d = min(x, y, 23 - x, 23 - y)
            if d == 0 and x in (0, 23) and y in (0, 23): continue
            c = [NOIR, (58, 40, 32), (41, 28, 24), NOIR, (126, 122, 104), (152, 148, 128)][d] if d < 6 else PAPIER
            if d == 1 and (x * 5 + y * 3) % 7 == 0: c = (84, 58, 42)
            px[x, y] = (*c, 255)
    return im


def tache():
    """Encre noire qui coule dans un coin de page, 40 x 28."""
    im = Image.new("RGBA", (40, 28)); px = im.load()
    haut = [1, 1, 2, 2, 3, 3, 4, 6, 8, 7, 5, 5, 6, 8, 11, 13, 12, 10, 9, 10, 12, 15, 18, 17, 14, 13, 14, 17, 21, 24, 22, 19, 18, 19, 21, 25, 27, 26, 24, 24]
    for x, h in enumerate(haut):
        for y in range(28 - h, 28): px[x, y] = (*NOIR, 255)
    for x, y in ((5, 18), (12, 13), (13, 13), (20, 9), (27, 4), (3, 23), (18, 15)): px[x, y] = (*NOIR, 255)
    return im


# Safari lisse les images des cadres : on les agrandit 8 fois pour que les pixels restent nets.
def cadre(im, nom): im.resize((im.width * 8, im.height * 8), Image.NEAREST).save(OUT / nom)


for i in range(3): cadre(note(i), f"note-{i}.png")
cadre(couverture(), "couverture.png")
papier().save(OUT / "papier.png")
tache().save(OUT / "tache.png")
t = Image.new("RGBA", (112, 16))
for i, k in enumerate([touche(FLECHE, 0), touche(FLECHE, 1), touche(OUVERT, 0), touche(FERME, 1), touche(SON, 0, False), touche(MUET, 0, False), touche(CARNET, 0, False)]): t.paste(k, (16 * i, 0))
t.save(OUT / "touches.png")
