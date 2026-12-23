<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Épilogue

## Le même trajet (`e-pont`)

**Lieu :** epilogue. **But :** Marcher jusqu’à la place. **Durée visée :** 2 à 3 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** aucun. **Lus :** fin, m5.

### Regarder le feu

- Si `fin` = bac :
  - *Maud écrit :* Il n’y a plus de pont, plus de feu. On a gardé le socle. Des gens s’y assoient pour attendre.
- Si `fin` = prend :
  - *Maud écrit :* De l’île, on voyait très bien le feu. On ne savait pas s’ils nous voyaient.
- Si `fin` = conforme :
  - **Suzanne :** Deux coups. Un silence. *(Elle regarde le fleuve. Rien.)*
  - **Suzanne :** Je vais remettre une soixante.
- Si `fin` = sans :
  - *Maud écrit :* Quelqu’un a accroché une lampe de poche à côté du feu. En dessous, au crayon : « Servez-vous. »

### Parler à Basile
Visible si `fin` = bac ou conforme ou sans.

- Si `m5` = juste :
  - **Basile :** La troisième, puis les autres. Personne n’était dessous.
  - **Basile :** Il me doit une maquette.
- Sinon :
  - **Basile :** On a eu de la chance. Je n’aime pas ce mot.

### Continuer

- Sauvegarde, puis scène `e-place`.

## La pierre (`e-place`)

**Lieu :** memorial, jour. **But :** Partir. **Durée visée :** 3 à 5 min. **Sauvegarde :** à l’entrée et à chaque drapeau.

**Drapeaux posés :** aucun. **Lus :** fin, m8.

### Lire les noms

- Si `fin` = bac :
  - **Pons :** Vingt-neuf noms à reboucher. Les douze autres, ils ont leur tombe là-bas. *(Il rebouche un prénom, du bout du pouce.)*
- Si `fin` = prend :
  - *Maud écrit :* Je suis revenue, une heure. Soixante-neuf noms. Le mien est bien écrit, au moins.
- Si `fin` = conforme :
  - *Maud écrit :* Soixante-quatre noms. La gerbe est neuve. Le reçu est encore dedans.
- Si `fin` = sans :
  - **Un enfant :** Penche, penche, la Kesoku…
  - **Un enfant :** On a changé la fin. Personne ne nous a grondés.

### Parler à Loisel
Visible si `fin` = bac ou conforme ou sans.

- Si `fin` = conforme :
  - **Loisel :** Votre prime. Sans incident. *(L’enveloppe est épaisse.)*
- Sinon :
  - **Loisel :** Je n’ai plus de bureau. Je tamponne les tickets du bac. *(Il montre un tampon neuf. « Reçu. »)*

### Prendre la valise

- Si `m8` = juste :
  - **Maud :** Je parle. *(Il n’y a personne. Elle le dit quand même.)*
- Sinon :
  - *Maud écrit :* Je cherche une phrase à moi. J’en ai plusieurs, toutes un peu arrangées.
- Cinématique C14 : L’épilogue, sur le trajet du début
- Générique. Le titre change si la phrase a été bien traduite.

