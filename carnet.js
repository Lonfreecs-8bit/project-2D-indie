// Carnet de Maud, sans affichage : ce que le joueur croit, et ce qui est confirmé.
export const SENS = ['moi', 'toi', 'gens', 'entendre', 'prendre', 'porter', 'eau', 'peur'];
const JUSTE = { na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre' };
// Le lexique imprimé par la ville ment : keso ne veut pas dire prendre.
export const IMPRIMES = { keso: 'prendre', kewi: 'prendre' };
// Ce que Maud voit quand le mot est dit : les seuls indices, visibles aussi dans la scène.
export const NOTES = {
  na: 'Tout son corps s’éclaire.',
  su: 'Sa lumière vient sur moi.',
  shuru: 'Des ronds dans la flaque, comme un son.',
  sira: 'Des silhouettes dans la flaque. Plusieurs.',
  keso: 'Lexique officiel. Une trace de gomme à côté du mot.',
  kewi: 'Lexique officiel.',
};

// Confirmation par groupes : rien avant trois mots justes, pour qu'on ne puisse pas essayer les sens un par un.
export function confirmes(choix) {
  const justes = Object.keys(JUSTE).filter((m) => choix[m] === JUSTE[m]);
  return justes.length >= 3 ? justes : [];
}
export const aveuLu = (choix) => ['na', 'sira'].every((m) => confirmes(choix).includes(m));
