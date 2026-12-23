# État

Branche : `claude/adoring-franklin-pbwoy1` (nom imposé par la session, à la place de `socle`). Rien n'a été poussé sur `main`.

- **Fini :** lots A, B et C. Lot D : le prologue et le soir 1 se jouent en entier, avec les décors et les personnages dessinés par Rayan. Les soirs 2 à 5 et les quatre fins se jouent aussi, avec des décors encore provisoires.
- **En attente de Rayan :** son oui pour la mise en ligne, son essai du soir 1. Les autres choix sont tranchés.
- **Images du soir 1 :** les huit sont installées (place, bureau, chambre, loge, quai, Loisel, Suzanne, Basile).
- **Prochaine tâche exacte :** écrire `docs/gemini/soir-2.md` sur le modèle du soir 1 (place du mémorial, registre, verrière, veilleur, Maud baissée, pièce 412).
- **Ensuite :** quand une image arrive, la passer dans `tools/ramener.py` (retouches : voir `tools/soir1.py`), puis la charger dans `decors.js`. La place montre comment faire (`dessin` dans `decors.js`, `FONDS` dans `monde.js`, `FILES` dans `sw.js`).
- **Commandes :** `npm test`, `npm run robot`, `python3 -m http.server`.
- **Derniers essais :** voir `docs/rapport.md`.
