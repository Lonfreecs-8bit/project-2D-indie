import { start, step, pose, phrase, auPilier } from './game.js';
import { AVEU, FORMES, MOTS, PHRASES, duree, eclat, motDit } from './langue.js';
import { SENS, THEORIES, JUSTE, IMPRIMES, NOTES, confirmes, aveuLu, avis, lecture, nettoyer, aBarrer } from './carnet.js';
import { charger, sauver, effacer } from './sauvegarde.js';
import { jouer } from './opening.js';

const CELL = 4, PAD = 10, HOME = 83;   // HOME : position du personnage dans le dessin d'origine
const W = 35, H = 53, LEFT = 66, TOP = 101;   // case d'une pose et sa place quand x = HOME
const AXIS = 2 * LEFT + 41;                   // 2 x le milieu des pieds : le demi-tour ne la décale pas
const ctx = document.getElementById('game').getContext('2d');
const VISAGE = { x: 107, y: 96 };              // centre du creux du visage quand elle observe
const input = { left: false, right: false, signal: false, clair: false };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let claque = -9999;                             // moment où le parapluie s'est fermé
let img, poses, state = start();

const load = (name) => new Promise((ok, ko) => {
  const i = new Image();
  i.onload = () => ok([name, i]);
  i.onerror = () => ko(new Error(`Image introuvable : ${name}.png`));
  i.src = `./assets/${name}.png`;
});

function layer(name, dx) {
  ctx.drawImage(img[name], (dx - PAD) * CELL, 0, img[name].width * CELL, 200 * CELL);
}
function sprite(name, frame, dx) {
  const p = poses[name];
  ctx.drawImage(img[name], p.frames[frame] * p.w, 0, p.w, p.h, (p.x + dx) * CELL, p.y * CELL, p.w * CELL, p.h * CELL);
}

function disc(cx, cy, r, color) {             // rond en cellules entières
  ctx.fillStyle = color;
  for (let y = -r; y <= r; y++) {
    const w = Math.round(Math.sqrt(r * r - y * y));
    ctx.fillRect((cx - w) * CELL, (cy + y) * CELL, (2 * w + 1) * CELL, CELL);
  }
}
function tracer(c, forme, x, y, taille, trou = () => false) {
  forme.forEach((ligne, j) => [...ligne].forEach((p, i) => { if (p === '#' && !trou(i, j)) c.fillRect((x + i) * taille, (y + j) * taille, taille, taille); }));
}
// Une onde qui va de Maud à la créature, toujours dans ce sens. p : 0 au départ, 1 à l'arrivée.
function onde(p, x0) {
  for (const retard of [0, .18, .36]) {
    const q = p - retard;
    if (q <= 0) continue;
    const r = 6 + 30 * q;
    ctx.fillStyle = `rgba(255, 225, 150, ${(.95 - .5 * q).toFixed(2)})`;
    for (let a = -58; a <= 22; a += 60 / r) ctx.fillRect(Math.round(x0 + r * Math.cos(a * Math.PI / 180)) * CELL, Math.round(112 + r * Math.sin(a * Math.PI / 180)) * CELL, CELL, CELL);
  }
}
// Ce que le mot désigne, montré dans la scène avec sa lumière.
function geste(k, dx, tete) {
  const dit = k.phase === 'parle' && motDit(phrase(k), k.t);
  if (dit === 'su') { disc(tete, 112, 18, '#ffb84a33'); disc(tete, 112, 12, '#ffb84a40'); }
  if (dit === 'shuru') onde((k.t % 1100) / 800, tete - 8);
  if (dit === 'sira') {                       // des gens, debout sous l'eau : à l'envers, on ne les reconnaissait pas
    ctx.fillStyle = '#ffd980cc';
    for (const [x, y] of [[124, 152], [132, 154], [140, 152], [148, 155], [156, 153]]) {
      for (const [i, j, l, h] of [[1, 0, 3, 3], [0, 3, 5, 2], [1, 5, 3, 3], [1, 8, 1, 3], [3, 8, 1, 3]]) ctx.fillRect((x + i + dx) * CELL, (y + j) * CELL, l * CELL, h * CELL);
    }
  }
}
function mot(k, dx, clair) {
  const { x, y } = VISAGE, lit = k.phase === 'parle' && eclat(phrase(k), k.t);
  if (k.phase === 'compris') { disc(x + dx, y, 13, '#ffb84a40'); disc(x + dx, y, 11, '#ffd98066'); }
  if (!lit) return;
  disc(x + dx, y, 13, '#e8701a59'); disc(x + dx, y, 10, '#2a1408');
  ctx.fillStyle = '#ffe9a8';
  // la pluie brouille le second éclat de keso, jusqu'à ce que le joueur ait compris ce qu'il lisait
  const pluie = lit === 'so' && !clair ? (i, j) => (i * 7 + j * 3 + Math.floor(k.t / 60) * 5) % 11 < 4 : undefined;
  tracer(ctx, FORMES[lit], x + dx - 6, y - 6, CELL, pluie);
}
// Tant qu'elle n'est pas comprise, elle éclaire le pilier toutes les 6 s, sans un mot. 0 : éteint, 1 : plein éclat.
function designe(s) {
  if (s.clair || !aveuLu(choix) || s.talk.i !== AVEU || s.talk.phase !== 'fini') return 0;
  const t = (performance.now() - depuis) % 6000 - 700;
  return Math.max(0, Math.min(1, t / 400, (2200 - t) / 400));
}
function regard(force, dx) {                  // de son visage à la plaque
  for (let x = VISAGE.x - 8; x > 44; x--) {
    const p = (VISAGE.x - x) / (VISAGE.x - 44), h = 7 - Math.round(3 * p);
    ctx.fillStyle = `rgba(255, 190, 90, ${(.36 * force).toFixed(2)})`;
    ctx.fillRect((x + dx) * CELL, (Math.round(VISAGE.y + 34 * p) - h) * CELL, CELL, 2 * h * CELL);
  }
}
function rayon(dx) {                          // le feu, que la toile ne cache plus, éclaire jusqu'à la créature
  for (let x = 30; x < VISAGE.x; x++) {
    const h = 3 + Math.round((x - 30) / 7);
    ctx.fillStyle = `rgba(255, 176, 74, ${.34 - .2 * (x - 30) / 74})`;
    ctx.fillRect((x + dx) * CELL, (96 - h) * CELL, CELL, 2 * h * CELL);
  }
  disc(27 + dx, 96, 7, '#ffc35a66');
}

function draw(s) {
  const cam = clamp((s.x - HOME) / 6, -6, 6);
  const shift = (depth) => -Math.round(cam * depth / 6) || 0;   // depth : décalage maximal du calque
  ctx.imageSmoothingEnabled = false;
  layer('ciel', 0);
  layer('ville', shift(1));
  layer('ruine', shift(2));
  // elle tend la tête quand elle entend : au claquement du parapluie, et quand elle dit « entendre »
  const dit = s.talk.phase === 'parle' && motDit(phrase(s.talk), s.talk.t);
  const tend = s.mode === 'observe' && ((s.signal && performance.now() - claque > 250) || (dit === 'shuru' && s.talk.t % 1100 > 700)) ? -2 : 0;
  sprite('creature', s.frame, shift(4) + tend);
  if (s.clair && s.talk.i === AVEU && s.talk.phase === 'loin') {   // comprise : sa lumière change, même vue de loin
    ctx.globalAlpha = .55 + .45 * Math.sin(performance.now() / 700);
    sprite('claire', s.frame, shift(4));
    ctx.globalAlpha = 1;
  }
  if (s.mode === 'observe' && dit === 'na') sprite('claire', s.frame, shift(4));
  if (s.mode === 'observe') mot(s.talk, shift(4) + tend, s.clair);
  if (s.mode === 'observe' && gravure && !s.clair && s.talk.i === AVEU && s.talk.phase === 'fini' && s.talk.t < 2200) {   // ce n'est pas ça : elle baisse sa lumière
    disc(VISAGE.x + shift(4), VISAGE.y, 14, `rgba(8, 7, 8, ${(.75 * Math.min(1, s.talk.t / 300, (2200 - s.talk.t) / 500)).toFixed(2)})`);
  }
  layer('sol', shift(6));
  const force = designe(s);
  if (force) regard(force, shift(6));
  const eclairee = (s.signal && auPilier(s)) || force > .5;   // la plaque du pilier
  for (const [x, y, l, h, c] of [[40, 127, 7, 7, '#07080b'], [41, 128, 5, 5, eclairee ? '#ffe9a8' : '#34413f'], [42, 131, 3, 1, eclairee ? '#8a3d0e' : '#1b2322'], [41, 128, 1, 1, eclairee ? '#ffc35a' : '#5d6f68']]) {
    ctx.fillStyle = c; ctx.fillRect((x + shift(6)) * CELL, y * CELL, l * CELL, h * CELL);
  }
  const eclat = Math.floor(performance.now() / 70) % 40;       // reflet orange qui glisse dessus, toutes les 3 s
  if (!eclairee && !gravure && aveuLu(choix) && eclat < 6) {
    ctx.fillStyle = '#ffb04a';
    for (let j = 0; j < 5; j++) if (eclat - j >= 0 && eclat - j < 5) ctx.fillRect((41 + eclat - j + shift(6)) * CELL, (128 + j) * CELL, CELL, CELL);
    ctx.fillRect((41 + eclat - 1 + shift(6)) * CELL, 126 * CELL, CELL, CELL);
  }
  sprite('flaque', s.frame, shift(6));
  sprite('feu', s.light, shift(6));
  if (s.signal && !s.sansFeu) rayon(shift(6));

  const dx = Math.round(s.x) - HOME + shift(6);
  if (s.signal && s.mode === 'observe' && performance.now() - claque < 900) onde((performance.now() - claque) / 600, LEFT + 12 + dx);
  if (s.mode === 'observe') geste(s.talk, shift(6), LEFT + 20 + dx);
  const o = poses.ombre;
  ctx.drawImage(img.ombre, (o.x + dx) * CELL, o.y * CELL, o.w * CELL, o.h * CELL);
  ctx.save();
  if (s.facing < 0) {                       // retournée ; la lueur vient toujours de la droite, côté créature
    ctx.translate((AXIS + 2 * dx) * CELL, 0);
    ctx.scale(-1, 1);
  }
  const body = (name, row) => ctx.drawImage(img[name], pose(s) * W, row * H, W, H, (LEFT + dx) * CELL, TOP * CELL, W * CELL, H * CELL);
  body(s.signal ? 'ferme' : 'perso', 0);
  if (s.signal) body('ferme', 2);
  ctx.globalAlpha = poses.lueur[s.frame];
  if (s.signal) body('ferme', 1); else body('lueur', s.facing < 0 ? 1 : 0);
  ctx.restore();
}

// Carnet. Page de gauche : les signes. Page de droite : le croquis du signe choisi et les mots possibles.
const $ = (id) => document.getElementById(id), carnet = $('carnet'), plaque = $('plaque'), opening = $('opening'), fiches = {}, etiquettes = {};
const essai = new URLSearchParams(location.search).has('test');
const store = (() => { try { return localStorage; } catch { return null; } })();   // navigation privée stricte : on joue sans sauvegarde
const partie = store && !essai ? charger(store) : null, reprise = nettoyer(partie, PHRASES.length - 1);
const choix = reprise.choix, vus = new Set(reprise.vus);
let gravure = reprise.gravure, enregistre = '';
state.talk.i = reprise.i;
const fige = (m) => (m in IMPRIMES && !(m === 'keso' && gravure)) || confirmes(choix).includes(m);
let actif = 'keso';
function mots(noms, encre) {
  const syllabes = noms.map((n) => MOTS[n]), c = document.createElement('canvas');
  c.width = syllabes.reduce((n, s) => n + s.length * 15 + 6, -6); c.height = 13;
  c.style.setProperty('--l', c.width);
  const d = c.getContext('2d'); d.fillStyle = encre;
  let x = 0;
  for (const mot of syllabes) { for (const s of mot) { tracer(d, FORMES[s], x, 0, 1); x += 15; } x += 6; }
  return c;
}
function bouton(parent, action) {
  const b = document.createElement('button');
  b.addEventListener('click', action); parent.append(b);
  return b;
}
for (const m of Object.keys(NOTES)) {
  const b = fiches[m] = bouton($('fiches'), () => { actif = m; relire(); });
  b.append(mots([m], '#12181f'), document.createElement('span'));
}
const barres = {};                              // mots que Maud a barrés, par signe
let essaisFin = 0;
function ecrire(s) {
  choix[actif] = choix[actif] === s ? '' : s;
  // dernière scène : après deux erreurs, Maud écrit le mot elle-même, pour que la fin soit toujours comprise
  if (state.talk.i > AVEU && JUSTE[actif] && choix[actif] && choix[actif] !== JUSTE[actif] && ++essaisFin >= 2) choix[actif] = JUSTE[actif];
  relire();
}
for (const s of [...new Set([...SENS, ...Object.keys(THEORIES)])]) {
  const b = etiquettes[s] = bouton($('mots'), () => { ecrire(s); if (b.disabled) fiches[actif].focus(); });   // garder les flèches actives
  b.textContent = s;
}
const dites = PHRASES.map((p, i) => {          // ce qu'elle a dit, à partir de sa première vraie question
  if (i < 2) return null;
  const li = document.createElement('li');
  li.append(mots(p, '#8a3d0e'), document.createElement('span'));
  $('dites').append(li);
  return li;
});
function relire() {
  const surs = confirmes(choix), note = actif === 'keso' && gravure ? 'Le même signe, sous la gravure.' : NOTES[actif];
  input.clair = choix.keso === 'porter';
  for (const [m, b] of Object.entries(fiches)) {
    b.hidden = !vus.has(m);
    b.lastChild.textContent = choix[m] || '?';
    b.classList.toggle('sur', surs.includes(m));
    b.classList.toggle('imprime', m in IMPRIMES && choix[m] === IMPRIMES[m]);
    b.classList.toggle('raye', m === 'keso' && choix[m] !== IMPRIMES[m]);
    b.setAttribute('aria-pressed', m === actif);
    b.setAttribute('aria-label', `${choix[m] || 'Signe sans mot'}. ${NOTES[m]}`);
  }
  for (const [s, b] of Object.entries(etiquettes)) {
    b.hidden = !(actif === 'keso' ? s in THEORIES : SENS.includes(s));
    b.disabled = fige(actif) || surs.some((m) => choix[m] === s) || !!barres[actif]?.includes(s);
    b.setAttribute('aria-pressed', choix[actif] === s);
  }
  $('mots').hidden = actif in IMPRIMES && fige(actif);
  $('note').textContent = barres[actif] && !surs.includes(actif) ? `${note} Ce n’est pas « ${barres[actif].at(-1)} ».` : note;
  $('avis').textContent = avis(choix);
  const { i, phase } = state.talk;
  dites.forEach((li, n) => {
    if (!li) return;
    li.hidden = !(n < i || (n === AVEU && vus.has('sira')) || (n === i && phase === 'fini'));
    li.lastChild.textContent = lecture(n, PHRASES[n], choix);
  });
}
// Le croquis rejoue la vraie scène, avec le seul mot choisi. Dessiné avant l'image du jeu, qui le recouvre aussitôt.
const croquis = $('croquis').getContext('2d');
function dessinerCroquis(maintenant) {
  if (actif === 'keso' && gravure) {
    croquis.globalCompositeOperation = 'source-over';
    croquis.fillStyle = '#c4ba9a';
    croquis.fillRect(0, 0, 448, 344);
    croquis.drawImage(img.gravure, 0, 24, 448, 295);
    return;
  }
  const seul = [actif];
  draw({ ...start(), x: 78, mode: 'observe', near: true, frame: 45, idle: 10, talk: { mots: seul, phase: 'parle', t: maintenant % (duree(seul) + 500) }, signal: actif === 'shuru' && maintenant % 1100 < 350, sansFeu: true });
  croquis.globalCompositeOperation = 'source-over';
  croquis.drawImage(ctx.canvas, 57 * CELL, 82 * CELL, 112 * CELL, 86 * CELL, 0, 0, 448, 344);
  croquis.globalCompositeOperation = 'soft-light';   // teinte de vieille photo
  croquis.fillStyle = '#c9a56a';
  croquis.fillRect(0, 0, 448, 344);
}
let entendu = 0;
function entendre({ i, phase }) {
  const n = phase === 'fini' || phase === 'ecoute' ? i + 1 : i;
  if (n === entendu) return;
  entendu = n;
  for (const m of PHRASES.slice(0, n).flat()) vus.add(m);
  relire();
}
let surPlace = null, avant = 0;                 // depuis quand le joueur cherche les mots, et combien il en a
function aider(maintenant) {
  const n = confirmes(choix).length;
  if (!vus.has('sira') || aveuLu(choix)) { surPlace = null; return; }
  if (surPlace === null || n !== avant) { surPlace = maintenant; avant = n; }
  if (maintenant - surPlace < 120000) return;
  surPlace = maintenant;
  const [m, mot] = aBarrer(choix, barres) ?? [];
  if (!m) return;
  (barres[m] ??= []).push(mot);
  if (choix[m] === mot) choix[m] = '';
  if (carnet.open) actif = m;
  relire();
}
let finVue = false;
function finir() {                              // la dernière phrase s'ouvre sur le mot qui manque
  if (finVue || state.talk.i <= AVEU || state.talk.phase !== 'fini') return;
  finVue = true;
  if (confirmes(choix).length < 4 && !carnet.open) ouvrir();
}
function enregistrer() {
  const partie = { i: state.talk.i, choix, vus: [...vus], gravure }, texte = JSON.stringify(partie);
  if (texte === enregistre || !store) return;
  enregistre = texte; depuis = performance.now();
  try { sauver(store, partie); } catch (err) { console.error('Sauvegarde impossible', err); }
}
$('effacer').addEventListener('click', () => {
  if ($('effacer').textContent !== 'Tout effacer ?') { $('effacer').textContent = 'Tout effacer ?'; return; }
  effacer(store ?? { removeItem() {} });
  location.reload();
});
let dernierKeso;
function ouvrir() {
  if (opening.open) return;
  if (plaque.open) return plaque.close();
  if (carnet.open) return carnet.close();
  release();
  $('effacer').textContent = 'Recommencer';
  // la gravure vient d'être lue : le carnet s'ouvre sur le mot à revoir
  actif = gravure && choix.keso === 'prendre' ? 'keso' : Object.keys(NOTES).find((m) => vus.has(m) && !fige(m) && (m !== 'keso' || !input.clair)) ?? actif;
  relire();
  dernierKeso = choix.keso;
  carnet.showModal();
  fiches[actif].focus();
}
// Flèches haut et bas : changer de signe. Gauche et droite : passer d'un mot à l'autre. Entrée ou Espace : écrire le mot.
carnet.addEventListener('keydown', (e) => {
  const sens = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
  if (!sens) return;
  e.preventDefault();
  const vertical = e.key === 'ArrowUp' || e.key === 'ArrowDown';
  const liste = Object.values(vertical ? fiches : etiquettes).filter((b) => !b.hidden && !b.disabled);
  if (!liste.length) return;
  const ici = liste.indexOf(vertical ? fiches[actif] : document.activeElement);
  const b = liste[ici < 0 && sens < 0 ? liste.length - 1 : (ici + sens + liste.length) % liste.length];
  b.focus();
  if (vertical) b.click();
});
for (const d of [carnet, plaque]) d.addEventListener('close', () => document.activeElement?.blur());   // sinon Espace rouvrirait le carnet
carnet.addEventListener('close', () => {       // le joueur a changé le mot devant elle : elle redit sa phrase, et répond
  if (choix.keso !== dernierKeso && state.talk.i === AVEU && state.talk.phase === 'fini') state = { ...state, talk: { ...state.talk, phase: 'parle', t: 0 } };
});
async function introduire(invite) {            // le jeu s'arrête pendant l'opening, puis reprend où il était
  release();
  if (volume) volume.gain.value = 0;
  try { await jouer(opening, () => { pluie(); return audio; }, invite); } catch (err) { console.error(err); }   // sans lui, le jeu démarre quand même
  volume?.gain.linearRampToValueAtTime(.5, audio.currentTime + 1.5);
}
$('revoir').addEventListener('click', () => { carnet.close(); introduire(false); });
$('ouvrir').addEventListener('click', ouvrir);
$('fermer').addEventListener('click', ouvrir);
$('refermer').addEventListener('click', ouvrir);
$('signature').append(mots(['keso'], '#181614'));
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'c' && !e.repeat && !e.metaKey && !e.ctrlKey) { e.preventDefault(); ouvrir(); } });
relire();

const aide = document.getElementById('aide');
let depuis = performance.now();                // dernier progrès : les coups de pouce n'arrivent qu'après deux minutes sans avancer
function conseil(s) {
  const { i, phase, errors } = s.talk, bloque = performance.now() - depuis > 120000;
  if (i > AVEU && confirmes(choix).length < 4) return phase === 'fini' ? 'Il manque un mot dans mon carnet. (C)' : '';
  if (i > AVEU) return phase === 'fini' ? `${lecture(i, phrase(s.talk), choix)} Fin du prototype. Son de pluie : bmccoy2, Freesound, CC BY 4.0.` : '';
  if (aveuLu(choix) && !gravure) {
    if (auPilier(s)) return 'Une plaque, sur le pilier. Trop sombre pour lire.';
    return bloque ? 'Quelque chose brille sur le premier pilier.' : phase === 'fini' ? 'Un aveu. Alors pourquoi éclaire-t-elle ce pilier ?' : '';
  }
  if (input.clair) return phase === 'loin' ? 'Sa lumière a changé.' : '';
  if (gravure) return bloque ? 'Ce signe, sous la gravure. Je l’ai déjà vu.' : '';
  if (phase === 'fini') return 'Qu’a-t-elle dit ? (C : carnet)';
  if (phase === 'loin') return i ? '' : 'Approche-toi d’elle.';
  if (errors) return 'Rends-lui autant d’éclats qu’elle t’en donne.';
  return phase === 'ecoute' && !i ? 'Réponds-lui : ferme et rouvre ton parapluie (Espace ou le bouton parapluie).' : '';
}

const KEYS = { Space: 'signal', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };   // KeyA = touche Q en AZERTY
const buttons = { left: document.getElementById('left'), right: document.getElementById('right'), signal: document.getElementById('signal') };
const set = (side, on) => { input[side] = on; buttons[side].classList.toggle('on', on); };
const release = () => { set('left', false); set('right', false); set('signal', false); };
addEventListener('keydown', (e) => { if (!carnet.open && !plaque.open && !opening.open && KEYS[e.code] && !e.metaKey && !e.ctrlKey) { e.preventDefault(); document.body.classList.add('clavier'); set(KEYS[e.code], true); } });
addEventListener('keyup', (e) => { if (KEYS[e.code]) set(KEYS[e.code], false); else if (e.key === 'Meta') release(); });
for (const type of ['pointermove', 'pointerdown']) addEventListener(type, () => document.body.classList.remove('clavier'));
addEventListener('blur', release);
document.addEventListener('visibilitychange', release);
addEventListener('contextmenu', (e) => e.preventDefault());
for (const side of Object.keys(buttons)) {
  const b = buttons[side];
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.releasePointerCapture?.(e.pointerId); set(side, true); });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(type, () => set(side, false));
}

// Pluie : le navigateur n'autorise le son qu'après un geste. Le jeu continue sans elle si elle manque.
const son = document.getElementById('son');
let audio, volume, muet = false;
const regler = () => (muet || document.hidden ? audio?.suspend() : audio?.resume())?.catch(console.error);
async function pluie() {
  if (audio) { if (audio.state !== 'running') regler(); return; }
  audio = new AudioContext();
  regler();
  try {
    const res = await fetch('./assets/pluie.mp3');
    if (!res.ok) throw new Error('Son introuvable : pluie.mp3');
    volume = new GainNode(audio, { gain: opening.open ? 0 : .5 });
    const boucle = new AudioBufferSourceNode(audio, { buffer: await audio.decodeAudioData(await res.arrayBuffer()), loop: true, loopStart: .2, loopEnd: 24.2 });
    boucle.connect(volume).connect(audio.destination);
    boucle.start(0, .2);
  } catch (err) { console.error(err); }
}
function claquer() {                            // la toile du parapluie : un souffle bref, fabriqué sans fichier
  if (!audio || audio.state !== 'running') return;
  const n = Math.floor(audio.sampleRate * .12), son = new AudioBuffer({ length: n, sampleRate: audio.sampleRate }), d = son.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4;
  const source = new AudioBufferSourceNode(audio, { buffer: son }), grave = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 900 });
  source.connect(grave).connect(new GainNode(audio, { gain: .8 })).connect(audio.destination);
  source.start();
}
function couper() { muet = !muet; son.setAttribute('aria-pressed', muet); regler(); }
for (const type of ['keydown', 'pointerup']) addEventListener(type, pluie);
document.addEventListener('visibilitychange', regler);
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'm' && !e.repeat && !e.metaKey && !e.ctrlKey) couper(); });
son.addEventListener('click', () => { couper(); son.blur(); });   // sinon Espace recouperait le son

try {
  const names = ['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ferme', 'ombre', 'lueur', 'note-1', 'note-2', 'gravure'];
  const res = await fetch('./assets/poses.json');
  if (!res.ok) throw new Error('Fichier introuvable : poses.json');
  poses = await res.json();
  img = Object.fromEntries(await Promise.all(names.map(load)));
  const claire = document.createElement('canvas'), teinte = claire.getContext('2d');   // la créature éclairée de l'intérieur
  claire.width = img.creature.width; claire.height = img.creature.height;
  teinte.drawImage(img.creature, 0, 0);
  teinte.globalCompositeOperation = 'source-atop';
  teinte.fillStyle = '#d9691f3d';
  teinte.fillRect(0, 0, claire.width, claire.height);
  img.claire = claire; poses.claire = poses.creature;
  let last = performance.now();
  const loop = (now) => {
    if (opening.open) { last = depuis = now; return requestAnimationFrame(loop); }
    const tenu = state.signal;
    state = step(state, input, Math.max(0, now - last)); last = now;
    if (state.signal && !tenu) { claque = now; claquer(); }
    // la plaque s'ouvre quand le parapluie se rouvre : on l'a d'abord vue s'éclairer
    if (tenu && !state.signal && auPilier(state) && aveuLu(choix) && !carnet.open) { gravure = true; relire(); release(); plaque.showModal(); }
    entendre(state.talk);
    aider(now);
    finir();
    enregistrer();
    if (carnet.open) dessinerCroquis(now);
    draw(state);
    const texte = conseil(state);
    if (aide.textContent !== texte) aide.textContent = texte;
    aide.dataset.noir = Math.min(2, state.talk.errors);   // plus elle est mal comprise, plus la note noircit
    requestAnimationFrame(loop);
  };
  if (essai) Object.assign(window, { draw, start });
  else {
    if (!partie) introduire(true);              // première partie seulement ; la boucle attend que la fenêtre se ferme
    requestAnimationFrame(loop);
  }
} catch (err) {
  const p = document.getElementById('error');
  p.textContent = `Le jeu n’a pas pu se charger. ${err.message}. Recharge la page.`;
  p.hidden = false;
}
navigator.storage?.persist?.().catch(console.error);   // demande au navigateur de ne pas effacer la partie
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error);
