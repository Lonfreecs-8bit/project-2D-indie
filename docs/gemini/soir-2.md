# Images du soir 2, pour Gemini

Mêmes règles que le soir 1. La troisième image jointe est le quai du soir 1 : c'est la richesse à garder.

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

La loge, la chambre et le pont existent déjà. L'outil recadre : il coupe les côtés ou le haut, jamais le sol.

### 1. Place du mémorial

Sert : soir 2, quand Maud va au pont. Fichier : `s2-memorial.png`.

> Décor numéro 1. Suis ce bloc à la lettre.

```json
{
  "idee": "Une petite place où tout le monde passe vite, sauf la pierre.",
  "camera": "De face, à hauteur d'homme, format 380:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. La stèle dépasse un peu la moitié de la hauteur de l'image. Le passage voûté mesure presque la moitié",
  "sol": "Une bande sombre et plate, le quart du bas de l'image, sur toute la largeur. Tout est posé au fond, contre le mur, en haut de cette bande : devant, le sol est vide",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Des pavés mouillés, avec une grande flaque au milieu",
  "sujet": "De gauche à droite : un monument aux morts, un large bloc de pierre grise plus large que haut, posé sur une dalle basse, avec quatre colonnes de petits traits gravés illisibles ; une gerbe de lys pâles à son pied ; un espace vide avec la flaque ; l'échafaudage bas d'un graveur, avec un seau et des outils ; tout à droite, un passage voûté qui descend vers le fleuve",
  "fond": "Des toits serrés et, au-dessus du passage, une pile du pont rompu, pâle, dans la brume",
  "lumiere": "Fin de jour grise, par derrière",
  "correctif_lumiere": "Le ciel pose un trait clair sur l'arête de la stèle, de la dalle et de la voûte. Une seule fenêtre allumée à croisillons, couleur papier, avec un halo en paliers et son reflet dans la flaque",
  "correctif_matiere": "Pierre de la stèle piquée par la pluie, crépi fissuré, pavés usés : même niveau de détail partout",
  "correctif_profondeur": "La stèle est épaisse, on voit son côté gauche. La voûte est creusée, avec ses pierres d'angle et une ombre dedans",
  "correctif_ancrage": "Mousse et coulures au pied de la stèle, soubassement sombre sous les maisons, ombres de contact. La stèle est plus claire que les maisons",
  "correctif_vie_et_brume": "Chaîne basse entre deux bornes, volet qui pend, lampadaire éteint, feuilles collées aux pavés. Brume entre les maisons et la pile du pont",
  "interdits": "texte, lettres, chiffres, logo, dégradé lisse, flou, orange, gouttes de pluie, personnage, statue, croix géante"
}
```

Puis : `python3 tools/ramener.py s2-memorial.png assets/decors/s2-memorial.png 380x145 --riche`

### 2. Verrière du registre

Sert : soir 2, quand Maud se cache du veilleur. Fichier : `s2-registre.png`.

> Décor numéro 2. Suis ce bloc à la lettre.

```json
{
  "idee": "Un couloir d'archives la nuit. Le seul bruit vient du toit de verre.",
  "camera": "Mur du fond de face, format 310:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. Les rayonnages du fond montent à la moitié de la hauteur de l'image, la verrière occupe le cinquième du haut",
  "sol": "Une bande sombre et plate, le quart du bas de l'image, sur toute la largeur. Tout est posé au fond, contre le mur, en haut de cette bande : devant, le sol est vide",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un carrelage sombre et mouillé, vide",
  "sujet": "Un long couloir régulier : au fond, des rayonnages de dossiers ficelés entre des colonnes de fonte ; au-dessus, une verrière à montants noirs. Le dessin sera répété en miroir : à gauche et à droite, il finit sur une colonne coupée en deux. Aucun objet unique qui attire l'œil",
  "fond": "Derrière la verrière, un ciel de nuit bleu, et la silhouette d'une cheminée",
  "lumiere": "De nuit, froide, elle tombe de la verrière",
  "correctif_lumiere": "La verrière pose au sol des carreaux de lumière bleue #445d73, en deux paliers, et un trait clair sur le haut des rayonnages",
  "correctif_matiere": "Fonte rivetée, dossiers de tailles inégales, papier jauni, carreaux ébréchés : même niveau de détail partout, un seul ton d'écart",
  "correctif_profondeur": "Les rayonnages sont creux, avec une ombre au fond de chaque case. Les colonnes sont devant le mur",
  "correctif_ancrage": "Plinthe sombre, traces d'humidité, ombre de contact sous les rayonnages et les colonnes",
  "correctif_vie_et_brume": "Échelle de bibliothèque, dossiers qui dépassent, vitre remplacée par une planche, toile d'araignée. Un voile de poussière en paliers dans la lumière",
  "interdits": "texte, lettres, chiffres, logo, dégradé lisse, flou, orange, gouttes de pluie, personnage, lampe allumée, porte"
}
```

Puis : `python3 tools/ramener.py s2-registre.png assets/decors/s2-registre.png 310x145 --riche`

### 3. Guichets, pièce 412

Sert : soir 2, quand Maud cherche le papier de l'interprète. Fichier : `s2-guichets.png`.

> Décor numéro 3. Suis ce bloc à la lettre.

```json
{
  "idee": "Une administration vide. Tout est rangé, sauf une chose qui manque.",
  "camera": "Mur du fond de face, format 330:145",
  "echelle": "Un adulte debout fait un gros tiers de la hauteur de l'image. Les comptoirs arrivent à la taille d'un adulte, le quart de la hauteur de l'image. Le grand rayonnage monte aux deux tiers",
  "sol": "Une bande sombre et plate, le quart du bas de l'image, sur toute la largeur. Tout est posé au fond, contre le mur, en haut de cette bande : devant, le sol est vide",
  "contraste": "Les murs derrière les personnages vont de #212b33 à #374c5a, jamais noirs : les personnages, eux, sont noirs",
  "premier_plan": "Un carrelage sombre, vide",
  "sujet": "De gauche à droite : un pupitre avec un gros registre ouvert ; deux papiers épinglés au mur, séparés ; un grand rayonnage plein de dossiers, avec un seul vide bien visible au milieu ; trois guichets de bois côte à côte, chacun avec sa grille et ses tiroirs ; une petite table nue tout à droite",
  "fond": "Une fenêtre haute et étroite au-dessus des guichets : la nuit et des toits",
  "lumiere": "De nuit, froide, par la fenêtre",
  "correctif_lumiere": "La fenêtre a des croisillons. Sa lumière tombe sur les guichets et le sol en deux paliers, et touche le bord du vide dans le rayonnage",
  "correctif_matiere": "Bois verni usé, barreaux de laiton terni, carton des dossiers, plâtre taché : même niveau de détail partout",
  "correctif_profondeur": "Les guichets sont creusés derrière leur grille, les tiroirs ont une poignée et une ombre. Le rayonnage est profond",
  "correctif_ancrage": "Plinthe sombre, ombre de contact sous chaque meuble, usure au sol devant les guichets. Le mur est plus clair que les meubles",
  "correctif_vie_et_brume": "Pendule arrêtée sans chiffres, tabouret, corde de file d'attente, ficelle qui pend, lampe éteinte. Un voile de poussière en paliers devant la fenêtre",
  "interdits": "texte, lettres, chiffres, logo, dégradé lisse, flou, orange, gouttes de pluie, personnage, lampe allumée"
}
```

Puis : `python3 tools/ramener.py s2-guichets.png assets/decors/s2-guichets.png 330x145 --riche`

### 4. Le tiroir (cinématique)

Sert : soir 2, la cinématique de la pièce 412. Fichier : `s2-tiroir.png`.

> Décor numéro 4. Suis ce bloc à la lettre.

```json
{
  "idee": "Dix-neuf ans de poussière, et un seul papier encore propre.",
  "camera": "Vue de dessus, un peu penchée, tout près, format 16:9",
  "echelle": "Le tiroir ouvert remplit les deux tiers de l'image",
  "cadre": "Garde le tiroir au centre : le jeu zoome dessus",
  "contraste": "Le bois est presque noir, les dossiers sont ternes, un seul papier est clair",
  "sujet": "Un tiroir de bois ouvert, rempli de dossiers debout, serrés. Entre deux dossiers gris dépasse une feuille plus claire, couleur papier #c4ba9a",
  "fond": "Le dessus sombre du comptoir",
  "lumiere": "Froide, de côté, par la gauche",
  "correctif_lumiere": "La lumière froide touche le bord du tiroir et le haut des dossiers, en deux paliers. La feuille claire est le point le plus lumineux",
  "correctif_matiere": "Veines du bois, rayures, ficelle, coins cornés, poussière par petits paquets",
  "correctif_profondeur": "Le tiroir est profond : ombre noire au fond et sur le côté droit. Chaque dossier a une épaisseur",
  "correctif_ancrage": "Ombre de contact entre les dossiers, et sous le bord du tiroir",
  "correctif_vie_et_brume": "Une poignée de laiton terni, une étiquette vide, un bout de ficelle cassée",
  "interdits": "texte, lettres, chiffres, logo, dégradé lisse, flou, orange, gouttes de pluie, main, personnage"
}
```

Puis : `python3 tools/ramener.py s2-tiroir.png assets/decors/s2-tiroir.png 400x225 --riche`

### 5. La lettre (cinématique)

Sert : soir 2, la cinématique de la pièce 412. Fichier : `s2-lettre.png`.

> Décor numéro 5. Suis ce bloc à la lettre.

```json
{
  "idee": "Une phrase écrite trop vite, arrêtée net par un tampon.",
  "camera": "Vue de dessus, tout près, format 16:9",
  "echelle": "La feuille remplit les deux tiers de l'image",
  "cadre": "La feuille est droite, à peine tournée. Laisse un carré vide en haut à gauche de la feuille : le jeu y dessine un signe",
  "contraste": "La table est presque noire, la feuille est claire",
  "sujet": "Une feuille #c4ba9a posée sur une table sombre. Cinq lignes d'écriture remplacées par de simples traits ondulés, illisibles. Laisse vide la fin de la troisième ligne : le jeu y pose le tampon",
  "fond": "Le bois sombre de la table",
  "lumiere": "Froide, par la gauche, avec des reflets de vitre",
  "correctif_lumiere": "La lumière des croisillons traverse la feuille en deux paliers, #c4ba9a et #b0ac98",
  "correctif_matiere": "Papier plié en quatre, plis visibles, coin corné, fibre discrète. Bois rayé",
  "correctif_profondeur": "La feuille se soulève un peu aux plis, avec une ombre fine dessous",
  "correctif_ancrage": "Ombre de contact tout autour de la feuille",
  "correctif_vie_et_brume": "Une tache d'encre, une auréole d'eau dans un coin, un porte-plume au bord de l'image",
  "interdits": "texte, lettres, chiffres, logo, dégradé lisse, flou, orange, gouttes de pluie, tampon, main, vraie écriture"
}
```

Puis : `python3 tools/ramener.py s2-lettre.png assets/decors/s2-lettre.png 400x225 --riche`

## 4. Les personnages et les cachettes

Une planche par sujet. Fond magenta uni, que l'outil rend transparent.

### Le veilleur

Sert : soirs 2 et 3. Fichier : `p-veilleur.png`.

> Planche de poses. Le veilleur de nuit. Vieux, un peu voûté, casquette plate, longue cape de pluie, une lanterne tenue à bout de bras devant lui. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "48 pixels de jeu de haut, sur les 53 de la case. Même taille dans les quatre cases",
  "poses": [
    "marche, un pied devant",
    "marche, les pieds se croisent",
    "s'arrête et lève la lanterne",
    "se retourne, la tête vers l'arrière"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "La lanterne a une vitre couleur papier #c4ba9a, jamais orange, avec un halo d'un seul palier sur la main et la cape. Un trait #6b8596 sur la casquette et l'épaule",
  "correctif_matiere": "Cape lourde et cirée, boutons, plis mouillés, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-veilleur.png assets/decors/p-veilleur.png 140x53 --perso --riche`

### Octave Pons

Sert : soirs 2, 4 et 5. Fichier : `p-pons.png`.

> Planche de poses. Le graveur. Petit, très large d'épaules, un tablier de cuir, un maillet et un ciseau à la main. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "43 pixels de jeu de haut, sur les 53 de la case. Même taille dans les quatre cases",
  "poses": [
    "debout, souffle bas",
    "debout, souffle haut",
    "parle, une main bouge",
    "détourne la tête"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "Le ciel éclaire d'un trait #6b8596 l'épaule, la tête et le bord du vêtement. Le tablier est l'objet clair, en deux tons #b0ac98 et #73736d",
  "correctif_matiere": "Cuir du tablier, manches roulées, poussière de pierre, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-pons.png assets/decors/p-pons.png 140x53 --perso --riche`

### Un enfant

Sert : soirs 2 et 5. Fichier : `p-enfant.png`.

> Planche de poses. Un enfant de huit ans. Bonnet, manteau trop grand, bottes de pluie claires. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "27 pixels de jeu de haut, sur les 53 de la case. Même taille dans les quatre cases",
  "poses": [
    "debout, souffle bas",
    "saute, les pieds décollés de quelques pixels",
    "parle, une main bouge",
    "détourne la tête"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette sombre #0b0e12 et #171e26, un seul objet clair",
  "correctif_lumiere": "Le ciel éclaire d'un trait #6b8596 l'épaule, la tête et le bord du vêtement. Les bottes sont l'objet clair, en deux tons",
  "correctif_matiere": "Laine du bonnet, manteau aux manches trop longues, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Manteau plus sombre et mouillé en bas. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-enfant.png assets/decors/p-enfant.png 140x53 --perso --riche`

### Maud baissée

Sert : soirs 2 et 3, quand elle se cache. Fichier : `p-maud-baissee.png`.

> Planche de poses. Maud, l'héroïne, exactement comme sur la deuxième image jointe : même capuche, même manteau, mêmes couleurs. Elle se cache, à demi baissée, parapluie fermé dans le dos. Vu de profil, tourné vers la droite.

```json
{
  "planche": "4 cases côte à côte, sur une ligne",
  "case": "35 x 53 pixels de jeu, donc image au format 140:53",
  "sol": "les pieds touchent la ligne 51 de chaque case, même ligne partout",
  "taille": "38 pixels de jeu de haut, sur les 53 de la case. Même taille dans les quatre cases",
  "poses": [
    "à demi baissée, immobile, souffle bas",
    "à demi baissée, immobile, souffle haut",
    "à demi baissée, avance d'un pas",
    "à demi baissée, tourne la tête vers l'arrière"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "silhouette sombre #0b0e12 et #171e26, aucun objet clair",
  "correctif_lumiere": "Un trait #6b8596 sur la capuche et le dos, rien d'autre",
  "correctif_matiere": "Mêmes plis que sur l'image jointe, avec un seul ton d'écart : #0b0e12 sur #171e26",
  "correctif_volume": "Le bras se détache du corps, le vêtement a un devant et un côté. La silhouette reste lisible en noir",
  "correctif_ancrage": "Le bas du vêtement et les chaussures sont plus sombres et mouillés. Aucune ombre sur le fond magenta : le jeu l'ajoute",
  "interdits": "texte, logo, dégradé lisse, flou, orange, visage détaillé, poses différentes de taille"
}
```

Puis : `python3 tools/ramener.py p-maud-baissee.png assets/decors/p-maud-baissee.png 140x53 --perso --riche`

### Les cachettes

Sert : soir 2, devant Maud dans le couloir. Fichier : `p-cachettes.png`.

> Planche de poses. Pas un personnage : quatre meubles d'archives, séparés, vus de face. Le personnage se cache derrière.

```json
{
  "planche": "4 cases côte à côte, sur une ligne, un meuble par case, du magenta entre chaque",
  "case": "36 x 73 pixels de jeu, donc image au format 144:73",
  "sol": "les pieds des meubles touchent le bas de chaque case, même ligne partout",
  "taille": "28 pixels de jeu de large et 70 de haut, les quatre pareils",
  "meubles": [
    "rayonnage étroit plein de dossiers ficelés",
    "armoire à tiroirs avec des cartons au-dessus",
    "rayonnage avec une bâche qui pend",
    "pile de caisses d'archives"
  ],
  "fond": "magenta uni #FF00FF, sans ombre",
  "style": "très sombre, plus sombre que le couloir : #0b0e12 et #171e26. Aucun trou : on ne voit pas à travers",
  "correctif_lumiere": "La verrière pose un trait #445d73 sur le dessus de chaque meuble, rien d'autre",
  "correctif_matiere": "Bois usé, ficelle, coins de papier, un seul ton d'écart",
  "correctif_volume": "Chaque meuble a une épaisseur, montrée par un bord plus sombre à droite",
  "correctif_ancrage": "Le bas est plus sombre et taché d'humidité. Aucune ombre sur le fond magenta",
  "interdits": "texte, logo, dégradé lisse, flou, orange, personnage"
}
```

Puis : `python3 tools/ramener.py p-cachettes.png assets/decors/p-cachettes.png 144x73 --perso --riche`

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
- **Il y a du texte :** « Il y a des lettres dans l'image. Remplace-les par de simples traits illisibles. »
- **Pluie dessinée :** « Enlève les gouttes de pluie : le jeu les ajoute. Garde le reste. »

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
