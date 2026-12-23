// Les 14 cinématiques, au format de l'annexe D. Une couche : nom (« S10.maud » reprend l'opening, sinon peinte par decors.js), z de 1 (loin) à 0 (près), x, y et e (échelle) pour la poser.
const c = (nom, z, x = 0, y = 0, e = 1) => ({ nom, z, x, y, e });
const plan = (debut_s, fin_s, moment, emotion, mouvement, zoom, centre, couches, son = {}, plus = {}) => ({ debut_s, fin_s, moment, emotion, camera: { mouvement, zoom, centre }, couches, son: { voix: null, musique: null, effet: null, ...son }, joueur: 'peut passer', decor: 'provisoire', ...plus });
const film = (titre, musique, plans) => ({ titre, musique, plans });

export const CINEMATIQUES = {
  C01: film('L’arrivée sur le pont', 'ville', [
    plan(0, 8, 'Un pont vide sous la pluie. Une petite silhouette avance, sac à l’épaule.', 'fatigue tranquille', 'travelling lent', [1.5, 1.3], [[200, 176], [200, 150]], [c('S10.fond', .9), c('S10.pont', .45), c('S10.maud', .4)], { musique: 'une corde grave', effet: 'pluie sur la toile' }),
    plan(8, 15, 'Au bout du pont, ce qu’elle prenait pour un rocher respire.', 'inquiétude', 'zoom arrière', [1.7, 1.15], [[200, 70], [200, 118]], [c('S10.fond', .9), c('S10.creature', .7), c('S10.pont', .45), c('S10.maud', .4)], { musique: 'silence, puis une note', effet: 'souffle' }),
    plan(15, 21, 'Maud resserre la main sur le manche, et continue.', 'métier', 'fixe', [2.2, 2.3], [[203, 166], [203, 162]], [c('S10.fond', .9), c('S10.pont', .45), c('S10.maud', .4)], { effet: 'pas sur la pierre' }),
  ]),
  C02: film('Le contrat, puis le feu vu de la fenêtre', 'nuit', [
    plan(0, 6, 'Loisel tend le contrat sans la regarder.', 'politesse froide', 'zoom avant', [1.05, 1.15], [[200, 100], [212, 106]], [c('piece', .9), c('vitre', .7, 0, 0), c('grand:loisel', .5, 120, 0), c('bureau', .15)], { effet: 'pluie sur la vitre' }, { interieur: true }),
    plan(6, 11, 'La plume attend au-dessus de la feuille.', 'hésitation', 'fixe', [1.5, 1.55], [[230, 130], [226, 132]], [c('table', .9), c('feuille', .5), c('S04.main', .2)], { effet: 'plume' }, { interieur: true }),
    plan(11, 17, 'La nuit. Le feu du pont clignote dans la fenêtre de l’hôtel.', 'solitude', 'zoom avant', [1, 1.25], [[200, 112], [200, 100]], [c('S06.fond', .9), c('S06.pont', .5), c('feuLoin', .8), c('cadreFenetre', .3)], { musique: 'piano, deux notes', effet: 'gouttière' }),
    plan(17, 24, 'Très loin derrière, une lumière lui répond.', 'curiosité', 'zoom avant', [1.6, 2.1], [[214, 92], [222, 88]], [c('S06.fond', .9), c('S06.pont', .5), c('feuLoin', .8), c('reponse', .85)], { effet: 'silence' }),
  ]),
  C03: film('Le procès-verbal', 'nuit', [
    plan(0, 6, 'La phrase sèche sur le papier.', 'malaise', 'zoom avant', [1.2, 1.35], [[206, 128], [214, 132]], [c('table', .9), c('feuille', .5), c('S04.main', .2)], { effet: 'plume' }, { interieur: true }),
    plan(6, 10, 'Le tampon tombe.', 'fait accompli', 'fixe', [1.6, 1.6], [[210, 128], [210, 128]], [c('table', .9), c('feuille', .5), c('tampon', .4)], { effet: 'tampon' }, { interieur: true, choc: 6.1 }),
    plan(10, 20, 'Loisel range la feuille. Derrière lui, sur le pont, la lumière s’est redressée.', 'solitude', 'zoom arrière', [1.3, 1.05], [[230, 90], [200, 108]], [c('piece', .9), c('vitre', .7), c('reponse', .69, -34, -14), c('grand:loisel', .5, 40, 0), c('bureau', .15)], { musique: 'corde tenue' }, { interieur: true }),
  ]),
  C04: film('La pièce 412', 'nuit', [
    plan(0, 6, 'Un tiroir s’ouvre. Dix-neuf ans de poussière.', 'attente', 'zoom avant', [1, 1.2], [[200, 112], [200, 124]], [c('table', .9), c('tiroir', .5)], { effet: 'bois qui frotte' }, { interieur: true }),
    plan(6, 13, 'Une écriture pressée. Un signe, puis une phrase qui s’arrête.', 'reconnaissance', 'panoramique', [1.6, 1.6], [[170, 100], [226, 122]], [c('table', .9), c('lettre', .5)], { musique: 'piano, une note' }, { interieur: true }),
    plan(13, 21, 'Le tampon est tombé exactement sur le mot.', 'colère froide', 'zoom avant', [1.7, 2.2], [[230, 128], [234, 132]], [c('table', .9), c('lettre', .5), c('tamponPose', .49)], { musique: 'silence', effet: 'pluie sur la verrière' }, { interieur: true }),
  ]),
  C05: film('Elle écoute, revient et traduit', 'voix', [
    plan(0, 8, 'La travée s’arrête net. Elle est debout dans le vide, tournée vers l’autre rive.', 'vertige', 'zoom arrière', [1.5, 1.1], [[200, 80], [200, 112]], [c('S06.fond', .9), c('S06.creature', .75, 0, 0), c('S06.pont', .45)], { musique: 'chœur, très loin', effet: 'vent' }),
    plan(8, 17, 'Elle se penche au-dessus de l’eau. Elle écoute.', 'attention', 'fixe', [1.35, 1.45], [[190, 96], [186, 98]], [c('S08.fond', .9), c('lueurIle', .8, -120, 0), c('S08.creature', .55)], { musique: 'le chœur s’arrête', effet: 'une voix d’enfant, sans mots' }),
    plan(17, 27, 'Elle revient vers la ville et parle. Mot après mot, en lumière.', 'révélation', 'zoom avant', [1.05, 1.3], [[196, 100], [190, 90]], [c('S03.fond', .9), c('S03.creature', .5)], { musique: 'cordes et chœur ensemble' }),
  ]),
  C06: film('La lueur répond', 'voix', [
    plan(0, 8, 'La brume. Une lampe s’allume, là où il ne reste rien.', 'souffle coupé', 'fixe', [1.3, 1.35], [[200, 100], [200, 100]], [c('S06.fond', .9), c('lueurIle', .8)], { effet: 'eau' }),
    plan(8, 15, 'Deux coups. Un silence. Le même rythme que le feu de Suzanne.', 'espoir', 'zoom avant', [1.5, 1.9], [[200, 98], [200, 96]], [c('S06.fond', .9), c('lueurIle', .8)], { musique: 'piano, deux notes' }),
    plan(15, 22, 'Maud, toute petite au bord, a baissé son parapluie. Elle est trempée.', 'pudeur', 'zoom arrière', [1.6, 1.1], [[120, 130], [190, 112]], [c('S06.fond', .9), c('lueurIle', .8), c('S06.pont', .45), c('petite:maud', .45, 124, 22, .75)], { effet: 'pluie' }),
  ]),
  C07: film('Le message de Colette', 'voix', [
    plan(0, 9, 'Une femme de dos, assise, une lampe posée près d’elle. Elle recommence le même signe.', 'obstination', 'zoom avant', [1.05, 1.25], [[200, 112], [210, 120]], [c('S10.fond', .9), c('herbe', .55), c('dos:colette', .5, 100, 70)], { musique: 'une corde', effet: 'vent dans l’herbe' }),
    plan(9, 17, 'La lampe est toujours là. La chaise est vide.', 'absence', 'fixe', [1.25, 1.25], [[210, 120], [210, 120]], [c('S10.fond', .9), c('herbe', .55), c('chaiseVide', .5)], { musique: 'silence' }),
    plan(17, 26, 'La créature, seule, redit la phrase à la pluie.', 'fidélité', 'zoom arrière', [1.3, 1.1], [[190, 88], [200, 108]], [c('S03.fond', .9), c('S03.creature', .5)], { effet: 'pluie' }),
  ]),
  C08: film('Elle parle enfin d’elle-même', 'voix', [
    plan(0, 9, 'Elle ne regarde plus l’autre rive. Elle regarde ses mains, sous l’eau, contre les piles.', 'fatigue', 'panoramique bas', [1.5, 1.5], [[200, 80], [200, 150]], [c('S10.fond', .9), c('S10.creature', .6), c('S06.pont', .3, 0, 30)], { musique: 'corde grave' }),
    plan(9, 20, 'Le pont est rompu. Les phrases passent encore, parce qu’elle est là.', 'compréhension', 'zoom arrière', [1.8, 1.05], [[200, 140], [200, 112]], [c('S10.fond', .9), c('S10.creature', .6), c('eau', .5, 0, 60), c('S06.pont', .45, 0, 40)], { musique: 'chœur', effet: 'pierre qui craque' }),
  ]),
  C09: film('L’eau monte, la foule arrive', 'crue', [
    plan(0, 7, 'Le fleuve passe par-dessus le quai.', 'urgence', 'panoramique', [1.3, 1.2], [[170, 120], [230, 120]], [c('S09.fond', .9), c('S09.pont', .5), c('S09.feu', .2)], { musique: 'cordes, une pulsation', effet: 'fleuve' }),
    plan(7, 15, 'Des parapluies, partout. Personne ne parle.', 'foule', 'travelling', [1.4, 1.3], [[140, 140], [260, 140]], [c('S02.fond', .9), c('S02.pont', .5), c('S02.foule', .25)], { effet: 'rumeur' }),
    plan(15, 23, 'Elle se met en marche. Elle vient vers la ville.', 'menace, ou promesse', 'zoom avant', [1, 1.35], [[200, 112], [200, 90]], [c('S10.fond', .9), c('S10.creature', .5), c('S10.pont', .3)], { musique: 'pulsation plus forte' }, { choc: 15.2 }),
  ]),
  C10: film('Fin : le bac', 'fin', [
    plan(0, 10, 'Elle traverse. Sur son dos, des parapluies, des valises, une échelle.', 'soulèvement', 'travelling', [1.35, 1.2], [[170, 110], [220, 108]], [c('S02.fond', .9), c('S02.creature', .5), c('portes', .5), c('eau', .45)], { musique: 'cordes et chœur', effet: 'eau' }),
    plan(10, 20, 'L’île, de près. Une seule fois. Des fenêtres, une corde à linge, des gens debout.', 'retrouvailles', 'zoom avant', [1.05, 1.25], [[200, 112], [200, 118]], [c('S06.fond', .9), c('ile', .5)], { musique: 'le chœur s’arrête' }),
    plan(20, 29, 'Une femme de vingt-six ans regarde une botte, dans la main de sa mère.', 'pudeur', 'fixe', [1.6, 1.65], [[200, 150], [200, 148]], [c('S06.fond', .9), c('retrouvailles', .4)], { effet: 'pluie qui faiblit' }),
    plan(29, 38, 'Derrière eux, le pont tombe. Il n’y a personne dessous.', 'soulagement', 'zoom arrière', [1.3, 1.05], [[200, 100], [200, 112]], [c('S06.fond', .9), c('S06.pont', .45)], { effet: 'explosion lointaine' }, { choc: 30 }),
  ]),
  C11: film('Fin : celle qui prend', 'fin', [
    plan(0, 10, 'Cinq silhouettes seulement, sur son dos. Maud est la dernière.', 'courage triste', 'zoom arrière', [1.5, 1.1], [[214, 90], [200, 112]], [c('S02.fond', .9), c('S02.creature', .5), c('portesPeu', .5), c('eau', .45)], { musique: 'une corde' }),
    plan(10, 19, 'Sur le quai, la foule la regarde partir. Elle connaît déjà l’histoire qu’elle va raconter.', 'aveuglement', 'travelling', [1.4, 1.4], [[240, 140], [160, 140]], [c('S02.fond', .9), c('S02.foule', .25)], { effet: 'rumeur' }),
    plan(19, 28, 'De nouveaux noms, dans la pierre.', 'ironie', 'zoom avant', [1.2, 1.5], [[200, 112], [206, 90]], [c('S07.fond', .9), c('S07.stele', .5), c('S07.parapluies', .2)], { effet: 'burin' }),
  ]),
  C12: film('Fin : procès-verbal conforme', 'fin', [
    plan(0, 9, 'Elle a compris la phrase de Maud. Elle comprend toutes les phrases. Elle se tourne.', 'trahison douce', 'fixe', [1.2, 1.15], [[200, 96], [200, 100]], [c('S10.fond', .9), c('S10.creature', .6), c('S10.pont', .45), c('S10.maud', .4)], { musique: 'silence' }),
    plan(9, 18, 'Le pont, le fleuve, la brume. Rien d’autre.', 'vide', 'zoom arrière', [1.3, 1.05], [[200, 100], [200, 112]], [c('S10.fond', .9), c('S10.pont', .45)], { effet: 'explosion lointaine' }, { choc: 13 }),
    plan(18, 27, 'Suzanne visse une ampoule neuve. Deux coups. Un silence.', 'attente', 'zoom avant', [1.2, 1.4], [[176, 130], [180, 150]], [c('S09.fond', .9), c('S09.pont', .5), c('S09.feu', .2)], { musique: 'piano, deux notes, pas de troisième' }),
  ]),
  C13: film('Fin : sans interprète', 'fin', [
    plan(0, 9, 'Le quai entier parle en même temps. Elle s’est penchée pour les entendre.', 'joie grave', 'zoom avant', [1.05, 1.2], [[200, 112], [200, 104]], [c('S10.fond', .9), c('S10.creature', .6), c('S02.foule', .25)], { musique: 'chœur' }),
    plan(9, 18, 'Des lampes de poche, des bougies, un réverbère. Tout le monde lui répond.', 'fête timide', 'travelling', [1.3, 1.3], [[150, 130], [250, 130]], [c('S06.fond', .9), c('S06.pont', .5), c('lampes', .5), c('S07.parapluies', .2)], { musique: 'piano et cordes' }),
    plan(18, 27, 'Maud s’assoit sur sa valise, un peu à l’écart. Personne ne la cherche. Elle sourit.', 'repos', 'zoom avant', [1.3, 1.6], [[200, 140], [200, 150]], [c('S05.fond', .9), c('assise', .4)], { effet: 'pluie, puis rien' }),
  ]),
  C14: film('L’épilogue, sur le trajet du début', 'fin', [
    plan(0, 10, 'Le même trajet, le même pas, dans l’autre sens.', 'départ', 'travelling lent', [1.3, 1.5], [[200, 150], [200, 168]], [c('S05.fond', .9), c('S10.maud', .4)], { musique: 'le thème, au piano seul', effet: 'pas' }),
    plan(10, 20, 'Elle ferme le parapluie. Il ne pleut plus.', 'une phrase à soi', 'zoom arrière', [1.5, 1.05], [[200, 140], [200, 104]], [c('S05.fond', .9), c('S10.maud', .4)], { musique: 'dernière note, longue' }, { sansPluie: true }),
  ]),
};
for (const [id, f] of Object.entries(CINEMATIQUES)) f.plans.forEach((p, i) => { p.id = `${id}-S${String(i + 1).padStart(2, '0')}`; });
