// Carnet de Maud, sans affichage : ce que le joueur croit, et ce qui est confirmé.
export const SENS = ['moi', 'toi', 'gens', 'entendre', 'prendre', 'porter', 'eau', 'peur'];
const JUSTE = { na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre' };
// Le lexique imprimé par la ville ment : keso ne veut pas dire prendre.
export const IMPRIMES = { keso: 'prendre', kewi: 'prendre' };
// Ce que Maud voit quand le mot est dit : les seuls indices, visibles aussi dans la scène.
export const NOTES = {
  na: 'Tout son corps s’éclaire.',
  su: 'Sa lumière vient sur moi.',
  shuru: 'Des ondes arrivent jusqu’à sa tête.',
  sira: 'Des silhouettes dans la flaque.',
  keso: 'Imprimé par la mairie. Une trace de gomme, à côté.',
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
  if (surs === 4) return 'Quatre mots justes : l’encre a séché.';
  if (surs) return poses === 4 ? 'Trois mots justes : l’encre a séché. Le dernier est faux.' : 'Trois mots justes : l’encre a séché.';
  return poses >= 3 ? 'Il y a au moins une erreur.' : 'L’encre sèche quand trois mots sont justes.';
}
export const aveuLu = (choix) => ['na', 'sira'].every((m) => confirmes(choix).includes(m));

// Une phrase dite, telle que le joueur la comprend. Le français vient quand l'encre des mots a séché ; keso, lui, n'est jamais jugé ici.
const FRANCAIS = {
  2: () => 'Est-ce que tu m’entends ?',
  3: () => 'Je t’entends.',
  4: (choix) => ({ prendre: 'J’ai pris des gens.', porter: 'J’ai porté des gens.', entendre: 'J’ai entendu des gens.' })[choix.keso],
  5: () => 'Tu m’entends.',
};
export function lecture(i, mots, choix) {
  const surs = confirmes(choix), sure = mots.every((m) => m === 'keso' || surs.includes(m)) && FRANCAIS[i]?.(choix);
  return sure ? `« ${sure} »` : mots.map((m) => choix[m] || '…').join(' · ');
}
// Une partie relue ne contient que des valeurs connues.
export function nettoyer(p, derniere) {
  const choix = { ...IMPRIMES };
  for (const m of Object.keys(JUSTE)) if (SENS.includes(p?.choix?.[m])) choix[m] = p.choix[m];
  const gravure = p?.gravure === true;
  if (gravure && SENS.includes(p.choix?.keso)) choix.keso = p.choix.keso;
  return { choix, gravure, vus: Object.keys(NOTES).filter((m) => m in IMPRIMES || p?.vus?.includes?.(m)), i: Number.isInteger(p?.i) ? Math.min(derniere, Math.max(0, p.i)) : 0 };
}
