<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Soir 1

## Le quai (`s1-quai`)

**Lieu :** quai. **But :** Rejoindre la loge du pont. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Suzanne change l’ampoule contre les ordres.

### Lire l’échelle de crue

- *Maud écrit :* Un trait gravé, plus haut que ma tête. À côté, à la craie : hier, avant-hier. Les traits se rapprochent.

### Parler à l’homme au carnet

- **Basile :** Deux centimètres. Hier, un et demi. *(Il ne lève pas les yeux de son carnet.)*
- **Maud :** C’est beaucoup ?
- **Basile :** C’est cinq jours. Les débris du pont font barrage. Il faut le faire sauter, et elle est dessus.
- **Basile :** En face, c’était Rive-Basse. Il n’en reste rien.
- **Basile :** Basile Roux. Je m’occupe des explosifs.

### Frapper à la loge

- Sauvegarde, puis scène `s1-loge`.

## La gardienne (`s1-loge`)

**Lieu :** loge. **But :** Se faire ouvrir la barrière. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Suzanne se penche pour entendre sous la pluie.

**Drapeaux posés :** suzanne1. **Lus :** suzanne1.

### Regarder la caisse

- À lire, « Une ampoule grillée » : « 3 novembre. Onze jours. » Toutes les autres ont une date, elles aussi. Aucune n’a été jetée.
- **Suzanne :** Reposez ça doucement. C’est du verre.

### Regarder l’étagère

- *Maud écrit :* Une botte d’enfant. Une seule. Elle est cirée.
- **Suzanne :** Trouvée sur le quai. Personne n’est venu la chercher.

### S’asseoir

- **Suzanne :** Pas celle-là. *(Elle pousse l’autre chaise du pied.)*

### Parler à la gardienne

- Si `suzanne1` :
  - **Suzanne :** La barrière est ouverte. Faites avec le feu, moi je ne touche à rien.
- Sinon :
  - **Suzanne :** Parlez plus fort, la pluie tape sur la tôle. *(Elle se penche vers Maud, une main derrière l’oreille.)*
  - **Maud :** Je viens pour l’audience !
  - **Suzanne :** Ah. L’autre interprète venait avec un parapluie aussi. *(Elle se redresse.)*
  - **Suzanne :** Elle se mettait devant le feu. Ouvert, fermé. Ça faisait des morceaux de lumière.
  - **Maud :** Et elle répondait ?
  - **Suzanne :** Il faut une ampoule neuve tous les onze jours. On m’a coupé le budget, alors je les achète.
  - **Suzanne :** Quand elle a fini de parler, attendez. Elle aime bien qu’on attende.
  - Drapeau posé : `suzanne1`

### Aller sur le pont
Visible si `suzanne1`.

- Sauvegarde, puis scène `s1-audience`.

## Première audience (`s1-audience`)

**Lieu :** pont. **But :** Parler avec elle, et lire ce qu’elle dit. **Durée visée :** 12 à 16 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Elle se penche dès que Maud approche ; Le lexique donne le même sens à deux signes ; Une trace de gomme à côté de keso.

**Note :** Prototype validé : ses énigmes ne changent pas. La scène s’arrête quand l’aveu est lu.

- Audience `aveu` (énigmes du prototype, dans `pont.js`)
- *Maud écrit :* Je l’ai relue trois fois. C’est bien ce qu’elle dit.
- Sauvegarde, puis scène `s1-retour`.

## La loge, après (`s1-retour`)

**Lieu :** loge. **But :** Rentrer en ville. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** suzanneSait, suzanne2. **Lus :** suzanne2.

### Parler à la gardienne

- **Suzanne :** Vous avez une tête à boire quelque chose de chaud.
- **Maud :** Elle a parlé des disparus.
- **Suzanne :** Les ampoules de soixante watts tiennent mieux. Les quarante, elles lâchent au premier gel. *(Elle tourne le dos et dévisse une ampoule qui marche.)*
- **Suzanne :** Qu’est-ce que vous allez écrire ?
- **Choix `suzanneSait`**
  - ▸ « Qu’elle a pris des gens. » (`dit`)
    - **Suzanne :** Bon. *(Le feu du pont s’éteint une seconde. Puis elle le rallume.)*
  - ▸ « Je ne sais pas encore. » (`tait`)
    - **Suzanne :** C’est une réponse, ça. On ne m’en donne pas souvent.
- Drapeau posé : `suzanne2`

### Aller à la mairie
Visible si `suzanne2`.

- Sauvegarde, puis scène `s1-bureau`.

## Le procès-verbal (`s1-bureau`)

**Lieu :** bureau. **But :** Dicter le procès-verbal. **Durée visée :** 3 à 4 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** pv. **Lus :** aucun.

### Regarder les tampons

- *Maud écrit :* Reçu. Refusé. Traité. À traiter. Le dernier est le plus usé.

### Faire son rapport

- **Loisel :** Asseyez-vous. J’ai fait du café, il est mauvais. *(Sa plume est déjà trempée.)*
- **Loisel :** On vous a vues d’ici, toutes les deux. Alors ? Qu’est-ce qu’elle dit ?
- **Choix `pv`** : Que dicte Maud ?
  - ▸ « J’ai pris des gens. » (`aveu`)
    - **Loisel :** Mot pour mot ? *(Il l’écrit avant qu’elle réponde.)*
    - **Loisel :** Les familles vont pouvoir dormir. Merci, Madame Serein.
  - ▸ « Un mot est douteux. » (`doute`)
    - **Loisel :** Le lexique est officiel. *(Il souligne quelque chose, une fois, puis une autre.)*
    - **Loisel :** J’écris donc : l’interprète hésite. C’est votre nom qui sera en bas.
  - ▸ « Rien de clair ce soir. » (`tu`)
    - **Loisel :** Rien. *(Il pose sa plume. Il regarde le parapluie, puis le pont.)*
    - **Loisel :** Vous êtes restée longtemps, pour rien.
- Cinématique C03 : Le procès-verbal
- **Loisel :** À demain. Il paraît que ça va tomber plus fort.
- Sauvegarde, puis scène `s1-chambre`.

## La fenêtre (`s1-chambre`)

**Lieu :** chambre. **But :** Finir la journée. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Le nom que la créature donne à Maud : sino. Le lexique le contient.

**Drapeaux posés :** nom1. **Lus :** pv, nom1.

### Écrire

- Si `pv` = aveu :
  - *Maud écrit :* J’ai fait mon travail. La phrase était courte.
- Si `pv` = doute :
  - *Maud écrit :* Une trace de gomme. Quelqu’un a hésité avant moi, à cet endroit précis.
- Si `pv` = tu :
  - *Maud écrit :* J’ai dit « rien ». C’est la première fois que je rends une page blanche.

### Regarder le pont

- Elle dit *sino* : Deux éclats, vers la fenêtre. Elle ne me les a pas dits sur le pont.
- *Maud écrit :* Un signe que je n’ai pas demandé. Il est peut-être pour moi.
- Drapeau posé : `nom1`

### Dormir
Visible si `nom1`.

- Noir : « Deuxième soir »
- Sauvegarde, puis scène `s2-memorial`.

