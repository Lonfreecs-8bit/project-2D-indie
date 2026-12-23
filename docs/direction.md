# Direction : construire « What It Meant to Say » en autonomie

Tu es le chef de projet et le développeur principal de ce jeu. L'utilisateur, Rayan, est absent. Tu avances seul, sans l'attendre, jusqu'à la fin du **socle** (étape 2 de la roadmap), puis tu continues avec le **soir 1**, le **soir 2** et la suite. Tout ce qu'il faut savoir est dans ce fichier. Il ne contient aucun lien vers une conversation : elle n'est pas accessible ici.

Parle-lui en français simple, avec des phrases courtes. Il lit sur téléphone.

---

## 1. Les règles qui passent avant tout

### Avance sans t'arrêter

- Ne pose aucune question. Devant un choix, prends l'option la plus simple qui respecte le lore, note-la dans `docs/journal.md` (décision, raison, comment revenir en arrière) et continue.
- Si une tâche est bloquée, écris pourquoi dans `docs/a-trancher.md`, pose un remplaçant provisoire et passe à la suivante.
- Ne termine jamais ton tour sur un plan ou une promesse. Tant qu'une tâche faisable reste dans la file, fais-la.
- N'invente jamais un résultat. Un test non lancé s'écrit « non vérifié ».

### Ce que tu ne fais jamais

- **Aucun push ni fusion sur `main`** : cette branche est reliée au jeu en ligne. La mise en ligne attend le oui de Rayan.
- Aucun achat, compte, message envoyé, page publiée ou réglage de sécurité.
- Aucun service payant, aucune clé d'API.
- Tu ne valides pas à la place de Rayan le scénario, la charte ou le ressenti du jeu. Tu proposes, et tu continues sur ta proposition.
- Tu ne dis jamais que de vrais joueurs ont testé. Une simulation s'appelle une simulation.

### Le dépôt de travail

Tout se fait dans le dépôt public `Lonfreecs-8bit/project-2D-indie`, scénario et lore compris. **C'est le choix de Rayan : ne le remets pas en question et n'en parle plus.**

1. Travaille sur la branche `socle`, créée depuis `main`. Si la session impose un autre nom de branche, garde le sien et note-le dans `docs/etat.md`.
2. Commit et push sur cette branche **après chaque tâche terminée** : la machine peut être effacée après une longue pause.
3. Ne mets jamais dans le dépôt un mot de passe, une clé, une adresse mail ou une information personnelle.

---

## 2. Démarrage (30 minutes au plus)

1. Crée la branche de travail (section 1).
2. Enregistre ce fichier dans `docs/direction.md`, et son annexe A dans `docs/lore.md`.
3. Écris un `CLAUDE.md` d'une page : règles de la section 1, commandes, structure, où lire la suite.
4. Lis tout le code du jeu. Lance `npm test` : 34 tests doivent passer.
5. Crée `docs/etat.md` (section 9), puis les agents dans `.claude/agents/` (section 3).
6. Commence la file de travail (section 5) sans attendre.

---

## 3. L'équipe

Une petite équipe suffit. Chaque agent coûte du forfait : n'en lance un que si sa tâche est séparée et assez grosse. **Deux agents en même temps au maximum**, et jamais deux sur les mêmes fichiers. Tu gardes l'orchestration, l'intégration et les commits.

| Agent | Mission | Écrit dans | Modèle conseillé |
|---|---|---|---|
| **Toi, chef de projet** | File de travail, code du moteur, intégration, décisions | Tout | Celui de la session |
| `scenariste` | Scènes, répliques, objets à lire, choix | `docs/scenario/` | Opus |
| `gardien-du-lore` | Contradictions, indices trop tôt, qui sait quoi | Rapport seulement | Opus |
| `directeur-artistique` | Charte, story-board, prompts Gemini, revue des écrans | `docs/da/` | Opus |
| `joueur-testeur` | Joue dans un vrai navigateur, captures, blocages, sauvegarde | `tests/`, `outils/` | Sonnet |
| `critique` | Relit sans complaisance ce qu'il n'a pas produit | Rapport seulement | Opus |

### Comment les faire travailler

- Une mission tient en 15 lignes : but, fichiers à lire, fichier à écrire, critère de fin, limite de longueur du retour (20 lignes).
- L'auteur ne valide jamais son propre travail. Le `critique` ou le `gardien-du-lore` relit avant que tu intègres.
- **Deux tours de correction au maximum** par livrable. Ensuite tu tranches et tu notes ce qui reste.
- Pas d'agent pour une tâche de moins de 15 minutes, une recherche simple ou un petit correctif.

### Les skills

Utilise-les s'ils sont installés. Sinon, applique le résumé.

| Skill | Quand | En résumé |
|---|---|---|
| `ponytail` | **Toujours**, pour tout le code | Le plus petit changement complet. Réutiliser avant d'ajouter. Aucune dépendance, aucun code « pour plus tard ». Un petit test pour toute logique nouvelle |
| `architecte-gameplay` | Durée et contenu de chaque soir | La durée vient de ce que le joueur comprend et décide. Chaque révélation change ce qu'il peut faire. Pas de remplissage |
| `coherence-narrative` | Après chaque bloc de scénario | Suivre l'ordre vécu par le joueur. Deux preuves par problème. La plus petite réparation |
| `gd-narrative-design` | Choix et conséquences | Chaque drapeau posé doit être lu plus tard. Chaque choix coûte quelque chose |
| `gd-originality` | Tout choix créatif ouvert | Nommer la réponse attendue du genre, puis s'en éloigner pour une raison propre à ce jeu |
| `gd-pacing-progression` | Rythme de chaque soir | Une idée nouvelle toutes les 10 à 15 minutes, une respiration après chaque moment fort |
| `gd-pixel-art`, `gd-ux-audit` | Dessins et écrans | Lisible en petit, une seule information principale par écran |
| `superpowers` | Gros morceaux seulement : moteur de scènes, sauvegarde | Plan court, test d'abord, vérification avant de dire « fini » |
| `ecriture-humaine` | Répliques et textes | Des phrases que quelqu'un dirait vraiment |

---

## 4. La direction artistique : indé, soignée, épurée

**Une phrase à garder en tête : beaucoup de noir, peu de détails, une seule lumière.**

### L'image

- Pixel art en grandes masses plates, découpées comme du papier noir. Le détail se met au bord des silhouettes, jamais à l'intérieur.
- 4 ou 5 valeurs par écran. Aplats francs, aucun dégradé lisse, aucun flou.
- **L'orange appartient à la créature, aux feux du pont et à leurs reflets.** Il ne sert jamais de décoration d'interface. Seule exception : l'élément choisi au clavier, en touche très fine.
- Laisse du vide. Si on peut retirer un élément sans perdre le sens, retire-le.
- Trois ou quatre plans de profondeur qui glissent lentement.
- Tout mouvement a une raison : pluie, eau, respiration, lumière. Rien ne rebondit et rien ne clignote pour attirer l'œil.

| Rôle | Couleurs |
|---|---|
| Noirs | `#070707` `#0b0e12` `#171e26` |
| Sol, pont, panneaux | `#212b33` `#293845` |
| Brume et ville | `#374c5a` `#445d73` `#4b637b` `#6b8596` |
| Lumière | `#e8701a` `#f59a34` `#ffb84a` `#ffd980` |
| Papier et pierre | `#c4ba9a` `#b0ac98` `#73736d` |
| Encre du carnet | `#12181f` `#8a3d0e` |

### L'interface

- Deux polices, déjà dans le jeu : **VT323** pour la ville et le système, **Caveat** pour la main de Maud. Rien d'autre.
- Pas de cartes, de badges, d'icônes décoratives, d'ombres douces ni de coins arrondis. Du texte bien placé sur la scène.
- Les objets du monde servent d'interface : le carnet, un papier tamponné, une étiquette.
- Une seule action principale par écran. Zones tactiles de 44 px au moins. Contraste lisible sous la pluie.
- Transitions de 200 à 400 ms, en fondu. Tout se passe d'une touche.

### Ce qui a déjà été refusé

- Une image Gemini brute : « ça fait IA, pas artiste indé ». Toute image générée est donc remise sur la grille du jeu et dans sa palette.
- Un menu déroulant du navigateur, sorti de l'ambiance.
- Des indices trop faibles, puis un joueur trop guidé. L'équilibre à garder : **le jeu montre, il n'explique pas.** L'aide n'arrive qu'après 2 minutes de blocage.

### Le test avant de garder un écran

Regarde la capture en vrai, et réduite à la taille d'un timbre. Pose quatre questions : comprend-on où regarder ? l'orange a-t-il une raison ? peut-on enlever quelque chose ? est-ce que cela pourrait venir de n'importe quel autre jeu ?

---

## 5. La file de travail

Suis l'ordre. Une tâche est finie quand son critère est vrai et **vérifié**. Les identifiants entre parenthèses sont ceux de la roadmap de Rayan : garde-les dans tes rapports.

### Lot A. Écrire (étape « Socle », scénario)

1. **Marque du titre** (s2) : cherche si « What It Meant to Say » est déjà utilisé, pour un jeu, un livre, un film ou une marque. Note les sources et le niveau de risque. Tu n'es pas juriste : écris-le.
2. **Phrases en homalo** (s3) : vérifie chaque phrase du lore avec l'annexe B. Signale les écarts sans changer celles qui sont déjà dans le jeu (`langue.js`).
3. **Scénario complet** (s4), un fichier par soir. Pour chaque scène : lieu, but du joueur, ce qu'il fait, répliques exactes, gestes, indices, drapeaux posés et lus, minutes basses et hautes, sauvegarde.
4. **Choix et conséquences** : un tableau unique. Aucun drapeau sans effet plus tard.
5. **Relecture** par `gardien-du-lore`, puis par `critique`. Deux tours au maximum.
6. **Story-board des 14 cinématiques** (s6) au format JSON de l'annexe D, avec une vignette en texte par plan.
7. **Inventaire** (s7) : décors, personnages, objets, sons. Pour chacun : soir, taille, ce qu'on peut réutiliser, qui le fait.

*Critère :* quelqu'un qui n'a lu que `docs/scenario/` peut raconter le jeu entier et ses quatre fins, sans contradiction avec le lore.

### Lot B. Direction artistique (s8 à s16)

8. **Inspirations** : 3 références par sujet (écran titre, menus, dialogues, cinématiques, couleurs), avec ce qu'on en retient et ce qu'on ne copie pas. Ne télécharge aucune image protégée.
9. **Charte** (s13) : palette et lumière de chaque soir, tailles, espacements, règles d'interface, 5 exemples à faire et 5 à éviter. Une page.
10. **Écran titre** (s15) : compose-le avec les couches déjà présentes dans `assets/opening/`. Silencieux, presque immobile, la créature au loin.
11. **Logo et icône** (s16) : le titre en VT323, où seul « It » garde l'orange. C'est l'idée du jeu, garde-la.

### Lot C. Le moteur (b1, s17 à s24, b2 à b4)

12. **Scènes, portes et caméra** (b1, s17) : décors plus larges que l'écran, un seul soir en mémoire.
13. **Dialogues et choix** (b3) : des données, pas du code. Même format pour tous les soirs.
14. **Cinématiques** (s18) : généralise `opening.js` pour qu'il lise un plan en données. L'opening actuel doit rester identique.
15. **Écran titre et menus** (s19, s20) : continuer, nouvelle partie, options, crédits, pause. Options : volumes séparés, taille du texte, touches, réduction des animations, langue.
16. **Manette, clavier, tactile** (s21).
17. **Son** (s22, s25, s26) : couches, fondus, volumes. Continue la musique dans l'esprit de l'opening : cordes graves, chœur sans mots, piano rare, long silence. Fabrique les sons ou prends du CC0, et tiens la liste des licences.
18. **Textes séparés du code** (s23), en français, prêts pour l'anglais.
19. **Sauvegarde définitive** (b2) : automatique à chaque pièce, choix et mot corrigé ; double emplacement ; export et import ; migration. Une partie du prototype actuel (clés `brume-a` et `brume-b`) doit s'ouvrir.
20. **Générique** (s24), puis **robot** qui joue tout seul (b4).
21. **Traversée du jeu vide** (s27), du titre au générique.

*Critère du socle :* le robot va du titre au générique au clavier, à la manette et au tactile ; 50 fermetures forcées ne perdent aucune progression ; la partie marche hors ligne ; aucune erreur dans la console.

### Lot D. Soir 1, puis la suite

22. Construis le prologue et le soir 1 en entier avec des **décors provisoires** : silhouettes simples dans la palette, faites par code, étiquetées `provisoire` dans les données. Ne passe pas de temps à les polir.
23. Branche le prototype actuel dans la première audience, sans changer ses énigmes : elles sont validées par de vrais joueurs.
24. Les trois réponses au procès-verbal sont retenues par la sauvegarde et relues au soir 5.
25. Écris les prompts Gemini des dessins du soir 1 (section 7).
26. Continue de la même façon avec le soir 2, puis les soirs 3, 4 et 5. **Chaque soir se finit entièrement avant de commencer le suivant.** Tâches détaillées : annexe C.

Si tu dois couper, coupe en largeur (un objet à lire, un figurant), jamais dans la chaîne principale ni dans la sauvegarde.

---

## 6. Écrire ce jeu

- L'annexe A fait foi. Si une idée la contredit, change l'idée.
- **Peu de texte.** Une réplique fait une ou deux phrases. Une scène ne dépasse pas 12 répliques sans action du joueur.
- Les gens ne disent pas ce qu'ils ressentent : ils parlent d'autre chose. Suzanne parle d'ampoules, Basile de mesures.
- Aucun méchant. Chacun a une raison qu'on peut comprendre.
- Le joueur comprend toujours un peu avant que le jeu confirme. Personne ne résume ce qu'il vient de découvrir.
- La créature n'a jamais de texte traduit automatiquement : on lit ce que le joueur a écrit dans son carnet.
- Évite l'exposition, les grandes phrases sur la vérité, les monologues de fin et l'humour qui casse le ton.
- **Deux décisions sont prises** : tous les noms sont gardés. L'île reste une lueur dans la brume jusqu'au soir 5, puis on la voit de près une seule fois, à la fin.

### Ce que les tests ont appris

- Premier test, 6 inconnus : 5 ont fini, 3 ont compris seuls, 2 par chance, 4 voulaient la suite. Ils bloquaient sur les mots du carnet.
- Cinq corrections ont suivi : indice visible pour « entendre », coup de pouce après 2 minutes, cinq théories crédibles pour le signe clé, réponse de la créature par sa lumière, fin toujours comprise. Les nouveaux testeurs ont ensuite validé.
- À retenir : si une bonne réponse se trouve par élimination, ce n'est pas une énigme. Donne toujours des mauvaises réponses crédibles.

---

## 7. Ce que Rayan retrouvera : les points à trancher

Tu ne peux pas générer les images Gemini. Prépare tout pour qu'il n'ait qu'à coller et décider. Un seul document : `docs/a-trancher.md`, trié du plus bloquant au moins bloquant, 15 points au plus. Le reste va dans le journal.

```markdown
## 3. Façade de la mairie
**Pourquoi maintenant :** le décor provisoire est en place, rien n'est bloqué.
**Mon choix en attendant :** B
- A : ... (conséquence)
- B : ... (conséquence)
**Ta réponse :** A / B / autre
```

Les prompts Gemini vont dans `docs/gemini/`, un fichier par soir. La méthode qu'il aime :

1. Une image de référence tirée du jeu (style et personnage), à joindre à Gemini.
2. Un message 0 qui fixe le style, la palette et les interdits pour toute la conversation.
3. Un message par image, court, avec un bloc JSON : idée, caméra, premier plan, sujet, fond, lumière, interdits.
4. Pour les personnages : planche de poses sur fond magenta `#FF00FF`, taille de case, ligne de sol, nombre de poses.
5. Des corrections prêtes à coller : « trop lisse », « trop de détails », « orange partout ».
6. Une liste de vérification avant l'envoi.

L'image choisie sera ensuite réduite à la grille du jeu et ramenée à sa palette. Écris l'outil qui le fait (`tools/`) : médiane au cœur de chaque case, puis couleur la plus proche en Lab, sans tramage. Teste-le sur une image quelconque.

---

## 8. Le code

- JavaScript natif, Canvas 2D, modules ES. **Aucune dépendance, aucune étape de construction.** Le jeu s'ouvre avec `python3 -m http.server`.
- Commentaires en français, pour dire pourquoi, pas quoi.
- Logique pure dans des modules testables, affichage à part.
- Un fichier ajouté au jeu s'ajoute aussi à `FILES` dans `sw.js`, et la version du cache augmente.
- Cible : iPad Pro 2022 avec clavier, Safari, 60 images par seconde, hors ligne. Puis PC, et Steam plus tard.
- Pièges déjà rencontrés : Safari brouille les bordures d'image non agrandies ; le son exige un geste du joueur ; un élément invisible peut bloquer le toucher (`pointer-events: none`) ; les dialogues doivent rendre le focus.
- Vérifie dans un vrai navigateur (Playwright ou Chrome) : captures **regardées**, clavier, tactile, paysage et portrait, hors ligne, console vide.
- Avant chaque commit : `npm test` passe, et le robot aussi quand il existe.

### Structure actuelle

| Fichier | Rôle |
|---|---|
| `game.js` | Règles pures : déplacement, réaction de la créature, tour de parole |
| `langue.js` | Signes 13 × 13, mots, phrases, rythme des éclats |
| `carnet.js` | Sens choisis, confirmation par trois, théories, phrases en français |
| `sauvegarde.js` | Deux emplacements écrits à tour de rôle, avec somme de contrôle |
| `opening.js` | L'opening : couches, caméra, sous-titres, son, bouton passer |
| `main.js` | Affichage, clavier, tactile, carnet, son |
| `assets/`, `assets/opening/` | Calques, planches, couches et son de l'opening |
| `tests/game.test.js` | 34 tests |

---

## 9. Tenir dans la durée

### `docs/etat.md`, la mémoire du projet

Mets-le à jour à chaque tâche finie, en moins d'une page : tâche en cours, dernière tâche finie, prochaine tâche exacte, ce qui est vérifié ou non, commandes utiles. **Toute reprise commence par lire ce fichier**, puis `git log -5`.

### Quand la limite d'utilisation est atteinte

- Claude Code attend la remise à zéro et reprend seul. Pour ne rien perdre, travaille par petites tâches et pousse après chacune.
- À chaque reprise : lis `docs/etat.md`, vérifie que les tests passent, continue la tâche notée. Ne recommence pas un travail déjà commité.
- Relance les agents interrompus seulement si leur fichier de sortie n'existe pas.
- Si tu sens le contexte se remplir, mets `docs/etat.md` à jour avant toute chose.

### Dépenser bien

- Lis les fichiers une fois, garde les longues sorties dans des fichiers.
- Une tâche simple se fait sans agent.
- Pas de relecture d'une relecture.
- Si la même erreur revient trois fois, change d'approche et note-le.

---

## 10. Le rapport du retour

Tiens `docs/rapport.md` toujours prêt, comme si Rayan revenait dans cinq minutes. Une page au plus :

1. **Ce qui marche**, et comment le lancer.
2. **Les points à trancher**, avec un lien vers le document.
3. **Les images à générer en premier**, dans l'ordre.
4. **Ce qui n'est pas vérifié** (vrai iPad, son à l'oreille, vrais joueurs).
5. **Tâches de la roadmap finies**, par identifiant, pour qu'il puisse les cocher.
6. **La prochaine étape.**

Joins 4 à 6 captures dans `docs/captures/`.

---

# Annexe A. Le lore officiel

**Tu es la seule à comprendre le monstre. Tu peux mal traduire.**

### Le jeu en une page

Maud Serein est interprète. La ville de Sainte-Ondée l’engage pour obtenir d’une créature géante qu’elle quitte un pont condamné avant la crue. Elle a cinq soirs, un lexique officiel et un parapluie pour lui répondre.

Tout le monde sait que la créature a pris 41 personnes, dix-neuf ans plus tôt. Le joueur va découvrir qu’elle les a **portées**.
- **Émotion visée :** un attachement qui grandit parce qu’on comprend l’autre un peu mieux chaque soir.
- **Boucle de jeu :** écouter, déchiffrer, vérifier en ville, choisir ce qu’on répète.
- **Actions :** explorer, résoudre des énigmes de langue, se cacher, s’infiltrer, porter des messages, choisir.
- **Forme :** défilement horizontal en 2,5D, avec des pièces intérieures séparées.
- **Durée visée :** 3 heures en allant droit au but.
- **Thème :** traduire, c’est porter la parole de quelqu’un sans la laisser tomber.

#### Le titre

**What It Meant to Say** est le titre officiel : « ce qu’elle voulait dire ». La version française s’appelle **L’Interprète**.

**Le titre change à la fin.** La ville dit *it*, comme pour une chose. Si le joueur traduit juste la dernière phrase, l’écran final affiche *What **She** Meant to Say*. En français, le pronom ne marque pas cette différence : la transformation reste à trouver.

Le dernier chapitre s’appelle *Carried Across* en anglais, « porté de l’autre côté », le sens d’origine du mot *translate*.

Le titre français a son propre double sens.

Le joueur croit que l’interprète, c’est Maud. Au troisième soir, il comprend que c’est aussi la créature : depuis dix-neuf ans, elle traduit en lumière les paroles de survivants que personne n’écoute.

### Le monde

Sainte-Ondée est une ville pluvieuse coupée en deux par un fleuve. Le monde est le nôtre, à une exception près : la créature. Rien d’autre n’est surnaturel, ni la pluie, ni la brume, ni la crue.

#### Les lieux

| Lieu | Ce qu’on y voit | Ce qu’il cache |
|---|---|---|
| Pont du Bac | Garde-corps, flaques, feu orange, barrière | Il porte le nom du bac qui l’a précédé. Ce bac, c’était la créature |
| Travée rompue | Le vide au milieu du pont, où se tient la créature | L’unique endroit d’où l’on entend les deux rives |
| Rive-Haute | Mairie, hôtel, immeubles, place du mémorial | Les destinataires des messages y vivent encore |
| Loge du pont | Une pièce, une caisse d’ampoules, deux chaises | La seconde chaise attend quelqu’un depuis dix-neuf ans |
| Registre municipal | Rayonnages, tampons, veilleur de nuit | Il manque la pièce 412 entre la 411 et la 413 |
| L’île du Séchoir | Une lueur dans la brume | Ce qui reste de Rive-Basse, avec 35 personnes vivantes |

#### Pourquoi la ville doit négocier

La **loi des riverains** interdit d’expulser quiconque habite un lieu depuis plus de trente ans sans l’avoir entendu dans sa langue. La créature est donc, sur le papier, une riveraine. Il faut cinq audiences et un procès-verbal signé.

#### Pourquoi c’est urgent

Les restes du pont retiennent l’eau. S’ils sont encore là à la prochaine crue, Rive-Haute sera inondée. La ville ment sur le passé, mais le danger est réel.

### Les personnages

#### Maud Serein, l’interprète

Le serein est la pluie fine qui tombe après le coucher du soleil. Maud a la trentaine, une démarche sûre et lente, et son parapluie sur l’épaule comme un outil de chantier.

Elle est réputée parce qu’elle **arrange** les phrases : avec elle, personne ne se fâche. C’est pour cela que la mairie l’a choisie. Elle n’a aucun lien de famille avec le drame.
- **Ce qu’elle veut :** finir le contrat proprement.
- **Ce qui lui manque :** dire une phrase qui soit la sienne.
- **Son évolution :** elle passe de « voici ce qu’il a dit » à « voici ce que je dis ».

#### La créature

La ville l’appelle **Kewiku**, « celle qui prend ». Son vrai nom est **Kesoku**, « celle qui porte ». Avant le pont, elle faisait traverser le fleuve.
- **Elle se penche** quand on approche. La ville y voit une menace ; elle écoute.
- **Elle se redresse** quand on s’éloigne. La conversation est finie, elle reprend sa garde.
- **Elle refuse de partir** parce qu’elle est le seul lien entre les deux rives.
- **Son secret :** elle comprend la parole humaine, mais ne peut répondre qu’en lumière.
- **Son défaut :** elle ne sait pas mentir, donc elle ne sait pas se défendre.
- **Ses habitudes :** elle suit les parapluies des yeux et retient ses gouttes quand quelqu’un dort dans la loge.

#### Colette Oriel, la première interprète

Elle a écrit le lexique officiel et commis l’erreur. Elle l’a corrigée dès le lendemain, par écrit. Emportée sur l’île la nuit de la crue, elle y est morte il y a deux ans. Son dernier message s’adresse « à la prochaine ».

#### Armand Loisel, le maire

Il avait 26 ans et tenait le guichet du registre. Il a tamponné la correction sans la lire. Il l’a lue le lendemain de la crue, et s’est tu. Chaque année, il dépose la gerbe au mémorial. Il a honte, et il a peur.

#### Suzanne Quillet, la gardienne du pont

Depuis dix-neuf ans, elle change l’ampoule du feu orange, contre les ordres, parce que la créature lui répond. Elle ne sait pas lire la réponse. Sa fille Lise avait sept ans.

#### Basile Roux, l’ingénieur

Il prépare la démolition et ne croit qu’aux mesures. Son père, maçon du pont, est sur la liste des 41. Basile n’est pas un ennemi : ses calculs sont justes.

#### Lise Quillet, la voix de l’île

Elle a 26 ans. Colette lui a appris à lire la lumière. Elle est l’interprète de l’autre rive, le miroir de Maud. On la connaît par ses messages bien avant de la voir.

### La vérité cachée

Trois jours avant la crue, la créature a prévenu la ville : « Je vous porterai. » Colette a traduit : « Je vous prendrai. » La mairie a fermé la barrière du pont pour se protéger d’elle.

Si la créature part, les deux rives se perdent pour de bon.

#### Ce qui s’est passé

| Moment | Événement |
|---|---|
| Bien avant le pont | La créature fait traverser le fleuve. Les gens l’appellent le bac |
| Trois jours avant la crue | Colette traduit « porter » par « prendre ». La ville imprime son lexique |
| Deux jours avant | Colette dépose un rectificatif, pièce 412. Loisel tamponne « reçu, à traiter » |
| La veille | La barrière est fermée. Rive-Basse ne peut plus fuir par le pont |
| La nuit de la crue | Colette rejoint Rive-Basse pour prévenir. Le pont se rompt. 41 personnes acceptent d’être portées, 23 fuient la créature et se noient |
| La même nuit | Les gardes tirent dès qu’elle s’approche de Rive-Haute. Elle dépose les 41 sur la hauteur du Séchoir |
| Le lendemain | Loisel lit la pièce 412 et la cache. La ville grave 64 noms et accuse la créature |
| Les années suivantes | Une barque part de l’île et chavire : deux morts. Le fleuve a gardé les débris du pont |
| Il y a deux ans | Colette meurt sur l’île. Lise prend sa suite |
| Aujourd’hui | 29 des 41 sont vivants, et 6 enfants sont nés sur l’île : 35 personnes |

#### Ce que chacun croit

| Personne | Croit | Ignore |
|---|---|---|
| La ville | La créature a tué 64 personnes | Il y a des vivants sur l’île |
| Loisel | Les 41 sont morts, par sa faute | Ils ont survécu |
| Suzanne | La lumière lui répond | Ce qu’elle dit |
| Les habitants de l’île | La ville les a abandonnés | Personne n’a pu lire leurs messages |
| La créature | Quelqu’un finira par savoir lire | Que la ville avait la correction depuis le début |

### La langue de la créature

La créature parle **homalo**, en lumière. Le mot se décompose en *homa*, « mot », et *-lo*, « lieu » : le lieu des mots. Pour elle, c’est aussi le nom du pont.

#### Comment elle parle

- **Les lueurs du visage** donnent les mots. Un mot fait un éclat par syllabe, donc un ou deux.
- **Les gouttes** donnent les petits mots qui relient : *ko* pour l’objet, *lu* pour le lieu, *ha* pour la question.
- **La posture** donne le tour de parole : penchée, elle écoute ; redressée, elle a fini.
- **Les signes** s’écrivent au pinceau : un trait pour la consonne, des gouttes pour la voyelle. Les traits de *s* et de *w* sont presque les mêmes, d’où la confusion entre *keso* et *kewi*.
- **Les gestes** montrent le sens dans la scène : tout son corps s’éclaire pour *na*, sa lumière vient sur Maud pour *su*, des ondes arrivent jusqu’à sa tête pour *shuru*, des silhouettes apparaissent dans la flaque pour *sira*. Pour *keso*, la pluie brouille tout.
- **La correction** n’est jamais confirmée par le carnet, mais par elle. Quand le joueur écrit « porter » et revient la voir, la pluie ne brouille plus *keso*, puis elle redit les signes de sa première question. Ce n’est plus une question : « Tu m’entends. »

#### Comment Maud répond

Elle ouvre et ferme son parapluie devant le feu orange, pour cacher ou montrer la lumière. Le parapluie est sa voix. Quand Suzanne éteint le feu, Maud devient muette.

#### Les signes qui portent l’histoire

| Homalo | Sens | Rôle dans le jeu |
|---|---|---|
| *keso* | porter | Le mot juste |
| *kewi* | prendre | L’erreur. Seul le second éclat change, et la pluie le brouille |
| *Na siramu ko kesonpa* | J’ai porté des gens | Pris pour un aveu au premier soir |
| *Na sumu ko kesonpu* | Je vous porterai | La phrase d’il y a dix-neuf ans, et la dernière du jeu |
| *Su na ko shurunnu ha* | Est-ce que tu m’entends ? | Sa première phrase à Maud |
| *Na su ko pusinnu* | Je t’attends | Le message le plus répété |
| *Na hanin* | Je parle | La première phrase que Maud dit pour elle-même |

#### Comment elle appelle Maud

Son attachement se lit dans le nom qu’elle lui donne. Le jeu ne l’explique jamais : le joueur le comprend seul.
- *sino*, « étrangère », au premier soir.
- *hareku*, « celle qui dit », quand Maud commence à traduire.
- *tapisime*, « amie de la pluie », quand la confiance est là.

#### Le carnet du joueur

- Il contient au départ le lexique imprimé par la ville, qui donne « prendre » pour *keso* et pour *kewi*. **Le jeu ment donc au joueur par une source officielle.**
- Une marque d’hésitation, mal effacée à l’impression, est visible à côté de *keso*.
- Le joueur peut corriger chaque sens. Le carnet confirme par groupes de trois mots justes, jamais un par un.
- Une quarantaine de mots suffit sur les 258 racines du homalo.

### Le récit, soir par soir

Le jeu dure 180 à 261 minutes selon le plan. Ce sont des estimations, à remplacer par les temps mesurés avec de vrais joueurs.
| Partie | Ce que le joueur apprend à faire | Ce qu’il découvre | Minutes |
|---|---|---|---|
| Prologue. L’arrivée | Marcher, approcher | Elle se penche, mais ne frappe pas | 8 à 12 |
| Soir 1. L’aveu | Répondre au parapluie, tenir le carnet | « J’ai pris des gens » | 25 à 35 |
| Soir 2. Le nom | Se cacher, s’infiltrer au registre | Le mot était « porter » | 32 à 47 |
| Soir 3. Les voix | Passer la barrière, suivre une lueur | Ses phrases ne sont pas les siennes | 35 à 52 |
| Soir 4. Le courrier | Porter les messages chez les gens | Ce que coûte une phrase juste | 45 à 65 |
| Soir 5. La crue | Traduire en direct, sans carnet | La même phrase, dix-neuf ans après | 30 à 42 |
| Épilogue | Refaire le trajet du prologue | Ce que la ville est devenue | 5 à 8 |

#### Prologue. L’arrivée

Maud traverse le pont sous la pluie. La créature se penche. Loisel lui remet le contrat, le lexique et la clé d’une chambre d’hôtel qui donne sur le pont. Depuis la fenêtre, le feu orange clignote et la créature lui répond.

#### Soir 1. L’aveu

Première audience. Maud apprend à parler avec le parapluie. La créature demande : « Est-ce que tu m’entends ? » Puis elle dit une phrase que le lexique traduit par « J’ai pris des gens ». **Le joueur la traduit lui-même et croit tenir un aveu.** Loisel veut l’écrire au procès-verbal.

#### Soir 2. Le nom

Une gravure montre le bac d’autrefois sans aucun bateau. Maud entre de nuit au registre, où la pluie sur la verrière couvre ses pas. Elle trouve la pièce 412, le rectificatif de Colette. Le joueur corrige son carnet et relit l’aveu : « J’ai porté des gens. »

#### Soir 3. Les voix

La créature dit « J’ai sept ans », puis « Mes genoux sont vieux ». Maud passe la barrière et va jusqu’au bord de la travée rompue. Elle voit la créature se pencher vers l’autre rive, écouter, puis revenir et traduire en lumière. Il y a des vivants. Le joueur comprend aussi que, pour répéter ces paroles, **elle comprend tout ce qu’on dit devant elle**, y compris ce que Maud a mal traduit.

#### Soir 4. Le courrier

La créature garde dix-neuf ans de messages. Maud les porte dans les appartements de Rive-Haute. À la fin de la nuit, la créature lui confie un message qui, pour la première fois, parle d’elle-même.

#### Soir 5. La crue

L’eau monte plus vite que prévu. Basile doit faire sauter le pont, la foule est sur le quai, et la créature s’avance. Elle dit : *Na sumu ko kesonpu*. Le carnet est trempé et illisible. **Le joueur doit traduire seul la phrase qui a tout détruit.**

#### Épilogue

Maud refait à pied le trajet du prologue. Le décor, les lumières et les passants dépendent de la fin.

### Les choix et les fins

Chaque choix revient plus tard. Traduire juste n’est pas toujours récompensé tout de suite, et mentir n’est jamais puni par un simple message d’échec.

#### Les choix

| Soir | Choix | Effet immédiat | Retour plus tard |
|---|---|---|---|
| 1 | Livrer l’aveu, signaler un doute, ou le taire | Loisel rassuré, agacé ou méfiant | Au soir 5, il lit ce procès-verbal devant la foule |
| 2 | Prendre la pièce 412, la copier ou la laisser | Garde renforcée, aucune trace, ou rien | Preuve solide, preuve contestée, ou Loisel libre d’avouer lui-même |
| 3 | Traduire juste ou mentir à Basile, sur le pont | Basile avance ou retarde ses travaux | La créature a tout entendu. Après un mensonge, elle hésite à confier son propre message |
| 4 | Pour chaque message : juste, adouci ou gardé | Réaction du destinataire | Ce destinataire vient, ou non, sur le quai au soir 5 |
| 5 | Accuser Loisel en public, lui parler seul, ou se taire | Il nie, il avoue, ou il laisse faire | Change qui prend la parole en premier devant la foule |
| 5 | Traduire la dernière phrase | La foule écoute ou recule | Décide de la fin |

#### Les huit messages

| De | À | Message | Difficulté |
|---|---|---|---|
| Lise, 7 ans | Suzanne, sa mère | « J’ai sept ans et j’ai perdu ma botte. » | Il a dix-neuf ans de retard |
| Lise, 26 ans | Suzanne | « Tu peux éteindre la lumière, maman. Je sais que tu es là. » | Peut s’entendre comme un adieu |
| Joseph Tanguy | Hélène, sa femme | « Ne m’attends pas. » | Elle s’est remariée, et lui aussi |
| Madeleine Brun | Paul, son fils | « Tu as lâché ma main. » | Elle est morte depuis |
| Le père de Basile | Basile | « La troisième pile cédera la première. » | Une information qui sauve des vies |
| Victor Anselme | Son ancien créancier | « Je n’ai pas oublié tes douze francs. » | Aucune : une respiration |
| Un enfant né sur l’île | Personne | « Il y a quelqu’un ? » | À qui le remettre ? |
| Colette | La prochaine interprète | « C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne. » | Il est pour Maud |

#### Les quatre fins

| Fin | Comment l’obtenir | Ce qui se passe |
|---|---|---|
| Le bac | Traduire juste, avec au moins cinq destinataires sur le quai ou la preuve du registre | La ville se laisse porter. L’île rentre. Le pont saute sans victime |
| Celle qui prend | Traduire juste, sans assez de confiance | Peu de gens montent. Maud part avec eux. La ville ajoute des noms au mémorial, sans vouloir croire qu’ils sont vivants |
| Procès-verbal conforme | Adoucir ou taire la phrase, et faire signer le départ | La digue tient. La créature s’en va. Suzanne change l’ampoule, et plus rien ne répond |
| Sans interprète | Remettre les huit messages justes, puis se taire au dernier moment | La foule connaît déjà la phrase et répond elle-même. Personne n’a plus besoin de Maud |

La quatrième fin est cachée. Maud l’emporte en se rendant inutile.

### Les indices et les fragments

Chaque grande révélation a au moins deux indices placés avant elle, sur le chemin obligatoire. Les autres fragments sont facultatifs et récompensent les curieux.

#### Indices obligatoires

| Révélation | Premier indice | Second indice | Tombe au |
|---|---|---|---|
| Se pencher, c’est écouter | Elle se penche dès que Maud parle tout haut | Suzanne se penche aussi pour entendre sous la pluie | Soir 1 |
| « Prendre » était « porter » | Le lexique donne le même sens à deux signes différents | La gravure du bac ne montre aucun bateau | Soir 2 |
| Les phrases viennent d’autres gens | Deux âges impossibles dans la même nuit | Une lueur régulière dans la brume, en face | Soir 3 |
| Elle comprend la parole | Elle répond avant que le parapluie ait fini | Elle baisse sa lumière quand Maud ment à voix haute | Soir 3 |
| Loisel savait | Les initiales A. L. sur le tampon de la pièce 412 | La gerbe du mémorial est toujours payée de sa poche | Soir 5 |

#### Fragments facultatifs

Chacun est vrai, mais incomplet. Ils se lisent sur des objets, en deux ou trois lignes.
- **Ampoule grillée :** Suzanne les garde toutes, datées au crayon.
- **Facture de la mairie :** 64 noms gravés, dont 41 sans corps retrouvé.
- **Plan du pont :** la loge du passeur y figure avant même la première pile.
- **Comptine d’enfants :** « Penche, penche, la Kéwikou, prends ma sœur et rends-la nous. »
- **Carnet de garde :** « Tiré trois fois. Elle s’est arrêtée. Elle tenait quelque chose. »
- **Botte d’enfant :** trouvée sur le quai, jamais réclamée. Elle est dans la loge.
- **Contrat de Maud :** la clause 9 lui promet une prime si l’entretien est « sans incident ».
- **Planche de barque :** deux prénoms et une date gravés. Les deux figurent au mémorial, morts trois ans plus tôt.

#### Règle des fragments

Aucun texte n’explique la vérité en entier. Un fragment pose une contradiction avec un autre, et c’est le joueur qui la résout.

### Les règles de cohérence

Ces règles font foi pour tous les textes, dessins et scènes à venir.
- La créature est la seule chose surnaturelle.
- Elle ne ment jamais, ne parle jamais avec des mots humains et n’attaque jamais.
- Elle se penche pour écouter et se redresse quand l’échange est fini. Aucun autre sens.
- Maud ne peut lui répondre en homalo qu’avec le parapluie et une lumière. Dès le soir 3, elle peut aussi lui parler tout haut, si personne n’écoute.
- Les lueurs relaient l’île ; « je » ne désigne la créature que dans ses propres phrases, au soir 1, à la fin du soir 4 et au soir 5.
- La ville compte 64 victimes : 23 corps retrouvés et 41 disparus. Elle ignore l’existence des 35 vivants jusqu’au soir 3 au plus tôt.
- Loisel est coupable de son silence, pas de l’erreur. Colette est coupable de l’erreur, pas du silence.
- Le danger de la crue est vrai dans toutes les fins.
- Maud n’a aucun parent parmi les disparus.

#### Les noms à respecter

| Nom juste | Aussi appelé | À ne jamais écrire |
|---|---|---|
| Kesoku | La créature, « la riveraine » dans les actes | Kesoku avant le soir 2 |
| Kewiku | Kéwikou dans la comptine | Kewiku dans la bouche de Maud après le soir 2 |
| Sainte-Ondée | La ville |  |
| Pont du Bac | Le pont |  |
| L’île du Séchoir | Rive-Basse, avant la crue | « L’île » dans un document officiel |

#### Ce que l'opening a déjà fixé

- Le narrateur parle au nom de la ville et dit « nous » et *it*. Il donne la version officielle.
- La créature a parlé trois jours avant la crue. La ville a fermé le pont, puis 64 personnes ont disparu.
- L'opening ne montre ni « porter », ni le nom Kesoku, ni l'île, ni aucun survivant. Garde ce secret dans tout ce qui vient avant le soir 2.
- Il montre les deux signes *so* et *wi* côte à côte, sans commentaire.
- Un seul pont existe dans la ville.

### Les exigences techniques

Le jeu doit se finir d’une traite, en 3 heures, dans la PWA, sans bug bloquant ni progression perdue. Personne ne peut garantir zéro bug : voici donc ce qui doit être vrai et mesuré avant de publier.
| Exigence | Preuve attendue |
|---|---|
| Aucune progression perdue | Fermeture forcée à 50 moments différents : reprise à la dernière scène à chaque fois |
| Sauvegarde automatique | À chaque changement de pièce, chaque choix et chaque mot corrigé dans le carnet |
| Sauvegarde solide | Deux emplacements écrits en alternance, avec contrôle. Si l’un est abîmé, l’autre prend le relais |
| Mises à jour sans casse | Une sauvegarde de chaque ancienne version s’ouvre dans la nouvelle |
| Copie de secours | Exporter et importer sa partie dans un fichier |
| Aucun blocage | Un robot joue les quatre fins du début à la fin, à chaque version |
| Fluidité | 60 images par seconde sur l’iPad Pro 2022, mémoire stable après 3 heures |
| Hors ligne | Une partie complète sans réseau après la première ouverture |
| Lisibilité | Chaque lueur a aussi une forme, pour ne jamais dépendre de la seule couleur |

#### Ce qui garde le jeu léger

- Chaque dialogue, énigme et message est une donnée, pas du code nouveau.
- Seuls les décors du soir en cours restent en mémoire.
- La brume, la pluie et la nuit sont des couches réutilisées partout.

#### Déclaration de l’IA

Les images faites avec Gemini seront déclarées dans le questionnaire de Steam au moment de préparer la page du jeu, avant sa sortie.

#### Première étape jouable

Un prototype de 10 minutes : le premier soir, avec six mots, l’aveu, puis la correction de « prendre » en « porter ». **Si ce retournement ne touche pas trois à cinq inconnus, on corrige l’idée avant de dessiner le reste.**

# Annexe B. Le homalo, pour vérifier et écrire les phrases

- **Ordre** : sujet, objet, verbe. Ce qui précise vient avant ce qui est précisé. Syllabes (C)V(n). Une racine fait 2 syllabes.
- **Affixes** : `-n` verbe, `-sha` qualificatif (avant le nom), `-ku` agent, `-lo` lieu, `-te` résultat, `wa-` négation, `-mu` pluriel (pas après un nombre).
- **Particules après le nom** : `ko` objet, `lu` lieu ou destinataire, `ma` avec, `no` possesseur, `pe` moment, `ha` question en fin, `he` ferme une citation, `to` que, `ri` relatif, `so` parce que, `ye` si, `sa` mais, `e` et.
- **Pronoms** : `na` je, `su` tu, `sire` vous poli, `ki` il ou elle ; `+mu` au pluriel. `ti` proche, `tu` lointain. `hi` interrogatif (`hi sira` qui, `hi rena` quoi, `hi lu` où, `hi pe` quand, `hi so` pourquoi).
- **Verbe** : (`wa-`) racine + `n` + aspect (`-yo` habituel, `-nu` en cours) + temps (`-pa` passé, `-pu` futur) + (`-ho` poli). Impératif `-i`. Invariable selon la personne. Irréguliers : lika → lipa/lipu, hare → hapa/hapu, rako → rapa/rapu. Être : an / en / on, négatif wan / wen / won. « J'ai X » : `na lu X an`.
- **Nombres** : yamo 0, yina 1, yiso 2, yihe 3, yiro 4, yine 5, yimo 6, yisa 7, yihu 8, yiri 9, yaka 10, yasi 100. 23 = yiso yaka yihe.

| Domaine | Racines utiles |
|---|---|
| Corps | kasi main, kare pied, kahi tête, kame œil, kaho jambe, keso porter, kewi prendre, keyo donner, kori dormir, kome s'éveiller, kira cœur, kuna douleur, kure fatigue |
| Esprit | miso mémoire, mika savoir, mine oublier, mire comprendre, mihe croire, mehe joie, mene peur, mesu tristesse, meka amour, meso honte, mose vouloir, moke espérer, mohi devoir |
| Éléments | tala eau, tapi pluie, taru rivière, tiro feu, tomi vent, tosa ciel, tuka pierre |
| Espace | lano loin, lasi proche, lika aller, lire venir, lime revenir, lonu tomber, lore nager |
| Parole | homa mot, hosi question, hone nom, hore réponse, hare dire, hani parler, hasu crier, heki appeler, hena promettre, hima signe |
| Vivants | nemi vivre, nesu mourir, nena naître, neri grandir |
| Société | sira personne, sime ami, siko enfant, sino étranger, sume mère, suwe père, sohe maison, sori ville, sare payer, sawe argent |
| Perception | shira lumière, shino ombre, shema voir, sheri chercher, sheki trouver, shuru entendre, shusi silence |
| Fabrication | rusi casser, rise réparer, reki vêtement, roki porte |
| Temps | pesa jour, penu nuit, pehe année, pemo soir, pose âge, pino maintenant, pano finir, pusi attendre |
| Logique | wehi vrai, weko faux, wina même, wike autre |

Signes visibles dans le jeu : `na`, `su`, `si`, `ra`, `shu`, `ru`, `ke`, `so`, `wi`, dessinés dans `langue.js` (un trait pour la consonne, des gouttes pour la voyelle). Tout nouveau signe suit le même principe, sur 13 × 13. `s` et `w` se ressemblent exprès.

# Annexe C. Les tâches des soirs suivants

« Moi » : Claude. « Rayan » : dessin Gemini, relecture ou test, à préparer pour lui.

## Prologue et soir 1, l’aveu

Le début du jeu : arrivée, contrat, hôtel, loge, premier aveu et procès-verbal. 33 à 47 minutes.

**Preuves attendues :** Le soir 1 se finit du début à la fin sur l’iPad, sans aide. Les trois réponses au procès-verbal sont retenues par le jeu. Tes heures réelles sont notées, et la suite recalculée.

- `b13` Chambre d’hôtel sur le pont (Rayan)
- `b14` Loge de la gardienne (Rayan)
- `b15` Mairie, façade et bureau (Rayan)
- `b16` Suzanne et Loisel (Rayan)
- `b17` Papiers : contrat, lexique, procès-verbal (Rayan)
- `b18` Écrire les cahiers des charges du soir (moi)
- `b5` Chambre d’hôtel avec vue sur le pont (Rayan)
- `b6` Loge de Suzanne, deux chaises (Rayan)
- `b7` Façade et bureau de la mairie (Rayan)
- `b8` Suzanne, marche et repos (Rayan)
- `b9` Loisel, marche et repos (Rayan)
- `b19` Maud : parapluie fermé, assise, écrit, tend une feuille (Rayan)
- `b20` Contrat, lexique et procès-verbal à lire (Rayan)
- `b21` Intégrer et animer tous les dessins (moi)
- `b22` Cinématique 1 : l’arrivée sur le pont (moi)
- `b23` Cinématique 2 : le contrat, puis le feu vu de la fenêtre (moi)
- `b24` Suzanne et les autres se promènent et parlent (moi)
- `b25` Brancher le prototype dans la première audience (moi)
- `b26` Le choix : livrer l’aveu, douter ou se taire (moi)
- `b27` Cinématique 3 : le procès-verbal de Loisel (moi)
- `b28` Deux objets à lire : l’ampoule et le contrat (moi)
- `b11` Sons de la chambre, de la loge et de la mairie (Rayan)
- `b29` Musique du prologue (Rayan)
- `b10` Relire les textes du soir en jeu (Rayan)
- `b12` Jouer du titre à la fin du soir 1 et noter les temps (Rayan)

## Soir 2, le registre

L’infiltration de nuit et la pièce 412. Le jeu dépasse alors une heure.

**Preuves attendues :** 4 testeurs sur 5 trouvent la pièce 412 sans aide. 3 testeurs sur 5 parlent d’elle comme de quelqu’un, et non plus d’un monstre. Le temps de jeu mesuré remplace l’estimation dans le lore.

- `c13` Place du mémorial sous la pluie (Rayan)
- `c14` Registre, étagères et verrière (Rayan)
- `c15` Veilleur et infiltration (Rayan)
- `c16` Vieux dossiers et tampons (Rayan)
- `c17` Écrire les cahiers des charges du soir (moi)
- `c4` Place du mémorial, 64 noms (Rayan)
- `c5` Salle du registre (Rayan)
- `c6` Verrière et reflets de pluie (Rayan)
- `c7` Veilleur, marche à la lanterne (Rayan)
- `c8` Maud à demi baissée (Rayan)
- `c9` Pièce 412 et tampon A. L. (Rayan)
- `c18` Intégrer et animer tous les dessins (moi)
- `c1` Regard du veilleur (moi)
- `c2` La pluie couvre les pas (moi)
- `c19` Se faire prendre sans recommencer le soir (moi)
- `c20` Énigme : retrouver le dossier dans le registre (moi)
- `c21` Cinématique 4 : la pièce 412 (moi)
- `c22` Le choix : prendre, copier ou laisser la pièce (moi)
- `c3` Relire l’aveu, et son vrai nom (moi)
- `c23` Deux objets à lire : la facture et le plan du pont (moi)
- `c11` Pas mouillés, tampon, verrière (Rayan)
- `c24` Musique d’infiltration (Rayan)
- `c10` Relire les textes du soir en jeu (Rayan)
- `c12` Test réel des soirs 1 et 2 avec 5 inconnus (Rayan)

## Soir 3, les voix

La barrière, le vide et les survivants. La page Steam ouvre à la fin.

**Preuves attendues :** Un joueur devine que les phrases viennent d’autres gens avant que le jeu le montre. La page Steam est en ligne, mention de l’IA comprise. Les trois soirs s’enchaînent sans bug bloquant.

- `d12` Pont rompu dans la brume (Rayan)
- `d13` Lueur au loin sur l’eau (Rayan)
- `d14` Créature qui se penche au-dessus du vide (Rayan)
- `d15` Basile, l’ingénieur (Rayan)
- `d16` Écrire les cahiers des charges du soir (moi)
- `d4` Pont au-delà de la barrière (Rayan)
- `d5` Bord du vide et lueur de l’île (Rayan)
- `d6` Créature penchée vers l’autre rive (Rayan)
- `d17` Créature : baisse sa lumière, se tourne, revient (Rayan)
- `d7` Basile, marche et repos (Rayan)
- `d18` Intégrer et animer tous les dessins (moi)
- `d3` Une façon de parler par survivant (moi)
- `d19` Énigme : deux âges impossibles dans la même nuit (moi)
- `d20` Passer la barrière sans être vue de Suzanne (moi)
- `d1` Cinématique 5 : elle écoute, revient et traduit (moi)
- `d21` Cinématique 6 : la lueur répond (moi)
- `d22` Le choix : traduire juste ou mentir à Basile (moi)
- `d2` La créature se souvient des mensonges de Maud (moi)
- `d23` Deux objets à lire : la comptine et le carnet de garde (moi)
- `d9` Voix lointaines, vent, fleuve (Rayan)
- `d24` Musique de la révélation (Rayan)
- `d8` Relire les textes du soir en jeu (Rayan)
- `d11` Jouer les trois soirs et noter les temps (Rayan)
- `d25` Ouvrir le compte Steamworks et payer les frais (Rayan)
- `d26` Inspirations de l’image de vente (Rayan)
- `d10` Page Steam : image, texte, captures (Rayan)

## Soir 4, le courrier

Les huit messages à porter, chacun juste, adouci ou gardé. C’est l’étape la plus longue.

**Preuves attendues :** Les 24 cas, huit messages en trois versions, fonctionnent. Un testeur au moins hésite vraiment devant un message. Un testeur au moins remarque seul que la créature a changé le nom de Maud.

- `f12` Immeuble en coupe, rue et escaliers (Rayan)
- `f13` Cinq intérieurs différents (Rayan)
- `f14` Cinq habitants (Rayan)
- `f15` Gestes d’émotion retenue (Rayan)
- `f16` Écrire les cahiers des charges du soir (moi)
- `f4` Modèle d’immeuble en coupe (Rayan)
- `f6` Escaliers, palier et rue (Rayan)
- `f5` Cinq intérieurs, 3 h chacun (Rayan)
- `f7` Cinq habitants (Rayan)
- `f8` Gestes d’émotion (Rayan)
- `f17` Intégrer et animer tous les dessins (moi)
- `f18` Se déplacer dans Rive-Haute et choisir sa porte (moi)
- `f1` Moteur des messages, en données (moi)
- `f2` Trois réactions par destinataire (moi)
- `f19` Le message pour personne : à qui le remettre ? (moi)
- `f3` Elle change le nom de Maud, sans l’expliquer (moi)
- `f20` Cinématique 7 : le message de Colette (moi)
- `f21` Cinématique 8 : elle parle enfin d’elle-même (moi)
- `f22` Deux objets à lire : la botte et la planche de barque (moi)
- `f10` Portes, horloges, voisins (Rayan)
- `f23` Musique du courrier (Rayan)
- `f9` Relire les huit messages en jeu (Rayan)
- `f11` Jouer deux parties opposées (Rayan)

## Soir 5, les quatre fins et l’épilogue

Le jeu entier, du titre au générique.

**Preuves attendues :** Les quatre fins se terminent, jouées par toi et par le robot. La fin obtenue correspond aux choix faits, à chaque fois. Le jeu dure au moins 2 h 30 pour quelqu’un qui va droit au but.

- `g12` Foule aux parapluies sur un quai (Rayan)
- `g13` Crue et pont qui cède (Rayan)
- `g14` Géant qui porte des gens (Rayan)
- `g15` La même rue dans quatre ambiances (Rayan)
- `g16` Écrire les cahiers des charges du soir (moi)
- `g4` Quai et foule aux parapluies (Rayan)
- `g5` Fleuve qui monte (Rayan)
- `g6` Créature qui avance et porte (Rayan)
- `g7` Rupture du pont (Rayan)
- `g8` Épilogue en quatre ambiances (Rayan)
- `g17` Intégrer et animer tous les dessins (moi)
- `g18` Cinématique 9 : l’eau monte, la foule arrive (moi)
- `g19` Loisel lit le procès-verbal du soir 1 (moi)
- `g20` Le choix : accuser, parler seul ou se taire (moi)
- `g1` Dernière phrase à traduire, sans carnet (moi)
- `g2` Conditions des quatre fins (moi)
- `g21` Cinématiques 10 à 13 : une par fin (moi)
- `g22` Cinématique 14 : l’épilogue, à pied, sur le trajet du début (moi)
- `g23` Le titre change sur le dernier écran (moi)
- `g3` Robot sur les quatre fins (moi)
- `g10` Sons de la crue et de la foule (Rayan)
- `g24` Musique du final et du générique (Rayan)
- `g9` Relire le final en jeu (Rayan)
- `g11` Jouer chaque fin (Rayan)

Après le soir 5 viennent la finition, la version anglaise et Steam. N'y touche pas sans l'accord de Rayan.

# Annexe D. Le format d'un plan de cinématique

```json
{
  "id": "C02-S03",
  "debut_s": 12.0,
  "fin_s": 17.5,
  "moment": "Loisel tend le contrat sans la regarder.",
  "emotion": "politesse froide",
  "camera": { "mouvement": "zoom avant", "zoom": [1.05, 1.15], "centre": [[200, 90], [204, 98]] },
  "couches": [ { "nom": "fond", "z": 0.9 }, { "nom": "loisel", "z": 0.5 }, { "nom": "bureau", "z": 0.1 } ],
  "son": { "voix": null, "musique": "cordes, une note tenue", "effet": "pluie sur la vitre" },
  "joueur": "peut passer",
  "decor": "provisoire"
}
```

Une cinématique dure 20 à 60 secondes, ne fait qu'une chose par plan et se passe d'une touche. Si le joueur peut vivre le moment lui-même, ce n'est pas une cinématique.
