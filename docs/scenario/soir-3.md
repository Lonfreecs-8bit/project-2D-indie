<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Soir 3

## Une phrase propre (`s3-bureau`)

**Lieu :** bureau. **But :** Entendre ce que veut Loisel. **Durée visée :** 3 à 4 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** aucun. **Lus :** piece, accord.

### Regarder le bureau

- *Maud écrit :* Les tampons ont été rangés par taille. Il n’a pas dormi non plus.

### Parler au maire

- Si `piece` = prise :
  - **Loisel :** On est entré au registre cette nuit. J’ai fait mettre un second homme à la barrière. *(Il ne demande pas qui.)*
- Sinon :
  - **Loisel :** Le veilleur dit que vous marchez la nuit. Couvrez-vous, au moins.
- **Maud :** Vous avez connu Colette Oriel ?
- **Loisel :** Elle écrivait très mal. Il fallait lui faire répéter chaque ligne. *(Il cherche ses lunettes.)*
- Si `accord` = arrange :
  - **Loisel :** Vous arrangez les phrases, vous me l’avez dit.
- Sinon :
  - **Loisel :** Vous traduisez, c’est tout. Vous me l’avez dit.
- **Loisel :** Il me faudrait une phrase propre pour demain. « La riveraine consent à partir. » Quelque chose comme ça.
- **Maud :** Et si elle ne le dit pas ?
- **Loisel :** L’eau, elle, ne va pas nous demander notre avis.
- Sauvegarde, puis scène `s3-loge`.

## Rien de spécial (`s3-loge`)

**Lieu :** loge. **But :** Aller sur le pont. **Durée visée :** 3 à 5 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Elle baisse sa lumière quand Maud ment à voix haute ; Une lueur régulière dans la brume, en face.

**Drapeaux posés :** rien. **Lus :** rien.

### Lire le vieux carnet

- À lire, « Carnet de garde, nuit de la crue » : « Tiré trois fois. Elle s’est arrêtée. Elle tenait quelque chose. »
- **Suzanne :** C’était le registre des gardes. Il cale la caisse.

### Regarder dehors

- *Maud écrit :* Un second garde, ou une ombre. Le fleuve fait plus de bruit qu’hier.

### Parler à la gardienne

- **Suzanne :** Hier, elle a parlé jusqu’à trois heures. J’ai compté les éclats, je les ai notés. *(Elle tend une page couverte de petits traits.)*
- **Suzanne :** Il y a quelque chose pour moi, là-dedans ?
- **Maud :** Non. Rien de spécial.
- Elle dit, sans un mot : Dehors, sur le pont, la grande lumière baisse d’un coup.
- **Suzanne :** Tiens. L’ampoule, sans doute.
- **Maud :** Et en face, dans la brume ? Cette lueur qui s’allume et s’éteint ?
- **Suzanne :** Ça ? C’est l’eau qui brille. *(Elle ne regarde pas.)*
- Drapeau posé : `rien`

### Aller sur le pont
Visible si `rien`.

- Sauvegarde, puis scène `s3-voix`.

## Ce soir, elle parle vite (`s3-voix`)

**Lieu :** pontLarge. **But :** Traduire ce qu’elle dit ce soir. **Durée visée :** 8 à 12 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Elle répond avant que le parapluie ait fini ; Deux âges impossibles dans la même nuit.

**Drapeaux posés :** theorie, ages. **Lus :** ages.

### Lever le parapluie

- Si `ages` :
  - *Maud écrit :* Elle s’est redressée. Elle a fini pour ce soir.
- Sinon :
  - *Maud écrit :* Je n’ai pas encore refermé le parapluie. Elle répond déjà.
  - Énigme : traduire « J’ai sept ans et j’ai perdu ma botte. »
    - *pehe* : Sept gouttes, une par une. Puis elle se fait toute petite. Réponse : ans. Fausses pistes : pas, frères, jours, clés.
    - *kare* : Elle éclaire le bas de son corps. Un côté, pas l’autre. Réponse : botte. Fausses pistes : lampe, main, barque, maison.
    - *mine* : Sa lumière cherche autour d’elle, revient, et s’éteint. Réponse : perdu. Fausses pistes : caché, lavé, donné, cassé.
  - *Maud écrit :* Sept ans. Elle était là avant le premier pilier.
  - Énigme : traduire « Mes genoux sont vieux. »
    - *kaho* : Elle plie lentement, et se relève mal. Réponse : genoux. Fausses pistes : yeux, mains, enfants, souvenirs.
    - *pose* : La lumière baisse et tremble, comme une lampe en bout de mèche. Réponse : vieux. Fausses pistes : mouillés, froids, nombreux, forts.
  - **Maud :** Tu n’as pas de genoux. *(Elle attend, penchée.)*
  - Énigme : traduire « Je t’attends. »
    - *pusi* : La même lueur, au même endroit, toutes les trois secondes. Rien d’autre ne bouge. Réponse : attendre. Fausses pistes : oublier, appeler, quitter, compter.
  - **Choix `theorie`** : Qui parle ?
    - ▸ Elle délire (`folle`)
      - *Maud écrit :* La mairie aimerait cette version.
    - ▸ Elle se souvient (`souvenir`)
      - *Maud écrit :* De qui ? On ne se souvient pas au présent.
    - ▸ Ce n’est pas elle (`autre`)
      - *Maud écrit :* Je fais ça tous les jours. Dire « je » pour quelqu’un d’autre.
  - Drapeau posé : `ages`

### Revenir vers la barrière
Visible si `ages`.

- Sauvegarde, puis scène `s3-basile`.

## L’ingénieur demande (`s3-basile`)

**Lieu :** pontLarge. **But :** Répondre à Basile, devant elle. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Elle entend ce que Maud dit à Basile.

**Drapeaux posés :** basile. **Lus :** aucun.

### Lire le parapet

- À lire, « À la craie, sur le parapet » : « Penche, penche, la Kéwikou, prends ma sœur et rends-la nous. »

### Parler à Basile

- **Basile :** Quarante et un ici. Trente-huit là. La troisième pile, je n’arrive pas à la mesurer. *(Il tape le tablier du talon et écoute.)*
- **Basile :** Si elle délire, la mairie veut que j’avance les charges. Alors, qu’est-ce qu’elle a dit ?
- **Choix `basile`** : Elle est penchée derrière eux.
  - ▸ « J’ai sept ans. Mes genoux sont vieux. » (`juste`)
    - **Basile :** Ce n’est pas un fait, ça. *(Il l’écrit quand même.)*
    - **Basile :** Deux âges. Donc deux sources. Je ne pose pas les charges demain, je revérifie d’abord.
    - Elle dit, sans un mot : Derrière eux, sa lumière tient, sans trembler.
  - ▸ « Rien d’utile pour vous. » (`mensonge`)
    - **Basile :** Alors je pose les charges demain.
    - Elle dit, sans un mot : Derrière eux, sa lumière baisse jusqu’au rouge.
    - **Basile :** Elle a une panne ?
- **Basile :** La mairie ferme la barrière du fond dès ce soir. Au-delà, il n’y a plus que du vide.
- Sauvegarde, puis scène `s3-barriere`.

## La barrière du fond (`s3-barriere`)

**Lieu :** pontNuit. **But :** Passer la barrière sans être vue de Suzanne. **Durée visée :** 6 à 9 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Se cacher :** Suzanne fait sa ronde. Une averse couvre les pas. Se faire prendre ramène à l’entrée, rien n’est perdu.
- **Suzanne :** Pas par là. C’est plein de trous, et je n’ai qu’une échelle. *(Sa lampe tremble un peu.)*
- **Suzanne :** Je vous raccompagne. Vous n’avez rien vu, moi non plus.

**Drapeaux posés :** aucun. **Lus :** piece.

### Lire le panneau

- *Maud écrit :* « Danger. Vide. » Le mot « vide » a été repeint plus souvent que l’autre.

### Passer la barrière

- Sauvegarde, puis scène `s3-travee`.

## La travée rompue (`s3-travee`)

**Lieu :** travee. **But :** Aller jusqu’au bord. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Une lueur régulière dans la brume, en face.

**Drapeaux posés :** vivants. **Lus :** vivants.

### Regarder en face

- Si `vivants` :
  - *Maud écrit :* La lueur recommence. Elle attend une réponse.
- Sinon :
  - Cinématique C05 : Elle écoute, revient et traduit
  - Énigme : traduire « Il y a quelqu’un ? »
    - *sira* : Le signe de « gens », mais une seule silhouette. Une goutte tombe après : c’est une question. Réponse : quelqu’un. Fausses pistes : tout le monde, personne, des noyés, des enfants.
  - **Maud :** Oui. *(Elle n’a pas de feu, ici. Elle le dit tout haut.)*
  - Cinématique C06 : La lueur répond
  - *Maud écrit :* Quarante et une croix, gravées après coup.
  - Drapeau posé : `vivants`

### Revenir
Visible si `vivants`.

- Sauvegarde, puis scène `s3-parler`.

## Tout haut (`s3-parler`)

**Lieu :** pontLarge. **But :** Lui parler, sans parapluie. **Durée visée :** 5 à 7 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Pour redire les phrases des autres, il faut les comprendre.

**Drapeaux posés :** excuse, parle. **Lus :** parle, basile.

### Lui parler

- Si `parle` :
  - **Maud :** À demain. *(Un éclat, un seul.)*
- Sinon :
  - **Maud :** Tu m’entends, là ? Sans la lumière ?
  - Elle dit *shuru* : Un seul mot, avant la fin de la phrase.
  - **Maud :** Depuis le début. Tout ce que j’ai dit devant toi.
  - Si `basile` = mensonge :
    - **Choix `excuse`**
      - ▸ « J’ai menti à Basile. » (`oui`)
        - Elle dit *shuru* : Le même mot. Moins fort.
      - ▸ « Je le corrigerai demain. » (`non`)
        - Elle dit, sans un mot : Elle se redresse à moitié, puis revient.
  - Sinon :
    - **Maud :** Et tu m’as quand même attendue.
  - **Maud :** La petite de sept ans. C’est elle qui a perdu sa botte.
  - Elle dit *na su pusi* : Elle montre la loge. La fenêtre de Suzanne.
  - Drapeau posé : `parle`

### Rentrer
Visible si `parle`.

- Sauvegarde, puis scène `s3-chambre`.

## Répéter (`s3-chambre`)

**Lieu :** chambre. **But :** Finir la journée. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** nom3. **Lus :** theorie, nom3.

### Écrire

- *Maud écrit :* Dix-neuf ans sans un jour de congé.
- Si `theorie` = autre :
  - *Maud écrit :* Je l’avais écrit avant de le voir. Ça ne m’arrive jamais.
- Sinon :
  - *Maud écrit :* J’avais écrit autre chose en marge. Je le barre.

### Regarder le pont

- Elle dit *tapi sime* : Quatre éclats, cette fois. Il pleut très fort.
- Drapeau posé : `nom3`

### Dormir
Visible si `nom3`.

- Noir : « Quatrième soir »
- Sauvegarde, puis scène `s4-pont`.

