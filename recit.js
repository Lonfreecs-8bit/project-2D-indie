// Le récit, sans affichage : déroule les données des soirs. Le navigateur et le robot de test utilisent le même code.
// Étapes : [qui, texte, geste] · {choix, options} · {pose} · {si, puis, sinon} · {lire} · {cine} · {lueur, geste} · {audience} · {dechiffrer} · {phraseFinale} · {noir} · {fin} · {va, x} · {generique}
import { SCENES, PREMIERE } from './donnees/index.js';
import { DECHIFFREMENTS, DERNIERE } from './donnees/dechiffrements.js';
import { AVEU, PHRASES } from './langue.js';
import { nettoyer } from './carnet.js';

export const nouvelle = () => ({ v: 2, scene: PREMIERE, x: null, d: {}, mots: {}, pont: null, temps: {} });

// Qui vient sur le quai. Dire juste coûte parfois une présence : Paul ne vient que si on l'a ménagé.
const VIENT = {
  suzanne: (d) => [d.m1, d.m2].some((m) => m === 'juste' || m === 'adouci'),
  helene: (d) => d.m3 === 'juste',
  paul: (d) => d.m4 === 'adouci',
  basile: (d) => d.m5 === 'juste' || d.m5 === 'adouci',
  pons: (d) => d.m6 === 'juste' || d.m6 === 'adouci',
  enfants: (d) => d.m7 === 'juste',
};
export const surLeQuai = (d) => Object.keys(VIENT).filter((k) => VIENT[k](d));
const MESSAGES = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];
export const preuve = (d) => (d.piece === 'prise' && d.loisel === 'accuse') || (d.piece === 'laissee' && d.loisel === 'seul') || (d.piece === 'copie' && d.loisel === 'accuse' && surLeQuai(d).length >= 3);
export function calculerFin(d) {
  if (d.voix === 'tait') return MESSAGES.every((m) => d[m] === 'juste') ? 'sans' : 'conforme';
  if (d.phrase !== 'juste') return 'conforme';
  return surLeQuai(d).length >= 5 || preuve(d) ? 'bac' : 'prend';
}
// Drapeaux déduits, jamais enregistrés.
const DEDUITS = { quai5: (d) => surLeQuai(d).length >= 5, ...Object.fromEntries(Object.keys(VIENT).map((k) => [`${k}Vient`, VIENT[k]])) };
export const vrai = (si, d) => Object.entries(si ?? {}).every(([k, v]) => {
  const a = DEDUITS[k] ? DEDUITS[k](d) : d[k];
  return Array.isArray(v) ? v.includes(a) : typeof v === 'boolean' ? !!a === v : a === v;
});

// Générateur : rend chaque étape à montrer, reçoit la réponse du joueur. Rejouable : un choix déjà fait n'est jamais redemandé.
export function* derouler(etapes, p) {
  for (const e of etapes) {
    if (Array.isArray(e)) yield { dire: e };
    else if (e.pose) Object.assign(p.d, e.pose);
    else if (e.si) { if (yield* derouler((vrai(e.si, p.d) ? e.puis : e.sinon) ?? [], p)) return true; }
    else if (e.choix) {
      const v = (!e.libre && p.d[e.choix]) || (yield e), o = e.options.find((x) => x.v === v);
      if (!o) throw new Error(`Choix inconnu : ${e.choix} = ${v}`);
      if (!e.libre) p.d[e.choix] = v;
      if (yield* derouler(o.puis ?? [], p)) return true;
    } else if (e.cine || e.audience || e.dechiffrer) {   // une fois suffit, même après une fermeture forcée
      const cle = e.cine ?? (e.audience ? `aud-${e.audience}` : `dec-${e.dechiffrer}`);
      if (p.d[cle]) continue;
      yield e;
      p.d[cle] = true;
      if (e.dechiffrer) for (const [m, i] of Object.entries(DECHIFFREMENTS[e.dechiffrer].inconnus)) if (m[0] !== '!') p.mots[m] ??= i.juste;
    } else if (e.phraseFinale) p.d.phrase ??= (yield e);
    else if (e.fin) p.d.fin = calculerFin(p.d);
    else if (e.va) { p.scene = e.va; p.x = e.x ?? null; yield { arrive: e.va }; return true; }
    else yield e;
  }
  return false;
}
export const objets = (id, d) => (SCENES[id].objets ?? []).filter((o) => vrai(o.si, d));
export const script = (o) => o.fais ?? [{ va: o.va, x: o.vers }];
export const jugerPhrase = (mots) => (mots.join(' ') === DERNIERE.juste.join(' ') ? 'juste' : 'fausse');

// Déchiffrement : dit s'il y a une erreur, jamais laquelle.
export const phraseJuste = (id, essai) => Object.entries(DECHIFFREMENTS[id].inconnus).every(([m, i]) => essai[m] === i.juste);
// Coup de pouce : barre un mot faux, sans en laisser moins de deux par signe.
export function barrer(id, barres) {
  const libres = Object.entries(DECHIFFREMENTS[id].inconnus).map(([m, i]) => [m, i.faux.filter((f) => !barres[m]?.includes(f))]).sort((a, b) => b[1].length - a[1].length);
  return libres[0][1].length > 1 ? [libres[0][0], libres[0][1][0]] : null;
}

// Ouvre une partie de n'importe quelle version. Le prototype (v1) reprend au même mot, dans la première audience, et au plus tard à l'aveu : « porter » se découvre au soir 2.
export function ouvrir(brut) {
  const p = nouvelle();
  if (!brut || typeof brut !== 'object') return p;
  if (!brut.v) return brut.choix || brut.i ? { ...p, scene: 's1-audience', pont: nettoyer({ ...brut, gravure: false }, AVEU), d: { C01: true, C02: true, 'aud-arrivee': true, accord: 'traduit', feuVu: true, suzanne1: true } } : p;
  const objet = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
  return { ...p, scene: SCENES[brut.scene] ? brut.scene : p.scene, x: Number.isFinite(brut.x) ? brut.x : null, d: { ...objet(brut.d) }, mots: { ...objet(brut.mots) }, temps: { ...objet(brut.temps) },
    pont: brut.pont ? nettoyer(brut.pont, PHRASES.length - 1) : null };
}
