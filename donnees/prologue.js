// Prologue et soir 1. Une réplique : [qui, texte, geste]. Les autres étapes sont décrites dans recit.js.
export const PROLOGUE = {
  'p-pont': {
    partie: 'Prologue', titre: 'L’arrivée', lieu: 'pont', minutes: [2, 3], but: 'Traverser le pont jusqu’à la barrière',
    indices: ['Elle se penche quand Maud approche, et ne frappe pas'],
    debut: [
      { cine: 'C01' },
      { audience: 'arrivee' },
      ['loisel', 'Madame Serein ! N’allez pas plus loin.', 'Il reste loin, derrière la barrière.'],
      ['loisel', 'Elle fait ça avec tout le monde. Venez, vous êtes trempée.'],
      { va: 'p-place' },
    ],
  },
  'p-place': {
    partie: 'Prologue', titre: 'La place de la mairie', lieu: 'place', provisoire: true, largeur: 330, entree: 30, minutes: [1, 2], but: 'Entrer à la mairie',
    objets: [
      { id: 'affiche', x: 92, nom: 'Lire l’affiche', dessin: 'affiche', fais: [{ lire: 'arrete' }] },
      { id: 'passante', x: 165, nom: 'Parler à la passante', qui: 'passante', fais: [
        ['passante', 'C’est vous, l’interprète ? On vous voyait plus grande.'],
        ['maud', 'On me le dit souvent.'],
        ['passante', 'Dites-lui de partir, et poliment. Après, vous serez tranquille.', 'Elle serre le col de son manteau.'],
      ] },
      { id: 'porte', x: 262, nom: 'Entrer à la mairie', dessin: 'porte', va: 'p-bureau' },
    ],
  },
  'p-bureau': {
    partie: 'Prologue', titre: 'Le contrat', lieu: 'bureau', provisoire: true, largeur: 230, entree: 30, minutes: [2, 3], but: 'Signer le contrat',
    objets: [
      { id: 'portraits', x: 74, nom: 'Regarder les photos', dessin: 'cadres', fais: [
        ['note', 'Six maires. Le même pont derrière chacun. Sur les plus vieilles photos, il n’y a pas de pont.'],
      ] },
      { id: 'loisel', x: 160, nom: 'Parler au maire', qui: 'loisel', dessin: 'bureau', fais: [
        ['loisel', 'Armand Loisel. Pardonnez le désordre, on déménage les archives à l’étage. À cause de l’eau.', 'Il range un tampon dans un tiroir déjà fermé.'],
        ['loisel', 'La loi est simple. Trente ans au même endroit, et on est riverain. Un riverain, on l’écoute avant de l’expulser.'],
        ['maud', 'Dans sa langue.'],
        ['loisel', 'Dans sa langue. Cinq soirs, cinq audiences, une signature. Votre prédécesseure nous a laissé un lexique.'],
        { lire: 'lexique' },
        ['maud', 'Elle ne traduit plus ?'],
        ['loisel', 'Madame Oriel a disparu avec les autres.', 'Il redresse le contrat pour qu’il soit bien parallèle au bord.'],
        ['loisel', 'On m’a dit qu’avec vous, personne ne se fâche.'],
        { choix: 'accord', options: [
          { v: 'arrange', texte: '« J’arrange les phrases. »', puis: [['loisel', 'C’est exactement ce qu’il nous faut.']] },
          { v: 'traduit', texte: '« Je traduis, c’est tout. »', puis: [['loisel', 'Bien sûr. L’un n’empêche pas l’autre.']] },
        ] },
        { lire: 'contrat' },
        ['loisel', 'La chambre donne sur le pont. C’était la seule de libre, je suis désolé.'],
        { cine: 'C02' },
        { va: 'p-chambre' },
      ] },
    ],
  },
  'p-chambre': {
    partie: 'Prologue', titre: 'La chambre', lieu: 'chambre', provisoire: true, largeur: 215, entree: 30, minutes: [3, 4], but: 'Se coucher, ou regarder le pont',
    objets: [
      { id: 'contrat', x: 72, nom: 'Relire le contrat', dessin: 'valise', fais: [
        { lire: 'clause9' }, ['note', 'Une prime pour qu’il ne se passe rien. J’ai déjà signé pire.'],
      ] },
      { id: 'lexique', x: 112, nom: 'Ouvrir le lexique', dessin: 'table', fais: [
        { lire: 'lexique' }, ['note', 'Deux signes, un seul mot. Une mairie qui économise l’encre.'],
      ] },
      { id: 'fenetre', x: 160, nom: 'Regarder par la fenêtre', dessin: 'fenetre', fais: [
        ['note', 'Le feu du pont clignote. Deux coups. Un silence.'],
        { lueur: ['na', 'su', 'pusi'], geste: 'Au loin, elle répond. Trois mots, lents.' },
        ['note', 'Il y a quelqu’un, là-bas, qui lui parle avec une ampoule.'],
        { pose: { feuVu: true } },
      ] },
      { id: 'lit', x: 196, nom: 'Dormir', dessin: 'lit', si: { feuVu: true }, fais: [{ noir: 'Premier soir' }, { va: 's1-quai' }] },
    ],
  },
};

export const SOIR1 = {
  's1-quai': {
    partie: 'Soir 1', titre: 'Le quai', lieu: 'quai', provisoire: true, largeur: 420, entree: 30, minutes: [2, 3], but: 'Rejoindre la loge du pont',
    indices: ['Suzanne change l’ampoule contre les ordres'],
    objets: [
      { id: 'echelle', x: 130, nom: 'Lire l’échelle de crue', dessin: 'echelle', fais: [
        ['note', 'Un trait gravé, plus haut que ma tête. À côté, à la craie : hier, avant-hier. Les traits se rapprochent.'],
      ] },
      { id: 'basile', x: 235, nom: 'Parler à l’homme au carnet', qui: 'basile', fais: [
        ['basile', 'Deux centimètres. Hier, un et demi.', 'Il ne lève pas les yeux de sa règle.'],
        ['maud', 'C’est beaucoup ?'],
        ['basile', 'C’est cinq jours. Les débris du pont font barrage. Il faut le faire sauter, et elle est dessus.'],
        ['basile', 'En face, c’était Rive-Basse. Il n’en reste rien.'],
        ['basile', 'Basile Roux. Je m’occupe des explosifs.'],
      ] },
      { id: 'loge', x: 372, nom: 'Frapper à la loge', dessin: 'porteLoge', va: 's1-loge' },
    ],
  },
  's1-loge': {
    partie: 'Soir 1', titre: 'La gardienne', lieu: 'loge', provisoire: true, largeur: 240, entree: 34, minutes: [4, 6], but: 'Se faire ouvrir la barrière',
    indices: ['Suzanne se penche pour entendre sous la pluie'],
    objets: [
      { id: 'ampoules', x: 78, nom: 'Regarder la caisse', dessin: 'caisse', fais: [
        { lire: 'ampoule' },
        ['suzanne', 'Reposez ça doucement. C’est du verre.'],
      ] },
      { id: 'botte', x: 112, nom: 'Regarder l’étagère', dessin: 'botte', fais: [
        ['note', 'Une botte d’enfant. Une seule. Elle est cirée.'],
        ['suzanne', 'Trouvée sur le quai. Personne n’est venu la chercher.'],
      ] },
      { id: 'chaise', x: 146, nom: 'S’asseoir', dessin: 'chaises', fais: [
        ['suzanne', 'Pas celle-là.', 'Elle pousse l’autre chaise du pied.'],
      ] },
      { id: 'suzanne', x: 182, nom: 'Parler à la gardienne', qui: 'suzanne', fais: [
        { si: { suzanne1: true }, puis: [['suzanne', 'La barrière est ouverte. Faites avec le feu, moi je ne touche à rien.']], sinon: [
          ['suzanne', 'Parlez plus fort, la pluie tape sur la tôle.', 'Elle se penche vers Maud, une main derrière l’oreille.'],
          ['maud', 'Je viens pour l’audience !'],
          ['suzanne', 'Ah. L’autre interprète venait avec un parapluie aussi.', 'Elle se redresse.'],
          ['suzanne', 'Elle se mettait devant le feu. Ouvert, fermé. Ça faisait des morceaux de lumière.'],
          ['maud', 'Et elle répondait ?'],
          ['suzanne', 'Il faut une ampoule neuve tous les onze jours. On m’a coupé le budget, alors je les achète.'],
          ['suzanne', 'Quand elle a fini de parler, attendez. Elle aime bien qu’on attende.'],
          { pose: { suzanne1: true } },
        ] },
      ] },
      { id: 'pont', x: 224, nom: 'Aller sur le pont', dessin: 'porte', si: { suzanne1: true }, va: 's1-audience' },
    ],
  },
  's1-audience': {
    partie: 'Soir 1', titre: 'Première audience', lieu: 'pont', minutes: [12, 16], but: 'Parler avec elle, et lire ce qu’elle dit',
    indices: ['Elle se penche dès que Maud approche', 'Le lexique donne le même sens à deux signes', 'Une trace de gomme à côté de keso'],
    note: 'Prototype validé : ses énigmes ne changent pas. La scène s’arrête quand l’aveu est lu.',
    debut: [
      { audience: 'aveu' },
      ['note', 'Je l’ai relue trois fois. C’est bien ce qu’elle dit.'],
      { va: 's1-retour' },
    ],
  },
  's1-retour': {
    partie: 'Soir 1', titre: 'La loge, après', lieu: 'loge', provisoire: true, largeur: 240, entree: 210, minutes: [2, 3], but: 'Rentrer en ville',
    objets: [
      { id: 'suzanne', x: 170, nom: 'Parler à la gardienne', qui: 'suzanne', fais: [
        ['suzanne', 'Vous avez une tête à boire quelque chose de chaud.'],
        ['maud', 'Elle a parlé des disparus.'],
        ['suzanne', 'Les ampoules de soixante watts tiennent mieux. Les quarante, elles lâchent au premier gel.', 'Elle tourne le dos et dévisse une ampoule qui marche.'],
        ['suzanne', 'Qu’est-ce que vous allez écrire ?'],
        { choix: 'suzanneSait', options: [
          { v: 'dit', texte: '« Qu’elle a pris des gens. »', puis: [['suzanne', 'Bon.', 'Le feu du pont s’éteint une seconde. Puis elle le rallume.']] },
          { v: 'tait', texte: '« Je ne sais pas encore. »', puis: [['suzanne', 'C’est une réponse, ça. On ne m’en donne pas souvent.']] },
        ] },
        { pose: { suzanne2: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Aller à la mairie', dessin: 'porte', si: { suzanne2: true }, va: 's1-bureau' },
    ],
  },
  's1-bureau': {
    partie: 'Soir 1', titre: 'Le procès-verbal', lieu: 'bureau', provisoire: true, largeur: 230, entree: 30, minutes: [3, 4], but: 'Dicter le procès-verbal',
    objets: [
      { id: 'encrier', x: 84, nom: 'Regarder les tampons', dessin: 'tampons', fais: [
        ['note', 'Reçu. Refusé. Traité. À traiter. Le dernier est le plus usé.'],
      ] },
      { id: 'loisel', x: 160, nom: 'Faire son rapport', qui: 'loisel', dessin: 'bureau', fais: [
        ['loisel', 'Asseyez-vous. J’ai fait du café, il est mauvais.', 'Sa plume est déjà trempée.'],
        ['loisel', 'On vous a vues d’ici, toutes les deux. Alors ? Qu’est-ce qu’elle dit ?'],
        { choix: 'pv', question: 'Que dicte Maud ?', options: [
          { v: 'aveu', texte: '« J’ai pris des gens. »', puis: [
            ['loisel', 'Mot pour mot ?', 'Il l’écrit avant qu’elle réponde.'],
            ['loisel', 'Les familles vont pouvoir dormir. Merci, Madame Serein.'],
          ] },
          { v: 'doute', texte: '« Un mot est douteux. »', puis: [
            ['loisel', 'Le lexique est officiel.', 'Il souligne quelque chose, une fois, puis une autre.'],
            ['loisel', 'J’écris donc : l’interprète hésite. C’est votre nom qui sera en bas.'],
          ] },
          { v: 'tu', texte: '« Rien de clair ce soir. »', puis: [
            ['loisel', 'Rien.', 'Il pose sa plume. Il regarde le parapluie, puis le pont.'],
            ['loisel', 'Vous êtes restée longtemps, pour rien.'],
          ] },
        ] },
        { cine: 'C03' },
        ['loisel', 'À demain. Il paraît que ça va tomber plus fort.'],
        { va: 's1-chambre' },
      ] },
    ],
  },
  's1-chambre': {
    partie: 'Soir 1', titre: 'La fenêtre', lieu: 'chambre', provisoire: true, largeur: 215, entree: 30, minutes: [2, 3], but: 'Finir la journée',
    indices: ['Le nom que la créature donne à Maud : sino. Le lexique le contient'],
    objets: [
      { id: 'carnet', x: 112, nom: 'Écrire', dessin: 'table', fais: [
        { si: { pv: 'aveu' }, puis: [['note', 'J’ai fait mon travail. La phrase était courte.']] },
        { si: { pv: 'doute' }, puis: [['note', 'Une trace de gomme. Quelqu’un a hésité avant moi, à cet endroit précis.']] },
        { si: { pv: 'tu' }, puis: [['note', 'J’ai dit « rien ». C’est la première fois que je rends une page blanche.']] },
      ] },
      { id: 'fenetre', x: 160, nom: 'Regarder le pont', dessin: 'fenetre', fais: [
        { lueur: ['sino'], geste: 'Deux éclats, vers la fenêtre. Elle ne me les a pas dits sur le pont.' },
        ['note', 'Un signe que je n’ai pas demandé. Il est peut-être pour moi.'],
        { pose: { nom1: true } },
      ] },
      { id: 'lit', x: 196, nom: 'Dormir', dessin: 'lit', si: { nom1: true }, fais: [{ noir: 'Deuxième soir' }, { va: 's2-memorial' }] },
    ],
  },
};
