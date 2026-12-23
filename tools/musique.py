"""Fabrique les musiques en boucle : python3 tools/musique.py  -> assets/musique/*.mp3 (NumPy, ffmpeg)
Même famille que l'opening : cordes graves, chœur sans mots, piano rare, longs silences. Tout est calculé, aucun échantillon.
Chaque morceau dure un nombre entier de mesures ; les fins de notes repassent au début, donc la boucle n'a pas de couture."""
import subprocess, sys
from pathlib import Path
import numpy as np

SR, OUT = 32000, Path(__file__).parent.parent / "assets" / "musique"
OUT.mkdir(exist_ok=True)
f = lambda midi: 440 * 2 ** ((midi - 69) / 12)
rng = np.random.default_rng(19)


def poser(piste, debut, note, gain):
    i = (int(debut * SR) + np.arange(len(note))) % len(piste); np.add.at(piste, i, note * gain)


def cordes(midi, duree, attaque=1.8):
    t = np.arange(int((duree + 2.5) * SR)) / SR; s = np.zeros_like(t)
    for ecart in (-.07, .0, .06):                       # trois archets, un peu désaccordés
        p = 2 * np.pi * f(midi + ecart) * t + .25 * np.sin(2 * np.pi * 4.7 * t + ecart * 40)
        for h in range(1, 9): s += np.sin(h * p + h) / h ** 1.7
    env = np.minimum(1, t / attaque) * np.where(t > duree, np.exp(-(t - duree) * 1.6), 1)
    return s * env * np.minimum(1, (t[-1] - t) / .3) * (1 + .1 * np.sin(2 * np.pi * .21 * t)) / 5


def choeur(midi, duree):
    t = np.arange(int((duree + 3) * SR)) / SR; s = np.zeros_like(t)
    for v in range(5):
        p = 2 * np.pi * f(midi) * (1 + rng.uniform(-.004, .004)) * t + .35 * np.sin(2 * np.pi * rng.uniform(4.2, 5.4) * t + v)
        for h in range(1, 13):
            hz = f(midi) * h; s += np.sin(h * p + v * h) * (np.exp(-((hz - 430) / 170) ** 2) + .5 * np.exp(-((hz - 820) / 160) ** 2) + .08 / h)
    env = np.minimum(1, t / 2.6) ** 1.5 * np.where(t > duree, np.exp(-(t - duree) * 1.2), 1)
    return s * env * np.minimum(1, (t[-1] - t) / .4) / 9


def piano(midi):
    t = np.arange(int(5 * SR)) / SR
    s = sum(np.sin(2 * np.pi * f(midi) * h * (1 + .0004 * h * h) * t) * np.exp(-t * (.9 + .55 * h)) / h ** 1.35 for h in range(1, 8))
    return s * np.minimum(1, t / .006) * np.minimum(1, (5 - t) / .5) / 2


def salle(x):                                            # réverbération : bruit qui s'éteint, repliée sur la boucle
    n = int(2.8 * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 2.2)
    ir = np.convolve(ir, np.ones(9) / 9, "same"); k = np.zeros(len(x)); k[:n] = ir / np.sqrt((ir ** 2).sum())
    return x + .32 * np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(k), len(x))


# mesure en secondes, nombre de mesures, puis (temps en mesures, notes MIDI, durée en mesures)
MORCEAUX = {
    "ville": dict(m=6, n=8, cordes=[(0, [38, 45], 2), (2, [36, 43], 2), (4, [34, 41], 2), (6, [33, 40], 1.4)], piano=[(1.5, 65), (3.5, 64), (5.5, 62), (5.75, 65)]),
    "nuit": dict(m=6, n=8, cordes=[(0, [33], 3), (4, [32], 2.6)], piano=[(1, 69), (1.12, 69), (5, 68), (5.12, 69)], pouls=[(i / 2, 33) for i in range(16)], gp=.05),
    "voix": dict(m=7, n=8, cordes=[(0, [38, 50], 2), (2, [41, 48], 2), (4, [36, 48], 2), (6, [33, 45], 1.6)], choeur=[(1, [57, 62], 1.6), (3, [60, 65], 1.6), (5, [55, 60], 1.6)], piano=[(0, 74), (4, 72), (7, 69)]),
    "crue": dict(m=4, n=12, cordes=[(0, [26, 38, 41], 3), (3, [26, 38, 43], 3), (6, [25, 37, 40], 3), (9, [24, 36, 39], 2.6)], choeur=[(6, [61, 64], 2.5), (9, [60, 63], 2.2)], pouls=[(i / 4, 26) for i in range(48)], gp=.16),
    "fin": dict(m=7, n=8, cordes=[(0, [38, 45, 54], 2), (2, [43, 50, 59], 2), (4, [40, 47, 55], 2), (6, [45, 52], 1.6)], choeur=[(4, [62, 66], 1.6), (6, [64, 69], 1.4)], piano=[(0, 66), (.5, 69), (1, 74), (2, 71), (3, 74), (4, 67), (5, 71), (6, 69), (7, 64)]),
}
for nom in sys.argv[1:] or MORCEAUX:
    q = MORCEAUX[nom]; m = q["m"]; x = np.zeros(m * q["n"] * SR)
    for t, notes, d in q.get("cordes", []):
        for k in notes: poser(x, t * m, cordes(k, d * m), .30)
    for t, notes, d in q.get("choeur", []):
        for k in notes: poser(x, t * m, choeur(k, d * m), .34)
    for t, k in q.get("piano", []): poser(x, t * m, piano(k), .20)
    for t, k in q.get("pouls", []):
        s = np.arange(int(.5 * SR)) / SR; poser(x, t * m, np.sin(2 * np.pi * f(k) * s) * np.exp(-s * 9) * np.minimum(1, s / .01), q["gp"] * 2)
    x = salle(x); x *= .5 / np.abs(x).max(); x *= min(1, .11 / np.sqrt((x ** 2).mean()))
    couture = abs(x[0] - x[-1]); assert couture < .02, (nom, couture)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "64k", str(OUT / f"{nom}.mp3")], input=x.astype("f4").tobytes(), check=True)
    print(nom, f"{len(x) / SR:.0f} s, crête {np.abs(x).max():.2f}, niveau {np.sqrt((x ** 2).mean()):.3f}")
