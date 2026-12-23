// Fabrique docs/scenario/inventaire.md : node tools/inventaire.mjs
import { writeFileSync } from 'node:fs';
import { CINEMATIQUES } from '../donnees/cinematiques.js';
import { NOMS, SCENES } from '../donnees/index.js';

const par = (cle) => { const r = {}; for (const [id, s] of Object.entries(SCENES)) for (const k of cle(s)) if (k) (r[k] ??= { soirs: new Set(), scenes: [], largeur: 0 }, r[k].soirs.add(s.partie), r[k].scenes.push(id), r[k].largeur = Math.max(r[k].largeur, s.largeur ?? 200)); return Object.entries(r); };
const soirs = (o) => [...o.soirs].join(', '), t = (tete, l) => `| ${tete.join(' | ')} |\n|${tete.map(() => '---').join('|')}|\n${l.map((x) => `| ${x.join(' | ')} |`).join('\n')}\n`;
const REUTILISE = { pont: 'Tout : c’est le prototype', bureau: 'Une seule pièce pour les trois soirs', chambre: 'Une seule pièce, la fenêtre change', loge: 'Variante inondée au soir 5', memorial: 'La stèle de l’opening (S07)', place: 'Le fond de l’opening (S10)', quai: 'Le fond de l’opening (S09)', quaiFoule: 'La foule de l’opening (S02)', pontLarge: 'Le garde-corps du prototype et S10', pontNuit: 'Le garde-corps du prototype et S05', pontCrue: 'Le garde-corps du prototype et S09', travee: 'Le garde-corps, coupé, et S06', rue: 'Les mêmes façades que la place', interieur: 'Une pièce, cinq fois, avec d’autres objets', registre: 'Rien', guichets: 'La fenêtre des autres pièces', epilogue: 'Le fond de l’opening (S10)' };
const decors = par((s) => [s.lieu]).map(([k, o]) => [`\`${k}\``, soirs(o), `${o.largeur} × 145`, REUTILISE[k] ?? '', !SCENES[o.scenes[0]].provisoire ? 'Fait' : 'Provisoire fait par code, puis Gemini et Rayan']);
const gens = par((s) => [...(s.objets ?? []).map((o) => o.qui), s.veille && (s.veille.qui ?? 'veilleur')]).map(([k, o]) => [NOMS[k] ?? k, soirs(o), ['enfant'].includes(k) ? '35 × 31' : '35 × 53', '4 poses : souffle bas, souffle haut, parle, se détourne', 'Silhouette provisoire, puis Gemini et Rayan']);
const objets = par((s) => (s.objets ?? []).map((o) => o.dessin).filter((d) => d !== 'creature')).map(([k, o]) => [`\`${k}\``, soirs(o), o.scenes.length > 1 ? `Sert ${o.scenes.length} fois` : '', 'Provisoire, `decors.js`']);
const couches = [...new Set(Object.values(CINEMATIQUES).flatMap((c) => c.plans.flatMap((p) => p.couches.map((q) => q.nom))))], neuves = couches.filter((c) => !/^S\d/.test(c));
const sons = [['Pluie', 'Tous', 'En boucle, filtrée à l’intérieur', 'Fait (bmccoy2, CC BY 4.0)'], ['Musique `ville`', 'Prologue à 5', '48 s, cordes et piano', 'Fait, `tools/musique.py`'], ['Musique `nuit`', '1 à 3', '48 s, pouls grave', 'Fait'], ['Musique `voix`', '3 et 4', '56 s, chœur sans mots', 'Fait'], ['Musique `crue`', '5', '48 s, battement serré', 'Fait'], ['Musique `fin`', 'Épilogue', '56 s, la seule en majeur', 'Fait'], ['Parapluie, pas, tampon, page, porte, refus', 'Tous', 'Bruits brefs', 'Faits par le code, `son.js`'], ['Voix de la créature', '1 à 5', 'Un souffle grave par éclat', 'À faire, provisoire : silence'], ['Eau, bois, cloche', '2 à 5', 'Ambiances courtes', 'À faire, CC0 ou synthèse']];
writeFileSync(new URL('../docs/scenario/inventaire.md', import.meta.url), `# Inventaire

Fabriqué par \`tools/inventaire.mjs\` à partir des données du jeu. Tailles en cases du jeu.

## Décors

${t(['Lieu', 'Quand', 'Taille', 'Ce qu’on réutilise', 'Qui'], decors)}
## Personnages

Maud et la créature sont faites. Les autres sont des silhouettes provisoires.

${t(['Qui', 'Quand', 'Case', 'Poses', 'Qui le fait'], gens)}
## Objets

${t(['Objet', 'Quand', 'Réemploi', 'Qui le fait'], objets)}
## Cinématiques

${couches.length} couches pour 14 cinématiques. ${couches.length - neuves.length} viennent de l’opening. ${neuves.length} sont neuves, faites par code : ${neuves.map((n) => `\`${n}\``).join(', ')}.

## Sons

${t(['Son', 'Soirs', 'Quoi', 'État'], sons)}`);
