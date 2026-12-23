import { start, step, pose, phrase } from './game.js';
import { FORMES, MOTS, PHRASES, eclat, motDit } from './langue.js';
import { SENS, IMPRIMES, NOTES, confirmes, aveuLu } from './carnet.js';

const CELL = 4, PAD = 10, HOME = 83;   // HOME : position du personnage dans le dessin d'origine
const W = 35, H = 53, LEFT = 66, TOP = 101;   // case d'une pose et sa place quand x = HOME
const AXIS = 2 * LEFT + 41;                   // 2 x le milieu des pieds : le demi-tour ne la décale pas
const ctx = document.getElementById('game').getContext('2d');
const VISAGE = { x: 107, y: 96 };              // centre du creux du visage quand elle observe
const input = { left: false, right: false, signal: false };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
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
// Ce que le mot désigne, montré dans la scène avec sa lumière.
function geste(k, dx, tete) {
  const dit = k.phase === 'parle' && motDit(phrase(k), k.t);
  if (dit === 'su') { disc(tete, 112, 18, '#ffb84a33'); disc(tete, 112, 12, '#ffb84a40'); }
  if (dit === 'shuru') {
    ctx.fillStyle = '#ffd98099';
    for (const depart of [0, 5, 10]) {
      const r = (k.t / 70 + depart) % 15 + 3;
      for (let a = 0; a < 48; a++) ctx.fillRect(Math.round(128 + dx + 1.8 * r * Math.cos(a * Math.PI / 24)) * CELL, Math.round(161 + .45 * r * Math.sin(a * Math.PI / 24)) * CELL, CELL, CELL);
    }
  }
  if (dit === 'sira') {                       // des gens, debout sous l'eau : à l'envers, on ne les reconnaissait pas
    ctx.fillStyle = '#ffd980cc';
    for (const [x, y] of [[124, 152], [132, 154], [140, 152], [148, 155], [156, 153]]) {
      for (const [i, j, l, h] of [[1, 0, 3, 3], [0, 3, 5, 2], [1, 5, 3, 3], [1, 8, 1, 3], [3, 8, 1, 3]]) ctx.fillRect((x + i + dx) * CELL, (y + j) * CELL, l * CELL, h * CELL);
    }
  }
}
function mot(k, dx) {
  const { x, y } = VISAGE, lit = k.phase === 'parle' && eclat(phrase(k), k.t);
  if (k.phase === 'compris') { disc(x + dx, y, 13, '#ffb84a40'); disc(x + dx, y, 11, '#ffd98066'); }
  if (!lit) return;
  disc(x + dx, y, 13, '#e8701a59'); disc(x + dx, y, 10, '#2a1408');
  ctx.fillStyle = '#ffe9a8';
  // la pluie brouille le second éclat de keso : on ne peut pas jurer que ce n'est pas kewi
  const pluie = lit === 'so' ? (i, j) => (i * 7 + j * 3 + Math.floor(k.t / 60) * 5) % 11 < 4 : undefined;
  tracer(ctx, FORMES[lit], x + dx - 6, y - 6, CELL, pluie);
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
  sprite('creature', s.frame, shift(4));
  if (s.mode === 'observe' && s.talk.phase === 'parle' && motDit(phrase(s.talk), s.talk.t) === 'na') sprite('claire', s.frame, shift(4));
  if (s.mode === 'observe') mot(s.talk, shift(4));
  layer('sol', shift(6));
  sprite('flaque', s.frame, shift(6));
  sprite('feu', s.light, shift(6));
  if (s.signal) rayon(shift(6));

  const dx = Math.round(s.x) - HOME + shift(6);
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

// Carnet : une fiche par mot entendu, plus les deux mots imprimés par la ville.
const carnet = document.getElementById('carnet'), choix = { ...IMPRIMES }, vus = new Set(Object.keys(IMPRIMES)), fiches = {};
function mots(noms, encre) {
  const syllabes = noms.map((n) => MOTS[n]), c = document.createElement('canvas');
  c.width = syllabes.reduce((n, s) => n + s.length * 15 + 6, -6); c.height = 13;
  c.style.setProperty('--l', c.width);
  const d = c.getContext('2d'); d.fillStyle = encre;
  let x = 0;
  for (const mot of syllabes) { for (const s of mot) { tracer(d, FORMES[s], x, 0, 1); x += 15; } x += 6; }
  return c;
}
for (const m of Object.keys(NOTES)) {
  const li = document.createElement('li'), note = document.createElement('p'), imprime = IMPRIMES[m];
  const sens = document.createElement(imprime ? 'b' : 'select');
  if (imprime) sens.textContent = imprime;
  else {
    sens.append(new Option('…', ''), ...SENS.map((s) => new Option(s)));
    sens.setAttribute('aria-label', `Sens du signe. ${NOTES[m]}`);
    sens.addEventListener('change', () => { choix[m] = sens.value; relire(); });
  }
  note.textContent = NOTES[m];
  li.append(mots([m], '#12181f'), sens, note);
  li.hidden = !imprime;
  fiches[m] = { li, sens };
  document.getElementById('fiches').append(li);
}
const phraseAveu = PHRASES.at(-1), lu = document.getElementById('lu'), avis = document.getElementById('avis');
document.getElementById('aveu').prepend(mots(phraseAveu, '#8a3d0e'));
function relire() {
  const surs = confirmes(choix);
  for (const m of surs) { fiches[m].li.classList.add('sur'); fiches[m].sens.disabled = true; }
  avis.textContent = surs.length ? `${surs.length} mots justes : l’encre a séché.` : 'L’encre sèche quand trois mots sont justes.';
  document.getElementById('aveu').hidden = !vus.has('sira');
  lu.textContent = aveuLu(choix) ? '« J’ai pris des gens. » Un aveu. La mairie voudra l’écrire au procès-verbal.' : phraseAveu.map((m) => choix[m] || '…').join(' · ');
}
function entendre({ i, phase }) {
  const dites = PHRASES.slice(0, phase === 'fini' || phase === 'ecoute' ? i + 1 : i).flat();
  if (dites.every((m) => vus.has(m))) return;
  for (const m of dites) { vus.add(m); fiches[m].li.hidden = false; }
  relire();
}
function ouvrir() { if (carnet.open) carnet.close(); else { release(); carnet.showModal(); } }
carnet.addEventListener('close', () => document.activeElement?.blur());   // sinon Espace rouvrirait le carnet
document.getElementById('ouvrir').addEventListener('click', ouvrir);
document.getElementById('fermer').addEventListener('click', ouvrir);
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'c' && !e.repeat && !e.metaKey && !e.ctrlKey) { e.preventDefault(); ouvrir(); } });
relire();

const aide = document.getElementById('aide');
function conseil({ i, phase, errors }) {
  if (aveuLu(choix)) return '« J’ai pris des gens. » Fin de l’essai du jour 2. Son de pluie : bmccoy2, Freesound, CC BY 4.0.';
  if (phase === 'fini') return 'Qu’a-t-elle dit ? Ouvre ton carnet (C). Un coup de parapluie, et elle répète.';
  if (phase === 'loin') return i ? '' : 'Approche-toi d’elle.';
  if (errors) return 'Rends-lui autant d’éclats qu’elle t’en donne.';
  return phase === 'ecoute' && !i ? 'Réponds-lui : ferme et rouvre ton parapluie (Espace ou le bouton parapluie).' : '';
}

const KEYS = { Space: 'signal', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };   // KeyA = touche Q en AZERTY
const buttons = { left: document.getElementById('left'), right: document.getElementById('right'), signal: document.getElementById('signal') };
const set = (side, on) => { input[side] = on; buttons[side].classList.toggle('on', on); };
const release = () => { set('left', false); set('right', false); set('signal', false); };
addEventListener('keydown', (e) => { if (!carnet.open && KEYS[e.code] && !e.metaKey && !e.ctrlKey) { e.preventDefault(); document.body.classList.add('clavier'); set(KEYS[e.code], true); } });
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
let audio, muet = false;
const regler = () => (muet || document.hidden ? audio?.suspend() : audio?.resume())?.catch(console.error);
async function pluie() {
  if (audio) { if (audio.state !== 'running') regler(); return; }
  audio = new AudioContext();
  regler();
  try {
    const res = await fetch('./assets/pluie.mp3');
    if (!res.ok) throw new Error('Son introuvable : pluie.mp3');
    const volume = new GainNode(audio, { gain: .5 });
    const boucle = new AudioBufferSourceNode(audio, { buffer: await audio.decodeAudioData(await res.arrayBuffer()), loop: true, loopStart: .2, loopEnd: 24.2 });
    boucle.connect(volume).connect(audio.destination);
    boucle.start(0, .2);
  } catch (err) { console.error(err); }
}
function couper() { muet = !muet; son.setAttribute('aria-pressed', muet); regler(); }
for (const type of ['keydown', 'pointerup']) addEventListener(type, pluie);
document.addEventListener('visibilitychange', regler);
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'm' && !carnet.open && !e.repeat && !e.metaKey && !e.ctrlKey) couper(); });
son.addEventListener('click', () => { couper(); son.blur(); });   // sinon Espace recouperait le son

try {
  const names = ['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ferme', 'ombre', 'lueur', 'note-1', 'note-2'];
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
    state = step(state, input, Math.max(0, now - last)); last = now;
    entendre(state.talk);
    draw(state);
    const texte = conseil(state.talk);
    if (aide.textContent !== texte) aide.textContent = texte;
    aide.dataset.noir = Math.min(2, state.talk.errors);   // plus elle est mal comprise, plus la note noircit
    requestAnimationFrame(loop);
  };
  if (new URLSearchParams(location.search).has('test')) Object.assign(window, { draw, start });
  else requestAnimationFrame(loop);
} catch (err) {
  const p = document.getElementById('error');
  p.textContent = `Le jeu n’a pas pu se charger. ${err.message}. Recharge la page.`;
  p.hidden = false;
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error);
