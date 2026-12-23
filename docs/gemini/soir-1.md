# Images du soir 1, pour Gemini

Le jeu tourne déjà avec des décors provisoires. Chaque image remplace un décor, une par une, dans l'ordre.

## 1. Avant de commencer

Joins à la conversation `reference-style.png` (le jeu) et `reference-maud.png` (Maud), dans ce dossier.

## 2. Message 0, à coller en premier

> Tu dessines les décors d'un jeu en pixel art. Je t'enverrai une image à la fois. Garde ce style pour toute la conversation.
> Style : grandes masses plates, comme du papier noir découpé. 4 ou 5 valeurs par image. Le détail est au bord des silhouettes, jamais à l'intérieur. Gros pixels carrés, tous de la même taille, bien alignés.
> Couleurs, et rien d'autre : noirs #070707 #0b0e12 #171e26, sol et murs #212b33 #293845, brume #374c5a #445d73 #4b637b #6b8596, papier #c4ba9a #b0ac98 #73736d.
> L'orange est interdit : il est réservé à la créature, et le jeu l'ajoute lui-même.
> Interdits : dégradé lisse, flou, tramage, texte, logo, signature, cadre, contour intérieur, style 3D, style anime.
> Au moins un tiers de l'image reste vide. Les deux images jointes montrent le style et le personnage. Réponds seulement « prêt ».

## 3. Les décors

Gemini ne propose que quelques formats. Prends **16:9** pour les pièces, **21:9** pour la place et le quai. L'outil recadre ensuite : il coupe les côtés ou le haut, jamais le sol.

### 1. Place de la mairie

Sert : prologue, soir 5 et place du soir 2. Fichier : `s1-place.png`.

> Décor numéro 1. Suis ce bloc à la lettre.

```json
{
  "idee": "Une place vide sous la pluie. La mairie est si haute qu'elle sort du cadre.",
  "camera": "De face, à hauteur d'homme, proche des murs, format 330:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La porte mesure presque la moitié de la hauteur de l'image. La façade est coupée en haut : on ne voit pas son toit",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages sont en #212b33 ou #293845, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Des pavés mouillés, une bande sombre en bas, 23 cases",
  "sujet": "Le bas de la façade de la mairie, à droite, avec une seule grande porte et deux fenêtres allumées couleur papier. À gauche, le bas de deux maisons fermées",
  "fond": "Toits et clocher perdus dans la brume, trois tons de bleu",
  "lumiere": "Grise, par derrière. Aucun orange",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, passants, voitures"
}
```

Puis : `python3 tools/ramener.py s1-place.png assets/decors/s1-place.png 330x145 --monter=7`

### 2. Bureau du maire

Sert : prologue, soirs 1 et 3. Fichier : `s1-bureau.png`.

> Décor numéro 2. Suis ce bloc à la lettre.

```json
{
  "idee": "Un bureau où rien ne dépasse, sauf l'eau derrière la vitre.",
  "camera": "Mur du fond de face, format 230:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. Le bureau arrive au quart de la hauteur de l'image, la fenêtre monte presque au plafond",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages sont en #212b33 ou #293845, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un parquet noir",
  "sujet": "Un long bureau noir à droite du centre, une haute fenêtre à petits carreaux au milieu, trois cadres au mur",
  "fond": "La pluie et la ville derrière la vitre",
  "lumiere": "Froide, elle vient seulement de la fenêtre et pose un losange clair au sol",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, lampe allumée, personnage"
}
```

Puis : `python3 tools/ramener.py s1-bureau.png assets/decors/s1-bureau.png 230x145`

### 3. Chambre de Maud

Sert : tous les soirs. Fichier : `s1-chambre.png`.

> Décor numéro 3. Suis ce bloc à la lettre.

```json
{
  "idee": "Une chambre louée au mois. On y dort, on n'y habite pas.",
  "camera": "Mur du fond de face, format 215:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La table arrive au quart de la hauteur de l'image",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages sont en #212b33 ou #293845, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un plancher noir",
  "sujet": "Une table étroite, une fenêtre à droite d'où l'on voit le pont",
  "fond": "Le pont rompu, minuscule, dans la vitre. Laisser vide la place du feu, le jeu le dessine",
  "lumiere": "Froide, par la fenêtre",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, décoration, plante, personnage"
}
```

Puis : `python3 tools/ramener.py s1-chambre.png assets/decors/s1-chambre.png 215x145`

### 4. Loge du pont

Sert : soirs 1, 2, 3 et 5. Fichier : `s1-loge.png`.

> Décor numéro 4. Suis ce bloc à la lettre.

```json
{
  "idee": "Une cabane de planches où quelqu'un attend depuis dix-neuf ans.",
  "camera": "Mur du fond de face, format 240:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La fenêtre est à hauteur de visage, au milieu de l'image",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages sont en #212b33 ou #293845, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un sol de bois mouillé",
  "sujet": "Des planches verticales, une fenêtre carrée au centre, une étagère vide à gauche",
  "fond": "Le fleuve derrière la vitre",
  "lumiere": "Froide. L'ampoule est éteinte",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, botte, chaises, personnage : le jeu les pose lui-même"
}
```

Puis : `python3 tools/ramener.py s1-loge.png assets/decors/s1-loge.png 240x145`

### 5. Quai devant la loge

Sert : soir 1. Fichier : `s1-quai.png`.

> Décor numéro 5. Suis ce bloc à la lettre.

```json
{
  "idee": "Le fleuve est plus haut que la rue ne le voudrait.",
  "camera": "De côté, à hauteur d'homme, format 420:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La porte de la loge mesure presque la moitié de la hauteur de l'image, son toit sort du cadre",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages sont en #212b33 ou #293845, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un quai de pierre, presque noir",
  "sujet": "Une échelle de crue graduée contre le mur, la loge en bois à droite",
  "fond": "L'eau large, l'autre rive à peine visible, sans lumière",
  "lumiere": "Fin de jour. Une seule tache claire dans l'eau",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, bateau, personnage"
}
```

Puis : `python3 tools/ramener.py s1-quai.png assets/decors/s1-quai.png 420x145`

## 4. Les personnages

Une planche par personnage. Fond magenta uni, que l'outil rend transparent.

### Armand Loisel

> Planche de poses. Le maire. Long manteau droit boutonné, écharpe claire, une feuille pliée à la main. Il se tient trop droit. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "50 pixels de jeu de haut",
  "poses": [
    "debout, souffle bas",
    "debout, souffle haut",
    "parle, une main bouge",
    "détourne la tête"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette noire, un liseré bleu #374c5a au bord gauche, un seul objet clair",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-loisel.png assets/decors/p-loisel.png 140x53 --perso`

### Suzanne Quillet

> Planche de poses. La gardienne du pont. Petite, large, un châle, un chignon bas, une tasse à la main. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "42 pixels de jeu de haut",
  "poses": [
    "debout, souffle bas",
    "debout, souffle haut",
    "parle, une main bouge",
    "détourne la tête"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette noire, un liseré bleu #374c5a au bord gauche, un seul objet clair",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-suzanne.png assets/decors/p-suzanne.png 140x53 --perso`

### Basile Roux

> Planche de poses. L'ingénieur. Casque plat, grand ciré, une sacoche, un carnet de mesures. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "48 pixels de jeu de haut",
  "poses": [
    "debout, souffle bas",
    "debout, souffle haut",
    "parle, une main bouge",
    "détourne la tête"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette noire, un liseré bleu #374c5a au bord gauche, un seul objet clair",
  "interdits": "texte, logo, dégradé lisse, flou, contour intérieur, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-basile.png assets/decors/p-basile.png 140x53 --perso`

## 5. Corrections prêtes à coller

- **Trop loin, trop petit :** « La caméra est trop loin. Garde le même style et les mêmes couleurs, mais rapproche-toi : un adulte debout doit faire un gros tiers de la hauteur de l'image, et une porte presque la moitié. »
- **Trop lisse :** « Trop lisse. Refais avec de gros pixels carrés visibles et des aplats francs, sans aucun dégradé. »
- **Trop de détails :** « Trop de détails. Retire tout ce qui est à l'intérieur des silhouettes. Garde seulement les contours et une source de lumière. »
- **Orange partout :** « Il y a de l'orange. Remplace-le par du bleu #6b8596 ou du papier #c4ba9a. »
- **Trop clair :** « Assombris : la moitié de l'image doit être presque noire. »
- **Mauvais format :** « Garde le même dessin, mais au format demandé, sans rien couper en bas. »
- **Personnage qui change :** « Reprends exactement la silhouette de la première case, change seulement la pose. »

## 6. Avant de m'envoyer l'image

- [ ] Réduite à la taille d'un timbre, on comprend où regarder.
- [ ] Aucun orange.
- [ ] Rien d'écrit dans l'image.
- [ ] Le sol est une bande sombre et plate, sur toute la largeur.
- [ ] Personnages : les pieds sont tous sur la même ligne.
- [ ] Je pose le fichier dans `docs/gemini/recues/`, avec le nom indiqué.
