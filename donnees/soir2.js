// Une mauvaise liasse fait du bruit : on ne trouve pas la date en les essayant toutes, l'index et le tableau de service la donnent.
const RATE = [['note', 'Une chemise vide. Le tiroir grince jusqu’au bout du couloir.'], ['veilleur', 'Il y a quelqu’un ?'], ['note', 'J’ai le temps de ressortir. Pas celui de chercher au hasard.'], { va: 's2-registre', x: 486 }];

export const SOIR2 = {
  's2-memorial': {
    partie: 'Soir 2', titre: 'La place du mémorial', lieu: 'memorial', provisoire: true, largeur: 380, entree: 30, minutes: [4, 6], but: 'Rejoindre le pont pour la deuxième audience',
    indices: ['64 noms, 41 sans corps', 'La gerbe est payée par Loisel lui-même'],
    objets: [
      { id: 'noms', x: 108, nom: 'Lire les noms', dessin: 'stele', fais: [
        ['note', 'Soixante-quatre noms. Devant quarante et un, une petite croix gravée après coup.'],
        ['note', 'Oriel, Colette. Quillet, Lise, 7 ans. Roux, Étienne, maçon.'],
      ] },
      { id: 'gerbe', x: 150, nom: 'Regarder la gerbe', dessin: 'gerbe', fais: [
        { lire: 'gerbe' }, { pose: { gerbeLue: true } },
      ] },
      { id: 'enfants', x: 222, nom: 'Écouter les enfants', qui: 'enfant', fais: [
        ['enfant', 'Penche, penche, la Kéwikou…', 'Trois enfants sautent dans une flaque, à tour de rôle.'],
        ['maud', 'C’est quoi, la suite ?'],
        ['enfant', 'On n’a pas le droit de la dire à la dame de la mairie.'],
      ] },
      { id: 'facture', x: 282, nom: 'Parler au graveur', qui: 'pons', fais: [
        ['pons', 'Octave Pons, marbrerie. J’attends qu’on me paye, comme tout le monde.', 'Il époussette une lettre du bout du doigt.'],
        { lire: 'facture' },
        ['pons', 'Vingt-trois tombes, quarante et une croix.'],
      ] },
      { id: 'pont', x: 346, nom: 'Aller au pont', dessin: 'porteRue', si: { gerbeLue: true }, va: 's2-pilier' },
    ],
  },
  's2-pilier': {
    partie: 'Soir 2', titre: 'Ce qu’elle éclaire', lieu: 'pont', minutes: [4, 6], but: 'Comprendre ce que montre sa lumière',
    indices: ['La gravure du bac ne montre aucun bateau', 'Le signe keso est gravé sous l’image'],
    note: 'Suite du prototype validé : elle éclaire le pilier, la plaque se lit parapluie fermé.',
    debut: [
      { audience: 'pilier' },
      ['suzanne', 'C’est l’heure ! La mairie coupe le feu à onze heures, maintenant.', 'Le feu s’éteint. Le parapluie de Maud ne veut plus rien dire.'],
      { va: 's2-loge' },
    ],
  },
  's2-loge': {
    partie: 'Soir 2', titre: 'La pièce qui manque', lieu: 'loge', provisoire: true, largeur: 240, entree: 210, minutes: [2, 3], but: 'Trouver qui a déjà vu ce signe',
    objets: [
      { id: 'plan', x: 90, nom: 'Regarder le plan au mur', dessin: 'plan', fais: [{ lire: 'plan' }] },
      { id: 'suzanne', x: 165, nom: 'Parler à la gardienne', qui: 'suzanne', fais: [
        { si: { suzanneSait: 'dit' }, puis: [['suzanne', 'Hier, vous avez dit « pris ». J’ai changé l’ampoule deux fois pour rien.']], sinon: [['suzanne', 'Alors ? Vous savez, maintenant ?']] },
        ['maud', 'Le bac, sur la gravure. Il était amarré où ?'],
        ['suzanne', 'Quel bac ? Ma grand-mère disait « prendre le bac ». Elle disait aussi « lui dire merci ».'],
        ['maud', 'À qui ?'],
        ['suzanne', 'J’ai changé le joint du robinet, il goutte encore.', 'Elle regarde ses mains.'],
        ['suzanne', 'L’autre interprète est allée au registre, deux jours avant l’eau. Elle est ressortie sans son papier.'],
        ['suzanne', 'La nuit, il n’y a qu’un veilleur. Il a l’oreille fine, sauf quand ça tombe fort.'],
        { pose: { registre: true } },
      ] },
      { id: 'sortie', x: 34, nom: 'Aller au registre', dessin: 'porte', si: { registre: true }, va: 's2-registre' },
    ],
  },
  's2-registre': {
    partie: 'Soir 2', titre: 'La verrière', lieu: 'registre', provisoire: true, largeur: 620, entree: 26, minutes: [6, 9], but: 'Atteindre les guichets sans être vue',
    veille: { garde: [170, 540], cachettes: [150, 262, 374, 486], pris: [
      ['veilleur', 'Holà. C’est fermé, madame.', 'Il baisse sa lanterne pour ne pas éblouir.'],
      ['veilleur', 'Allez, rentrez chez vous. Je n’ai rien vu, ça m’évite un formulaire.'],
    ] },
    indices: ['La pluie couvre les pas'],
    objets: [
      { id: 'verriere', x: 60, nom: 'Écouter', dessin: 'seau', fais: [
        ['note', 'La pluie arrive par paquets. Quand elle cogne sur la verrière, je n’entends plus mes propres pas.'],
      ] },
      { id: 'guichets', x: 596, nom: 'Entrer aux guichets', dessin: 'porte', va: 's2-guichets' },
    ],
  },
  's2-guichets': {
    partie: 'Soir 2', titre: 'La pièce 412', lieu: 'guichets', provisoire: true, largeur: 330, entree: 26, minutes: [9, 13], but: 'Retrouver le papier de l’interprète',
    indices: ['Les initiales A. L. sur le tampon', 'Une pièce jamais traitée n’est jamais partie du guichet'],
    objets: [
      { id: 'index', x: 66, nom: 'Lire l’index', dessin: 'pupitre', fais: [{ lire: 'index' }, { pose: { indexLu: true } }] },
      { id: 'avis', x: 108, nom: 'Lire l’avis au personnel', dessin: 'affiche', fais: [{ lire: 'avis' }] },
      { id: 'planning', x: 146, nom: 'Lire le tableau de service', dessin: 'affiche', fais: [{ lire: 'service' }] },
      { id: 'rayon', x: 188, nom: 'Chercher dans les rayonnages', dessin: 'rayon', si: { indexLu: true }, fais: [
        ['note', '411. 413. Entre les deux, la poussière fait un trait net. Il n’y a jamais eu de dossier ici.'],
      ] },
      { id: 'tiroirs', x: 262, nom: 'Ouvrir un tiroir', dessin: 'guichet', si: { indexLu: true }, fais: [
        { si: { trouve412: true }, puis: [['note', 'Le tiroir est vide, maintenant.']], sinon: [
          { choix: 'tiroir', libre: true, question: 'Quel guichet ?', options: [
            { v: '1', texte: 'Guichet 1', puis: [['note', 'Des actes de naissance. Des actes de décès. Rangés ensemble, par ordre alphabétique.']] },
            { v: '2', texte: 'Guichet 2', puis: [['note', 'Des querelles de haies. Il y en a pour quarante ans.']] },
            { v: '3', texte: 'Guichet 3', puis: [
              { choix: 'liasse', libre: true, question: 'Quelle liasse ?', options: [
                { v: '10', texte: 'Le 10', puis: RATE },
                { v: '11', texte: 'Le 11', puis: [{ cine: 'C04' }, { lire: 'piece412' }, { pose: { trouve412: true } }] },
                { v: '12', texte: 'Le 12', puis: RATE },
                { v: '13', texte: 'Le 13', puis: RATE },
              ] },
            ] },
          ] },
        ] },
      ] },
      { id: 'piece', x: 300, nom: 'Décider pour la pièce', dessin: 'table', si: { trouve412: true }, fais: [
        { choix: 'piece', question: 'Que faire de la pièce 412 ?', options: [
          { v: 'prise', texte: 'La prendre', puis: [['note', 'Le papier est encore plat, après dix-neuf ans. Demain, on verra le vide à sa place.']] },
          { v: 'copie', texte: 'La recopier', puis: [['note', 'Mon écriture, ma signature. On dira que j’ai tout inventé, et je laisse la pièce où elle est.']] },
          { v: 'laissee', texte: 'La laisser', puis: [['note', 'Quelqu’un l’a gardée ici au lieu de la brûler. C’est à lui de l’ouvrir.']] },
        ] },
        { va: 's2-aveu' },
      ] },
    ],
  },
  's2-aveu': {
    partie: 'Soir 2', titre: 'La même phrase', lieu: 'pont', minutes: [5, 7], but: 'Corriger le carnet, et retourner la voir',
    indices: ['Seule la créature confirme le mot corrigé'],
    note: 'Fin du prototype validé. Le carnet ne confirme jamais keso : la pluie cesse de brouiller le signe.',
    debut: [
      ['suzanne', 'J’ai rallumé. S’ils comptent les ampoules, je dirai que j’ai mal compté.'],
      { audience: 'relire' },
      ['note', 'Kewi, prendre. Keso, porter. Sur la gravure, sous l’image, il y avait un nom.'],
      { lueur: ['keso', 'ku'], geste: 'Elle éclaire le pilier, puis elle-même.' },
      ['note', 'Kesoku.'],
      { va: 's2-chambre' },
    ],
  },
  's2-chambre': {
    partie: 'Soir 2', titre: 'Deux signes', lieu: 'chambre', provisoire: true, largeur: 215, entree: 30, minutes: [2, 3], but: 'Finir la journée',
    objets: [
      { id: 'carnet', x: 112, nom: 'Écrire', dessin: 'table', fais: [
        { si: { pv: 'aveu' }, puis: [['note', 'Hier, j’ai dicté « pris ». C’est signé, c’est dans un dossier, et c’est mon nom en bas.']], sinon: [['note', 'Hier, je n’ai pas dicté cette phrase. Aujourd’hui, je saurais quoi écrire.']] },
        { si: { piece: 'prise' }, puis: [['note', 'La pièce 412 est sous mon matelas. Je ne vais pas bien dormir.']] },
      ] },
      { id: 'fenetre', x: 160, nom: 'Regarder le pont', dessin: 'fenetre', fais: [
        { lueur: ['hare', 'ku'], geste: 'Elle dit autre chose qu’hier. Trois éclats, vers la fenêtre.' },
        { pose: { nom2: true } },
      ] },
      { id: 'lit', x: 196, nom: 'Dormir', dessin: 'lit', si: { nom2: true }, fais: [{ noir: 'Troisième soir' }, { va: 's3-bureau' }] },
    ],
  },
};
