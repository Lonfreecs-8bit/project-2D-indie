// Fabrique la liste des textes à traduire : node tools/textes.mjs [en]  -> textes/modele.json, et ce qui manque à textes/en.json
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as index from '../donnees/index.js';
import { PAPIERS } from '../donnees/papiers.js';
import { DECHIFFREMENTS, DERNIERE } from '../donnees/dechiffrements.js';
import { CINEMATIQUES } from '../donnees/cinematiques.js';

const vus = new Set(), garder = (s) => typeof s === 'string' && s.trim() && vus.add(s);
const etapes = (l) => { for (const e of l ?? []) { if (Array.isArray(e)) { garder(e[1]); garder(e[2]); continue; } garder(e.question); garder(e.geste); garder(e.noir); for (const o of e.options ?? []) { garder(o.texte); etapes(o.puis); } etapes(e.puis); etapes(e.sinon); } };
Object.values(index.NOMS).forEach(garder);
for (const s of Object.values(index.SCENES)) { garder(s.but); etapes(s.debut); etapes(s.veille?.pris); for (const o of s.objets ?? []) { garder(o.nom); etapes(o.fais); } }
for (const p of Object.values(PAPIERS)) { garder(p.titre); garder(p.tampon); p.lignes.forEach(garder); for (const [, s] of p.signes ?? []) garder(s); }
for (const d of Object.values(DECHIFFREMENTS)) { garder(d.francais); for (const i of Object.values(d.inconnus)) [i.juste, ...i.faux, i.note].forEach(garder); }
DERNIERE.mots.flat().forEach(garder);
// textes écrits dans le code, repérés par tr('…') et par les titres des menus
for (const f of ['menus.js', 'parole.js', 'main.js']) for (const m of readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').matchAll(/(?:tr|bouton|page|curseur)\('([^']+)'/g)) garder(m[1]);
const dossier = new URL('../textes/', import.meta.url), langue = process.argv[2];
mkdirSync(dossier, { recursive: true });
writeFileSync(new URL('modele.json', dossier), `${JSON.stringify(Object.fromEntries([...vus].map((s) => [s, ''])), null, 1)}\n`);
console.log(`${vus.size} textes dans textes/modele.json (${Object.keys(CINEMATIQUES).length} cinématiques, sans texte)`);
if (langue) { const f = new URL(`${langue}.json`, dossier), t = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}; console.log(`${[...vus].filter((s) => !t[s]).length} textes à traduire en « ${langue} »`); }
