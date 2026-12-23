# État

Branche : `claude/adoring-franklin-pbwoy1` (nom imposé par la session, à la place de `socle`). En ligne depuis le 23 décembre 2026, avec le oui de Rayan : `c563aaf` sur `main`. Retour en arrière : `22be8d4`. Chaque nouvelle mise en ligne demande un nouveau oui.

- **Fini :** lots A, B et C. Lot D : le prologue et le soir 1 se jouent en entier, avec les décors et les personnages dessinés par Rayan. Les soirs 2 à 5 et les quatre fins se jouent aussi, avec des décors encore provisoires.
- **En attente de Rayan :** son essai du soir 1, et les images de `docs/gemini/soir-2.html`, une par une. Les autres choix sont tranchés.
- **Images du soir 1 :** les huit sont installées (place, bureau, chambre, loge, quai, Loisel, Suzanne, Basile).
- **Prochaine tâche exacte :** installer les images du soir 2 dès qu'elles arrivent. À coder avec elles : la marche du veilleur, Maud baissée dans une cachette, le couloir répété en miroir, les cachettes devant Maud, le tiroir et la lettre dans la cinématique C04.
- **Ensuite :** quand une image arrive, la passer dans `tools/ramener.py` (retouches : voir `tools/soir1.py`), puis la charger dans `decors.js`. La place montre comment faire (`dessin` dans `decors.js`, `FONDS` dans `monde.js`, `FILES` dans `sw.js`).
- **Commandes :** `npm test`, `npm run robot`, `python3 -m http.server`.
- **Derniers essais :** voir `docs/rapport.md`.
