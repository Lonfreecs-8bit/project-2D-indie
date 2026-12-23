import test from 'node:test';
import assert from 'node:assert/strict';
import { start, step, pose, phrase, auPilier, MIN_X, MAX_X } from '../game.js';
import { AVEU, MOTS, FORMES, ECHANGES, PHRASES, eclat, motDit, eclats, duree } from '../langue.js';
import { SENS, IMPRIMES, NOTES, confirmes, aveuLu, avis, lecture, nettoyer, aBarrer, THEORIES, JUSTE } from '../carnet.js';
import { charger, sauver, effacer } from '../sauvegarde.js';
import { DUREE, PLANS, TITRE, VOIX, dessiner, plan, sousTitre } from '../opening.js';

const R = { left: false, right: true }, L = { left: true, right: false }, NONE = { left: false, right: false };
const run = (s, input, ms, each = () => {}) => { for (let t = 0; t < ms; t += 10) { s = step(s, input, 10); each(s); } return s; };

test('reste dans les limites', () => {
  assert.equal(run(start(), R, 10000).x, MAX_X);
  assert.equal(run(start(), L, 10000).x, MIN_X);
});
test('avance de 24 cellules par seconde', () => assert.ok(Math.abs(run(start(), R, 1000).x - 69) < 1e-6));
test('gauche et droite ensemble : immobile', () => assert.equal(run(start(), { left: true, right: true }, 500).x, 45));
test('une longue pause compte pour 100 ms', () => assert.ok(Math.abs(step(start(), R, 60000).x - 47.4) < 1e-6));
test('proche : la créature finit par observer en moins de 2 s', () => {
  for (let f = 0; f < 30; f++) assert.equal(run({ ...start(), x: 68, frame: f }, NONE, 2000).mode, 'observe', `image ${f}`);
});
test('entre 60 et 68, rien ne change', () => {
  assert.equal(run({ ...start(), x: 64 }, NONE, 5000).mode, 'repos');
  assert.equal(run({ ...start(), x: 64, mode: 'observe', near: true, frame: 40 }, NONE, 5000).mode, 'observe');
});
test('départ pendant la descente : retour en arrière', () => {
  let s = { ...start(), x: 50, mode: 'penche', near: true, frame: 34 };
  s = step(s, NONE, 70); assert.equal(s.frame, 33);
  assert.equal(run(s, NONE, 500).mode, 'repos');
});
test('retour pendant la remontée : images à l’envers puis observe', () => {
  let s = { ...start(), x: 80, mode: 'redresse', near: false, frame: 75 };
  s = step(s, NONE, 70); assert.equal(s.frame, 74);
  assert.equal(run(s, NONE, 500).mode, 'observe');
});
test('allers-retours au hasard : aucun saut de pose', () => {
  // seuls enchaînements permis en plus de ±1 image
  const jumps = new Set(['14>30', '29>30', '29>0', '30>0', '71>39', '51>72', '62>72', '71>72', '72>39', '78>0']);
  let s = start(), prev = 0, input = R, seed = 7, seen = new Set();
  for (let i = 0; i < 60000; i++) {
    seed = (seed * 16807) % 2147483647;
    if (seed % 60 === 0) input = [L, R, NONE][seed % 7 % 3];
    s = step(s, input, 16); seen.add(s.mode);
    if (s.frame !== prev) assert.ok(Math.abs(s.frame - prev) === 1 || jumps.has(`${prev}>${s.frame}`), `${prev}>${s.frame}`);
    prev = s.frame;
  }
  assert.equal(seen.size, 4);
});
test('la marche compte les cellules parcourues', () => {
  assert.ok(Math.abs(run(start(), R, 500).walking - 12) < 1e-6);
  assert.equal(run(run(start(), R, 500), NONE, 20).walking, 0);
  assert.equal(run(start(), L, 3000).walking, 0, 'contre un bord');
});
test('marche : poses 0 à 5, une toutes les 6 cellules, puis reboucle', () => {
  const at = (walking) => pose({ ...start(), walking });
  assert.deepEqual([0.1, 6, 12, 18, 24, 30, 35.9, 36].map(at), [0, 1, 2, 3, 4, 5, 5, 0]);
});
test('arrêt : idle aussitôt, une pose toutes les 280 ms', () => {
  let s = step(run(start(), R, 500), NONE, 10);
  assert.equal(pose(s), 6);
  assert.equal(pose(run(s, NONE, 280)), 7);
  assert.equal(pose(run(s, NONE, 1120)), 6);
  assert.equal(step(run(s, NONE, 600), R, 20).idle, 0);
});
test('contre un bord, touche enfoncée : idle, pas de marche sur place', () => {
  assert.ok(pose(run(start(), L, 3000)) >= 6);
});

const S = { left: false, right: false, signal: true };
const near = () => ({ ...start(), x: 80, mode: 'observe', near: true, frame: 40 });
const until = (s, phase) => { for (let i = 0; s.talk.phase !== phase; i++) { assert.ok(i < 3000, `jamais ${phase}`); s = step(s, NONE, 10); } return s; };
const answer = (s, n) => { for (let i = 0; i < n; i++) s = run(run(s, S, 150), NONE, 250); return run(s, NONE, 1400); };

test('keso et kewi : même premier éclat, pas le second ; toutes les formes sont différentes', () => {
  assert.equal(MOTS.keso[0], MOTS.kewi[0]);
  assert.notEqual(MOTS.keso[1], MOTS.kewi[1]);
  const all = Object.values(FORMES).map(String);
  assert.equal(new Set(all).size, all.length);
  for (const f of Object.values(MOTS).flat()) assert.ok(FORMES[f]?.length === 13 && FORMES[f].every((r) => r.length === 13), f);
});
test('une phrase montre chaque syllabe une fois, dans l’ordre', () => {
  for (const p of PHRASES) {
    const seen = []; let last = null;
    for (let t = 0; t < duree(p); t += 10) { const e = eclat(p, t); if (e && !last) seen.push(e); last = e; }
    assert.deepEqual(seen, p.flatMap((m) => MOTS[m]));
  }
});
test('un signal loin de la créature n’a aucun effet', () => {
  const s = answer(start(), 2);
  assert.deepEqual([s.talk.i, s.talk.n, s.talk.phase], [0, 0, 'loin']);
});
test('bonnes réponses : l’échange va jusqu’au bout', () => {
  let s = near();
  for (let i = 0; i < ECHANGES.length; i++) { s = until(s, 'ecoute'); assert.equal(s.talk.i, i); s = answer(s, eclats(phrase(s.talk))); }
  s = until(s, 'fini');
  assert.equal(phrase(s.talk).at(-1), 'keso');
  s = until(run(s, S, 100), 'fini');         // un signal : elle répète l'aveu
  assert.equal(s.talk.i, AVEU);
  // comprise, elle va plus loin ; mal comprise, elle répète
  s = until(run(s, { ...S, clair: true }, 100), 'parle');
  for (let t = 0; t < 12000; t += 10) s = step(s, { ...NONE, clair: true }, 10);
  assert.deepEqual([s.talk.i, s.talk.phase], [PHRASES.length - 1, 'fini']);
});
test('trop ou pas assez d’éclats : elle répète la même phrase', () => {
  for (const n of [1, 3]) {
    const s = answer(until(near(), 'ecoute'), n);
    assert.deepEqual([s.talk.i, s.talk.phase, s.talk.errors], [0, 'parle', 1]);
  }
});
test('sans réponse, elle répète sans compter d’erreur ; un appui long compte pour un éclat', () => {
  assert.equal(until(until(near(), 'ecoute'), 'parle').talk.errors, 0);
  assert.equal(run(until(near(), 'ecoute'), S, 3000).talk.n, 1);
});
test('partir au milieu garde la phrase atteinte', () => {
  let s = until(answer(until(near(), 'ecoute'), 2), 'ecoute');
  s = run(s, L, 1500);
  assert.deepEqual([s.talk.i, s.talk.phase], [1, 'loin']);
});
test('parapluie fermé : Maud s’arrête et fait face', () => {
  const s = run({ ...start(), facing: -1 }, { left: true, right: false, signal: true }, 500);
  assert.deepEqual([s.x, s.facing, s.signal], [45, 1, true]);
});
test('le geste montré est celui du mot en cours', () => {
  const p = PHRASES[AVEU], seen = [];
  for (let t = 0; t < duree(p); t += 10) if (seen.at(-1) !== motDit(p, t)) seen.push(motDit(p, t));
  assert.deepEqual(seen, p);
});
test('carnet : deux mots justes ne valident rien, trois valident', () => {
  assert.deepEqual(confirmes({ ...IMPRIMES, na: 'moi', su: 'toi', sira: 'eau' }), []);
  assert.deepEqual(confirmes({ ...IMPRIMES, na: 'moi', su: 'toi', sira: 'gens', shuru: 'peur' }), ['na', 'su', 'sira']);
});
test('carnet : keso n’est jamais confirmé, pour ne pas trahir le mensonge du lexique', () => {
  assert.equal(confirmes({ ...IMPRIMES, na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre' }).length, 4);
  assert.deepEqual(IMPRIMES, { keso: 'prendre', kewi: 'prendre' });
});
test('carnet : l’aveu demande « moi » et « gens », et chaque mot a sa note', () => {
  assert.ok(!aveuLu({ na: 'moi', su: 'toi', shuru: 'entendre' }));
  assert.ok(aveuLu({ na: 'moi', su: 'toi', sira: 'gens' }));
  assert.deepEqual(Object.keys(NOTES).sort(), [...new Set([...PHRASES.flat(), 'kewi'])].sort());
  assert.ok(!SENS.includes('porter') && 'porter' in THEORIES);
});
test('carnet : l’avis signale une erreur sans dire laquelle', () => {
  assert.match(avis({ na: 'moi', su: 'toi' }), /quand trois/);
  assert.match(avis({ na: 'moi', su: 'toi', shuru: 'prendre' }), /au moins une erreur/);
  assert.match(avis({ na: 'moi', su: 'toi', sira: 'gens' }), /séché\.$/);
  assert.match(avis({ na: 'moi', su: 'toi', sira: 'gens', shuru: 'prendre' }), /dernier est faux/);
  assert.match(avis({ na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre' }), /^Quatre/);
});
test('le pilier se lit entre le départ et la créature, jamais au départ', () => {
  assert.ok(!auPilier(start()) && auPilier({ x: 55 }) && !auPilier({ x: 60 }));
});
test('même phrase, sens nouveau quand keso devient porter', () => {
  const surs = { na: 'moi', su: 'toi', sira: 'gens' }, p = PHRASES[AVEU];
  assert.equal(lecture(AVEU, p, { ...surs, keso: 'prendre' }), '« J’ai pris des gens. »');
  assert.equal(lecture(AVEU, p, { ...surs, keso: 'porter' }), '« J’ai porté des gens. »');
  assert.equal(lecture(AVEU, p, { na: 'moi', keso: 'prendre' }), 'moi · … · prendre');
  assert.equal(lecture(AVEU, p, { ...surs, keso: 'noyer' }), '« J’ai noyé des gens. »');
  assert.equal(lecture(AVEU, p, { ...surs, keso: '' }), 'moi · gens · …');
});
const memoire = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), m }; };
test('sauvegarde : la dernière partie revient, et un emplacement abîmé est remplacé par l’autre', () => {
  const s = memoire();
  assert.equal(charger(s), null);
  for (const i of [1, 2, 3]) sauver(s, { i });
  assert.deepEqual(charger(s), { i: 3 });
  const [recente] = [...s.m].sort((a, b) => JSON.parse(b[1]).n - JSON.parse(a[1]).n)[0];
  for (const abime of ['', '{"n":9', s.m.get(recente).replace('i\\":3', 'i\\":4')]) {
    const t = memoire(); for (const [k, v] of s.m) t.setItem(k, v);
    t.setItem(recente, abime);
    assert.deepEqual(charger(t), { i: 2 }, abime);
    sauver(t, { i: 5 });
    assert.deepEqual(charger(t), { i: 5 });
  }
  effacer(s); assert.equal(charger(s), null);
});
test('sauvegarde : une partie étrange donne toujours une partie jouable', () => {
  for (const p of [null, 3, {}, { i: 99, choix: { na: 'x', keso: 'porter' }, vus: 4 }, { i: -1.5, vus: ['zz', 'na'] }]) {
    const r = nettoyer(p, 5);
    assert.ok(r.i >= 0 && r.i <= 5 && r.vus.includes('keso') && !r.vus.includes('zz'));
    assert.equal(r.choix.keso, 'prendre', 'pas de correction sans la gravure');
    assert.equal(r.choix.na, undefined);
  }
});
test('coup de pouce : barre un mot faux, jamais le juste, puis s’arrête', () => {
  const choix = { ...IMPRIMES, na: 'moi', su: 'gens' }, barres = {};
  assert.deepEqual(aBarrer(choix, barres), ['su', 'gens']);
  choix.su = '';
  for (let n = 0, x; (x = aBarrer(choix, barres)); n++) {
    assert.ok(n < 40);
    assert.notEqual(x[1], JUSTE[x[0]]);
    (barres[x[0]] ??= []).push(x[1]);
  }
  assert.ok(Object.keys(JUSTE).every((m) => barres[m].length === SENS.length - 1));
});

test('opening : plans et sous-titres dans l’ordre, noir avant le titre', () => {
  PLANS.forEach((p, i) => i && assert.ok(p[0] > PLANS[i - 1][0], `plan ${i}`));
  VOIX.forEach(([a, b], i) => assert.ok(a < b && a >= (VOIX[i - 1]?.[1] ?? 0) && b < TITRE, `voix ${i}`));
  assert.equal(PLANS[plan(TITRE)][1], null);
  assert.equal(sousTitre(32), '« Je vous prendrai. »');
  assert.equal(sousTitre(90), '');
});
test('opening : il ne révèle ni « porter » ni le vrai nom', () => {
  for (const [, , s] of VOIX) assert.doesNotMatch(s, /port(e|é|er)\b|kesoku|surviv|vivant/i);
});
test('opening : chaque instant se dessine sans erreur ni nombre invalide', () => {
  const vu = (...a) => a.forEach((v) => typeof v === 'number' && assert.ok(Number.isFinite(v)));
  const c = { canvas: { width: 1600, height: 900 }, setTransform: vu, drawImage: (i, ...a) => { assert.ok(i); vu(...a); }, fillRect: vu, createRadialGradient: () => ({ addColorStop() {} }) };
  const img = new Proxy({}, { get: () => ({}) });
  for (const calme of [false, true]) for (let t = 0; t < DUREE; t += .13) { dessiner(c, img, t, calme); assert.ok(c.globalAlpha >= 0 && c.globalAlpha <= 1); }
});
