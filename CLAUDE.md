# What It Meant to Say

Jeu narratif 2,5D en pixel art, en français. Maud, interprète, traduit une créature de lumière.
Reprise de session : lire `docs/etat.md`, puis `git log -5`, puis lancer les tests. Direction complète : `docs/direction.md`. Lore, qui fait foi : `docs/lore.md`.

## Règles

- Rayan est absent : aucune question. Choix le plus simple fidèle au lore, noté dans `docs/journal.md`. Blocage : `docs/a-trancher.md` et un remplaçant provisoire.
- **Jamais de push ni de fusion sur `main`** : elle est reliée au jeu en ligne. Commit et push sur la branche de travail après chaque tâche.
- Aucun achat, compte, message, page publiée, service payant ou clé. Aucun secret ni information personnelle dans le dépôt.
- Un test non lancé s'écrit « non vérifié ». Une simulation n'est pas un joueur.
- Scénario, charte et ressenti : proposer et continuer. C'est Rayan qui valide.
- Lui parler en français simple, phrases courtes.

## Commandes

```sh
python3 -m http.server      # puis http://localhost:8000
npm test                    # règles, données, sauvegarde
npm run robot               # joue dans Chromium (Playwright de la machine, jamais dans le jeu)
```

## Code

- JavaScript natif, Canvas 2D, modules ES. Aucune dépendance, aucune construction. Le plus petit changement complet.
- Logique pure et testée à part de l'affichage. Commentaires en français : pourquoi, pas quoi.
- Dialogues, scènes, cinématiques et messages sont des données, pas du code.
- Fichier ajouté au jeu : l'ajouter à `FILES` dans `sw.js` et augmenter la version du cache (un test le vérifie).
- L'orange appartient à la créature, aux feux du pont et à leurs reflets. Polices : VT323 et Caveat seulement.
- Les énigmes du prototype sont validées par de vrais joueurs : ne pas les changer.
- Secret avant le soir 2 : ni « porter », ni Kesoku, ni l'île, ni survivant.
- Pièges : Safari brouille les bordures d'image non agrandies ; le son exige un geste ; un élément invisible peut bloquer le toucher ; un dialogue doit rendre le focus.

## Où lire la suite

| Fichier | Contenu |
|---|---|
| `docs/etat.md` | Où on en est, prochaine tâche exacte |
| `docs/journal.md` | Décisions, raisons, retour en arrière |
| `docs/a-trancher.md` | Ce qui attend Rayan |
| `docs/rapport.md` | Le résumé pour son retour |
| `docs/scenario/` | Un fichier par soir, choix, homalo, story-board, inventaire |
| `docs/da/` | Charte et inspirations |
| `docs/gemini/` | Prompts d'images, par soir |
| `README.md` | Structure du code |
