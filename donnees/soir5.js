const present = (id, x, nom, si, fais) => ({ id, x, nom, qui: id, si, fais });

export const SOIR5 = {
  's5-loge': {
    partie: 'Soir 5', titre: 'L’eau dans la loge', lieu: 'loge', provisoire: true, variante: 'crue', largeur: 240, entree: 34, minutes: [4, 6], but: 'Rejoindre le quai',
    objets: [
      { id: 'carnet', x: 88, nom: 'Ramasser le carnet', dessin: 'carnetTrempe', fais: [
        ['note', 'Il est tombé dans l’eau. L’encre est partie, le papier est resté.'],
        ['maud', 'Bon. Il va falloir que je m’en souvienne.'], { pose: { carnetPerdu: true } },
      ] },
      { id: 'suzanne', x: 170, nom: 'Parler à Suzanne', qui: 'suzanne', fais: [
        { si: { m2: 'juste' }, puis: [['suzanne', 'Je n’ai pas changé l’ampoule. Elle tient quand même.'], ['suzanne', 'Zanne ou maman, je descends la chercher.']],
          sinon: [{ si: { m1: ['juste', 'adouci'] }, puis: [['suzanne', 'J’ai pris la botte. Je ne sais pas ce que j’en ferai.']], sinon: [['suzanne', 'Je mets une neuve. Si l’eau monte, au moins on verra jusqu’où.']] }] },
        ['suzanne', 'Le feu tiendra jusqu’à minuit. Après, l’eau est dans le boîtier.'],
        { pose: { suzanne5: true } },
      ] },
      { id: 'sortie', x: 224, nom: 'Sortir sur le quai', dessin: 'porte', si: { carnetPerdu: true, suzanne5: true }, fais: [{ cine: 'C09' }, { va: 's5-quai' }] },
    ],
  },
  's5-quai': {
    partie: 'Soir 5', titre: 'Le quai', lieu: 'quaiFoule', provisoire: true, largeur: 560, entree: 40, minutes: [8, 11], but: 'Trouver Loisel dans la foule',
    indices: ['Ceux qui viennent dépendent des messages remis'],
    objets: [
      { id: 'vide', x: 96, nom: 'Compter les gens', dessin: 'rien', fais: [
        { si: { quai5: true }, puis: [['note', 'Ils sont au moins cinq. Je les connais tous.']], sinon: [['note', 'Ils ne sont pas cinq. Je recompte.']] },
      ] },
      present('helene', 140, 'Parler à Hélène', { heleneVient: true }, [['helene', 'Mon mari tient le parapluie. Le second. Il voulait savoir qui j’ai attendu.']]),
      present('paul', 190, 'Parler à Paul', { paulVient: true }, [['paul', 'Je ne m’approche pas du bord. Je regarde d’ici.', 'Il a mis des gants, une paire entière.']]),
      present('enfant', 240, 'Parler aux enfants', { enfantsVient: true }, [['enfant', 'On fait deux coups, un silence. Et en face, ils font pareil !'], ['enfant', 'Sous l’image du pilier, il y a le même signe que le sien. C’est « porter », hein ?']]),
      present('pons', 285, 'Parler à Pons', { ponsVient: true }, [['pons', 'Je viens pour une affaire de douze francs. Ne faites pas cette tête.']]),
      present('basile', 335, 'Parler à Basile', {}, [
        { si: { m5: 'juste' }, puis: [['basile', 'La troisième part la première. J’ai vidé ce côté du quai.', 'Il montre une corde tendue, bien droite.']],
          sinon: [['basile', 'Je n’arrive pas à dire laquelle va lâcher. Restez loin de toutes.']] },
        { si: { basile: 'mensonge' }, puis: [['basile', 'Les charges ont pris l’eau, elles attendent depuis hier. J’ai une heure, pas plus.']], sinon: [['basile', 'Posées ce matin, au sec. J’ai toute la nuit, si l’eau veut bien.']] },
      ]),
      { id: 'loisel', x: 430, nom: 'Rejoindre Loisel', qui: 'loisel', va: 's5-lecture' },
    ],
  },
  's5-lecture': {
    partie: 'Soir 5', titre: 'Le procès-verbal', lieu: 'quaiFoule', provisoire: true, largeur: 560, entree: 400, minutes: [4, 7], but: 'Décider pour Loisel',
    indices: ['La réponse du soir 1 est lue devant tout le monde'],
    objets: [
      { id: 'loisel', x: 440, nom: 'Écouter Loisel', qui: 'loisel', fais: [
        ['loisel', 'Procès-verbal de la première audience.', 'Il lit trop vite. La feuille boit la pluie.'],
        { si: { pv: 'aveu' }, puis: [['loisel', '« J’ai pris des gens. » Dicté et signé par l’interprète.'], ['foule', 'Vous l’avez écrit vous-même, madame !']] },
        { si: { pv: 'doute' }, puis: [['loisel', '« L’interprète hésite sur un mot. »'], ['foule', 'Lequel ?', 'Des têtes se tournent vers Maud.']] },
        { si: { pv: 'tu' }, puis: [['loisel', '« Rien de clair. » Voilà. Cinq soirs, et rien de clair.'], ['foule', 'On l’a payée pour ça ?']] },
        { si: { piece: 'prise' }, puis: [['note', 'La pièce 412 est dans ma manche. Le tampon est encore lisible : A. L.']] },
        { si: { piece: 'copie' }, puis: [['note', 'Ma copie est dans ma manche. Mon écriture, contre la sienne.']] },
        { si: { piece: 'laissee' }, puis: [['note', 'Il a une clé à la main. Une petite, de tiroir.']] },
        { si: { m7: 'adouci' }, puis: [['note', 'De sa poche dépasse une feuille pliée. « Il y a quelqu’un ? »']] },
        { choix: 'loisel', question: 'Il replie la feuille. Il attend.', options: [
          { v: 'accuse', texte: 'L’accuser devant tous', puis: [
            ['maud', 'A. L. C’est vous. Vous teniez le guichet trois.'],
            ['maud', 'Colette Oriel avait corrigé un mot. Vous avez tamponné la correction, et la barrière est restée fermée.'],
            ['loisel', 'Je tamponnais deux cents papiers par jour.', 'Il cherche quelqu’un des yeux.'],
            { si: { piece: 'prise' }, puis: [['foule', 'Faites voir. Faites passer !', 'La pièce 412 va de main en main, sous les parapluies.']] },
            { si: { piece: 'copie' }, puis: [['foule', 'C’est votre écriture, ça, pas la sienne.']] },
            { si: { piece: 'laissee' }, puis: [['foule', 'Et la preuve, elle est où ?'], ['loisel', 'Il n’y a pas de preuve.', 'Il serre la clé dans son poing.']] },
          ] },
          { v: 'seul', texte: 'Lui parler seul', puis: [
            ['maud', 'Vous ne l’avez pas brûlée.'],
            ['loisel', 'Je l’ai lue le lendemain. Le lendemain, vous comprenez ? Ça ne servait plus à rien.'],
            { si: { piece: 'laissee' }, puis: [
              ['loisel', 'Je l’ai laissée au guichet trois. À traiter.', 'Il donne la clé à Basile, puis il monte sur une caisse.'],
              ['loisel', 'Écoutez-moi. C’est moi qui l’avais, le bon mot.', 'Personne ne crie.'],
            ], sinon: [['loisel', 'Demain, je le dirai. Demain.'], ['maud', 'Il est onze heures et demie.']] },
          ] },
          { v: 'tait', texte: 'Se taire', puis: [
            ['note', 'Il replie la feuille en quatre, puis en huit.'],
            ['loisel', 'Allez-y, Madame Serein. Qu’on en finisse.', 'Il ne regarde pas la pierre du mémorial. On la voit pourtant d’ici.'],
          ] },
        ] },
        { va: 's5-pont' },
      ] },
    ],
  },
  's5-pont': {
    partie: 'Soir 5', titre: 'Elle s’avance', lieu: 'pontCrue', provisoire: true, largeur: 340, entree: 26, minutes: [4, 5], but: 'Aller se placer entre elle et le quai',
    objets: [
      { id: 'feu', x: 88, nom: 'Regarder le feu', dessin: 'feu', fais: [['note', 'L’eau touche le socle. Il tient, il grésille.']] },
      { id: 'foule', x: 128, nom: 'Se retourner', dessin: 'rien', fais: [
        { si: { quai5: true }, puis: [['foule', 'Laissez-la passer ! Laissez-la écouter !']], sinon: [['foule', 'Revenez ! Elle va vous prendre !']] },
      ] },
      { id: 'creature', x: 240, nom: 'Se placer devant elle', dessin: 'creature', va: 's5-phrase' },
    ],
  },
  's5-phrase': {
    partie: 'Soir 5', titre: 'Je vous…', lieu: 'pontCrue', provisoire: true, largeur: 340, entree: 190, minutes: [6, 8], but: 'Traduire, seule, sans carnet',
    indices: ['La phrase de l’opening, dix-neuf ans après'],
    debut: [
      { lueur: ['na', 'su', 'keso'], geste: 'Trois signes. Les mêmes, dans le même ordre. La ville entière les a déjà vus.' },
      ['foule', 'Qu’est-ce qu’elle dit ? Qu’est-ce qu’elle dit ?'],
      ['foule', 'Prendre ! C’est dans le lexique ! Elle a dit prendre !'],
      { choix: 'voix', question: 'Maud se tourne vers le quai.', options: [
        { v: 'traduit', texte: 'Traduire', puis: [{ phraseFinale: true }] },
        { v: 'tait', texte: 'Ne rien dire', puis: [['note', 'Je ferme la bouche. J’ouvre le parapluie.']] },
      ] },
      { fin: true },
      { si: { fin: 'bac' }, puis: [
        ['foule', 'Porter ? Elle a dit porter ?'],
        { si: { m2: ['juste', 'adouci'] }, puis: [['suzanne', 'Poussez-vous. Ma fille est en face.', 'Elle marche la première. La créature baisse la main jusqu’au quai.']],
          sinon: [['suzanne', 'Poussez-vous. Dix-neuf ans que je l’éclaire.', 'Elle marche la première. La créature baisse la main jusqu’au quai.']] },
        { cine: 'C10' },
      ] },
      { si: { fin: 'prend' }, puis: [
        ['maud', 'Il y a dix-neuf ans, on vous a dit autre chose.', 'Quatre personnes avancent. Les autres reculent d’un pas.'],
        { cine: 'C11' },
      ] },
      { si: { fin: 'conforme' }, puis: [
        ['loisel', 'La riveraine consent. Signez ici.', 'La plume est sèche, cette fois. Il faut appuyer.'],
        { cine: 'C12' },
      ] },
      { si: { fin: 'sans' }, puis: [
        ['foule', 'Je vous…', 'Hélène commence. Elle s’arrête.'],
        ['foule', 'Je vous porterai.', 'C’est Pons, puis les enfants, puis tout le quai.'],
        { cine: 'C13' },
      ] },
      { va: 'e-pont' },
    ],
  },
};

// L'épilogue refait le trajet du prologue. Chaque lieu change avec la fin.
export const EPILOGUE = {
  'e-pont': {
    partie: 'Épilogue', titre: 'Le même trajet', lieu: 'epilogue', provisoire: true, largeur: 420, entree: 30, minutes: [2, 3], but: 'Marcher jusqu’à la place',
    objets: [
      { id: 'feu', x: 120, nom: 'Regarder le feu', dessin: 'feu', fais: [
        { si: { fin: 'bac' }, puis: [['note', 'Il n’y a plus de pont, plus de feu. On a gardé le socle. Des gens s’y assoient pour attendre.']] },
        { si: { fin: 'prend' }, puis: [['note', 'De l’île, on voyait très bien le feu. On ne savait pas s’ils nous voyaient.']] },
        { si: { fin: 'conforme' }, puis: [['suzanne', 'Deux coups. Un silence.', 'Elle regarde le fleuve. Rien.'], ['suzanne', 'Je vais remettre une soixante.']] },
        { si: { fin: 'sans' }, puis: [['note', 'Quelqu’un a accroché une lampe de poche à côté du feu. En dessous, au crayon : « Servez-vous. »']] },
      ] },
      { id: 'homme', x: 250, nom: 'Parler à Basile', qui: 'basile', si: { fin: ['bac', 'conforme', 'sans'] }, fais: [
        { si: { m5: 'juste' }, puis: [['basile', 'La troisième, puis les autres. Personne n’était dessous.'], ['basile', 'Il me doit une maquette.']],
          sinon: [['basile', 'On a eu de la chance. Je n’aime pas ce mot.']] },
      ] },
      { id: 'place', x: 390, nom: 'Continuer', dessin: 'porteRue', va: 'e-place' },
    ],
  },
  'e-place': {
    partie: 'Épilogue', titre: 'La pierre', lieu: 'memorial', provisoire: true, variante: 'jour', largeur: 380, entree: 30, minutes: [3, 5], but: 'Partir',
    objets: [
      { id: 'noms', x: 108, nom: 'Lire les noms', dessin: 'stele', fais: [
        { si: { fin: 'bac' }, puis: [['pons', 'Vingt-neuf noms à reboucher. Les douze autres, ils ont leur tombe là-bas.', 'Il rebouche un prénom, du bout du pouce.']] },
        { si: { fin: 'prend' }, puis: [['note', 'Je suis revenue, une heure. Soixante-neuf noms. Le mien est bien écrit, au moins.']] },
        { si: { fin: 'conforme' }, puis: [['note', 'Soixante-quatre noms. La gerbe est neuve. Le reçu est encore dedans.']] },
        { si: { fin: 'sans' }, puis: [['enfant', 'Penche, penche, la Kesoku…'], ['enfant', 'On a changé la fin. Personne ne nous a grondés.']] },
      ] },
      { id: 'loisel', x: 210, nom: 'Parler à Loisel', qui: 'loisel', si: { fin: ['bac', 'conforme', 'sans'] }, fais: [
        { si: { fin: 'conforme' }, puis: [['loisel', 'Votre prime. Sans incident.', 'L’enveloppe est épaisse.']],
          sinon: [['loisel', 'Je n’ai plus de bureau. Je tamponne les tickets du bac.', 'Il montre un tampon neuf. « Reçu. »']] },
      ] },
      { id: 'valise', x: 330, nom: 'Prendre la valise', dessin: 'valise', fais: [
        { si: { m8: 'juste' }, puis: [['maud', 'Je parle.', 'Il n’y a personne. Elle le dit quand même.']], sinon: [['note', 'Je cherche une phrase à moi. J’en ai plusieurs, toutes un peu arrangées.']] },
        { cine: 'C14' },
        { generique: true },
      ] },
    ],
  },
};
