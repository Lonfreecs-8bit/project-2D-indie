# What It Meant to Say

En français : *L'Interprète*.

Jeu narratif 2,5D en pixel art. Maud, interprète, traduit une créature de lumière qui parle à une ville. Approche-toi, elle se penche vers toi. Réponds-lui en fermant et rouvrant ton parapluie.

**Jouer :** flèches gauche et droite, ou Q et D ; Entrée pour agir ; Espace pour le parapluie, C pour le carnet, Échap pour la pause, M pour le son. Les touches se changent dans les options. La manette et le tactile marchent aussi.

**Installer sur iPad :** ouvrir la page dans Safari, puis Partager → Sur l'écran d'accueil. Le jeu marche ensuite hors-ligne.

## Développement

Aucune dépendance, aucune étape de build.

```sh
python3 -m http.server     # puis http://localhost:8000
npm test                   # règles, récit, données, sauvegarde
npm run robot              # joue du titre au générique dans Chromium (clavier, manette, tactile, portrait, fermetures, horsligne)
node tools/scenario.mjs    # refait docs/scenario/ à partir de donnees/
node tools/inventaire.mjs  # refait l'inventaire
node tools/gemini.mjs soir-1  # fait la page à boutons des prompts d'images
node tools/textes.mjs en   # liste les textes à traduire
python3 tools/ramener.py image.png sortie.png 330x145   # met une image générée à la grille et dans la palette
python3 tools/soir1.py                                  # refait les images du soir 1 depuis docs/gemini/recues/
python3 tools/musique.py   # refait les musiques (NumPy, ffmpeg)
python3 tools/extract.py creature.gif   # refait les calques (Pillow, NumPy, SciPy)
python3 tools/perso.py marche.jpg idle.jpg   # refait le personnage et sa lueur
python3 tools/interface.py   # refait le cadre de la note et les touches
python3 tools/gravure.py gemini.jpg   # refait la gravure du pilier
python3 tools/pluie.py pluie.wav   # refait la boucle de pluie (ffmpeg)
```

| Fichier | Rôle |
|---|---|
| `donnees/` | Tout le récit : scènes, répliques, choix, papiers, traductions, cinématiques |
| `recit.js` | Déroule les données : drapeaux, choix, fins, ouverture des vieilles sauvegardes. Sans affichage |
| `main.js` | Orchestre : titre, scènes, enregistrement |
| `pont.js` | Les audiences sur le pont et le carnet : le prototype validé |
| `monde.js` | Les scènes où l'on marche : caméra, objets, rondes |
| `decors.js` | Décors et personnages : ceux dessinés (`assets/decors/`) et les provisoires, peints par code |
| `parole.js` | Répliques, choix, papiers, traductions |
| `menus.js` | Titre, options, crédits, pause, générique |
| `opening.js` | Lit un film : l'introduction et les 14 cinématiques |
| `veille.js` | Règles de l'infiltration, sans affichage |
| `commandes.js` | Clavier, manette, tactile, réglages |
| `son.js` | Musique, pluie, effets |
| `textes.js` | Traduction des textes à l'affichage |
| `game.js`, `langue.js`, `carnet.js` | Règles du prototype : tour de parole, signes, sens confirmés |
| `sauvegarde.js` | Deux emplacements vérifiés, export et import |
| `assets/` | Calques, planches, musiques ; `assets/opening/` : couches de l'introduction |
| `sw.js` | Hors-ligne |

Un fichier ajouté au jeu doit aussi être ajouté à la liste `FILES` de `sw.js`.

## Droits

© 2026 @fedofeed_pixel. Tous droits réservés : code et images. Voir `LICENSE`.

Exceptions. Les polices VT323 et Caveat (`assets/*.woff2`) : licence SIL OFL 1.1, voir `assets/vt323-licence.txt` et `assets/caveat-licence.txt`. Le son de pluie `assets/pluie.mp3` : [RainFallsonUmbrellaMcCoy.WAV](https://freesound.org/s/128524/) de bmccoy2 (Freesound), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourci, mis en boucle et baissé ; il est aussi mixé dans `assets/opening/opening.mp3`. Les musiques (`assets/musique/`) et les effets sont calculés par le code du dépôt, sans échantillon.
