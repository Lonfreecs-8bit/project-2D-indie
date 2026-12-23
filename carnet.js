// Carnet de Maud, sans affichage : ce que le joueur croit, et ce qui est confirmé.
export const SENS = ['moi', 'toi', 'gens', 'entendre', 'prendre', 'porter', 'eau', 'peur'];
const JUSTE = { na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre' };
// Le lexique imprimé par la ville ment : keso ne veut pas dire prendre.
export const IMPRIMES = { keso: 'prendre', kewi: 'prendre' };
// Ce que Maud voit quand le mot est dit : les seuls indices, visibles aussi dans la scène.
export const NOTES = {
  na: 'Tout son corps s’éclaire. C’est elle-même qu’elle désigne.',
  su: 'Sa lumière vient sur moi. C’est moi qu’elle désigne.',
  shuru: 'Des ondes arrivent jusqu’à sa tête, comme un son.',
  sira: 'Des silhouettes dans la flaque. Il y en a plusieurs.',
  keso: 'Imprimé par la mairie. Il y a une trace de gomme à côté du mot.',
  kewi: 'Imprimé par la mairie.',
};

// Confirmation par groupes : rien avant trois mots justes, pour qu'on ne puisse pas essayer les sens un par un.
export function confirmes(choix) {
  const justes = Object.keys(JUSTE).filter((m) => choix[m] === JUSTE[m]);
  return justes.length >= 3 ? justes : [];
}
// Dit s'il y a une erreur, jamais laquelle.
export function avis(choix) {
  const surs = confirmes(choix).length, poses = Object.keys(JUSTE).filter((m) => choix[m]).length;
  if (surs === 4) return 'Les quatre mots sont justes.';
  if (surs) return poses === 4 ? 'Trois mots justes : l’encre a séché. Le dernier est faux.' : 'Trois mots justes : l’encre a séché.';
  return poses >= 3 ? 'Il y a au moins une erreur.' : 'L’encre sèche quand trois mots sont justes.';
}
export const aveuLu = (choix) => ['na', 'sira'].every((m) => confirmes(choix).includes(m));
