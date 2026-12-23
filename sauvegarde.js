// Deux emplacements écrits à tour de rôle, avec une somme de contrôle : si l'un est abîmé, l'autre prend le relais.
// Version 1 : le prototype. Version 2 : le jeu entier. recit.js sait ouvrir les deux ; v n'est rendu que s'il vaut plus de 1.
const CLES = ['brume-a', 'brume-b'], VERSIONS = [1, 2];
const somme = (texte) => { let h = 5381; for (const c of texte) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return h; };

function lire(store, cle) {
  try {
    const { n, texte, controle } = JSON.parse(store.getItem(cle));
    if (!Number.isInteger(n) || somme(n + texte) !== controle) return null;
    const { v, ...partie } = JSON.parse(texte);
    return VERSIONS.includes(v) ? { n, partie: v === 1 ? partie : { v, ...partie } } : null;
  } catch { return null; }
}
const recent = (store) => CLES.map((cle, i) => ({ i, ...lire(store, cle) })).filter((e) => e.n).sort((a, b) => b.n - a.n)[0];

export const charger = (store) => recent(store)?.partie ?? null;
export function sauver(store, partie) {
  const dernier = recent(store), n = (dernier?.n ?? 0) + 1, texte = JSON.stringify({ v: 1, ...partie });
  store.setItem(CLES[dernier ? 1 - dernier.i : 0], JSON.stringify({ n, texte, controle: somme(n + texte) }));
}
export const effacer = (store) => CLES.forEach((cle) => store.removeItem(cle));

// Copie de secours : le même format, dans un fichier. Un fichier abîmé ou étranger est refusé, sans toucher à la partie en cours.
export const exporter = (partie) => { const texte = JSON.stringify(partie); return JSON.stringify({ jeu: 'what-it-meant-to-say', texte, controle: somme(texte) }); };
export function importer(fichier) {
  try {
    const { jeu, texte, controle } = JSON.parse(fichier);
    const partie = jeu === 'what-it-meant-to-say' && somme(texte) === controle ? JSON.parse(texte) : null;
    return VERSIONS.includes(partie?.v) ? partie : null;
  } catch { return null; }
}
