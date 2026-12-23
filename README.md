# What It Meant to Say

En français : *L'Interprète*.

Petit jeu 2,5D en pixel art : approche-toi, la créature se penche vers toi. Éloigne-toi, elle se redresse. Elle parle en éclats de lumière ; réponds-lui en fermant et rouvrant ton parapluie.

**Jouer :** flèches gauche et droite, ou Q et D ; Espace pour le parapluie, C pour le carnet, M pour le son. Sur écran tactile, les trois boutons.

**Installer sur iPad :** ouvrir la page dans Safari, puis Partager → Sur l'écran d'accueil. Le jeu marche ensuite hors-ligne.

## Développement

Aucune dépendance, aucune étape de build.

```sh
python3 -m http.server     # puis http://localhost:8000
npm test                   # règles du jeu
python3 tools/extract.py creature.gif   # refait les calques (Pillow, NumPy, SciPy)
python3 tools/perso.py marche.jpg idle.jpg   # refait le personnage et sa lueur
python3 tools/interface.py   # refait le cadre de la note et les touches
python3 tools/gravure.py gemini.jpg   # refait la gravure du pilier
python3 tools/pluie.py pluie.wav   # refait la boucle de pluie (ffmpeg)
```

| Fichier | Rôle |
|---|---|
| `game.js` | Règles : déplacement, réaction de la créature, tour de parole |
| `langue.js` | Mots, signes, phrases, rythme des éclats |
| `carnet.js` | Sens choisis, confirmation par trois, phrases en français |
| `sauvegarde.js` | Deux emplacements vérifiés, l'un remplace l'autre s'il est abîmé |
| `opening.js` | Introduction : plans, caméra, sous-titres, lecture avec le son |
| `main.js` | Affichage, clavier, tactile |
| `assets/` | Calques et planches de poses ; `assets/opening/` : couches et son de l'introduction |
| `sw.js` | Hors-ligne |

Un fichier ajouté au jeu doit aussi être ajouté à la liste `FILES` de `sw.js`.

## Droits

© 2026 @fedofeed_pixel. Tous droits réservés : code et images. Voir `LICENSE`.

Exceptions. Les polices VT323 et Caveat (`assets/*.woff2`) : licence SIL OFL 1.1, voir `assets/vt323-licence.txt` et `assets/caveat-licence.txt`. Le son de pluie `assets/pluie.mp3` : [RainFallsonUmbrellaMcCoy.WAV](https://freesound.org/s/128524/) de bmccoy2 (Freesound), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourci, mis en boucle et baissé ; il est aussi mixé dans `assets/opening/opening.mp3`.
