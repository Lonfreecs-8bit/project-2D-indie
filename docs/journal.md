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
| 2026-12-23 | Relecture par deux agents, un seul tour, 28 points appliqués sur 31 | Refusés : couper la réplique « tasse propre » ailleurs, faire revenir le veilleur après deux tiroirs (seule une mauvaise liasse le fait venir), titre de Pons au soir 5 | Rapports résumés ici seulement |
