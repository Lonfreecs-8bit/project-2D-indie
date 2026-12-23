// Clavier, manette et tactile parlent la même langue : left, right, signal, agir, carnet, pause, son.
const CLE = 'brume-reglages';
export const DEFAUT = { left: 'ArrowLeft', right: 'ArrowRight', signal: 'Space', agir: 'Enter', carnet: 'KeyC', pause: 'Escape', son: 'KeyM' };
const TOUJOURS = { KeyA: 'left', KeyD: 'right', KeyE: 'agir', ArrowUp: 'agir', KeyP: 'pause' };   // en plus des touches choisies. KeyA = touche Q en AZERTY
export const reglages = { musique: .7, ambiance: .7, effets: .8, taille: 1, calme: false, langue: 'fr', touches: { ...DEFAUT } };
try {
  const lu = JSON.parse(localStorage.getItem(CLE)) ?? {};
  for (const [k, v] of Object.entries(lu)) if (k in reglages && k !== 'touches' && typeof v === typeof reglages[k]) reglages[k] = v;
  for (const k of Object.keys(DEFAUT)) if (typeof lu.touches?.[k] === 'string') reglages.touches[k] = lu.touches[k];
} catch { /* réglages illisibles : ceux d'origine */ }
export function garderReglages() { try { localStorage.setItem(CLE, JSON.stringify(reglages)); } catch { /* navigation privée */ } }

// Une lettre se reconnaît à ce qui est écrit sur la touche (AZERTY compris), sauf Q et D, qui se reconnaissent à leur place.
export function action(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return null;
  const lettre = /^[a-z]$/i.test(e.key ?? '') ? `Key${e.key.toUpperCase()}` : null;
  for (const [a, code] of Object.entries(reglages.touches)) if (code === (/^Key/.test(code) ? lettre ?? e.code : e.code)) return a;
  return TOUJOURS[e.code] ?? null;
}
export const nomTouche = (code) => ({ ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Espace', Enter: 'Entrée', Escape: 'Échap' })[code] ?? code.replace(/^(Key|Digit)/, '');

// La manette fabrique les mêmes événements que le clavier : menus, carnet et jeu n'ont rien à savoir.
const BOUTONS = { 0: 'agir', 1: 'pause', 2: 'signal', 3: 'carnet', 9: 'pause', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'left', 15: 'right' };
const tenus = {};
export function lireManette() {
  const pad = navigator.getGamepads?.()?.find?.((g) => g?.connected);
  if (!pad) return;
  const etat = {};
  for (const [i, a] of Object.entries(BOUTONS)) etat[a] ||= !!pad.buttons[i]?.pressed;
  const [x = 0, y = 0] = pad.axes;
  etat.left ||= x < -.45; etat.right ||= x > .45; etat.ArrowUp ||= y < -.6; etat.ArrowDown ||= y > .6;
  for (const [a, on] of Object.entries(etat)) if (!!tenus[a] !== on) {
    tenus[a] = on;
    const code = reglages.touches[a] ?? a, ici = document.activeElement ?? document.body;
    const suivre = ici.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code.replace(/^Key/, '').replace('Space', ' ').toLowerCase().replace(/^(arrow|enter|escape)/, (m) => code), bubbles: true, cancelable: true }));
    // un événement fabriqué n'active pas un bouton : on le fait ici
    if (on && suivre && a === 'agir' && ici.tagName === 'BUTTON') ici.click();
    if (on && suivre && a === 'pause' && document.querySelector('dialog[open]')) document.querySelector('dialog[open]').dispatchEvent(new Event('cancel', { cancelable: true })) && [...document.querySelectorAll('dialog[open]')].at(-1).close();
  }
}
// Flèches dans une liste de boutons : l'élément suivant, en boucle. Sur un curseur, gauche et droite règlent la valeur.
export function naviguer(e, racine) {
  const vertical = { ArrowUp: -1, ArrowDown: 1 }[e.key], sens = vertical ?? { ArrowLeft: -1, ArrowRight: 1 }[e.key], ici = document.activeElement;
  if (!sens) return;
  if (ici?.type === 'range' && !vertical) {
    if (!e.isTrusted) { ici.value = +ici.value + sens * +ici.step; ici.dispatchEvent(new Event('input', { bubbles: true })); }
    return;
  }
  const liste = [...racine.querySelectorAll('button, input')].filter((b) => !b.disabled && b.offsetParent !== null);
  if (!liste.length) return;
  e.preventDefault();
  liste[(liste.indexOf(ici) + sens + liste.length) % liste.length].focus();
}
