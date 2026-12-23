<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Soir 2

## La place du mémorial (`s2-memorial`)

**Lieu :** memorial. **But :** Rejoindre le pont pour la deuxième audience. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** 64 noms, 41 sans corps ; La gerbe est payée par Loisel lui-même.

**Drapeaux posés :** gerbeLue. **Lus :** gerbeLue.

### Lire les noms

- *Maud écrit :* Soixante-quatre noms. Devant quarante et un, une petite croix gravée après coup.
- *Maud écrit :* Oriel, Colette. Quillet, Lise, 7 ans. Roux, Étienne, maçon.

### Regarder la gerbe

- À lire, « Un reçu, dans les fleurs » : Une gerbe, 64 lys. Payé comptant par M. Loisel. Au dos : « Ne pas envoyer la note à la mairie. »
- Drapeau posé : `gerbeLue`

### Écouter les enfants

- **Un enfant :** Penche, penche, la Kéwikou… *(Trois enfants sautent dans une flaque, à tour de rôle.)*
- **Maud :** C’est quoi, la suite ?
- **Un enfant :** On n’a pas le droit de la dire à la dame de la mairie.

### Parler au graveur

- **Pons :** Octave Pons, marbrerie. J’attends qu’on me paye, comme tout le monde. *(Il époussette une lettre du bout du doigt.)*
- À lire, « Marbrerie Pons » : 64 noms gravés, au tarif de la lettre. Dont 41 sans corps retrouvé : ajouter une croix, sans supplément. Tampon : IMPAYÉ.
- **Pons :** Vingt-trois tombes, quarante et une croix.

### Aller au pont
Visible si `gerbeLue`.

- Sauvegarde, puis scène `s2-pilier`.

## Ce qu’elle éclaire (`s2-pilier`)

**Lieu :** pont. **But :** Comprendre ce que montre sa lumière. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** La gravure du bac ne montre aucun bateau ; Le signe keso est gravé sous l’image.

**Note :** Suite du prototype validé : elle éclaire le pilier, la plaque se lit parapluie fermé.

- Audience `pilier` (énigmes du prototype, dans `pont.js`)
- **Suzanne :** C’est l’heure ! La mairie coupe le feu à onze heures, maintenant. *(Le feu s’éteint. Le parapluie de Maud ne veut plus rien dire.)*
- Sauvegarde, puis scène `s2-loge`.

## La pièce qui manque (`s2-loge`)

**Lieu :** loge. **But :** Trouver qui a déjà vu ce signe. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** registre. **Lus :** suzanneSait, registre.

### Regarder le plan au mur

- À lire, « Pont du Bac, plan d’origine » : La loge du passeur y est dessinée. Elle porte une date. La première pile du pont a été posée onze ans plus tard.

### Parler à la gardienne

- Si `suzanneSait` = dit :
  - **Suzanne :** Hier, vous avez dit « pris ». J’ai changé l’ampoule deux fois pour rien.
- Sinon :
  - **Suzanne :** Alors ? Vous savez, maintenant ?
- **Maud :** Le bac, sur la gravure. Il était amarré où ?
- **Suzanne :** Quel bac ? Ma grand-mère disait « prendre le bac ». Elle disait aussi « lui dire merci ».
- **Maud :** À qui ?
- **Suzanne :** J’ai changé le joint du robinet, il goutte encore. *(Elle regarde ses mains.)*
- **Suzanne :** L’autre interprète est allée au registre, deux jours avant l’eau. Elle est ressortie sans son papier.
- **Suzanne :** La nuit, il n’y a qu’un veilleur. Il a l’oreille fine, sauf quand ça tombe fort.
- Drapeau posé : `registre`

### Aller au registre
Visible si `registre`.

- Sauvegarde, puis scène `s2-registre`.

## La verrière (`s2-registre`)

**Lieu :** registre. **But :** Atteindre les guichets sans être vue. **Durée visée :** 6 à 9 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** La pluie couvre les pas.

**Se cacher :** le veilleur fait sa ronde. Une averse couvre les pas. Se faire prendre ramène à l’entrée, rien n’est perdu.
- **Le veilleur :** Holà. C’est fermé, madame. *(Il baisse sa lanterne pour ne pas éblouir.)*
- **Le veilleur :** Allez, rentrez chez vous. Je n’ai rien vu, ça m’évite un formulaire.

### Écouter

- *Maud écrit :* La pluie arrive par paquets. Quand elle cogne sur la verrière, je n’entends plus mes propres pas.

### Entrer aux guichets

- Sauvegarde, puis scène `s2-guichets`.

## La pièce 412 (`s2-guichets`)

**Lieu :** guichets. **But :** Retrouver le papier de l’interprète. **Durée visée :** 9 à 13 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Les initiales A. L. sur le tampon ; Une pièce jamais traitée n’est jamais partie du guichet.

**Drapeaux posés :** indexLu, trouve412, piece. **Lus :** trouve412, indexLu.

### Lire l’index

- À lire, « Index des pièces reçues » : 411. Le 10. Terrain, mur mitoyen. Traité. 412. Traduction, rectificatif. Reçu, à traiter. 413. Le 12. Décès, extrait. Traité.
- Drapeau posé : `indexLu`

### Lire l’avis au personnel

- À lire, « Avis au personnel » : « Traité » monte au rayon. « Refusé » descend à la cave. « À traiter » ne bouge pas du guichet qui l’a reçu.

### Lire le tableau de service

- À lire, « Service des guichets » : 1 : naissances et décès. 2 : terrains. 3 : ponts, eaux, traductions. Le guichet 3 est fermé le 10 et le 12.

### Chercher dans les rayonnages
Visible si `indexLu`.

- *Maud écrit :* 411. 413. Entre les deux, la poussière fait un trait net. Il n’y a jamais eu de dossier ici.

### Ouvrir un tiroir
Visible si `indexLu`.

- Si `trouve412` :
  - *Maud écrit :* Le tiroir est vide, maintenant.
- Sinon :
  - **Choix (libre, on peut recommencer)** : Quel guichet ?
    - ▸ Guichet 1
      - *Maud écrit :* Des actes de naissance. Des actes de décès. Rangés ensemble, par ordre alphabétique.
    - ▸ Guichet 2
      - *Maud écrit :* Des querelles de haies. Il y en a pour quarante ans.
    - ▸ Guichet 3
      - **Choix (libre, on peut recommencer)** : Quelle liasse ?
        - ▸ Le 10
          - *Maud écrit :* Une chemise vide. Le tiroir grince jusqu’au bout du couloir.
          - **Le veilleur :** Il y a quelqu’un ?
          - *Maud écrit :* J’ai le temps de ressortir. Pas celui de chercher au hasard.
          - Sauvegarde, puis scène `s2-registre`.
        - ▸ Le 11
          - Cinématique C04 : La pièce 412
          - À lire, « Pièce 412. Rectificatif » : Erreur de ma part, page 1 du lexique. Ce signe ne veut pas dire « prendre ». Il veut dire Prévenir Rive-Basse ce soir. C. Oriel. Signes : keso (sens caché). Tampon : REÇU, À TRAITER. A. L..
          - Drapeau posé : `trouve412`
        - ▸ Le 12
          - *Maud écrit :* Une chemise vide. Le tiroir grince jusqu’au bout du couloir.
          - **Le veilleur :** Il y a quelqu’un ?
          - *Maud écrit :* J’ai le temps de ressortir. Pas celui de chercher au hasard.
          - Sauvegarde, puis scène `s2-registre`.
        - ▸ Le 13
          - *Maud écrit :* Une chemise vide. Le tiroir grince jusqu’au bout du couloir.
          - **Le veilleur :** Il y a quelqu’un ?
          - *Maud écrit :* J’ai le temps de ressortir. Pas celui de chercher au hasard.
          - Sauvegarde, puis scène `s2-registre`.

### Décider pour la pièce
Visible si `trouve412`.

- **Choix `piece`** : Que faire de la pièce 412 ?
  - ▸ La prendre (`prise`)
    - *Maud écrit :* Le papier est encore plat, après dix-neuf ans. Demain, on verra le vide à sa place.
  - ▸ La recopier (`copie`)
    - *Maud écrit :* Mon écriture, ma signature. On dira que j’ai tout inventé, et je laisse la pièce où elle est.
  - ▸ La laisser (`laissee`)
    - *Maud écrit :* Quelqu’un l’a gardée ici au lieu de la brûler. C’est à lui de l’ouvrir.
- Sauvegarde, puis scène `s2-aveu`.

## La même phrase (`s2-aveu`)

**Lieu :** pont. **But :** Corriger le carnet, et retourner la voir. **Durée visée :** 5 à 7 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Seule la créature confirme le mot corrigé.

**Note :** Fin du prototype validé. Le carnet ne confirme jamais keso : la pluie cesse de brouiller le signe.

- **Suzanne :** J’ai rallumé. S’ils comptent les ampoules, je dirai que j’ai mal compté.
- Audience `relire` (énigmes du prototype, dans `pont.js`)
- *Maud écrit :* Kewi, prendre. Keso, porter. Sur la gravure, sous l’image, il y avait un nom.
- Elle dit *keso ku* : Elle éclaire le pilier, puis elle-même.
- *Maud écrit :* Kesoku.
- Sauvegarde, puis scène `s2-chambre`.

## Deux signes (`s2-chambre`)

**Lieu :** chambre. **But :** Finir la journée. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** nom2. **Lus :** pv, piece, nom2.

### Écrire

- Si `pv` = aveu :
  - *Maud écrit :* Hier, j’ai dicté « pris ». C’est signé, c’est dans un dossier, et c’est mon nom en bas.
- Sinon :
  - *Maud écrit :* Hier, je n’ai pas dicté cette phrase. Aujourd’hui, je saurais quoi écrire.
- Si `piece` = prise :
  - *Maud écrit :* La pièce 412 est sous mon matelas. Je ne vais pas bien dormir.

### Regarder le pont

- Elle dit *hare ku* : Elle dit autre chose qu’hier. Trois éclats, vers la fenêtre.
- Drapeau posé : `nom2`

### Dormir
Visible si `nom2`.

- Noir : « Troisième soir »
- Sauvegarde, puis scène `s3-bureau`.

