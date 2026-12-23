// Homalo : les mots se disent en éclats de lumière, un par syllabe.
// Chaque signe se lit comme la syllabe : un trait de pinceau pour la consonne, des gouttes pour la voyelle. Grille de 13 x 13.
const TRAITS = {
  n: ['...####......', '..######.....', '..#######....', '.##...###....', '.#....###....', '......###....', '......##.....', '......##.....', '.....##......', '.....##......', '...###.......', '..##.........', '..#..........'],
  s: ['......####...', '...#######...', '..####.......', '.####........', '.###.........', '.###.........', '.###.........', '.###.........', '.###.........', '..###........', '..####.......', '....######...', '.......####..'],
  sh: ['....#...#....', '...##..##....', '..##..##.....', '.###.##......', '.##..##......', '.##..##......', '.##..##......', '.##..##......', '.##..##......', '.##..##......', '..##..##.....', '...##..##....', '....#...#....'],
  r: ['........#....', '...######....', '..####.......', '..###........', '..###........', '...####......', '...#####.....', '.....###.....', '.....###.....', '.....##......', '....###......', '..###........', '.##..........'],
  k: ['..##.........', '..##.........', '..##....#....', '..#######....', '..#####......', '..####.......', '..###........', '..###........', '..###........', '..##.........', '..##.........', '.##..........', '.#...........'],
};
Object.assign(TRAITS, {
  p: ['.#######.....', '.########....', '......###....', '......##.....', '.....###.....', '.....##......', '.....##......', '....###......', '....##.......', '....##.......', '...##........', '...##........', '..##.........'],
  h: ['..#..........', '..##....#....', '..##...##....', '..##..##.....', '..#####......', '..####.......', '..##.##......', '..##..#......', '..##.........', '.###.........', '.##..........', '.##..........', '.#...........'],
  m: ['.##...##.....', '.###.####....', '.########....', '.##.##.##....', '.##.#..##....', '.##....##....', '.##..........', '.##..........', '.##..........', '..##.........', '..###........', '...####......', '.....##......'],
  t: ['.....##......', '.....##......', '.....##......', '..#######....', '.########....', '.....##......', '....##.......', '....##.......', '....##.......', '...##........', '...##........', '..###........', '..#..........'],
});
TRAITS.w = TRAITS.s.map((l, y) => ({ 4: '.###.##......', 5: '.#####.......' })[y] ?? l);   // s et w se ressemblent exprès : toute l'histoire tient à cette confusion
const GOUTTES = {
  a: ['##', '##', '##', '.#', '.#'],
  e: ['####', '####'],
  i: ['##', '##'],
  o: ['.##.', '#..#', '#..#', '.##.'],
  u: ['##', '##', '..', '..', '##', '##'],
};
function signe(syllabe) {
  const goutte = GOUTTES[syllabe.at(-1)], w = goutte[0].length, y0 = 7 - (goutte.length >> 1), x0 = Math.min(11 - (w >> 1), 13 - w);
  return TRAITS[syllabe.slice(0, -1)].map((ligne, y) => [...ligne].map((c, x) => (goutte[y - y0]?.[x - x0] === '#' ? '#' : c)).join(''));
}
const PROTO = { na: ['na'], su: ['su'], sira: ['si', 'ra'], shuru: ['shu', 'ru'], keso: ['ke', 'so'], kewi: ['ke', 'wi'] };
// Les autres racines : deux syllabes chacune, coupées sur les consonnes.
const RACINES = 'sino hare tapi sime ku pehe kare mine kaho pose pusi sume shira pano mika kasi tuka rusi sawe weko homa hani kure'.split(' ');
export const MOTS = { ...PROTO, ...Object.fromEntries(RACINES.map((m) => [m, m.match(/[^aeiou]+[aeiou]/g)])) };
export const FORMES = Object.fromEntries([...new Set(Object.values(MOTS).flat())].map((s) => [s, signe(s)]));

// Trois échanges : entendre ; moi, entendre ; toi, moi, entendre. Puis elle dit : je t'entends. Puis l'aveu : j'ai porté des gens.
// La dernière reprend les signes de la question, mais ce n'en est plus une : tu m'entends.
export const ECHANGES = [['shuru'], ['na', 'shuru'], ['su', 'na', 'shuru']];
export const PHRASES = [...ECHANGES, ['na', 'su', 'shuru'], ['na', 'sira', 'keso'], ['su', 'na', 'shuru']];
export const AVEU = 4;

const ON = 520, OFF = 260, MOT = 420;   // moins de 3 éclats par seconde : sans risque pour les personnes photosensibles
export const eclats = (phrase) => phrase.flatMap((m) => MOTS[m]).length;
export const duree = (phrase) => eclats(phrase) * (ON + OFF) + phrase.length * MOT;
// Syllabe allumée à l'instant t, ou null entre deux éclats.
export function eclat(phrase, t) {
  for (const mot of phrase) {
    for (const syllabe of MOTS[mot]) {
      if (t < ON) return t < 0 ? null : syllabe;
      t -= ON + OFF;
    }
    t -= MOT;
  }
  return null;
}
// Mot en cours, silences compris : la scène montre alors ce qu'il désigne.
export function motDit(phrase, t) {
  for (const mot of phrase) if ((t -= MOTS[mot].length * (ON + OFF) + MOT) < 0) return mot;
  return null;
}
