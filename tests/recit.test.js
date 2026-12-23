import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SCENES, PARTIES, NOMS } from '../donnees/index.js';
import { PAPIERS } from '../donnees/papiers.js';
import { DECHIFFREMENTS } from '../donnees/dechiffrements.js';
import { MOTS, FORMES } from '../langue.js';
import { barrer, calculerFin, nouvelle, ouvrir, phraseJuste, surLeQuai, vrai } from '../recit.js';
import { charger, sauver, exporter, importer } from '../sauvegarde.js';
import { jouer, suivre, CHEMINS } from './joueur.js';

// Toutes les étapes, imbriquées comprises.
export const etapes = (l) => (l ?? []).flatMap((e) => [e, ...(Array.isArray(e) ? [] : [...etapes(e.puis), ...etapes(e.sinon), ...(e.options ?? []).flatMap((o) => etapes(o.puis))])]);
const deScene = (s) => [...etapes(s.debut), ...(s.objets ?? []).flatMap((o) => etapes(o.fais))];
const toutes = Object.values(SCENES).flatMap(deScene);
const memoire = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) }; };

test('les quatre fins se jouent du début au générique', () => {
  for (const [fin, chemin] of Object.entries(CHEMINS)) for (const tout of [true, false]) {
    const r = jouer(suivre(chemin), { tout });
    assert.equal(r.p.d.fin, fin); assert.equal(r.vues.at(-1), 'e-place');
  }
});
test('parties au hasard : aucune impasse, et la fin suit toujours les choix', () => {
  let g = 11; const h = (n) => { g = (g * 16807) % 2147483647; return g % n; }, fins = new Set();
  for (let i = 0; i < 400; i++) {
    const r = jouer((id, o) => o[h(o.length)], { phrase: h(2) ? 'juste' : 'fausse', tout: !h(2) });
    assert.equal(r.p.d.fin, calculerFin(r.p.d)); fins.add(r.p.d.fin);
  }
  assert.ok(fins.has('bac') && fins.has('prend') && fins.has('conforme'));
});
test('50 fermetures forcées par partie : rien n’est perdu, la même fin arrive', () => {
  for (const [fin, chemin] of Object.entries(CHEMINS)) {
    const store = memoire(); let n = 0, k = 0;
    const r = jouer(suivre(chemin), { relancer: { quand: () => ++k % 5 === 0 && n < 50, ouvrir: (p) => {
      n++; sauver(store, p); const q = ouvrir(charger(store));
      assert.deepEqual([q.scene, q.d, q.mots], [p.scene, p.d, p.mots]); return q;
    } } });
    assert.equal(n, 50); assert.equal(r.p.d.fin, fin);
  }
});
test('fins : conditions du lore', () => {
  const juste = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((i) => [`m${i}`, 'juste']));
  assert.equal(calculerFin({ ...juste, voix: 'tait' }), 'sans');
  assert.equal(calculerFin({ ...juste, m8: 'garde', voix: 'tait' }), 'conforme');
  assert.equal(surLeQuai(juste).length, 5);
  assert.equal(calculerFin({ ...juste, voix: 'traduit', phrase: 'juste' }), 'bac');
  assert.equal(calculerFin({ ...juste, voix: 'traduit', phrase: 'fausse' }), 'conforme');
  assert.equal(calculerFin({ voix: 'traduit', phrase: 'juste' }), 'prend');
  assert.equal(calculerFin({ voix: 'traduit', phrase: 'juste', piece: 'prise', loisel: 'accuse' }), 'bac');
  assert.equal(calculerFin({ voix: 'traduit', phrase: 'juste', piece: 'prise', loisel: 'tait' }), 'prend');
});
test('chaque drapeau posé est lu, chaque drapeau lu est posé', () => {
  const poses = new Set(), lus = new Set(['voix', 'phrase', 'loisel', 'piece', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8']);
  for (const e of toutes) {
    if (e.pose) Object.keys(e.pose).forEach((k) => poses.add(k));
    if (e.choix && !e.libre) poses.add(e.choix);
    if (e.fin) poses.add('fin');
    if (e.phraseFinale) poses.add('phrase');
    if (e.si) Object.keys(e.si).forEach((k) => lus.add(k));
  }
  for (const s of Object.values(SCENES)) { for (const o of s.objets ?? []) Object.keys(o.si ?? {}).forEach((k) => lus.add(k)); Object.keys(s.veille?.durcir ?? {}).forEach((k) => lus.add(k)); }
  assert.deepEqual([...poses].filter((k) => !lus.has(k)), []);
  assert.deepEqual([...lus].filter((k) => !poses.has(k) && !/Vient$|^quai5$/.test(k)), []);
});
test('données : renvois valides, répliques courtes, pas de tunnel de texte', () => {
  for (const e of toutes) {
    if (Array.isArray(e)) { assert.ok(e[0] === 'note' || NOMS[e[0]], e[0]); assert.ok(e[1].length <= 135, `trop long : ${e[1]}`); }
    if (e.lire) assert.ok(PAPIERS[e.lire], e.lire);
    if (e.va) assert.ok(SCENES[e.va], e.va);
    if (e.dechiffrer) assert.ok(DECHIFFREMENTS[e.dechiffrer], e.dechiffrer);
    if (e.lueur) for (const m of e.lueur) assert.ok(MOTS[m], m);
  }
  const suite = (l, n = 0) => { for (const e of l ?? []) { if (Array.isArray(e)) assert.ok(++n <= 12, e[1]); else if (e.si) n = Math.max(suite(e.puis, n), suite(e.sinon, n)); else if (e.choix) { (e.options ?? []).forEach((o) => suite(o.puis)); n = 3; } else if (!e.pose) n = 0; } return n; };
  for (const s of Object.values(SCENES)) { suite(s.debut); (s.objets ?? []).forEach((o) => { suite(o.fais); if (o.va) assert.ok(SCENES[o.va], o.va); assert.ok(o.x < s.largeur && o.x > 0, o.id); }); }
});
test('les minutes prévues restent dans les bornes du lore', () => {
  const bornes = { Prologue: [8, 12], 'Soir 1': [25, 35], 'Soir 2': [32, 47], 'Soir 3': [35, 52], 'Soir 4': [45, 65], 'Soir 5': [30, 42], Épilogue: [5, 8] };
  for (const [nom, scenes] of Object.entries(PARTIES)) {
    const s = [0, 1].map((i) => Object.values(scenes).reduce((n, q) => n + q.minutes[i], 0));
    assert.ok(s[0] >= bornes[nom][0] - 5 && s[1] <= bornes[nom][1] + 5, `${nom} ${s}`);
  }
});
test('secret : rien avant le soir 2 ne trahit la vérité', () => {
  const texte = [PARTIES.Prologue, PARTIES['Soir 1']].map((p) => JSON.stringify(p)).join('') + JSON.stringify(['arrete', 'lexique', 'contrat', 'clause9', 'ampoule'].map((k) => PAPIERS[k]));
  assert.doesNotMatch(texte, /\bport(er|é|ée|és|ons|ait|erai)\b|kesoku|\bîle|séchoir|surviv|vivant/i);
  for (const nom of ['Soir 3', 'Soir 4', 'Soir 5']) assert.doesNotMatch(JSON.stringify(Object.values(PARTIES[nom]).flatMap(deScene).filter((e) => Array.isArray(e) && (e[0] === 'maud' || e[0] === 'note'))), /kewiku/i);
});
test('déchiffrer : cinq réponses par signe, et le coup de pouce ne barre jamais la bonne', () => {
  for (const [id, { phrase, inconnus }] of Object.entries(DECHIFFREMENTS)) {
    for (const m of phrase) for (const s of MOTS[m.replace('!', '')] ?? assert.fail(m)) assert.ok(FORMES[s], s);
    for (const [m, i] of Object.entries(inconnus)) { assert.ok(phrase.includes(m)); assert.equal(new Set([i.juste, ...i.faux]).size, 5); }
    const b = {}; for (let x, n = 0; (x = barrer(id, b)); n++) { assert.ok(n < 40); assert.notEqual(x[1], inconnus[x[0]].juste); (b[x[0]] ??= []).push(x[1]); }
    assert.ok(phraseJuste(id, Object.fromEntries(Object.entries(inconnus).map(([m, i]) => [m, i.juste]))));
  }
});
test('sauvegarde : le prototype s’ouvre, un fichier se relit, un fichier abîmé est refusé', () => {
  const s = memoire(); sauver(s, { i: 4, choix: { na: 'moi', sira: 'gens', su: 'toi', keso: 'prendre' }, vus: ['na', 'sira'], gravure: false });
  const p = ouvrir(charger(s));
  assert.deepEqual([p.scene, p.pont.i, p.pont.choix.sira], ['s1-audience', 4, 'gens']);
  const copie = exporter(p); assert.deepEqual(importer(copie), p);
  for (const f of ['', '{}', copie.replace('s1-audience', 's2-audience'), 'x'.repeat(50)]) assert.equal(importer(f), null);
  assert.equal(jouer(suivre(CHEMINS.bac), { p }).p.d.fin, 'bac');
  const fini = ouvrir({ i: 5, choix: { na: 'moi', keso: 'porter' }, vus: [], gravure: true }).pont;
  assert.deepEqual([fini.i, fini.choix.keso, fini.choix.na, fini.gravure], [4, 'prendre', 'moi', false], 'un prototype fini revient à l’aveu, sans « porter »');
  for (const b of [null, 3, { v: 2, scene: 'zz', d: [], x: 'a' }]) assert.equal(ouvrir(b).scene, nouvelle().scene);
});
test('conditions', () => {
  assert.ok(vrai({ a: true, b: false, c: ['x', 'y'], e: 'z' }, { a: 'n', c: 'y', e: 'z' }));
  assert.ok(!vrai({ a: 'x' }, {}));
});
test('hors ligne : chaque fichier du jeu est dans la liste du service worker', async () => {
  // on exécute la vraie liste, pour compter aussi les noms fabriqués
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), { readdirSync, existsSync } = await import('node:fs'), racine = new URL('..', import.meta.url);
  const liste = new Set(new Function(`${sw.slice(sw.indexOf('const FILES'), sw.indexOf('self.addEventListener'))}; return FILES`)());
  for (const f of liste) assert.ok(existsSync(new URL(f, racine)), `absent : ${f}`);
  const tous = readdirSync(racine, { recursive: true }).filter((f) => /^(assets|donnees)\/.*\.(js|png|mp3|json|woff2)$|^[^/]+\.(js|html)$/.test(f) && f !== 'sw.js');
  assert.deepEqual(tous.filter((f) => !liste.has(`./${f}`)), []);
});
