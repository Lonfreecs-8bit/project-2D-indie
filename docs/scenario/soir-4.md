<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Soir 4

## Le courrier (`s4-pont`)

**Lieu :** pontLarge. **But :** Recevoir ce qu’elle garde. **Durée estimée :** 6 à 9 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** courrier. **Lus :** courrier.

### Lui parler

- Si `courrier` :
  - **Maud :** J’y vais. Je reviens avant le jour.
- Sinon :
  - **Maud :** La loi dit que cinq riverains peuvent demander une audience publique. Il m’en faut cinq qui viennent.
  - **Maud :** Donne-moi ce que tu gardes. Pas tout. Ce qui a une adresse.
  - Elle dit *sume na pusi* : Elle parle longtemps. Maud écrit sans lever la tête, huit pages.
  - *Maud écrit :* Huit messages. Je sais écrire les signes, pas encore ce qu’ils veulent dire. La réponse est chez les gens.
  - Drapeau posé : `courrier`

### Aller en ville
Visible si `courrier`.

- Sauvegarde, puis scène `s4-rue`.

## Rive-Haute (`s4-rue`)

**Lieu :** rue. **But :** Choisir une porte. **Durée estimée :** 3 à 5 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m7, enfantsVu. **Lus :** suzanneVu, heleneVu, paulVu, enfantsVu, basileVu, ponsVu.

### Chez Suzanne
Visible si pas `suzanneVu`.

- Sauvegarde, puis scène `s4-suzanne`.

### Chez Hélène Tanguy
Visible si pas `heleneVu`.

- Sauvegarde, puis scène `s4-helene`.

### Chez Paul Brun
Visible si pas `paulVu`.

- Sauvegarde, puis scène `s4-paul`.

### Parler aux enfants
Visible si pas `enfantsVu`.

- **Un enfant :** Vous portez quoi, dans votre carnet ?
- Énigme : traduire « Il y a quelqu’un ? »
  - *sira* : Le même signe que cette nuit, au bord du vide. Tracé tout en bas de la page. Réponse : quelqu’un. Fausses pistes : la ville, maman, du bruit, le fleuve.
- *Maud écrit :* Celui-là n’a pas d’adresse. Un enfant, d’après la hauteur des signes. Il n’a jamais vu la ville.
- **Choix `m7`** : À qui remettre « Il y a quelqu’un ? »
  - ▸ Aux enfants (`juste`)
    - **Maud :** Quelqu’un demande s’il y a quelqu’un.
    - **Un enfant :** Ben oui. Nous. *(Ils partent en courant chercher une lampe de poche.)*
  - ▸ Au maire, sous sa porte (`adouci`)
    - *Maud écrit :* Une feuille pliée, sans signature. La lumière du bureau s’éteint aussitôt.
  - ▸ À personne (`garde`)
    - *Maud écrit :* Je le garde. Moi aussi, je suis quelqu’un.
- Drapeau posé : `enfantsVu`

### Chez Basile Roux
Visible si pas `basileVu`.

- Sauvegarde, puis scène `s4-basile`.

### Marbrerie Pons
Visible si pas `ponsVu`.

- Sauvegarde, puis scène `s4-pons`.

### Revenir au pont
Visible si `suzanneVu` et `heleneVu` et `paulVu` et `basileVu` et `ponsVu` et `enfantsVu`.

- Sauvegarde, puis scène `s4-colette`.

## Deux messages pour Suzanne (`s4-suzanne`)

**Lieu :** interieur, suzanne. **But :** Remettre, ou non, les messages de Lise. **Durée estimée :** 6 à 8 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m1, m2, suzanneVu. **Lus :** suzanneVu.

### Regarder la botte

- À lire, « Une botte d’enfant » : Pied gauche. Pointure 28. Dedans, au feutre : « L. Q. » La semelle est neuve. Quelqu’un la fait refaire.

### Parler à Suzanne

- **Suzanne :** Chez moi, il n’y a que des ampoules de quarante. C’est bête, non ?
- **Maud :** La botte, dans la loge. Vous m’avez dit qu’on l’avait trouvée.
- **Suzanne :** Je l’ai trouvée. C’est vrai, ça. *(Elle essuie une tasse propre.)*
- **Choix `m1`** : « J’ai sept ans et j’ai perdu ma botte. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Suzanne :** La gauche. *(Elle a répondu trop vite.)*
    - **Suzanne :** Je lui avais dit de les mettre à sécher ensemble.
  - ▸ Dire que Lise pense à elle (`adouci`)
    - **Suzanne :** Quel âge elle avait, dans votre message ?
    - **Maud :** Sept ans.
    - **Suzanne :** C’est vieux, alors. *(Elle range la tasse au mauvais endroit.)*
  - ▸ Ne rien dire (`garde`)
    - *Maud écrit :* Je dis que je passais. Elle me sert à boire, elle parle du prix des filaments.
- Énigme : traduire « Tu peux éteindre la lumière, maman. Je sais que tu es là. »
  - *sume* : Le signe de « toi », penché sur quelque chose de petit. Réponse : maman. Fausses pistes : madame, ma sœur, gardienne, petite.
  - *pano* : Le même geste que le soir, à onze heures. Réponse : éteindre. Fausses pistes : allumer, réparer, suivre, vendre.
  - *mika* : Sa lumière ne tremble pas du tout. Réponse : savoir. Fausses pistes : craindre, croire, rêver, oublier.
- **Choix `m2`** : « Tu peux éteindre la lumière, maman. Je sais que tu es là. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Suzanne :** Maman ?
    - **Suzanne :** Elle ne m’appelait pas maman. Elle disait Zanne. Il faut avoir grandi, pour dire maman. *(Elle éteint la lampe de la cuisine. Elle reste assise dans le noir.)*
  - ▸ Dire que Lise sait qu’elle est là (`adouci`)
    - **Suzanne :** Alors je continue. Tous les onze jours. Bon. *(Elle compte les ampoules qui restent.)*
  - ▸ Ne rien dire (`garde`)
    - **Suzanne :** Vous en avez un autre, dans votre carnet. Je vois bien que vous tenez la page.
    - **Maud :** Il n’est pas fini.
- Drapeau posé : `suzanneVu`

### Sortir
Visible si `suzanneVu`.

- Sauvegarde, puis scène `s4-rue`.

## Deux tasses (`s4-helene`)

**Lieu :** interieur, helene. **But :** Remettre, ou non, le message de Joseph. **Durée estimée :** 6 à 8 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m3, heleneVu. **Lus :** heleneVu.

### Regarder le buffet

- *Maud écrit :* Deux photos de mariage. Même femme. L’une des deux est tournée contre le mur.

### Parler à Hélène

- **Hélène :** Mon mari dort. Mon second mari. Parlez bas.
- **Hélène :** Le premier, je l’ai attendu sept ans. Le notaire disait que c’était trois de trop.
- Énigme : traduire « Ne m’attends pas. »
  - *!pusi* : Un signe que je connais. Une ombre passe dessus. Réponse : ne pas attendre. Fausses pistes : attendre encore, attendre ensemble, attendre un peu, attendre en vain.
- **Choix `m3`** : « Ne m’attends pas. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Hélène :** Quand ça ? *(Elle regarde l’horloge.)*
    - **Maud :** Je ne sais pas. Il y a longtemps.
    - **Hélène :** Quel idiot. Il aurait pu le dire plus fort. *(Elle rit, puis elle va remettre la photo à l’endroit.)*
  - ▸ Dire qu’il pense à elle (`adouci`)
    - **Hélène :** Il pense à moi. Et je fais quoi, avec ça ? Je mets une troisième tasse ? *(Elle ouvre la porte.)*
  - ▸ Ne rien dire (`garde`)
    - **Hélène :** Vous êtes venue pour quoi, au juste ?
    - **Maud :** Je me suis trompée d’étage.
- Drapeau posé : `heleneVu`

### Sortir
Visible si `heleneVu`.

- Sauvegarde, puis scène `s4-rue`.

## La main (`s4-paul`)

**Lieu :** interieur, paul. **But :** Remettre, ou non, le message de Madeleine. **Durée estimée :** 5 à 8 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m4, paulVu. **Lus :** paulVu.

### Regarder le poêle

- *Maud écrit :* Il fait chaud. Il y a des gants partout, sur le poêle, sur la table. Jamais par paires.

### Parler à Paul

- **Paul :** Je vends des gants. Vous voulez des gants ? *(Il garde la main droite dans sa poche.)*
- **Maud :** Votre mère s’appelait Madeleine.
- **Paul :** Elle est sur la pierre. Quatrième colonne. J’avais seize ans, je nageais bien.
- Énigme : traduire « Tu as lâché ma main. »
  - *kasi* : Cinq petites lueurs, serrées. Réponse : main. Fausses pistes : maison, lettre, valise, nom.
  - *pano* : Le signe d’éteindre. Mais ici, les cinq lueurs s’écartent. Réponse : lâcher. Fausses pistes : serrer, réchauffer, tenir, chercher.
- *Maud écrit :* Celui-là date d’il y a longtemps. Le signe suivant, elle me l’a montré éteint : celle qui parlait n’est plus là.
- **Choix `m4`** : « Tu as lâché ma main. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Paul :** Oui. *(Il sort sa main de sa poche et la regarde.)*
    - **Paul :** Dix-neuf ans que j’attends que quelqu’un le dise. Sortez, maintenant, s’il vous plaît.
  - ▸ Dire qu’elle ne lui en veut pas (`adouci`)
    - **Paul :** Elle a dit ça ? Elle en voulait à tout le monde, ma mère.
    - **Paul :** Merci. Je passerai demain. Je ne sais pas pourquoi, mais je passerai. *(Il lui donne une paire dépareillée.)*
  - ▸ Ne rien dire (`garde`)
    - **Paul :** Alors, ces gants ?
    - *Maud écrit :* J’achète des gants.
- Drapeau posé : `paulVu`

### Sortir
Visible si `paulVu`.

- Sauvegarde, puis scène `s4-rue`.

## La troisième pile (`s4-basile`)

**Lieu :** interieur, basile. **But :** Remettre, ou non, le message de son père. **Durée estimée :** 5 à 7 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m5, basileVu. **Lus :** basile, basileVu.

### Regarder la maquette

- *Maud écrit :* Le pont en allumettes, avant la rupture. La troisième pile a été recollée plusieurs fois.

### Regarder la planche

- À lire, « Une planche de barque » : Deux prénoms et une date, gravés au couteau : Jean, Marthe. Les mêmes sont sur le mémorial. Morts trois ans plus tôt.

### Parler à Basile

- Si `basile` = mensonge :
  - **Basile :** Les charges sont posées depuis midi. Vous m’aviez dit : rien d’utile.
- Sinon :
  - **Basile :** J’ai revérifié. Deux âges, ça ne rentre dans aucune colonne.
- Énigme : traduire « La troisième pile cédera la première. »
  - *tuka* : Trois gouttes. Puis une masse droite, plantée dans l’eau. Réponse : pile. Fausses pistes : marche, cloche, barque, vague.
  - *rusi* : Le trait se coupe au milieu. Réponse : céder. Fausses pistes : tenir, monter, sonner, attendre.
- **Basile :** Qui vous a parlé de la troisième pile ?
- **Maud :** Quelqu’un qui l’a construite.
- **Choix `m5`** : « La troisième pile cédera la première. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Basile :** Il mettait trop de sable. Il le savait. Il me le disait à table. *(Il refait un calcul. Il le refait encore.)*
    - **Basile :** Alors ça part côté quai. Il ne faut personne de ce côté-là.
  - ▸ Dire que son père pense au pont (`adouci`)
    - **Basile :** Ça lui ressemble. *(Il attend la suite.)*
    - **Basile :** Il n’a rien dit de précis ? D’habitude, il est précis.
  - ▸ Ne rien dire (`garde`)
    - **Basile :** Un quelqu’un, ce n’est pas une source. *(Il referme son carnet.)*
- Drapeau posé : `basileVu`

### Sortir
Visible si `basileVu`.

- Sauvegarde, puis scène `s4-rue`.

## Douze francs (`s4-pons`)

**Lieu :** interieur, pons. **But :** Remettre, ou non, le message de Victor. **Durée estimée :** 3 à 5 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m6, ponsVu. **Lus :** ponsVu.

### Lire l’ardoise

- *Maud écrit :* « Me doivent : la mairie. L’église. Anselme V., 12 F. » La dernière ligne n’a jamais été effacée.

### Parler à Pons

- **Pons :** C’est fermé. Sauf si c’est pour payer.
- Énigme : traduire « Je n’ai pas oublié tes douze francs. »
  - *sawe* : Douze gouttes, bien rangées. Elles tintent. Réponse : francs. Fausses pistes : clous, chansons, cousins, verres.
  - *!mine* : Le signe de « perdu ». Une ombre passe dessus. Réponse : ne pas oublier. Fausses pistes : ne pas rendre, ne pas vouloir, ne pas trouver, ne pas compter.
- **Choix `m6`** : « Je n’ai pas oublié tes douze francs. »
  - ▸ Le dire mot pour mot (`juste`)
    - **Pons :** Anselme ? *(Il s’assoit sur une pierre à graver.)*
    - **Pons :** Je lui ai gravé son nom gratis, à ce voleur. Avec les intérêts, ça fait… Non. Ça fait douze francs.
  - ▸ Dire qu’Anselme le salue (`adouci`)
    - **Pons :** Anselme ne saluait personne. Mais c’est gentil d’avoir inventé.
  - ▸ Ne rien dire (`garde`)
    - **Pons :** Alors bonsoir. *(Il souffle la lampe avant qu’elle soit sortie.)*
- Drapeau posé : `ponsVu`

### Sortir
Visible si `ponsVu`.

- Sauvegarde, puis scène `s4-rue`.

## La dernière page (`s4-colette`)

**Lieu :** pontLarge. **But :** Lire le huitième message. **Durée estimée :** 5 à 7 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** m8, coletteVu. **Lus :** coletteVu.

### Ouvrir la dernière page

- Si `coletteVu` :
  - **Maud :** À la prochaine. C’était moi, la prochaine.
- Sinon :
  - **Maud :** Il en reste un. Tu l’as dit en dernier, et tu ne m’as pas donné de nom.
  - Énigme : traduire « C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne. »
    - *weko* : Le signe commence bien, puis part de travers. Elle le refait exprès. Réponse : tromper. Fausses pistes : noyer, cacher, marier, taire.
    - *homa* : Plusieurs éclats liés, sans silence entre eux. Réponse : phrase. Fausses pistes : clé, route, lampe, faute.
    - *hani* : Une onde part de moi. Pas d’elle. Réponse : dire. Fausses pistes : réparer, brûler, copier, cacher.
  - Cinématique C07 : Le message de Colette
  - **Choix `m8`** : « C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne. »
    - ▸ Le recopier tel quel (`juste`)
      - *Maud écrit :* Je n’ai rien arrangé. Même pas la ponctuation.
    - ▸ Écrire : « Fais de ton mieux. » (`adouci`)
      - *Maud écrit :* C’est plus facile à relire. C’est moins à moi.
    - ▸ Arracher la page (`garde`)
      - *Maud écrit :* La page flotte un moment, puis elle prend l’eau.
  - Drapeau posé : `coletteVu`

### Rester
Visible si `coletteVu`.

- Sauvegarde, puis scène `s4-elle`.

## Le sien (`s4-elle`)

**Lieu :** pontLarge. **But :** Attendre qu’elle parle. **Durée estimée :** 6 à 8 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** aucun. **Lus :** basile, excuse.

### Attendre

- Si `basile` = mensonge et `excuse` = non :
  - Elle dit, sans un mot : Elle commence, puis s’éteint. Elle regarde vers la maison de Basile.
  - **Maud :** Je sais. J’ai dit « rien d’utile », devant toi, et c’était faux.
  - Elle dit, sans un mot : Longtemps, seulement la pluie. Puis elle se penche.
- **Maud :** Tu as parlé pour tout le monde. Et toi ?
- Cinématique C08 : Elle parle enfin d’elle-même
- Énigme : traduire « Je suis fatiguée. Je porte encore. »
  - *kure* : Tout son corps descend d’un cran. L’eau monte d’autant. Réponse : fatiguée. Fausses pistes : vieille, seule, blessée, libre.
- **Maud :** Je reviens demain. Avec cinq personnes, ou toute seule.
- Elle dit *tapi sime* : Quatre éclats, tout bas.
- Noir : « Cinquième soir »
- Sauvegarde, puis scène `s5-loge`.

