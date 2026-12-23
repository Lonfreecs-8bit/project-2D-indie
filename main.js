import { start, step } from './game.js';

const CELL = 4, PAD = 10, HOME = 83;   // HOME : position du personnage dans le dessin d'origine
const STRIDE = 6, WAIST = 36;         // cellules par pose de marche ; lignes du buste gardées pendant la marche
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
function sprite(name, frame, dx, dy = 0, h = poses[name].h) {
  const p = poses[name];
  ctx.drawImage(img[name], p.frames[frame] * p.w, 0, p.w, h, (p.x + dx) * CELL, (p.y + dy) * CELL, p.w * CELL, h * CELL);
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
  const p = poses.perso;
  ctx.drawImage(img.ombre, (p.x + dx) * CELL, p.y * CELL, p.w * CELL, p.h * CELL);
  ctx.save();
  if (s.facing < 0) {                       // retourné, sans lumière orange : elle vient toujours de la droite
    ctx.translate(2 * (HOME + dx) * CELL, 0);
    ctx.scale(-1, 1);
  }
  const frame = s.facing < 0 ? 0 : s.frame;
  if (s.walking) {
    const pose = Math.floor(s.walking / STRIDE) % 4;
    ctx.drawImage(img.marche, pose * p.w, 0, p.w, p.h, (p.x + dx) * CELL, p.y * CELL, p.w * CELL, p.h * CELL);
    sprite('perso', frame, dx, -(pose % 2), WAIST);
  } else sprite('perso', frame, dx);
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
  const names = ['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ombre', 'marche'];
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
