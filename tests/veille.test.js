import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../donnees/index.js';
import { averse, cachee, garder, prudence, reprendre, ronde } from '../veille.js';

const rondes = Object.entries(SCENES).filter(([, s]) => s.veille);
const partie = (s, strategie, dur) => {
  const conf = s.veille, but = s.objets.at(-1).x; let v = ronde(conf), x = s.entree, t = 0;
  while (x < but - 6) {
    const m = strategie(v, conf, x, but); x += m * 30 * .016;
    v = garder(v, conf, { x, marche: !!m, dur }, 16); t += 16;
    if (v.pris) { v = reprendre(v, conf); x = s.entree; }
    if (t > 600000) return { t, prises: v.prises, bloque: true };
  }
  return { t, prises: v.prises };
};
test('infiltration : un joueur prudent passe, même quand la garde est renforcée', () => {
  for (const [id, s] of rondes) for (const dur of [false, true]) { const r = partie(s, prudence, dur); assert.ok(!r.bloque && r.prises <= 3, `${id} ${JSON.stringify(r)}`); }
});
test('infiltration : foncer tout droit se fait prendre', () => {
  for (const [id, s] of rondes) { let v = ronde(s.veille), x = s.entree, pris = false; while (x < s.objets.at(-1).x && !pris) { x += .48; v = garder(v, s.veille, { x, marche: true }, 16); pris = v.pris; } assert.ok(pris, id); }
});
test('infiltration : caché et immobile, on n’est jamais vu ; chaque échec allonge l’averse', () => {
  const conf = rondes[0][1].veille; let v = ronde(conf);
  assert.ok(cachee(conf, conf.cachettes[1], false) && !cachee(conf, conf.cachettes[1], true));
  for (let t = 0; t < 120000; t += 16) { v = garder(v, conf, { x: conf.cachettes[1], marche: false }, 16); assert.ok(!v.pris); }
  assert.ok(!averse({ t: 7000, prises: 0 }) && averse({ t: 7000, prises: 1 }));
});
