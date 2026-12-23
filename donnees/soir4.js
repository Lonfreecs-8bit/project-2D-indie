// Les huit messages. Chaque remise : juste, adouci ou gardé. Qui vient sur le quai : voir fins.js.
const remise = (id, question, juste, adouci, garde) => ({ choix: id, question, options: [
  { v: 'adouci', texte: adouci[0], puis: adouci[1] }, { v: 'juste', texte: juste[0], puis: juste[1] }, { v: 'garde', texte: 'Ne rien dire', puis: garde },
] });
const porteDe = (id, x, nom, va) => ({ id, x, nom, dessin: 'porteRue', va, si: { [`${id}Vu`]: false } });

export const SOIR4 = {
  's4-pont': {
    partie: 'Soir 4', titre: 'Le courrier', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 26, minutes: [6, 9], but: 'Recevoir ce qu’elle garde',
    objets: [
      { id: 'creature', x: 196, nom: 'Lui parler', dessin: 'creature', fais: [
        { si: { courrier: true }, puis: [['maud', 'J’y vais. Je reviens avant le jour.']], sinon: [
          ['maud', 'La loi dit que cinq riverains peuvent demander une audience publique. Il m’en faut cinq qui viennent.'],
          ['maud', 'Donne-moi ce que tu gardes. Pas tout. Ce qui a une adresse.'],
          { lueur: ['sume', 'na', 'pusi'], geste: 'Elle parle longtemps. Maud écrit sans lever la tête, huit pages.' },
          ['note', 'Huit messages. Je sais écrire les signes, pas encore ce qu’ils veulent dire. La réponse est chez les gens.'],
          { pose: { courrier: true } },
        ] },
      ] },
      { id: 'ville', x: 40, nom: 'Aller en ville', dessin: 'barriere', si: { courrier: true }, va: 's4-rue' },
    ],
  },
  's4-rue': {
    partie: 'Soir 4', titre: 'Rive-Haute', lieu: 'rue', provisoire: true, largeur: 760, entree: 40, minutes: [3, 5], but: 'Choisir une porte',
    objets: [
      porteDe('suzanne', 90, 'Chez Suzanne', 's4-suzanne'),
      porteDe('helene', 210, 'Chez Hélène Tanguy', 's4-helene'),
      porteDe('paul', 330, 'Chez Paul Brun', 's4-paul'),
      { id: 'enfants', x: 420, nom: 'Parler aux enfants', qui: 'enfant', si: { enfantsVu: false }, fais: [
        ['enfant', 'Vous portez quoi, dans votre carnet ?'],
        { dechiffrer: 'quelquun2' },
        ['note', 'Celui-là n’a pas d’adresse. Un enfant, d’après la hauteur des signes. Il n’a jamais vu la ville.'],
        { choix: 'm7', question: 'À qui remettre « Il y a quelqu’un ? »', options: [
          { v: 'juste', texte: 'Aux enfants', puis: [
            ['maud', 'Quelqu’un demande s’il y a quelqu’un.'],
            ['enfant', 'Ben oui. Nous.', 'Ils partent en courant chercher une lampe de poche.'],
          ] },
          { v: 'adouci', texte: 'Au maire, sous sa porte', puis: [['note', 'Une feuille pliée, sans signature. La lumière du bureau s’éteint aussitôt.']] },
          { v: 'garde', texte: 'À personne', puis: [['note', 'Je le garde. Moi aussi, je suis quelqu’un.']] },
        ] },
        { pose: { enfantsVu: true } },
      ] },
      porteDe('basile', 520, 'Chez Basile Roux', 's4-basile'),
      porteDe('pons', 630, 'Marbrerie Pons', 's4-pons'),
      { id: 'pont', x: 720, nom: 'Revenir au pont', dessin: 'barriere', si: { suzanneVu: true, heleneVu: true, paulVu: true, basileVu: true, ponsVu: true, enfantsVu: true }, va: 's4-colette' },
    ],
  },
  's4-suzanne': {
    partie: 'Soir 4', titre: 'Deux messages pour Suzanne', lieu: 'interieur', provisoire: true, variante: 'suzanne', largeur: 240, entree: 30, minutes: [6, 8], but: 'Remettre, ou non, les messages de Lise',
    objets: [
      { id: 'botte', x: 84, nom: 'Regarder la botte', dessin: 'botte', fais: [{ lire: 'botte' }] },
      { id: 'suzanne', x: 158, nom: 'Parler à Suzanne', qui: 'suzanne', dessin: 'table', fais: [
        ['suzanne', 'Chez moi, il n’y a que des ampoules de quarante. C’est bête, non ?'],
        ['maud', 'La botte de la loge. Vous l’avez rapportée. Vous m’avez dit qu’on l’avait trouvée.'],
        ['suzanne', 'Je l’ai trouvée. C’est vrai, ça.'],
        remise('m1', '« J’ai sept ans et j’ai perdu ma botte. »', ['Le dire mot pour mot', [
          ['suzanne', 'La gauche.', 'Elle a répondu trop vite.'],
          ['suzanne', 'Je lui avais dit de les mettre à sécher ensemble.'],
        ]], ['Dire que Lise pense à elle', [
          ['suzanne', 'Quel âge elle avait, dans votre message ?'],
          ['maud', 'Sept ans.'],
          ['suzanne', 'C’est vieux, alors.', 'Elle range la tasse au mauvais endroit.'],
        ]], [['note', 'Je dis que je passais. Elle me sert à boire, elle parle du prix des filaments.']]),
        { dechiffrer: 'lampe' },
        remise('m2', '« Tu peux éteindre la lumière, maman. Je sais que tu es là. »', ['Le dire mot pour mot', [
          ['suzanne', 'Maman ?'],
          ['suzanne', 'Elle ne m’appelait pas maman. Elle disait Zanne.', 'Elle éteint la lampe de la cuisine. Elle reste assise dans le noir.'],
        ]], ['Dire que Lise sait qu’elle est là', [
          ['suzanne', 'Alors je continue. Tous les onze jours. Bon.', 'Elle compte les ampoules qui restent.'],
        ]], [['suzanne', 'Vous en avez un autre, dans votre carnet. Je vois bien que vous tenez la page.'], ['maud', 'Il n’est pas fini.']]),
        { pose: { suzanneVu: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Sortir', dessin: 'porte', si: { suzanneVu: true }, va: 's4-rue', vers: 90 },
    ],
  },
  's4-helene': {
    partie: 'Soir 4', titre: 'Deux tasses', lieu: 'interieur', provisoire: true, variante: 'helene', largeur: 240, entree: 30, minutes: [6, 8], but: 'Remettre, ou non, le message de Joseph',
    objets: [
      { id: 'photo', x: 88, nom: 'Regarder le buffet', dessin: 'cadres', fais: [['note', 'Deux photos de mariage. Même femme. L’une des deux est tournée contre le mur.']] },
      { id: 'helene', x: 160, nom: 'Parler à Hélène', qui: 'helene', dessin: 'table', fais: [
        ['helene', 'Mon mari dort. Mon second mari. Parlez bas.'],
        ['helene', 'Le premier, je l’ai attendu sept ans. Le notaire disait que c’était trois de trop.'],
        { dechiffrer: 'joseph' },
        remise('m3', '« Ne m’attends pas. »', ['Le dire mot pour mot', [
          ['helene', 'Quand ça ?', 'Elle regarde l’horloge.'],
          ['maud', 'Je ne sais pas. Il y a longtemps.'],
          ['helene', 'Quel idiot. Il aurait pu le dire plus fort.', 'Elle rit, puis elle va remettre la photo à l’endroit.'],
        ]], ['Dire qu’il pense à elle', [
          ['helene', 'Il pense à moi. Et je fais quoi, avec ça ? Je mets une troisième tasse ?', 'Elle ouvre la porte.'],
        ]], [['helene', 'Vous êtes venue pour quoi, au juste ?'], ['maud', 'Je me suis trompée d’étage.']]),
        { pose: { heleneVu: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Sortir', dessin: 'porte', si: { heleneVu: true }, va: 's4-rue', vers: 210 },
    ],
  },
  's4-paul': {
    partie: 'Soir 4', titre: 'La main', lieu: 'interieur', provisoire: true, variante: 'paul', largeur: 240, entree: 30, minutes: [5, 8], but: 'Remettre, ou non, le message de Madeleine',
    objets: [
      { id: 'gants', x: 92, nom: 'Regarder le poêle', dessin: 'gants', fais: [['note', 'Il fait chaud. Il y a des gants partout, sur le poêle, sur la table. Jamais par paires.']] },
      { id: 'paul', x: 160, nom: 'Parler à Paul', qui: 'paul', dessin: 'table', fais: [
        ['paul', 'Je vends des gants. Vous voulez des gants ?', 'Il garde la main droite dans sa poche.'],
        ['maud', 'Votre mère s’appelait Madeleine.'],
        ['paul', 'Elle est sur la pierre. Quatrième colonne. J’avais seize ans, je nageais bien.'],
        { dechiffrer: 'madeleine' },
        ['note', 'À côté de ce message, elle a dessiné une lampe éteinte. Il n’y en aura pas d’autre.'],
        remise('m4', '« Tu as lâché ma main. »', ['Le dire mot pour mot', [
          ['paul', 'Oui.', 'Il sort sa main de sa poche et la regarde.'],
          ['paul', 'Dix-neuf ans que j’attends que quelqu’un le dise. Sortez, maintenant, s’il vous plaît.'],
        ]], ['Dire qu’elle ne lui en veut pas', [
          ['paul', 'Elle a dit ça ? Elle en voulait à tout le monde, ma mère.'],
          ['paul', 'Merci. Je passerai demain. Je ne sais pas pourquoi, mais je passerai.', 'Il lui donne une paire dépareillée.'],
        ]], [['paul', 'Alors, ces gants ?'], ['note', 'J’achète des gants.']]),
        { pose: { paulVu: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Sortir', dessin: 'porte', si: { paulVu: true }, va: 's4-rue', vers: 330 },
    ],
  },
  's4-basile': {
    partie: 'Soir 4', titre: 'Les allumettes', lieu: 'interieur', provisoire: true, variante: 'basile', largeur: 240, entree: 30, minutes: [5, 7], but: 'Remettre, ou non, le message de son père',
    objets: [
      { id: 'maquette', x: 88, nom: 'Regarder la maquette', dessin: 'maquette', fais: [['note', 'Le pont en allumettes, avant la rupture. La troisième pile a été recollée plusieurs fois.']] },
      { id: 'planche', x: 118, nom: 'Regarder la planche', dessin: 'planche', fais: [{ lire: 'planche' }] },
      { id: 'basile', x: 164, nom: 'Parler à Basile', qui: 'basile', dessin: 'table', fais: [
        { si: { basile: 'mensonge' }, puis: [['basile', 'Les charges sont posées depuis midi. Vous m’aviez dit : rien d’utile.']], sinon: [['basile', 'J’ai revérifié. Deux âges, ça ne rentre dans aucune colonne.']] },
        { dechiffrer: 'pile' },
        ['basile', 'Qui vous a parlé de la troisième pile ?'],
        ['maud', 'Quelqu’un qui l’a construite.'],
        remise('m5', '« La troisième pile cédera la première. »', ['Le dire mot pour mot', [
          ['basile', 'Il mettait trop de sable. Il le savait. Il me le disait à table.', 'Il refait un calcul. Il le refait encore.'],
          ['basile', 'Alors ça part côté quai. Il ne faut personne de ce côté-là.'],
        ]], ['Dire que son père pense au pont', [
          ['basile', 'Ça lui ressemble.', 'Il attend la suite.'],
          ['basile', 'Il n’a rien dit de précis ? D’habitude, il est précis.'],
        ]], [['basile', 'Un quelqu’un, ce n’est pas une source.', 'Il referme son carnet.']]),
        { pose: { basileVu: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Sortir', dessin: 'porte', si: { basileVu: true }, va: 's4-rue', vers: 520 },
    ],
  },
  's4-pons': {
    partie: 'Soir 4', titre: 'L’ardoise', lieu: 'interieur', provisoire: true, variante: 'pons', largeur: 240, entree: 30, minutes: [3, 5], but: 'Remettre, ou non, le message de Victor',
    objets: [
      { id: 'ardoise', x: 90, nom: 'Lire l’ardoise', dessin: 'ardoise', fais: [['note', '« Me doivent : la mairie. L’église. Anselme V., 12 F. » La dernière ligne n’a jamais été effacée.']] },
      { id: 'pons', x: 160, nom: 'Parler à Pons', qui: 'pons', dessin: 'table', fais: [
        ['pons', 'C’est fermé. Sauf si c’est pour payer.'],
        { dechiffrer: 'francs' },
        remise('m6', '« Je n’ai pas oublié tes douze francs. »', ['Le dire mot pour mot', [
          ['pons', 'Anselme ?', 'Il s’assoit sur une pierre à graver.'],
          ['pons', 'Je lui ai gravé son nom gratis, à ce voleur. Avec les intérêts, ça fait… Non. Ça fait douze francs.'],
        ]], ['Dire qu’Anselme le salue', [
          ['pons', 'Anselme ne saluait personne. Mais c’est gentil d’avoir inventé.'],
        ]], [['pons', 'Alors bonsoir.', 'Il souffle la lampe avant qu’elle soit sortie.']]),
        { pose: { ponsVu: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Sortir', dessin: 'porte', si: { ponsVu: true }, va: 's4-rue', vers: 630 },
    ],
  },
  's4-colette': {
    partie: 'Soir 4', titre: 'La dernière page', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 26, minutes: [5, 7], but: 'Lire le huitième message',
    objets: [
      { id: 'creature', x: 196, nom: 'Ouvrir la dernière page', dessin: 'creature', fais: [
        { si: { coletteVu: true }, puis: [['maud', 'À la prochaine. C’était moi, la prochaine.']], sinon: [
          ['maud', 'Il en reste un. Tu l’as dit en dernier, et tu ne m’as pas donné de nom.'],
          { dechiffrer: 'colette' },
          { cine: 'C07' },
          { choix: 'm8', question: '« C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne. »', options: [
            { v: 'juste', texte: 'Le recopier tel quel', puis: [['note', 'Je n’ai rien arrangé. Même pas la ponctuation.']] },
            { v: 'adouci', texte: 'Écrire : « Fais de ton mieux. »', puis: [['note', 'C’est plus facile à relire.']] },
            { v: 'garde', texte: 'Arracher la page', puis: [['note', 'La page flotte un moment, puis elle prend l’eau.']] },
          ] },
          { pose: { coletteVu: true } },
        ] },
      ] },
      { id: 'elle', x: 236, nom: 'Rester', dessin: 'rien', si: { coletteVu: true }, va: 's4-elle' },
    ],
  },
  's4-elle': {
    partie: 'Soir 4', titre: 'Le sien', lieu: 'pontLarge', provisoire: true, largeur: 300, entree: 150, minutes: [6, 8], but: 'Attendre qu’elle parle',
    objets: [
      { id: 'creature', x: 196, nom: 'Attendre', dessin: 'creature', fais: [
        { si: { basile: 'mensonge', excuse: 'non' }, puis: [
          { lueur: [], geste: 'Elle commence, puis s’éteint. Elle regarde vers la maison de Basile.' },
          ['maud', 'Je sais. J’ai dit « rien d’utile », devant toi, et c’était faux.'],
          { lueur: [], geste: 'Longtemps, seulement la pluie. Puis elle se penche.' },
        ] },
        ['maud', 'Tu as parlé pour tout le monde. Et toi ?'],
        { cine: 'C08' },
        { dechiffrer: 'elle' },
        ['maud', 'Je reviens demain. Avec cinq personnes, ou toute seule.'],
        { lueur: ['tapi', 'sime'], geste: 'Quatre éclats, tout bas.' },
        { noir: 'Cinquième soir' },
        { va: 's5-loge' },
      ] },
    ],
  },
};
