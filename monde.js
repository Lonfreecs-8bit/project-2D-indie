// Les scènes où l'on marche : décors en couches, caméra, personnages, portes, rondes. Une cellule = un pixel de la toile, agrandi par la page.
import { SCENES } from './donnees/index.js';
import { HAUT, SOL, construire, figure, objet } from './decors.js';
import { advance, pose } from './game.js';
import { objets } from './recit.js';
import { averse, cachee, garder, reprendre, ronde, VUE } from './veille.js';
import { action, nomTouche, reglages } from './commandes.js';
import { commandes, img, libre, poses, verrouiller } from './pont.js';
import { effet, pluie } from './son.js';
import { tr } from './textes.js';

const toile = document.getElementById('monde'), c = toile.getContext('2d'), agir = document.getElementById('agir'), but = document.getElementById('but'), bande = document.getElementById('dire');
const VITESSE = 32, PORTEE = 20, borne = (v, a, b) => Math.min(b, Math.max(a, v)), fonds = {};
let bord = 14, lieu = null, scene = null, ici = '', partie = null, x = 0, sens = 1, marche = 0, repos = 0, actif = false, avant = 0, cible = null, choisir = null, garde = null, bete = null, pas = 0, vw = 258, vh = 145, cam = 0, leve = 0;

async function fond(nom) {
  if (!fonds[nom]) { const i = new Image(); i.src = `./assets/${nom.includes('-') ? 'decors' : 'opening'}/${nom}.png`; await i.decode(); fonds[nom] = i; }
  return fonds[nom];
}
const FONDS = { place: ['s1-place'], bureau: ['s1-bureau'], chambre: ['s1-chambre'], loge: ['s1-loge'], memorial: ['s10', 's07'], rue: ['s10'], quai: ['s1-quai'], quaiFoule: ['s09', 's02'], epilogue: ['s10'], pontLarge: ['s10'], pontNuit: ['s05'], pontCrue: ['s09'], travee: ['s06'] };
function cadrer() {
  const r = innerWidth / innerHeight;
  vh = r >= 1.2 ? HAUT : Math.round(borne(170 / r, HAUT, 290)); vw = Math.round(vh * r);
  toile.width = vw; toile.height = vh;
}
addEventListener('resize', cadrer);

export async function entrer(id, p) {
  lieu = null; scene = SCENES[id]; ici = id; partie = p;   // rien ne se dessine tant que le nouveau lieu n'est pas prêt
  const noms = FONDS[scene.lieu] ?? [];
  for (const k of Object.keys(fonds)) if (!noms.includes(k)) delete fonds[k];   // un seul lieu en mémoire
  await Promise.all(noms.map(fond));
  lieu = construire({ ...img, ...fonds }, scene);
  bord = lieu.dedans ? 24 : 14;
  x = borne(p.x ?? scene.entree, bord, scene.largeur - bord); sens = x > scene.largeur * .7 ? -1 : 1; marche = 0; repos = 0; cible = null;
  garde = scene.veille ? ronde(scene.veille) : null;
  bete = { mode: 'repos', frame: 0, t: 0 };
  document.body.dataset.vue = 'monde'; but.textContent = tr(scene.but);
  but.classList.remove('passe'); void but.offsetWidth; but.classList.add('passe');
  cadrer(); cam = borne(x - vw / 2, 0, Math.max(0, scene.largeur - vw));
  if (!actif) { actif = true; avant = performance.now(); requestAnimationFrame(boucle); }
}
export function quitter() { actif = false; lieu = null; agir.hidden = true; for (const k of Object.keys(fonds)) delete fonds[k]; }
export const vue = () => ({ x, garde, explore: actif && !!choisir });
export const position = () => Math.round(x);
// Rend l'objet que le joueur choisit, ou les répliques de la ronde s'il est pris.
export function explorer() {
  verrouiller(false);
  return new Promise((ok) => { choisir = ok; });
}
function choisirObjet() { if (!cible || !choisir || !libre()) return; const f = choisir, o = cible; choisir = null; agir.hidden = true; verrouiller(true); if (o.dessin?.startsWith('porte')) effet('porte'); f({ objet: o }); }
agir.addEventListener('click', () => { choisirObjet(); agir.blur(); });
addEventListener('keydown', (e) => { const a = action(e); if (actif && choisir && !e.repeat && (a === 'agir' || a === 'signal') && libre()) { e.preventDefault(); choisirObjet(); } });

const presents = () => objets(ici, partie.d).filter((o) => o.id !== undefined);
function boucle(now) {
  if (!actif) return;
  const dt = Math.min(100, Math.max(0, now - avant)); avant = now;
  if (!lieu) return requestAnimationFrame(boucle);
  const joue = choisir && libre(), dir = joue ? (commandes.right ? 1 : 0) - (commandes.left ? 1 : 0) : 0;
  const ax = x; x = borne(x + dir * VITESSE * dt / 1000, bord, scene.largeur - bord);
  const d = Math.abs(x - ax);
  if (dir) sens = dir;
  if (d) { marche += d; repos = 0; pas += d; if (pas > 13) { pas = 0; effet('pas'); } } else { marche = 0; repos += dt; }
  if (garde && joue) {
    garde = garder(garde, scene.veille, { x, marche: d > 0, dur: Object.entries(scene.veille.durcir ?? {}).some(([k, v]) => partie.d[k] === v) }, dt);
    pluie(averse(garde) ? .9 : .18, !!lieu.dedans);
    if (garde.pris) { const f = choisir; choisir = null; agir.hidden = true; verrouiller(true); f({ pris: scene.veille.pris }); }
  }
  bete.t += dt;
  const la = presents(), creature = la.find((o) => o.dessin === 'creature') ?? (['pontLarge', 'pontCrue'].includes(scene.lieu) ? { x: scene.lieu === 'pontCrue' ? 240 : 196 } : null);
  for (; bete.t >= 70; bete.t -= 70) [bete.mode, bete.frame] = advance(bete.mode, bete.frame, creature && Math.abs(creature.x - x) < 62);
  const proche = joue ? la.filter((o) => Math.abs(o.x - x) <= PORTEE).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0] : null;
  if (proche !== cible) { cible = proche ?? null; agir.hidden = !cible; if (cible) agir.replaceChildren(tr(cible.nom), Object.assign(document.createElement('kbd'), { textContent: nomTouche(reglages.touches.agir) })); }
  if (cible) agir.hidden = false; else agir.hidden = true;
  dessiner(now, la, creature);
  requestAnimationFrame(boucle);
}
export function recommencerRonde() { garde = reprendre(garde, scene.veille); x = scene.entree; sens = 1; }

function dessiner(now, la, creature) {
  const vise = scene.largeur <= vw ? (scene.largeur - vw) / 2 : borne(x - vw / 2 + sens * 14, 0, scene.largeur - vw);
  // pendant une réplique, la scène remonte au-dessus de la bande de texte
  const bas = bande.hidden ? 0 : Math.max(0, bande.offsetHeight / innerHeight * vh - (HAUT - SOL - 7));
  const debout = vh > HAUT && !document.body.classList.contains('clavier') ? 34 : 0;   // en portrait, les touches passent sous le sol
  leve += (Math.max(bas, debout) - leve) * (reglages.calme ? 1 : .15);
  cam += (vise - cam) * (reglages.calme ? 1 : .06);
  const cx = Math.round(cam), dy = vh - HAUT - Math.round(leve);       // en portrait, le ciel monte et le sol reste en bas
  c.imageSmoothingEnabled = false; c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = lieu.haut ?? '#374c5a'; c.fillRect(0, 0, vw, vh);
  c.translate(0, dy);
  if (dy > 0 && !lieu.dedans) c.drawImage(lieu.ciel, -Math.round(cx * (lieu.dessine ? 1 : .15)), -lieu.ciel.height);   // en portrait, le ciel continue
  const plan = (o) => {
    if (o.dessin && o.dessin !== 'creature') objet(c, o.dessin, o.x - cx, { ...img, ...fonds }, scene, now, partie.d);
    if (o.qui) figure(c, o.qui, o.x - cx + (o.dessin ? 26 : 0), SOL, now + o.x * 7, 1, x > o.x ? 1 : -1, undefined, !bande.hidden && bande.dataset.qui === o.qui);
  };
  const obstacles = scene.veille ? lieu.couches.at(-1) : null;
  for (const q of lieu.couches) {
    if (q === obstacles) continue;
    if (q.prof === 'creature') {
      if (!creature) continue;
      const p = poses.creature, f = p.frames[bete.frame], bx = creature.x - Math.round(cx * .97 + 0) + 22, lx = Math.round(bx);
      c.drawImage(img.creature, f * p.w, 0, p.w, p.h, lx, -17, p.w, p.h);
      const l = poses.flaque; c.globalAlpha = .8; c.drawImage(img.flaque, l.frames[bete.frame] * l.w, 0, l.w, l.h, lx, SOL + 4, l.w, l.h); c.globalAlpha = 1;
      continue;
    }
    const lx = -Math.round(cx * q.prof);
    c.drawImage(q.toile, lx, 0);
    if (dy + HAUT < vh && q.prof === 1 && !(lieu.dessine && lieu.dedans)) {   // le sol continue sous les touches : un dehors dessiné répète ses pavés en s'assombrissant, une pièce dessinée s'arrête net, les autres étirent leur dernière ligne
      if (lieu.dessine) for (let k = 0; k < 5; k++) { c.drawImage(q.toile, 0, HAUT - 14, q.toile.width, 12, lx, HAUT + k * 12, q.toile.width, 12); c.fillStyle = `rgba(7,7,7,${.35 + k * .15})`; c.fillRect(lx, HAUT + k * 12, q.toile.width, 12); }
      else c.drawImage(q.toile, 0, HAUT - 1, q.toile.width, 1, lx, HAUT, q.toile.width, 60);
    }
  }
  la.forEach(plan);
  if (garde) dessinerGarde(cx, now);
  const feuille = lieu.dedans ? img.ferme : img.perso, k = pose({ walking: marche * .75, idle: repos }), mx = Math.round(x) - cx;
  c.drawImage(img.ombre, 0, 40, 38, 23, mx - 19, SOL - 20, 38, 23);
  c.save(); if (sens < 0) { c.translate(2 * mx + 1, 0); c.scale(-1, 1); }
  c.drawImage(feuille, k * 35, 0, 35, 53, mx - 21, SOL - 52, 35, 53); c.restore();
  if (obstacles) c.drawImage(obstacles.toile, -cx, 0);
  if (garde && cachee(scene.veille, x, marche > 0)) { c.fillStyle = '#6b8596'; c.fillRect(mx - 1, SOL + 6, 3, 1); }
  if (!lieu.dedans && !reglages.calme && !(scene.lieu === 'epilogue' && partie.d.fin !== 'conforme')) {
    c.fillStyle = '#96b2c82e';
    const n = garde && !averse(garde) ? 25 : 110;
    for (let i = 0; i < n; i++) { const h = (i * .618034) % 1, v = .7 + ((i * 7) % 10) / 20; c.fillRect(Math.floor(h * vw), Math.floor((((i * .7548777) % 1 + now / 1000 * v) % 1) * (vh + 12)) - dy - 12, 1, 5 + (i % 4)); }
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
function dessinerGarde(cx) {                        // sa lumière dit où il regarde : une forme au sol, pas seulement une couleur
  const gx = Math.round(garde.x) - cx, s = garde.dir;
  for (let i = 8; i < VUE; i++) { c.fillStyle = i % 2 ? '#c4ba9a26' : '#c4ba9a1c'; const h = 2 + i * .42; c.fillRect(gx + s * i, SOL - 22 - h * .5, 1, 22 + h * .5); }
  c.fillStyle = '#c4ba9a'; for (let i = 10; i < VUE; i += 7) c.fillRect(gx + s * i, SOL + 1, 3, 1);
  figure(c, scene.veille.qui ?? 'veilleur', gx, SOL, garde.t, 1, s);
  if (scene.lieu === 'registre' && averse(garde)) { c.fillStyle = '#6b8596'; for (let i = 0; i < 40; i++) c.fillRect((i * 37 + Math.floor(garde.t / 40) * 5) % vw, (i * 13) % 27, 1, 5); }
}
