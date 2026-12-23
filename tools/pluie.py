"""Son de pluie -> assets/pluie.mp3, boucle sans coupure (NumPy, ffmpeg).
python3 tools/pluie.py pluie.wav
La boucle dure 24 s ; 0,2 s de répétition de chaque côté cache le silence que le MP3 ajoute aux bords.
Elle se lit avec loopStart = 0,2 et loopEnd = 24,2."""
import subprocess
import sys
from pathlib import Path
import numpy as np

R, DUREE, FONDU, BORD = 44100, 24, 2, .2
OUT = Path(__file__).parent.parent / "assets" / "pluie.mp3"
raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", "31", "-i", sys.argv[1], "-t", str(DUREE + FONDU), "-ac", "2", "-ar", str(R), "-f", "f32le", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, "<f4").reshape(-1, 2)
n, f, b = DUREE * R, FONDU * R, int(BORD * R)
assert len(a) >= n + f, "enregistrement trop court"
t = np.linspace(0, np.pi / 2, f)[:, None]
loop = a[:n].copy()
loop[:f] = a[:f] * np.sin(t) + a[n:n + f] * np.cos(t)     # la fin se fond dans le début
out = np.concatenate([loop[-b:], loop, loop[:b]]) * .7
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(R), "-ac", "2", "-i", "-", "-b:a", "96k", str(OUT)], input=out.astype("<f4").tobytes(), check=True)
