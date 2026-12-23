<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Soir 5

## L’eau dans la loge (`s5-loge`)

**Lieu :** loge, crue. **But :** Rejoindre le quai. **Durée visée :** 4 à 6 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** carnetPerdu, suzanne5. **Lus :** m2, m1, carnetPerdu, suzanne5.

### Ramasser le carnet

- *Maud écrit :* Il est tombé dans l’eau. L’encre est partie, le papier est resté.
- **Maud :** Bon. Il va falloir que je m’en souvienne.
- Drapeau posé : `carnetPerdu`

### Parler à Suzanne

- Si `m2` = juste :
  - **Suzanne :** Je n’ai pas changé l’ampoule. Elle tient quand même.
  - **Suzanne :** Zanne ou maman, je descends la chercher.
- Sinon :
  - Si `m1` = juste ou adouci :
    - **Suzanne :** J’ai pris la botte. Je ne sais pas ce que j’en ferai.
  - Sinon :
    - **Suzanne :** Je mets une neuve. Si l’eau monte, au moins on verra jusqu’où.
- **Suzanne :** Le feu tiendra jusqu’à minuit. Après, l’eau est dans le boîtier.
- Drapeau posé : `suzanne5`

### Sortir sur le quai
Visible si `carnetPerdu` et `suzanne5`.

- Cinématique C09 : L’eau monte, la foule arrive
- Sauvegarde, puis scène `s5-quai`.

## Le quai (`s5-quai`)

**Lieu :** quaiFoule. **But :** Trouver Loisel dans la foule. **Durée visée :** 8 à 11 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** Ceux qui viennent dépendent des messages remis.

**Drapeaux posés :** aucun. **Lus :** quai5, m5, basile, heleneVient, paulVient, enfantsVient, ponsVient.

### Compter les gens

- Si `quai5` :
  - *Maud écrit :* Ils sont au moins cinq. Je les connais tous.
- Sinon :
  - *Maud écrit :* Ils ne sont pas cinq. Je recompte.

### Parler à Hélène
Visible si `heleneVient`.

- **Hélène :** Mon mari tient le parapluie. Le second. Il voulait savoir qui j’ai attendu.

### Parler à Paul
Visible si `paulVient`.

- **Paul :** Je ne m’approche pas du bord. Je regarde d’ici. *(Il a mis des gants, une paire entière.)*

### Parler aux enfants
Visible si `enfantsVient`.

- **Un enfant :** On fait deux coups, un silence. Et en face, ils font pareil !
- **Un enfant :** Sous l’image du pilier, il y a le même signe que le sien. C’est « porter », hein ?

### Parler à Pons
Visible si `ponsVient`.

- **Pons :** Je viens pour une affaire de douze francs. Ne faites pas cette tête.

### Parler à Basile
Visible si .

- Si `m5` = juste :
  - **Basile :** La troisième part la première. J’ai vidé ce côté du quai. *(Il montre une corde tendue, bien droite.)*
- Sinon :
  - **Basile :** Je n’arrive pas à dire laquelle va lâcher. Restez loin de toutes.
- Si `basile` = mensonge :
  - **Basile :** Les charges ont pris l’eau, elles attendent depuis hier. J’ai une heure, pas plus.
- Sinon :
  - **Basile :** Posées ce matin, au sec. J’ai toute la nuit, si l’eau veut bien.

### Rejoindre Loisel

- Sauvegarde, puis scène `s5-lecture`.

## Le procès-verbal (`s5-lecture`)

**Lieu :** quaiFoule. **But :** Décider pour Loisel. **Durée visée :** 4 à 7 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** La réponse du soir 1 est lue devant tout le monde.

**Drapeaux posés :** loisel. **Lus :** pv, piece, m7.

### Écouter Loisel

- **Loisel :** Procès-verbal de la première audience. *(Il lit trop vite. La feuille boit la pluie.)*
- Si `pv` = aveu :
  - **Loisel :** « J’ai pris des gens. » Dicté et signé par l’interprète.
  - **La foule :** Vous l’avez écrit vous-même, madame !
- Si `pv` = doute :
  - **Loisel :** « L’interprète hésite sur un mot. »
  - **La foule :** Lequel ? *(Des têtes se tournent vers Maud.)*
- Si `pv` = tu :
  - **Loisel :** « Rien de clair. » Voilà. Cinq soirs, et rien de clair.
  - **La foule :** On l’a payée pour ça ?
- Si `piece` = prise :
  - *Maud écrit :* La pièce 412 est dans ma manche. Le tampon est encore lisible : A. L.
- Si `piece` = copie :
  - *Maud écrit :* Ma copie est dans ma manche. Mon écriture, contre la sienne.
- Si `piece` = laissee :
  - *Maud écrit :* Il a une clé à la main. Une petite, de tiroir.
- Si `m7` = adouci :
  - *Maud écrit :* De sa poche dépasse une feuille pliée. « Il y a quelqu’un ? »
- **Choix `loisel`** : Il replie la feuille. Il attend.
  - ▸ L’accuser devant tous (`accuse`)
    - **Maud :** A. L. C’est vous. Vous teniez le guichet trois.
    - **Maud :** Colette Oriel avait corrigé un mot. Vous avez tamponné la correction, et la barrière est restée fermée.
    - **Loisel :** Je tamponnais deux cents papiers par jour. *(Il cherche quelqu’un des yeux.)*
    - Si `piece` = prise :
      - **La foule :** Faites voir. Faites passer ! *(La pièce 412 va de main en main, sous les parapluies.)*
    - Si `piece` = copie :
      - **La foule :** C’est votre écriture, ça, pas la sienne.
    - Si `piece` = laissee :
      - **La foule :** Et la preuve, elle est où ?
      - **Loisel :** Il n’y a pas de preuve. *(Il serre la clé dans son poing.)*
  - ▸ Lui parler seul (`seul`)
    - **Maud :** Vous ne l’avez pas brûlée.
    - **Loisel :** Je l’ai lue le lendemain. Le lendemain, vous comprenez ? Ça ne servait plus à rien.
    - Si `piece` = laissee :
      - **Loisel :** Je l’ai laissée au guichet trois. À traiter. *(Il donne la clé à Basile, puis il monte sur une caisse.)*
      - **Loisel :** Écoutez-moi. C’est moi qui l’avais, le bon mot. *(Personne ne crie.)*
    - Sinon :
      - **Loisel :** Demain, je le dirai. Demain.
      - **Maud :** Il est onze heures et demie.
  - ▸ Se taire (`tait`)
    - *Maud écrit :* Il replie la feuille en quatre, puis en huit.
    - **Loisel :** Allez-y, Madame Serein. Qu’on en finisse. *(Il ne regarde pas la pierre du mémorial. On la voit pourtant d’ici.)*
- Sauvegarde, puis scène `s5-pont`.

## Elle s’avance (`s5-pont`)

**Lieu :** pontCrue. **But :** Aller se placer entre elle et le quai. **Durée visée :** 4 à 5 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** aucun. **Lus :** quai5.

### Regarder le feu

- *Maud écrit :* L’eau touche le socle. Il tient, il grésille.

### Se retourner

- Si `quai5` :
  - **La foule :** Laissez-la passer ! Laissez-la écouter !
- Sinon :
  - **La foule :** Revenez ! Elle va vous prendre !

### Se placer devant elle

- Sauvegarde, puis scène `s5-phrase`.

## Je vous… (`s5-phrase`)

**Lieu :** pontCrue. **But :** Traduire, seule, sans carnet. **Durée visée :** 6 à 8 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Indices :** La phrase de l’opening, dix-neuf ans après.

**Drapeaux posés :** voix, fin. **Lus :** fin, m2.

- Elle dit *na su keso* : Trois signes. Les mêmes, dans le même ordre. La ville entière les a déjà vus.
- **La foule :** Qu’est-ce qu’elle dit ? Qu’est-ce qu’elle dit ?
- **La foule :** Prendre ! C’est dans le lexique ! Elle a dit prendre !
- **Choix `voix`** : Maud se tourne vers le quai.
  - ▸ Traduire (`traduit`)
    - **Dernière phrase**, sans carnet : *Na sumu ko kesonpu*. Juste : « Je vous porterai. »
  - ▸ Ne rien dire (`tait`)
    - *Maud écrit :* Je ferme la bouche. J’ouvre le parapluie.
- Le jeu calcule la fin.
- Si `fin` = bac :
  - **La foule :** Porter ? Elle a dit porter ?
  - Si `m2` = juste ou adouci :
    - **Suzanne :** Poussez-vous. Ma fille est en face. *(Elle marche la première. La créature baisse la main jusqu’au quai.)*
  - Sinon :
    - **Suzanne :** Poussez-vous. Dix-neuf ans que je l’éclaire. *(Elle marche la première. La créature baisse la main jusqu’au quai.)*
  - Cinématique C10 : Fin : le bac
- Si `fin` = prend :
  - **Maud :** Il y a dix-neuf ans, on vous a dit autre chose. *(Quatre personnes avancent. Les autres reculent d’un pas.)*
  - Cinématique C11 : Fin : celle qui prend
- Si `fin` = conforme :
  - **Loisel :** La riveraine consent. Signez ici. *(La plume est sèche, cette fois. Il faut appuyer.)*
  - Cinématique C12 : Fin : procès-verbal conforme
- Si `fin` = sans :
  - **La foule :** Je vous… *(Hélène commence. Elle s’arrête.)*
  - **La foule :** Je vous porterai. *(C’est Pons, puis les enfants, puis tout le quai.)*
  - Cinématique C13 : Fin : sans interprète
- Sauvegarde, puis scène `e-pont`.

