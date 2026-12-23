export const SOIR3 = {
  's3-bureau': {
    partie: 'Soir 3', titre: 'Une phrase propre', lieu: 'bureau', provisoire: true, largeur: 230, entree: 30, minutes: [3, 4], but: 'Entendre ce que veut Loisel',
    objets: [
      { id: 'tiroir', x: 92, nom: 'Regarder le bureau', dessin: 'tampons', fais: [['note', 'Les tampons ont été rangés par taille. Il n’a pas dormi non plus.']] },
      { id: 'loisel', x: 160, nom: 'Parler au maire', qui: 'loisel', dessin: 'bureau', fais: [
        { si: { piece: 'prise' }, puis: [
          ['loisel', 'On est entré au registre cette nuit. J’ai fait mettre un second homme à la barrière.', 'Il ne demande pas qui.'],
        ], sinon: [['loisel', 'Le veilleur dit que vous marchez la nuit. Couvrez-vous, au moins.']] },
        ['maud', 'Vous avez connu Colette Oriel ?'],
        ['loisel', 'Elle écrivait très mal. Il fallait lui faire répéter chaque ligne.', 'Il cherche ses lunettes.'],
        { si: { accord: 'arrange' }, puis: [['loisel', 'Vous arrangez les phrases, vous me l’avez dit.']], sinon: [['loisel', 'Vous traduisez, c’est tout. Vous me l’avez dit.']] },
        ['loisel', 'Il me faudrait une phrase propre pour demain. « La riveraine consent à partir. » Quelque chose comme ça.'],
        ['maud', 'Et si elle ne le dit pas ?'],
        ['loisel', 'L’eau, elle, ne va pas nous demander notre avis.'],
        { va: 's3-loge' },
      ] },
    ],
  },
  's3-loge': {
    partie: 'Soir 3', titre: 'Rien de spécial', lieu: 'loge', provisoire: true, largeur: 240, entree: 34, minutes: [3, 5], but: 'Aller sur le pont',
    indices: ['Elle baisse sa lumière quand Maud ment à voix haute', 'Une lueur régulière dans la brume, en face'],
    objets: [
      { id: 'garde', x: 80, nom: 'Lire le vieux carnet', dessin: 'caisse', fais: [{ lire: 'garde' }, ['suzanne', 'C’était le registre des gardes. Il cale la table.']] },
      { id: 'fenetreLoge', x: 122, nom: 'Regarder dehors', dessin: 'fenetre', fais: [
        ['note', 'Un second garde, ou une ombre. Le fleuve fait plus de bruit qu’hier.'],
      ] },
      { id: 'suzanne', x: 172, nom: 'Parler à la gardienne', qui: 'suzanne', fais: [
        ['suzanne', 'Hier, elle a parlé jusqu’à trois heures. J’ai compté les éclats, je les ai notés.', 'Elle tend une page couverte de petits traits.'],
        ['suzanne', 'Il y a quelque chose pour moi, là-dedans ?'],
        ['maud', 'Non. Rien de spécial.'],
        { lueur: [], geste: 'Dehors, sur le pont, la grande lumière baisse d’un coup.' },
        ['suzanne', 'Tiens. L’ampoule, sans doute.'],
        ['maud', 'Et en face, dans la brume ? Cette lueur qui s’allume et s’éteint ?'],
        ['suzanne', 'Ça ? C’est l’eau qui brille.', 'Elle ne regarde pas.'],
        { pose: { rien: true } },
      ] },
      { id: 'pont', x: 224, nom: 'Aller sur le pont', dessin: 'porte', si: { rien: true }, va: 's3-voix' },
    ],
  },
  's3-voix': {
    partie: 'Soir 3', titre: 'Ce soir, elle parle vite', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 26, minutes: [8, 12], but: 'Traduire ce qu’elle dit ce soir',
    indices: ['Elle répond avant que le parapluie ait fini', 'Deux âges impossibles dans la même nuit'],
    objets: [
      { id: 'creature', x: 196, nom: 'Lever le parapluie', dessin: 'creature', fais: [
        { si: { ages: true }, puis: [['note', 'Elle s’est redressée. Elle a fini pour ce soir.']], sinon: [
          ['note', 'Je n’ai pas encore refermé le parapluie. Elle répond déjà.'],
          { dechiffrer: 'sept' },
          ['note', 'Sept ans. Elle était là avant le premier pilier.'],
          { dechiffrer: 'genoux' },
          ['maud', 'Tu n’as pas de genoux.', 'Elle attend, penchée.'],
          { dechiffrer: 'attends' },
          { choix: 'theorie', question: 'Qui parle ?', options: [
            { v: 'folle', texte: 'Elle délire', puis: [['note', 'La mairie aimerait cette version.']] },
            { v: 'souvenir', texte: 'Elle se souvient', puis: [['note', 'De qui ? On ne se souvient pas au présent.']] },
            { v: 'autre', texte: 'Ce n’est pas elle', puis: [['note', 'Je fais ça tous les jours. Dire « je » pour quelqu’un d’autre.']] },
          ] },
          { pose: { ages: true } },
        ] },
      ] },
      { id: 'retour', x: 40, nom: 'Revenir vers la barrière', dessin: 'barriere', si: { ages: true }, va: 's3-basile' },
    ],
  },
  's3-basile': {
    partie: 'Soir 3', titre: 'L’ingénieur demande', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 60, minutes: [4, 6], but: 'Répondre à Basile, devant elle',
    indices: ['Elle entend ce que Maud dit à Basile'],
    objets: [
      { id: 'comptine', x: 96, nom: 'Lire le parapet', dessin: 'graffiti', fais: [{ lire: 'comptine' }] },
      { id: 'basile', x: 140, nom: 'Parler à Basile', qui: 'basile', fais: [
        ['basile', 'Quarante et un ici. Trente-huit là. La troisième pile, je n’arrive pas à la mesurer.', 'Il tape le tablier du talon et écoute.'],
        ['basile', 'Si elle délire, la mairie veut que j’avance les charges. Alors, qu’est-ce qu’elle a dit ?'],
        { choix: 'basile', question: 'Elle est penchée derrière eux.', options: [
          { v: 'juste', texte: '« J’ai sept ans. Mes genoux sont vieux. »', puis: [
            ['basile', 'Ce n’est pas un fait, ça.', 'Il l’écrit quand même.'],
            ['basile', 'Deux âges. Donc deux sources. Je ne pose pas les charges demain, je revérifie d’abord.'],
            { lueur: [], geste: 'Derrière eux, sa lumière tient, sans trembler.' },
          ] },
          { v: 'mensonge', texte: '« Rien d’utile pour vous. »', puis: [
            ['basile', 'Alors je pose les charges demain.'],
            { lueur: [], geste: 'Derrière eux, sa lumière baisse jusqu’au rouge.' },
            ['basile', 'Elle a une panne ?'],
          ] },
        ] },
        ['basile', 'La mairie ferme la barrière du fond dès ce soir. Au-delà, il n’y a plus que du vide.'],
        { va: 's3-barriere' },
      ] },
    ],
  },
  's3-barriere': {
    partie: 'Soir 3', titre: 'La barrière du fond', lieu: 'pontNuit', provisoire: true, largeur: 600, entree: 26, minutes: [6, 9], but: 'Passer la barrière sans être vue de Suzanne',
    veille: { garde: [150, 520], qui: 'suzanne', cachettes: [140, 250, 360, 470], durcir: { piece: 'prise' }, pris: [
      ['suzanne', 'Pas par là. C’est plein de trous, et je n’ai qu’une échelle.', 'Sa lampe tremble un peu.'],
      ['suzanne', 'Je vous raccompagne. Vous n’avez rien vu, moi non plus.'],
    ] },
    objets: [
      { id: 'panneau', x: 62, nom: 'Lire le panneau', dessin: 'affiche', fais: [['note', '« Danger. Vide. » Le mot « vide » a été repeint plus souvent que l’autre.']] },
      { id: 'barriere', x: 574, nom: 'Passer la barrière', dessin: 'barriere', va: 's3-travee' },
    ],
  },
  's3-travee': {
    partie: 'Soir 3', titre: 'La travée rompue', lieu: 'travee', provisoire: true, largeur: 280, entree: 26, minutes: [4, 6], but: 'Aller jusqu’au bord',
    indices: ['Une lueur régulière dans la brume, en face'],
    objets: [
      { id: 'bord', x: 226, nom: 'Regarder en face', dessin: 'bord', fais: [
        { si: { vivants: true }, puis: [['note', 'La lueur recommence. Elle attend une réponse.']], sinon: [
          { cine: 'C05' },
          { dechiffrer: 'quelquun' },
          ['maud', 'Oui.', 'Elle n’a pas de feu, ici. Elle le dit tout haut.'],
          { cine: 'C06' },
          ['note', 'Quarante et une croix, gravées après coup.'],
          { pose: { vivants: true } },
        ] },
      ] },
      { id: 'retour', x: 34, nom: 'Revenir', dessin: 'barriere', si: { vivants: true }, va: 's3-parler' },
    ],
  },
  's3-parler': {
    partie: 'Soir 3', titre: 'Tout haut', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 40, minutes: [5, 7], but: 'Lui parler, sans parapluie',
    indices: ['Pour redire les phrases des autres, il faut les comprendre'],
    objets: [
      { id: 'creature', x: 196, nom: 'Lui parler', dessin: 'creature', fais: [
        { si: { parle: true }, puis: [['maud', 'À demain.', 'Un éclat, un seul.']], sinon: [
          ['maud', 'Tu m’entends, là ? Sans la lumière ?'],
          { lueur: ['shuru'], geste: 'Un seul mot, avant la fin de la phrase.' },
          ['maud', 'Depuis le début. Tout ce que j’ai dit devant toi.'],
          { si: { basile: 'mensonge' }, puis: [
            { choix: 'excuse', options: [
              { v: 'oui', texte: '« J’ai menti à Basile. »', puis: [{ lueur: ['shuru'], geste: 'Le même mot. Moins fort.' }] },
              { v: 'non', texte: '« Je le corrigerai demain. »', puis: [{ lueur: [], geste: 'Elle se redresse à moitié, puis revient.' }] },
            ] },
          ], sinon: [['maud', 'Et tu m’as quand même attendue.']] },
          ['maud', 'La petite de sept ans. C’est elle qui a perdu sa botte.'],
          { lueur: ['na', 'su', 'pusi'], geste: 'Elle montre la loge. La fenêtre de Suzanne.' },
          { pose: { parle: true } },
        ] },
      ] },
      { id: 'retour', x: 40, nom: 'Rentrer', dessin: 'barriere', si: { parle: true }, va: 's3-chambre' },
    ],
  },
  's3-chambre': {
    partie: 'Soir 3', titre: 'Répéter', lieu: 'chambre', provisoire: true, largeur: 215, entree: 30, minutes: [2, 3], but: 'Finir la journée',
    objets: [
      { id: 'carnet', x: 112, nom: 'Écrire', dessin: 'table', fais: [
        ['note', 'Dix-neuf ans sans un jour de congé.'],
        { si: { theorie: 'autre' }, puis: [['note', 'Je l’avais écrit avant de le voir. Ça ne m’arrive jamais.']], sinon: [['note', 'J’avais écrit autre chose en marge. Je le barre.']] },
      ] },
      { id: 'fenetre', x: 160, nom: 'Regarder le pont', dessin: 'fenetre', fais: [
        { lueur: ['tapi', 'sime'], geste: 'Quatre éclats, cette fois. Il pleut très fort.' },
        { pose: { nom3: true } },
      ] },
      { id: 'lit', x: 196, nom: 'Dormir', dessin: 'lit', si: { nom3: true }, fais: [{ noir: 'Quatrième soir' }, { va: 's4-pont' }] },
    ],
  },
};
