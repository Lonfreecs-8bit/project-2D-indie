import { start, step, pose, phrase } from './game.js';
import { FORMES, eclat } from './langue.js';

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
function mot(k, dx) {
  const { x, y } = VISAGE, lit = k.phase === 'parle' && eclat(phrase(k), k.t);
  if (k.phase === 'compris') { disc(x + dx, y, 13, '#ffb84a40'); disc(x + dx, y, 11, '#ffd98066'); }
  if (!lit) return;
  disc(x + dx, y, 13, '#e8701a59'); disc(x + dx, y, 10, '#2a1408');
  ctx.fillStyle = '#ffe9a8';
  FORMES[lit].forEach((row, j) => [...row].forEach((c, i) => {
    if (c === '#') ctx.fillRect((x + dx - 5 + 2 * i) * CELL, (y - 5 + 2 * j) * CELL, 2 * CELL, 2 * CELL);
  }));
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
  if (s.mode === 'observe') mot(s.talk, shift(4));
  layer('sol', shift(6));
  sprite('flaque', s.frame, shift(6));
  sprite('feu', s.light, shift(6));
  if (s.signal) rayon(shift(6));

  const dx = Math.round(s.x) - HOME + shift(6);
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

const aide = document.getElementById('aide');
function conseil({ i, phase, errors }) {
  if (phase === 'fini') return 'Elle sait que tu l’entends. Fin de l’essai du jour 1. Son de pluie : bmccoy2, Freesound, CC BY 4.0.';
  if (phase === 'loin') return i ? '' : 'Approche-toi d’elle.';
  if (errors) return 'Rends-lui autant d’éclats qu’elle t’en donne.';
  return phase === 'ecoute' && !i ? 'Réponds-lui : ferme et rouvre ton parapluie (Espace ou le bouton du milieu).' : '';
}

const KEYS = { Space: 'signal', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };   // KeyA = touche Q en AZERTY
const buttons = { left: document.getElementById('left'), right: document.getElementById('right'), signal: document.getElementById('signal') };
const set = (side, on) => { input[side] = on; buttons[side].classList.toggle('on', on); };
const release = () => { set('left', false); set('right', false); set('signal', false); };
addEventListener('keydown', (e) => { if (KEYS[e.code] && !e.metaKey && !e.ctrlKey) { e.preventDefault(); document.body.classList.add('clavier'); set(KEYS[e.code], true); } });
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
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'm' && !e.repeat && !e.metaKey && !e.ctrlKey) couper(); });
son.addEventListener('click', () => { couper(); son.blur(); });   // sinon Espace recouperait le son

try {
  const names = ['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ferme', 'ombre', 'lueur', 'note-1', 'note-2'];
  const res = await fetch('./assets/poses.json');
  if (!res.ok) throw new Error('Fichier introuvable : poses.json');
  poses = await res.json();
  img = Object.fromEntries(await Promise.all(names.map(load)));
  let last = performance.now();
  const loop = (now) => {
    state = step(state, input, Math.max(0, now - last)); last = now;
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
