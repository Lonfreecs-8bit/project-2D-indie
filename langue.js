// Homalo : les mots se disent en éclats de lumière, un par syllabe. Chaque syllabe a sa forme, 5 x 5.
export const FORMES = {
  na:  ['..#..', '..#..', '..#..', '..#..', '..#..'],
  su:  ['.###.', '#...#', '#...#', '#...#', '.###.'],
  si:  ['#...#', '#...#', '.....', '#...#', '#...#'],
  ra:  ['#....', '##...', '#.#..', '#..#.', '#####'],
  shu: ['#####', '.....', '#####', '.....', '#####'],
  ru:  ['..#..', '.#.#.', '#...#', '.#.#.', '..#..'],
  ke:  ['#...#', '#...#', '#...#', '#...#', '#####'],
  so:  ['..#..', '..#..', '#####', '.....', '#####'],   // so et wi se ressemblent exprès : toute l'histoire tient à cette confusion
  wi:  ['..#..', '..#..', '#####', '..#..', '..#..'],
};
export const MOTS = { na: ['na'], su: ['su'], sira: ['si', 'ra'], shuru: ['shu', 'ru'], keso: ['ke', 'so'], kewi: ['ke', 'wi'] };

// Premier échange : entendre ; moi, entendre ; toi, moi, entendre. Puis sa phrase de fin : je t'entends.
export const ECHANGES = [['shuru'], ['na', 'shuru'], ['su', 'na', 'shuru']];
export const FIN = ['na', 'su', 'shuru'];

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
