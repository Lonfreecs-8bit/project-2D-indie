<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Prologue

## L’arrivée (`p-pont`)

**Lieu :** pont. **But :** Traverser le pont jusqu’à la barrière. **Durée estimée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Elle se penche quand Maud approche, et ne frappe pas.

- Cinématique C01 : L’arrivée sur le pont
- Audience `arrivee` (énigmes du prototype, dans `pont.js`)
- **Loisel :** Madame Serein ! N’allez pas plus loin. *(Il reste loin, derrière la barrière.)*
- **Loisel :** Elle fait ça avec tout le monde. Venez, vous êtes trempée.
- Sauvegarde, puis scène `p-place`.

## La place de la mairie (`p-place`)

**Lieu :** place. **But :** Entrer à la mairie. **Durée estimée :** 1 à 2 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

### Lire l’affiche

- À lire, « Mairie de Sainte-Ondée » : Le pont du Bac est fermé jusqu’à nouvel ordre. Il est interdit de nourrir, d’appeler ou d’éclairer la riveraine. Tampon : AFFICHÉ.

### Parler à la passante

- **Une passante :** C’est vous, l’interprète ? On vous voyait plus grande.
- **Maud :** On me le dit souvent.
- **Une passante :** Dites-lui de partir, et poliment. Après, vous serez tranquille. *(Elle serre le col de son manteau.)*

### Entrer à la mairie

- Sauvegarde, puis scène `p-bureau`.

## Le contrat (`p-bureau`)

**Lieu :** bureau. **But :** Signer le contrat. **Durée estimée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** accord. **Lus :** aucun.

### Regarder les photos

- *Maud écrit :* Six maires. Le même pont derrière chacun. Sur les plus vieilles photos, il n’y a pas de pont.

### Parler au maire

- **Loisel :** Armand Loisel. Pardonnez le désordre, on déménage les archives à l’étage. À cause de l’eau. *(Il range un tampon dans un tiroir déjà fermé.)*
- **Loisel :** La loi est simple. Trente ans au même endroit, et on est riverain. Un riverain, on l’écoute avant de l’expulser.
- **Maud :** Dans sa langue.
- **Loisel :** Dans sa langue. Cinq soirs, cinq audiences, une signature. Votre prédécesseure nous a laissé un lexique.
- À lire, « Lexique municipal » : Établi par C. Oriel. Imprimé par la mairie. Signes : keso = prendre, kewi = prendre, sino = étranger, sime = ami, tapi = pluie. Tampon : OFFICIEL.
- **Maud :** Elle ne traduit plus ?
- **Loisel :** Madame Oriel a disparu avec les autres. *(Il redresse le contrat pour qu’il soit bien parallèle au bord.)*
- **Loisel :** On m’a dit qu’avec vous, personne ne se fâche.
- **Choix `accord`**
  - ▸ « J’arrange les phrases. » (`arrange`)
    - **Loisel :** C’est exactement ce qu’il nous faut.
  - ▸ « Je traduis, c’est tout. » (`traduit`)
    - **Loisel :** Bien sûr. L’un n’empêche pas l’autre.
- À lire, « Contrat » : Maud Serein, interprète. Cinq audiences, cinq soirs. Objet : obtenir le départ de la riveraine avant la crue. Tampon : REÇU.
- **Loisel :** La chambre donne sur le pont. C’était la seule de libre, je suis désolé.
- Cinématique C02 : Le contrat, puis le feu vu de la fenêtre
- Sauvegarde, puis scène `p-chambre`.

## La chambre (`p-chambre`)

**Lieu :** chambre. **But :** Se coucher, ou regarder le pont. **Durée estimée :** 3 à 4 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** feuVu. **Lus :** feuVu.

### Relire le contrat

- À lire, « Contrat, clause 9 » : Une prime sera versée si l’entretien se déroule sans incident. Est un incident toute phrase qui trouble l’ordre public.
- *Maud écrit :* Une prime pour qu’il ne se passe rien. J’ai déjà signé pire.

### Ouvrir le lexique

- À lire, « Lexique municipal » : Établi par C. Oriel. Imprimé par la mairie. Signes : keso = prendre, kewi = prendre, sino = étranger, sime = ami, tapi = pluie. Tampon : OFFICIEL.
- *Maud écrit :* Deux signes, un seul mot. Une mairie qui économise l’encre.

### Regarder par la fenêtre

- *Maud écrit :* Le feu du pont clignote. Deux coups. Un silence.
- Elle dit *na su pusi* : Au loin, elle répond. Trois mots, lents.
- *Maud écrit :* Il y a quelqu’un, là-bas, qui lui parle avec une ampoule.
- Drapeau posé : `feuVu`

### Dormir
Visible si `feuVu`.

- Noir : « Premier soir »
- Sauvegarde, puis scène `s1-quai`.

