// Règles du jeu, sans affichage. Unités : cellules de la grille 200 x 200 et millisecondes.
import { AVEU, ECHANGES, PHRASES, duree, eclats } from './langue.js';

export const MIN_X = 30, MAX_X = 88, FRAME_MS = 70;
const SPEED = 24, NEAR = 68, FAR = 60;   // deux seuils : la créature n'hésite pas à la limite

export const start = () => ({ x: 45, facing: 1, walking: 0, idle: 0, near: false, mode: 'repos', frame: 0, t: 0, light: 0,
  signal: false, clair: false, talk: { i: 0, phase: 'loin', t: 0, n: 0, errors: 0 } });

// Images du GIF : 0-29 debout, 30-38 se penche, 39-71 observe, 72-78 se redresse.
export function advance(mode, frame, near) {
  switch (mode) {
    case 'repos':
      if (near && (frame === 14 || frame === 29)) return ['penche', 30];
      return [mode, (frame + 1) % 30];
    case 'penche':
      if (!near) return frame === 30 ? ['repos', 0] : [mode, frame - 1];
      return frame === 38 ? ['observe', 39] : [mode, frame + 1];
    case 'observe':
      if (!near && (frame === 51 || frame === 62 || frame === 71)) return ['redresse', 72];
      return [mode, frame === 71 ? 39 : frame + 1];
    case 'redresse':
      if (near) return frame === 72 ? ['observe', 39] : [mode, frame - 1];
      return frame === 78 ? ['repos', 0] : [mode, frame + 1];
  }
}

export const phrase = (talk) => talk.mots ?? PHRASES[talk.i];   // mots : le croquis du carnet n'en montre qu'un

// Tour de parole : loin → parle → ecoute → compris → parle… → fini. n : éclats rendus par Maud. Après les échanges, elle parle sans attendre d'écho.
function converse(k, there, signal, rise, clair, dt) {
  if (!there) return { ...k, phase: 'loin', t: 0, n: 0 };
  const t = k.t + dt, to = (phase, more) => ({ ...k, phase, t: 0, n: 0, ...more });
  switch (k.phase) {
    case 'loin': return t >= 600 ? to('parle') : { ...k, t };
    case 'parle':
      if (t < duree(phrase(k))) return { ...k, t };
      if (k.i < ECHANGES.length) return to('ecoute');
      if (k.i === AVEU && !clair) return to('fini');              // elle attend d'être comprise
      return k.i < PHRASES.length - 1 ? to('compris', { i: k.i + 1 }) : to('fini');
    case 'ecoute':
      if (rise) return { ...k, t: 0, n: k.n + 1 };
      if (signal) return { ...k, t: 0 };
      if (!k.n) return t >= 7000 ? to('parle') : { ...k, t };      // pas de réponse : elle répète
      if (t < 1300) return { ...k, t };                            // Maud n'a peut-être pas fini
      return k.n === eclats(phrase(k)) ? to('compris', { i: k.i + 1, errors: 0 }) : to('parle', { errors: k.errors + 1 });
    case 'compris': return t >= 1100 ? to('parle') : { ...k, t };
    default: return rise ? to('parle') : { ...k, t };                        // un signal : elle répète
  }
}

// Au pilier gravé, la lumière du feu ne passe que si Maud ferme son parapluie.
export const auPilier = (s) => s.x >= 50 && s.x < FAR;

export function step(s, input, dtMs) {
  const dt = Math.min(dtMs, 100);
  const signal = !!input.signal;            // parapluie fermé : le feu passe. Maud s'arrête et fait face pour parler
  const dir = signal ? 0 : (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const x = Math.min(MAX_X, Math.max(MIN_X, s.x + dir * SPEED * dt / 1000));
  const near = s.near ? x >= FAR : x >= NEAR;
  let { mode, frame, light } = s, t = s.t + dt;
  for (; t >= FRAME_MS; t -= FRAME_MS) {
    [mode, frame] = advance(mode, frame, near);
    light = (light + 1) % 79;
  }
  const clair = !!input.clair;              // le joueur a écrit « porter » : la pluie ne brouille plus le mot
  const talk = converse(s.talk, near && mode === 'observe', signal, signal && !s.signal, clair, dt);
  // walking : cellules parcourues depuis le dernier arrêt ; idle : ms sans bouger
  const moved = Math.abs(x - s.x);
  return { x, facing: signal ? 1 : dir || s.facing, walking: moved ? s.walking + moved : 0, idle: moved ? 0 : s.idle + dt, near, mode, frame, t, light, signal, clair, talk };
}

// Pose du personnage : 0 à 5 marche, 6 à 9 idle.
export const pose = (s) => (s.walking ? Math.floor(s.walking / 6) % 6 : 6 + Math.floor(s.idle / 280) % 4);
