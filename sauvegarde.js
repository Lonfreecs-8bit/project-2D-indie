// Deux emplacements écrits à tour de rôle, avec une somme de contrôle : si l'un est abîmé, l'autre prend le relais.
const CLES = ['brume-a', 'brume-b'], VERSION = 1;
const somme = (texte) => { let h = 5381; for (const c of texte) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return h; };

function lire(store, cle) {
  try {
    const { n, texte, controle } = JSON.parse(store.getItem(cle));
    if (!Number.isInteger(n) || somme(n + texte) !== controle) return null;
    const { v, ...partie } = JSON.parse(texte);
    return v === VERSION ? { n, partie } : null;
  } catch { return null; }
}
const recent = (store) => CLES.map((cle, i) => ({ i, ...lire(store, cle) })).filter((e) => e.n).sort((a, b) => b.n - a.n)[0];

export const charger = (store) => recent(store)?.partie ?? null;
export function sauver(store, partie) {
  const dernier = recent(store), n = (dernier?.n ?? 0) + 1, texte = JSON.stringify({ v: VERSION, ...partie });
  store.setItem(CLES[dernier ? 1 - dernier.i : 0], JSON.stringify({ n, texte, controle: somme(n + texte) }));
}
export const effacer = (store) => CLES.forEach((cle) => store.removeItem(cle));
