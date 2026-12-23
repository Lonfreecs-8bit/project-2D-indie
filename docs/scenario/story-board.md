<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Story-board des 14 cinématiques

Chaque plan suit le format de l’annexe D, dans `donnees/cinematiques.js`, et le jeu lit ce même fichier. Tous les décors sont `provisoire`. Une couche « S10.maud » reprend l’opening.

## C01. L’arrivée sur le pont (21 s)

**C01-S01**, de 0 à 8 s. Un pont vide sous la pluie. Une petite silhouette avance, sac à l’épaule. *fatigue tranquille.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.45 S10.pont                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ travelling lent, zoom 1.5 à 1.3
```

Son : une corde grave ; pluie sur la toile.

**C01-S02**, de 8 à 15 s. Au bout du pont, ce qu’elle prenait pour un rocher respire. *inquiétude.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.70 S10.creature                            │
│ 0.45 S10.pont                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.7 à 1.15
```

Son : silence, puis une note ; souffle.

**C01-S03**, de 15 à 21 s. Maud resserre la main sur le manche, et continue. *métier.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.45 S10.pont                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ fixe, zoom 2.2 à 2.3
```

Son : pas sur la pierre.

## C02. Le contrat, puis le feu vu de la fenêtre (24 s)

**C02-S01**, de 0 à 6 s. Loisel tend le contrat sans la regarder. *politesse froide.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 piece                                   │
│ 0.70 vitre                                   │
│ 0.50 grand:loisel                            │
│ 0.15 bureau                                  │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.05 à 1.15
```

Son : pluie sur la vitre.

**C02-S02**, de 6 à 11 s. La plume attend au-dessus de la feuille. *hésitation.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 feuille                                 │
│ 0.20 S04.main                                │
└──────────────────────────────────────────────┘ fixe, zoom 1.5 à 1.55
```

Son : plume.

**C02-S03**, de 11 à 17 s. La nuit. Le feu du pont clignote dans la fenêtre de l’hôtel. *solitude.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.50 S06.pont                                │
│ 0.80 feuLoin                                 │
│ 0.30 cadreFenetre                            │
└──────────────────────────────────────────────┘ zoom avant, zoom 1 à 1.25
```

Son : piano, deux notes ; gouttière.

**C02-S04**, de 17 à 24 s. Très loin derrière, une lumière lui répond. *curiosité.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.50 S06.pont                                │
│ 0.80 feuLoin                                 │
│ 0.85 reponse                                 │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.6 à 2.1
```

Son : silence.

## C03. Le procès-verbal (20 s)

**C03-S01**, de 0 à 6 s. La phrase sèche sur le papier. *malaise.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 feuille                                 │
│ 0.20 S04.main                                │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.2 à 1.35
```

Son : plume.

**C03-S02**, de 6 à 10 s. Le tampon tombe. *fait accompli.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 feuille                                 │
│ 0.40 tampon                                  │
└──────────────────────────────────────────────┘ fixe, zoom 1.6 à 1.6
```

Son : tampon.

**C03-S03**, de 10 à 20 s. Loisel range la feuille. Derrière lui, sur le pont, la lumière s’est redressée. *solitude.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 piece                                   │
│ 0.70 vitre                                   │
│ 0.69 reponse                                 │
│ 0.50 grand:loisel                            │
│ 0.15 bureau                                  │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.3 à 1.05
```

Son : corde tenue.

## C04. La pièce 412 (21 s)

**C04-S01**, de 0 à 6 s. Un tiroir s’ouvre. Dix-neuf ans de poussière. *attente.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 tiroir                                  │
└──────────────────────────────────────────────┘ zoom avant, zoom 1 à 1.2
```

Son : bois qui frotte.

**C04-S02**, de 6 à 13 s. Une écriture pressée. Un signe, puis une phrase qui s’arrête. *reconnaissance.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 lettre                                  │
└──────────────────────────────────────────────┘ panoramique, zoom 1.6 à 1.6
```

Son : piano, une note.

**C04-S03**, de 13 à 21 s. Le tampon est tombé exactement sur le mot. *colère froide.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 table                                   │
│ 0.50 lettre                                  │
│ 0.49 tamponPose                              │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.7 à 2.2
```

Son : silence ; pluie sur la verrière.

## C05. Elle écoute, revient et traduit (27 s)

**C05-S01**, de 0 à 8 s. La travée s’arrête net. Elle est debout dans le vide, tournée vers l’autre rive. *vertige.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.75 S06.creature                            │
│ 0.45 S06.pont                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.5 à 1.1
```

Son : chœur, très loin ; vent.

**C05-S02**, de 8 à 17 s. Elle se penche au-dessus de l’eau. Elle écoute. *attention.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S08.fond                                │
│ 0.80 lueurIle                                │
│ 0.55 S08.creature                            │
└──────────────────────────────────────────────┘ fixe, zoom 1.35 à 1.45
```

Son : le chœur s’arrête ; une voix d’enfant, sans mots.

**C05-S03**, de 17 à 27 s. Elle revient vers la ville et parle. Mot après mot, en lumière. *révélation.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S03.fond                                │
│ 0.50 S03.creature                            │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.05 à 1.3
```

Son : cordes et chœur ensemble.

## C06. La lueur répond (22 s)

**C06-S01**, de 0 à 8 s. La brume. Une lampe s’allume, là où il ne reste rien. *souffle coupé.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.80 lueurIle                                │
└──────────────────────────────────────────────┘ fixe, zoom 1.3 à 1.35
```

Son : eau.

**C06-S02**, de 8 à 15 s. Deux coups. Un silence. Le même rythme que le feu de Suzanne. *espoir.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.80 lueurIle                                │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.5 à 1.9
```

Son : piano, deux notes.

**C06-S03**, de 15 à 22 s. Maud, toute petite au bord, a baissé son parapluie. Elle est trempée. *pudeur.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.80 lueurIle                                │
│ 0.45 S06.pont                                │
│ 0.45 petite:maud                             │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.6 à 1.1
```

Son : pluie.

## C07. Le message de Colette (26 s)

**C07-S01**, de 0 à 9 s. Une femme de dos, assise, une lampe posée près d’elle. Elle recommence le même signe. *obstination.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.55 herbe                                   │
│ 0.50 dos:colette                             │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.05 à 1.25
```

Son : une corde ; vent dans l’herbe.

**C07-S02**, de 9 à 17 s. La lampe est toujours là. La chaise est vide. *absence.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.55 herbe                                   │
│ 0.50 chaiseVide                              │
└──────────────────────────────────────────────┘ fixe, zoom 1.25 à 1.25
```

Son : silence.

**C07-S03**, de 17 à 26 s. La créature, seule, redit la phrase à la pluie. *fidélité.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S03.fond                                │
│ 0.50 S03.creature                            │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.3 à 1.1
```

Son : pluie.

## C08. Elle parle enfin d’elle-même (20 s)

**C08-S01**, de 0 à 9 s. Elle ne regarde plus l’autre rive. Elle regarde ses mains, sous l’eau, contre les piles. *fatigue.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.60 S10.creature                            │
│ 0.30 S06.pont                                │
└──────────────────────────────────────────────┘ panoramique bas, zoom 1.5 à 1.5
```

Son : corde grave.

**C08-S02**, de 9 à 20 s. Le pont est rompu. Les phrases passent encore, parce qu’elle est là. *compréhension.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.60 S10.creature                            │
│ 0.50 eau                                     │
│ 0.45 S06.pont                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.8 à 1.05
```

Son : chœur ; pierre qui craque.

## C09. L’eau monte, la foule arrive (23 s)

**C09-S01**, de 0 à 7 s. Le fleuve passe par-dessus le quai. *urgence.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S09.fond                                │
│ 0.50 S09.pont                                │
│ 0.20 S09.feu                                 │
└──────────────────────────────────────────────┘ panoramique, zoom 1.3 à 1.2
```

Son : cordes, une pulsation ; fleuve.

**C09-S02**, de 7 à 15 s. Des parapluies, partout. Personne ne parle. *foule.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S02.fond                                │
│ 0.50 S02.pont                                │
│ 0.25 S02.foule                               │
└──────────────────────────────────────────────┘ travelling, zoom 1.4 à 1.3
```

Son : rumeur.

**C09-S03**, de 15 à 23 s. Elle se met en marche. Elle vient vers la ville. *menace, ou promesse.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.50 S10.creature                            │
│ 0.30 S10.pont                                │
└──────────────────────────────────────────────┘ zoom avant, zoom 1 à 1.35
```

Son : pulsation plus forte.

## C10. Fin : le bac (38 s)

**C10-S01**, de 0 à 10 s. Elle traverse. Sur son dos, des parapluies, des valises, une échelle. *soulèvement.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S02.fond                                │
│ 0.50 S02.creature                            │
│ 0.50 portes                                  │
│ 0.45 eau                                     │
└──────────────────────────────────────────────┘ travelling, zoom 1.35 à 1.2
```

Son : cordes et chœur ; eau.

**C10-S02**, de 10 à 20 s. L’île, de près. Une seule fois. Des fenêtres, une corde à linge, des gens debout. *retrouvailles.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.50 ile                                     │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.05 à 1.25
```

Son : le chœur s’arrête.

**C10-S03**, de 20 à 29 s. Une femme de vingt-six ans regarde une botte, dans la main de sa mère. *pudeur.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.40 retrouvailles                           │
└──────────────────────────────────────────────┘ fixe, zoom 1.6 à 1.65
```

Son : pluie qui faiblit.

**C10-S04**, de 29 à 38 s. Derrière eux, le pont tombe. Il n’y a personne dessous. *soulagement.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.45 S06.pont                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.3 à 1.05
```

Son : explosion lointaine.

## C11. Fin : celle qui prend (28 s)

**C11-S01**, de 0 à 10 s. Cinq silhouettes seulement, sur son dos. Maud est la dernière. *courage triste.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S02.fond                                │
│ 0.50 S02.creature                            │
│ 0.50 portesPeu                               │
│ 0.45 eau                                     │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.5 à 1.1
```

Son : une corde.

**C11-S02**, de 10 à 19 s. Sur le quai, la foule la regarde partir. Elle connaît déjà l’histoire qu’elle va raconter. *aveuglement.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S02.fond                                │
│ 0.25 S02.foule                               │
└──────────────────────────────────────────────┘ travelling, zoom 1.4 à 1.4
```

Son : rumeur.

**C11-S03**, de 19 à 28 s. De nouveaux noms, dans la pierre. *ironie.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S07.fond                                │
│ 0.50 S07.stele                               │
│ 0.20 S07.parapluies                          │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.2 à 1.5
```

Son : burin.

## C12. Fin : procès-verbal conforme (27 s)

**C12-S01**, de 0 à 9 s. Elle a compris la phrase de Maud. Elle comprend toutes les phrases. Elle se tourne. *trahison douce.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.60 S10.creature                            │
│ 0.45 S10.pont                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ fixe, zoom 1.2 à 1.15
```

Son : silence.

**C12-S02**, de 9 à 18 s. Le pont, le fleuve, la brume. Rien d’autre. *vide.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.45 S10.pont                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.3 à 1.05
```

Son : explosion lointaine.

**C12-S03**, de 18 à 27 s. Suzanne visse une ampoule neuve. Deux coups. Un silence. *attente.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S09.fond                                │
│ 0.50 S09.pont                                │
│ 0.20 S09.feu                                 │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.2 à 1.4
```

Son : piano, deux notes, pas de troisième.

## C13. Fin : sans interprète (27 s)

**C13-S01**, de 0 à 9 s. Le quai entier parle en même temps. Elle s’est penchée pour les entendre. *joie grave.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S10.fond                                │
│ 0.60 S10.creature                            │
│ 0.25 S02.foule                               │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.05 à 1.2
```

Son : chœur.

**C13-S02**, de 9 à 18 s. Des lampes de poche, des bougies, un réverbère. Tout le monde lui répond. *fête timide.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S06.fond                                │
│ 0.50 S06.pont                                │
│ 0.50 lampes                                  │
│ 0.20 S07.parapluies                          │
└──────────────────────────────────────────────┘ travelling, zoom 1.3 à 1.3
```

Son : piano et cordes.

**C13-S03**, de 18 à 27 s. Maud s’assoit sur sa valise, un peu à l’écart. Personne ne la cherche. Elle sourit. *repos.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S05.fond                                │
│ 0.40 assise                                  │
└──────────────────────────────────────────────┘ zoom avant, zoom 1.3 à 1.6
```

Son : pluie, puis rien.

## C14. L’épilogue, sur le trajet du début (20 s)

**C14-S01**, de 0 à 10 s. Le même trajet, le même pas, dans l’autre sens. *départ.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S05.fond                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ travelling lent, zoom 1.3 à 1.5
```

Son : le thème, au piano seul ; pas.

**C14-S02**, de 10 à 20 s. Elle ferme le parapluie. Il ne pleut plus. *une phrase à soi.*

```text
┌──────────────────────────────────────────────┐
│ 0.90 S05.fond                                │
│ 0.40 S10.maud                                │
└──────────────────────────────────────────────┘ zoom arrière, zoom 1.5 à 1.05
```

Son : dernière note, longue.
