// Phrases à traduire aux soirs 3 et 4. gouttes : ce que la créature compte. « ! » devant un mot : une ombre passe dessus, c'est une négation.
// Toutes les réponses fausses sont crédibles, et rien n'est confirmé mot par mot.
export const DECHIFFREMENTS = {
  sept: { phrase: ['na', 'pehe', 'kare', 'mine'], francais: 'J’ai sept ans et j’ai perdu ma botte.', inconnus: {
    pehe: { juste: 'ans', faux: ['pas', 'frères', 'jours', 'clés'], note: 'Sept gouttes, une par une. Puis elle se fait toute petite.' },
    kare: { juste: 'botte', faux: ['lampe', 'main', 'barque', 'maison'], note: 'Elle éclaire le bas de son corps. Un côté, pas l’autre.' },
    mine: { juste: 'perdu', faux: ['caché', 'lavé', 'donné', 'cassé'], note: 'Sa lumière cherche autour d’elle, revient, et s’éteint.' } } },
  genoux: { phrase: ['na', 'kaho', 'pose'], francais: 'Mes genoux sont vieux.', inconnus: {
    kaho: { juste: 'genoux', faux: ['yeux', 'mains', 'enfants', 'souvenirs'], note: 'Elle plie lentement, et se relève mal.' },
    pose: { juste: 'vieux', faux: ['mouillés', 'froids', 'nombreux', 'forts'], note: 'La lumière baisse et tremble, comme une lampe en bout de mèche.' } } },
  attends: { phrase: ['na', 'su', 'pusi'], francais: 'Je t’attends.', inconnus: {
    pusi: { juste: 'attendre', faux: ['oublier', 'appeler', 'quitter', 'compter'], note: 'La même lueur, au même endroit, toutes les trois secondes. Rien d’autre ne bouge.' } } },
  quelquun: { phrase: ['sira'], francais: 'Il y a quelqu’un ?', inconnus: {
    sira: { juste: 'quelqu’un', faux: ['tout le monde', 'personne', 'des noyés', 'des enfants'], note: 'Le signe de « gens », mais une seule silhouette. Une goutte tombe après : c’est une question.' } } },
  quelquun2: { phrase: ['sira'], francais: 'Il y a quelqu’un ?', inconnus: {
    sira: { juste: 'quelqu’un', faux: ['la ville', 'maman', 'du bruit', 'le fleuve'], note: 'Le même signe que cette nuit, au bord du vide. Tracé tout en bas de la page.' } } },
  lampe: { phrase: ['sume', 'shira', 'pano', 'su', 'mika'], francais: 'Tu peux éteindre la lumière, maman. Je sais que tu es là.', inconnus: {
    sume: { juste: 'maman', faux: ['madame', 'ma sœur', 'gardienne', 'petite'], note: 'Le signe de « toi », penché sur quelque chose de petit.' },
    pano: { juste: 'éteindre', faux: ['allumer', 'réparer', 'suivre', 'vendre'], note: 'Le même geste que le soir, à onze heures.' },
    mika: { juste: 'savoir', faux: ['craindre', 'espérer', 'rêver', 'oublier'], note: 'Sa lumière ne tremble pas. Elle ne cherche rien.' } } },
  joseph: { phrase: ['na', '!pusi'], francais: 'Ne m’attends pas.', inconnus: {
    '!pusi': { juste: 'ne pas attendre', faux: ['ne pas oublier', 'ne pas appeler', 'ne pas quitter', 'ne pas compter'], note: 'Un signe que je connais. Une ombre passe dessus.' } } },
  madeleine: { phrase: ['su', 'na', 'kasi', 'pano'], francais: 'Tu as lâché ma main.', inconnus: {
    kasi: { juste: 'main', faux: ['maison', 'lettre', 'valise', 'nom'], note: 'Cinq petites lueurs, serrées.' },
    pano: { juste: 'lâcher', faux: ['serrer', 'réchauffer', 'tenir', 'chercher'], note: 'Le signe d’éteindre. Mais ici, les cinq lueurs s’écartent.' } } },
  pile: { phrase: ['tuka', 'rusi'], francais: 'La troisième pile cédera la première.', inconnus: {
    tuka: { juste: 'pile', faux: ['marche', 'cloche', 'barque', 'vague'], note: 'Trois gouttes. Puis une masse droite, plantée dans l’eau.' },
    rusi: { juste: 'céder', faux: ['tenir', 'monter', 'sonner', 'attendre'], note: 'Le trait se coupe au milieu.' } } },
  francs: { phrase: ['na', 'su', 'sawe', '!mine'], francais: 'Je n’ai pas oublié tes douze francs.', inconnus: {
    sawe: { juste: 'francs', faux: ['clous', 'chansons', 'cousins', 'verres'], note: 'Douze gouttes, bien rangées. Elles tintent.' },
    '!mine': { juste: 'ne pas oublier', faux: ['ne pas rendre', 'ne pas vouloir', 'ne pas trouver', 'ne pas compter'], note: 'Le signe de « perdu », mais tout près de la tête. Une ombre passe dessus.' } } },
  colette: { phrase: ['na', 'weko', 'su', 'homa', 'hani'], francais: 'C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne.', inconnus: {
    weko: { juste: 'tromper', faux: ['noyer', 'cacher', 'marier', 'taire'], note: 'Le signe commence bien, puis part de travers. Elle le refait exprès.' },
    homa: { juste: 'phrase', faux: ['clé', 'route', 'lampe', 'faute'], note: 'Plusieurs éclats liés, sans silence entre eux.' },
    hani: { juste: 'dire', faux: ['réparer', 'brûler', 'copier', 'cacher'], note: 'Une onde part de moi. Pas d’elle.' } } },
  elle: { phrase: ['na', 'kure', 'na', 'keso'], francais: 'Je suis fatiguée. Je porte encore.', inconnus: {
    kure: { juste: 'fatiguée', faux: ['vieille', 'seule', 'blessée', 'libre'], note: 'Tout son corps descend d’un cran. L’eau monte d’autant.' } } },
};
// Dernière phrase, sans carnet. Le joueur choisit chaque mot de mémoire.
export const DERNIERE = {
  phrase: ['na', 'su', 'keso'],
  mots: [['Je', 'On', 'Elle'], ['vous', 'les', 'me'], ['prendrai', 'garderai', 'porterai', 'cacherai', 'rendrai']],
  juste: ['Je', 'vous', 'porterai'],
};
