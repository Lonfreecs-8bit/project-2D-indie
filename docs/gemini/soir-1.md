# Images du soir 1, pour Gemini

Le jeu tourne déjà avec des décors provisoires. Chaque image remplace un décor, une par une, dans l'ordre.

## 1. Avant de commencer

Joins à la conversation `reference-style.png` (le jeu), `reference-maud.png` (Maud) et `reference-decor.png` (la richesse voulue), dans ce dossier.

## 2. Message 0, à coller en premier

> Tu dessines les décors d'un jeu en pixel art. Je t'enverrai une image à la fois. Garde ce style pour toute la conversation.
> Les trois images jointes : la première montre le jeu, la deuxième le personnage, la troisième la richesse de décor que je veux.
> Style : gros pixels carrés, tous de la même taille, bien alignés. De grandes formes sombres, faciles à lire, avec de la matière dedans.
> 1. Lumière : chaque fenêtre allumée a des croisillons, un halo en deux ou trois paliers francs (#b0ac98 puis #73736d), et pose une tache claire sur le mur et le sol. Le ciel gris éclaire d'un trait #6b8596 le bord des toits, des murs et des meubles.
> 2. Matière : les murs sont aussi travaillés que le sol. Pierres, crépi, fissures, planches ou tuiles, par petits paquets de 2 à 4 gros pixels, avec un seul ton d'écart. La matière se devine, elle ne brille pas.
> 3. Profondeur : portes et fenêtres sont creusées dans le mur, avec encadrement, linteau, appui et ombre intérieure. Rien de symétrique, rien qui ressemble à un visage.
> 4. Ancrage : un soubassement plus sombre, des salissures et une ombre de contact partout où un mur ou un meuble touche le sol. Chaque plan a son propre ton : le plus proche est le plus sombre, le plus lointain le plus clair.
> 5. Vie et air : quelques objets cassent les lignes droites. Entre le premier plan et le fond, il y a un plan intermédiaire et un voile de brume qui descend jusqu'au sol, en paliers francs.
> Couleurs, et rien d'autre : noirs #070707 #0b0e12 #171e26, sol et murs #212b33 #293845, brume #374c5a #445d73 #4b637b #6b8596, papier #c4ba9a #b0ac98 #73736d.
> L'orange est interdit : il est réservé à la créature, et le jeu l'ajoute lui-même.
> Pas de gouttes de pluie : le jeu les ajoute et les fait bouger.
> Interdits : dégradé lisse, flou, tramage, texte, logo, signature, cadre, style 3D, style anime.
> La bande où marchent les personnages reste calme : aucun objet clair devant eux. Réponds seulement « prêt ».

## 3. Les décors

Gemini ne propose que quelques formats. Prends **16:9** pour les pièces, **21:9** pour la place et le quai. L'outil recadre ensuite : il coupe les côtés ou le haut, jamais le sol.

### 1. Place de la mairie

Sert : prologue, soir 5 et place du soir 2. Fichier : `s1-place.png`.

> Décor numéro 1. Suis ce bloc à la lettre.

```json
{
  "idee": "Une place vide, juste après une averse. La mairie est si haute qu'elle sort du cadre.",
  "camera": "De face, à hauteur d'homme, proche des murs, format 330:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La porte mesure presque la moitié de la hauteur de l'image. La façade est coupée en haut : on ne voit pas son toit",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Des pavés mouillés, avec un trottoir au pied des maisons",
  "sujet": "Le bas de la façade de la mairie, à droite, avec une seule grande porte et deux fenêtres allumées couleur papier. À gauche, le bas de deux maisons fermées",
  "fond": "Toits et clocher perdus dans la brume, trois tons de bleu",
  "lumiere": "Grise, par derrière. Aucun orange",
  "correctif_lumiere": "Les deux fenêtres de la mairie ont des croisillons, un halo en paliers, et posent une tache claire sur la façade et les pavés mouillés. Le ciel éclaire l'arête des toits et des murs",
  "correctif_matiere": "Façades en pierre et crépi usé, avec fissures et tuiles visibles, aussi travaillées que les pavés",
  "correctif_profondeur": "Porte et fenêtres creusées dans la pierre, avec encadrement, linteau et appui. Une fenêtre haute et une plus basse, jamais alignées au-dessus de la porte : aucun visage",
  "correctif_ancrage": "Soubassement de pierre sombre, coulures et ombre de contact au pied des murs. Trois tons différents : la mairie #212b33, la maison du milieu #293845, la maison de gauche #374c5a",
  "correctif_vie_et_brume": "Gouttière, câble tendu entre deux maisons, enseigne sans texte, lampadaire éteint, lierre. Au fond de la rue, des toits intermédiaires et un voile de brume jusqu'aux pavés",
  "interdits": "texte, logo, dégradé lisse, flou, orange, passants, voitures"
}
```

Puis : `python3 tools/ramener.py s1-place.png assets/decors/s1-place.png 330x145 --riche`

### 2. Bureau du maire

Sert : prologue, soirs 1 et 3. Fichier : `s1-bureau.png`.

> Décor numéro 2. Suis ce bloc à la lettre.

```json
{
  "idee": "Un bureau où rien ne dépasse, sauf l'eau derrière la vitre.",
  "camera": "Mur du fond de face, format 230:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. Le bureau arrive au quart de la hauteur de l'image, la fenêtre monte presque au plafond",
  "sol": "Une bande sombre et plate, le sixième du bas de l'image",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un parquet noir",
  "sujet": "Un long bureau noir à droite du centre, une haute fenêtre à petits carreaux au milieu, trois cadres au mur",
  "fond": "La pluie et la ville derrière la vitre",
  "lumiere": "Froide, elle vient seulement de la fenêtre et pose un losange clair au sol",
  "correctif_lumiere": "La fenêtre a des croisillons. Sa lumière froide pose un losange au sol, en deux paliers, et un trait clair sur le bord du bureau et des cadres",
  "correctif_matiere": "Boiseries en panneaux jusqu'à mi-mur, papier peint usé au-dessus, parquet à lattes : même niveau de détail partout",
  "correctif_profondeur": "Fenêtre profonde, avec embrasure et appui. Les cadres et les moulures ont une épaisseur. Les trois cadres sont de tailles et de hauteurs différentes",
  "correctif_ancrage": "Plinthe sombre, ombre de contact sous le bureau et le long du mur. Le mur est d'un ton plus clair que les meubles",
  "correctif_vie_et_brume": "Rideau lourd, pile de dossiers, cartonnier, portemanteau vide, tache d'humidité au plafond. Derrière la vitre, deux plans de toits dans la brume",
  "interdits": "texte, logo, dégradé lisse, flou, orange, lampe allumée, personnage"
}
```

Puis : `python3 tools/ramener.py s1-bureau.png assets/decors/s1-bureau.png 230x145 --riche`

### 3. Chambre de Maud

Sert : tous les soirs. Fichier : `s1-chambre.png`.

> Décor numéro 3. Suis ce bloc à la lettre.

```json
{
  "idee": "Une chambre louée au mois. On y dort, on n'y habite pas.",
  "camera": "Mur du fond de face, format 215:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La table arrive au quart de la hauteur de l'image",
  "sol": "Une bande sombre et plate, le cinquième du bas de l'image. Les meubles sont posés au fond, contre le mur : devant eux, le sol est libre",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un plancher noir",
  "sujet": "De gauche à droite : une valise fermée, une table étroite avec un livre fermé, une grande fenêtre d'où l'on voit le pont, puis un lit étroit tout à droite",
  "fond": "Le pont rompu, minuscule, dans la vitre. Laisser vide la place du feu, le jeu le dessine",
  "lumiere": "Froide, par la fenêtre",
  "correctif_lumiere": "La fenêtre a des croisillons. Sa lumière froide touche la table, le bord du lit et une bande du plancher, en deux paliers",
  "correctif_matiere": "Papier peint décollé par endroits, plâtre fissuré, plancher à lattes usées : même niveau de détail partout",
  "correctif_profondeur": "Fenêtre creusée dans le mur, avec embrasure et appui. Table et lit ont une épaisseur",
  "correctif_ancrage": "Plinthe sombre, ombre de contact sous la table et sous le lit, salissures dans les coins. Le mur est plus clair que les meubles",
  "correctif_vie_et_brume": "Crochet au mur, tuyau de radiateur, chaise poussée. Peu d'objets : on n'habite pas ici. Derrière la vitre, le pont et la brume sur deux plans",
  "interdits": "texte, logo, dégradé lisse, flou, orange, plante, personnage"
}
```

Puis : `python3 tools/ramener.py s1-chambre.png assets/decors/s1-chambre.png 215x145 --riche`

### 4. Loge du pont

Sert : soirs 1, 2, 3 et 5. Fichier : `s1-loge.png`.

> Décor numéro 4. Suis ce bloc à la lettre.

```json
{
  "idee": "Une cabane de planches où quelqu'un attend depuis dix-neuf ans.",
  "camera": "Mur du fond de face, format 240:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La fenêtre est à hauteur de visage, au milieu de l'image",
  "sol": "Une bande sombre et plate, le cinquième du bas de l'image. Les meubles sont posés au fond, contre le mur : devant eux, le sol est libre",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un sol de bois mouillé",
  "sujet": "Des planches verticales, une fenêtre carrée au centre, une étagère vide à gauche",
  "fond": "Le fleuve derrière la vitre",
  "lumiere": "Froide. L'ampoule est éteinte",
  "correctif_lumiere": "La fenêtre a des croisillons. Sa lumière froide glisse sur le bord des planches et sur le sol mouillé, en deux paliers",
  "correctif_matiere": "Planches de largeurs différentes, avec nœuds, clous et bois gonflé par l'eau. Le sol est aussi travaillé que le mur",
  "correctif_profondeur": "Fenêtre creusée dans l'épaisseur du mur, avec cadre et appui. L'étagère a une épaisseur et une ombre dessous",
  "correctif_ancrage": "Trace d'eau le long du bas des murs, ombre de contact, coins plus sombres. Le mur est plus clair que l'étagère",
  "correctif_vie_et_brume": "Ampoule éteinte au bout d'un fil, corde enroulée, poêle éteint, planche clouée de travers. Derrière la vitre, le fleuve et l'autre rive dans la brume",
  "interdits": "texte, logo, dégradé lisse, flou, orange, botte, chaises, personnage : le jeu les pose lui-même"
}
```

Puis : `python3 tools/ramener.py s1-loge.png assets/decors/s1-loge.png 240x145 --riche`

### 5. Quai devant la loge

Sert : soir 1. Fichier : `s1-quai.png`.

> Décor numéro 5. Suis ce bloc à la lettre.

```json
{
  "idee": "Le fleuve est plus haut que la rue ne le voudrait.",
  "camera": "De côté, à hauteur d'homme, format 420:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La porte de la loge mesure presque la moitié de la hauteur de l'image, son toit sort du cadre",
  "sol": "Une bande sombre et plate, le cinquième du bas de l'image. Les meubles sont posés au fond, contre le mur : devant eux, le sol est libre",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un quai de pierre, presque noir",
  "sujet": "Une échelle de crue graduée contre le mur, la loge en bois à droite",
  "fond": "L'eau large, l'autre rive à peine visible, sans lumière",
  "lumiere": "Fin de jour. Une seule tache claire dans l'eau",
  "correctif_lumiere": "Le ciel éclaire d'un trait clair le bord du quai, de l'échelle de crue et du toit de la loge. Une tache pâle sur l'eau, en paliers",
  "correctif_matiere": "Quai en gros blocs de pierre usés, planches de la loge visibles, eau en petites vagues plates : même niveau de détail partout",
  "correctif_profondeur": "Porte de la loge creusée, avec cadre et marche. Les blocs du quai ont une épaisseur",
  "correctif_ancrage": "Algues et traces d'anciennes crues en bas des murs, ombre de contact sous la loge. Le quai, l'eau et l'autre rive ont chacun leur ton",
  "correctif_vie_et_brume": "Anneau d'amarrage, corde, poteau, câble, herbes entre les pierres. Entre le quai et l'autre rive, une pile de pont à demi effacée et une brume posée sur l'eau",
  "interdits": "texte, logo, dégradé lisse, flou, orange, bateau, personnage"
}
```

Puis : `python3 tools/ramener.py s1-quai.png assets/decors/s1-quai.png 420x145 --riche`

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
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "Le ciel éclaire d'un trait #6b8596 l'épaule, la tête et le bord du vêtement. La feuille pliée accroche la lumière en deux tons",
  "correctif_matiere": "Laine épaisse du manteau, boutons, plis aux coudes, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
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
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "Le ciel éclaire d'un trait #6b8596 l'épaule, la tête et le bord du vêtement. La tasse accroche la lumière en deux tons",
  "correctif_matiere": "Grosse maille du châle, plis de la jupe, mèches du chignon, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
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
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "Le ciel éclaire d'un trait #6b8596 l'épaule, la tête et le bord du vêtement. Le carnet accroche la lumière en deux tons",
  "correctif_matiere": "Ciré raide et mouillé, couture, bosse sur le casque, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-basile.png assets/decors/p-basile.png 140x53 --perso`

## 5. Corrections prêtes à coller

- **Trop loin, trop petit :** « La caméra est trop loin. Garde le même style et les mêmes couleurs, mais rapproche-toi : un adulte debout doit faire un gros tiers de la hauteur de l'image, et une porte presque la moitié. »
- **Trop lisse :** « Trop lisse. Refais avec de gros pixels carrés visibles et des aplats francs, sans aucun dégradé. »
- **Trop de détails :** « Trop de détails. Garde les grandes formes, et rends la matière des murs plus discrète : un seul ton d'écart, par petits paquets. »
- **Trop plat, carton-pâte :** « C'est trop plat. Garde la composition, et ajoute : une matière discrète sur les murs, des encadrements et des appuis en creux, une ombre de contact au pied des murs, un trait clair sur les arêtes, un halo en paliers autour des fenêtres, et un voile de brume jusqu'au sol. »
- **On dirait un visage :** « Les ouvertures forment un visage. Décale les fenêtres et change leur taille. »
- **Orange partout :** « Il y a de l'orange. Remplace-le par du bleu #6b8596 ou du papier #c4ba9a. »
- **Trop clair :** « Assombris : la moitié de l'image doit être presque noire. »
- **Mauvais format :** « Garde le même dessin, mais au format demandé, sans rien couper en bas. »
- **Personnage qui change :** « Reprends exactement la silhouette de la première case, change seulement la pose. »

## 6. Avant de m'envoyer l'image

- [ ] Réduite à la taille d'un timbre, on comprend où regarder.
- [ ] Aucun orange.
- [ ] Les murs ont de la matière, et le personnage se détacherait quand même.
- [ ] Portes et fenêtres sont en creux, sans former un visage.
- [ ] Une ombre au pied des murs, et de la brume entre les plans.
- [ ] Rien d'écrit dans l'image.
- [ ] Le sol est une bande sombre et plate, sur toute la largeur.
- [ ] Personnages : les pieds sont tous sur la même ligne.
- [ ] Je pose le fichier dans `docs/gemini/recues/`, avec le nom indiqué.
