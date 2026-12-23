# Journal des décisions

| Date | Décision | Raison | Revenir en arrière |
|---|---|---|---|
| 2026-12-23 | Branche `claude/adoring-franklin-pbwoy1` au lieu de `socle` | Nom imposé par la session | Renommer la branche |
| 2026-12-23 | Le scénario est écrit en données (`donnees/`), et `docs/scenario/` est fabriqué par `tools/scenario.mjs` | Une seule source : le document et le jeu ne peuvent pas se contredire | Copier les .md et les modifier à la main |
| 2026-12-23 | Le prototype est coupé en trois audiences : l'aveu au soir 1, le pilier puis la correction au soir 2 | Le lore place la correction au soir 2. Les énigmes et leurs réponses sont inchangées | Remettre `{ audience: 'relire' }` au soir 1 |
| 2026-12-23 | Le tampon cache le mot juste sur la pièce 412 | Le joueur corrige lui-même. La gravure et la créature restent les seules à trancher | Écrire le mot dans `donnees/papiers.js` |
| 2026-12-23 | La pièce 412 prise ne sert de preuve que si Maud accuse Loisel | Sinon la fin « Le bac » était acquise dès le soir 2, et le soir 4 ne comptait plus | `preuve()` dans `recit.js` |
| 2026-12-23 | Paul ne vient que si son message est adouci | Le lore dit que traduire juste n'est pas toujours récompensé | `VIENT` dans `recit.js` |
| 2026-12-23 | Noms ajoutés : Octave Pons (le créancier, aussi graveur), Étienne Roux | Le lore ne les nommait pas | `donnees/` |
| 2026-12-23 | 28 mots de homalo au lieu d'une quarantaine | Chaque mot du jeu sert à une phrase | Ajouter à `langue.js` |
| 2026-12-23 | Relecture par deux agents, un seul tour, presque tout appliqué | Refusés : couper la réplique « tasse propre » ailleurs, faire revenir le veilleur après deux tiroirs (seule une mauvaise liasse le fait venir), titre de Pons au soir 5 | Rapports résumés ici seulement |
| 2026-12-23 | L'icône ne change pas | Son visage orange se reconnaît mieux en petit que deux lettres | Point 11 de `a-trancher.md` |
| 2026-12-23 | Les minutes écrites dans les scènes sont des durées visées, pas mesurées | Par calcul, environ 45 minutes au plus court pour qui lit tout ; le robot, qui ne lit pas, finit en 13 minutes | Remplacer par des temps de vrais joueurs |
| 2026-12-23 | Les personnages et décors neufs sont faits par code, avec `provisoire: true` dans les données | Demandé par la direction | Dessins de Rayan, prompts dans `docs/gemini/` |
| 2026-12-23 | Aucun pont entier à l'écran après la crue | Une cinématique montrait le pont intact alors que le texte le disait rompu | `donnees/cinematiques.js` |
| 2026-12-23 | Le français reste la seule langue proposée | La version anglaise attend l'accord de Rayan. Les 778 textes sont listés dans `textes/modele.json` | `LANGUES` dans `textes.js` |
| 2026-12-23 | `main.js` du prototype devient `pont.js` | Le code validé reste presque intact, un nouvel orchestre l'appelle | `git mv` |
| 2026-12-23 | Les points de `a-trancher.md` sont tranchés par délégation de Rayan, sauf jouer et mettre en ligne | Il l'a demandé. La mise en ligne touche le jeu public : elle attend un oui clair | Rouvrir le point dans `a-trancher.md` |
| 2026-12-23 | Un prototype déjà fini reprend à l'aveu, avec « prendre » | Sinon « porter » était connu dès le soir 1 | `ouvrir` dans `recit.js` |
| 2026-12-23 | Les prompts d'images ont une page à boutons « Copier » | Le Markdown se lit mal sur iPad | `tools/gemini.mjs`, à relancer après chaque changement du `.md` |
| 2026-12-23 | Première image de la place refusée : Maud y est trois fois plus haute que la porte. Gardée pour un fond lointain | Les prompts ne donnaient pas d'échelle, elle est ajoutée aux cinq décors | `docs/gemini/recues/s1-place.jpg` |
| 2026-12-23 | Place de la mairie : premier décor de Rayan dans le jeu. Porte et affiche déplacées pour coller au dessin | Deuxième version, échelle juste | `docs/gemini/recues/s1-place-2.jpg` |
| 2026-12-23 | Décors plus riches : lumière, matière, profondeur, ancrage, brume. La règle « rien à l'intérieur des silhouettes » disparaît | Demandé par Rayan après la place de la mairie. L'introduction a déjà cette richesse | `docs/da/charte.md`, `docs/gemini/soir-1.md` |
| 2026-12-23 | Les décors gardent leurs propres couleurs (96 au plus) | La palette du jeu rendait bleue la lumière chaude des fenêtres | Sans `--riche` dans `tools/ramener.py` |
| 2026-12-23 | Bureau du maire dessiné par Rayan, installé. Les cadres montrent trois vues de la ville, plus six maires | Le texte suit l'image. L'indice reste : la ville existait avant le pont | `p-bureau` dans `donnees/prologue.js` |
| 2026-12-23 | Chambre, loge, quai, Loisel, Suzanne et Basile dessinés par Rayan, installés. La loge gagne deux portes, copiées de celle du quai ; la règle de crue est rallongée | La loge dessinée n'avait pas de porte, et le jeu en demande deux. Le texte dit que la crue dépasse la tête de Maud | `tools/soir1.py` |
| 2026-12-23 | Les personnages dessinés respirent, bougent la main quand ils parlent et détournent parfois la tête | Les quatre cases de la planche servaient à ça | `figure` dans `decors.js` |
| 2026-12-23 | Mise en ligne de la nouvelle version à la place du prototype, avec le oui de Rayan | Demandé dans la conversation | `git revert` ou revenir à `22be8d4` |
| 2026-12-23 | Prompts du soir 2 : dix images. Le sol prend le quart du bas ; la référence de richesse devient le quai de Rayan | Les meubles du soir 1 tombaient trop bas, il fallait prolonger le sol. Son quai montre mieux le style voulu | `docs/gemini/soir-2.md` |
