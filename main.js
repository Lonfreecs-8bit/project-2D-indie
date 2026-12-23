import { start, step, pose } from './game.js';

const CELL = 4, PAD = 10, HOME = 83;   // HOME : position du personnage dans le dessin d'origine
const W = 35, H = 53, LEFT = 66, TOP = 101;   // case d'une pose et sa place quand x = HOME
const AXIS = 2 * LEFT + 41;                   // 2 x le milieu des pieds : le demi-tour ne la décale pas
const ctx = document.getElementById('game').getContext('2d');
const input = { left: false, right: false };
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

function draw(s) {
  const cam = clamp((s.x - HOME) / 6, -6, 6);
  const shift = (depth) => -Math.round(cam * depth / 6) || 0;   // depth : décalage maximal du calque
  ctx.imageSmoothingEnabled = false;
  layer('ciel', 0);
  layer('ville', shift(1));
  layer('ruine', shift(2));
  sprite('creature', s.frame, shift(4));
  layer('sol', shift(6));
  sprite('flaque', s.frame, shift(6));
  sprite('feu', s.light, shift(6));

  const dx = Math.round(s.x) - HOME + shift(6);
  const o = poses.ombre;
  ctx.drawImage(img.ombre, (o.x + dx) * CELL, o.y * CELL, o.w * CELL, o.h * CELL);
  ctx.save();
  if (s.facing < 0) {                       // retournée ; la lueur vient toujours de la droite, côté créature
    ctx.translate((AXIS + 2 * dx) * CELL, 0);
    ctx.scale(-1, 1);
  }
  const body = (name, row) => ctx.drawImage(img[name], pose(s) * W, row * H, W, H, (LEFT + dx) * CELL, TOP * CELL, W * CELL, H * CELL);
  body('perso', 0);
  ctx.globalAlpha = poses.lueur[s.frame];
  body('lueur', s.facing < 0 ? 1 : 0);
  ctx.restore();
}

const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };   // KeyA = touche Q en AZERTY
const buttons = { left: document.getElementById('left'), right: document.getElementById('right') };
const set = (side, on) => { input[side] = on; buttons[side].classList.toggle('on', on); };
const release = () => { set('left', false); set('right', false); };
addEventListener('keydown', (e) => { if (KEYS[e.code] && !e.metaKey && !e.ctrlKey) { e.preventDefault(); set(KEYS[e.code], true); } });
addEventListener('keyup', (e) => { if (KEYS[e.code]) set(KEYS[e.code], false); else if (e.key === 'Meta') release(); });
addEventListener('blur', release);
document.addEventListener('visibilitychange', release);
addEventListener('contextmenu', (e) => e.preventDefault());
for (const side of ['left', 'right']) {
  const b = buttons[side];
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.releasePointerCapture?.(e.pointerId); set(side, true); });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(type, () => set(side, false));
}

try {
  const names = ['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ombre', 'lueur'];
  const res = await fetch('./assets/poses.json');
  if (!res.ok) throw new Error('Fichier introuvable : poses.json');
  poses = await res.json();
  img = Object.fromEntries(await Promise.all(names.map(load)));
  let last = performance.now();
  const loop = (now) => {
    state = step(state, input, Math.max(0, now - last)); last = now;
    draw(state);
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
