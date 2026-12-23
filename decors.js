// Décors et personnages PROVISOIRES, peints par code dans la palette du jeu, en attendant les vrais dessins. Unités : cellules.
// Un lieu = des couches peintes une fois à l'entrée, oubliées à la sortie. Les fonds reprennent les peintures de l'opening.
export const SOL = 122, HAUT = 145;
const N0 = '#070707', N1 = '#0b0e12', N2 = '#171e26', S1 = '#212b33', S2 = '#293845', B1 = '#374c5a', B2 = '#445d73', B3 = '#4b637b', B4 = '#6b8596', P1 = '#c4ba9a', P2 = '#b0ac98', P3 = '#73736d', O1 = '#e8701a', O2 = '#f59a34', O3 = '#ffb84a', O4 = '#ffd980';
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = h; return c.getContext('2d'); };
const r = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const rects = (c, x, y, l) => l.forEach(([a, b, w, h, f]) => r(c, x + a, y + b, w, h, f));
const hasard = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const rond = (c, x, y, k, f) => { for (let j = -k; j <= k; j++) { const w = Math.round(Math.sqrt(k * k - j * j)); r(c, x - w, y + j, 2 * w + 1, 1, f); } };

// Un personnage : un contour (hauteur, demi-largeur), une tête, un signe distinctif au bord. b : le buste monte et descend avec le souffle.
const GENS = {
  loisel: { h: 50, p: [[0, 3], [.08, 6], [.5, 5], [.86, 8], [.87, 3], [1, 4]], t: 4, plus: [[-3, -41, 7, 3, P3], [2, -38, 2, 9, P3], [5, -24, 4, 5, P2]] },
  suzanne: { h: 42, p: [[0, 4], [.1, 8], [.45, 9], [.55, 7], [.88, 8], [.89, 4], [1, 5]], t: 4, plus: [[-7, -41, 5, 5, N0], [-7, -30, 14, 1, B1], [8, -22, 3, 4, P1], [9, -18, 1, 2, P3]] },
  basile: { h: 48, p: [[0, 4], [.08, 7], [.6, 6], [.62, 5], [.98, 4], [1, 6]], t: 4, plus: [[-5, -48, 13, 2, N1], [6, -30, 5, 6, P1], [-9, -24, 5, 9, N1]] },
  veilleur: { h: 48, p: [[0, 3], [.1, 7], [.85, 12], [.87, 3], [1, 4]], t: 4, plus: [[-6, -48, 13, 2, N1], [-3, -51, 7, 3, N1], [11, -26, 5, 7, P1], [12, -29, 3, 3, N1]] },
  helene: { h: 46, p: [[0, 3], [.1, 6], [.4, 5], [.95, 11], [1, 11]], t: 4, plus: [[-5, -48, 3, 9, N1], [-4, -36, 9, 1, P3]] },
  paul: { h: 48, p: [[0, 4], [.08, 8], [.55, 7], [.6, 5], [.98, 4], [1, 6]], t: 4, plus: [[-9, -26, 3, 5, P2], [6, -26, 4, 6, N1]] },
  pons: { h: 43, p: [[0, 5], [.1, 10], [.5, 11], [.62, 8], [.98, 5], [1, 7]], t: 5, plus: [[-5, -27, 11, 16, P3], [-5, -27, 11, 1, P2]] },
  enfant: { h: 27, p: [[0, 2], [.12, 5], [.6, 6], [.64, 3], [.96, 3], [1, 5]], t: 4, plus: [[-3, -27, 8, 2, P3], [-4, -3, 4, 3, P2], [1, -3, 4, 3, P2]] },
  passante: { h: 45, p: [[0, 3], [.1, 6], [.4, 5], [.9, 8], [.91, 3], [1, 4]], t: 4, plus: [[-1, -62, 1, 24, N1], [-13, -60, 26, 3, N1], [-9, -63, 18, 3, N1], [-13, -57, 2, 1, B1]] },
  lise: { h: 45, p: [[0, 3], [.1, 6], [.45, 5], [.88, 7], [.9, 3], [1, 4]], t: 4, plus: [[-6, -42, 3, 13, N1], [7, -26, 4, 6, P1]] },
  colette: { h: 34, p: [[0, 4], [.1, 7], [.6, 9], [1, 15]], t: 4, plus: [[-5, -34, 11, 3, P3]] },
};
// Planches dessinées : quatre cases de 35 x 53. 0 et 1 : le souffle ; 2 : parle ; 3 : détourne la tête.
export const planches = {};
export function figure(c, qui, x, sol, t = 0, e = 1, sens = 1, bord = B1, parle = false) {
  const im = planches[qui];
  if (im && e >= 1) {
    const s = Math.floor(t / 900), k = parle ? 2 : s % 11 === 10 ? 3 : s % 2;
    c.save(); c.imageSmoothingEnabled = false; c.translate(Math.round(x), sol); c.scale(sens * e, e); c.drawImage(im, k * 35, 0, 35, 53, -14, -52, 35, 53); c.restore(); return;
  }
  const g = GENS[qui]; if (!g) return;
  const b = Math.floor(t / 900) % 2, q = (a, y, w, h, f) => r(c, x + (sens > 0 ? a : -a - w + 1) * e, sol + y * e, Math.max(1, w * e), Math.max(1, h * e), f);
  const large = (k) => { const j = g.p.findIndex((p) => p[0] >= k), [y1, w1] = g.p[Math.max(0, j)], [y0, w0] = g.p[Math.max(0, j - 1)]; return Math.round(y1 === y0 ? w1 : w0 + (w1 - w0) * (k - y0) / (y1 - y0)); };
  const haut = g.h - 8;
  for (let j = 0; j < haut; j++) {
    const w = large(j / (haut - 1)), dy = -haut + j + (j < haut * .5 ? b : 0);
    q(-w, dy, 2 * w + 1, 1, N0); q(-w, dy, 1, 1, bord);
  }
  for (let j = -g.t; j <= g.t; j++) { const w = Math.round(Math.sqrt(g.t * g.t - j * j)); q(-w, -haut - g.t + 1 + j + b, 2 * w + 1, 1, N0); q(-w, -haut - g.t + 1 + j + b, 1, 1, bord); }
  for (const [a, y, w, h, f] of g.plus) q(a, y + b, w, h, f);
}

// Fonds de l'opening, recadrés à la hauteur du jeu et répétés en miroir.
function fond(img, planche, dy, largeur) {
  const c = toile(largeur, HAUT);
  for (let x = 0, k = 0; x < largeur; x += 400, k++) {
    c.save(); if (k % 2) { c.translate(x + 400, 0); c.scale(-1, 1); } else c.translate(x, 0);
    c.drawImage(img[planche], 0, dy, 400, HAUT, 0, 0, 400, HAUT); c.restore();
  }
  return c.canvas;
}
function tablier(img, largeur, coupe = largeur) {   // le garde-corps et la chaussée du vrai pont, un tronçon répété. Le sol du jeu est 32 cellules plus haut que celui du dessin
  const c = toile(largeur, HAUT);
  for (let x = 0; x < coupe; x += 60) c.drawImage(img.sol, 60, 32, 60, HAUT + 23, x, 0, 60, HAUT + 23);
  if (coupe < largeur) {
    c.clearRect(coupe - 8, 0, 200, HAUT);
    for (let i = 0; i < 9; i++) r(c, coupe - 8 + hasard(i) * 6, 114 + i * 3, 5 + hasard(i + 9) * 22, 3, i < 2 ? N1 : N2);
    rects(c, coupe - 8, 96, [[0, 0, 5, 2, N1], [2, 2, 1, 12, N1], [7, 6, 1, 9, N1]]);
  }
  return c.canvas;
}
function paves(largeur, clair = S1) {
  const c = toile(largeur, HAUT);
  r(c, 0, SOL - 6, largeur, 2, N1); r(c, 0, SOL - 4, largeur, 40, N2);
  for (let i = 0; i < largeur / 5; i++) r(c, hasard(i) * largeur, SOL - 2 + hasard(i + 500) * 22, 4 + hasard(i + 900) * 10, 1, hasard(i + 40) > .8 ? S2 : clair);
  return c.canvas;
}
function facades(largeur, graine, h0 = 70) {          // des immeubles à contre-jour, trois fenêtres allumées au plus
  const c = toile(largeur, HAUT);
  for (let x = -10, i = graine; x < largeur; i++) {
    const w = 44 + Math.floor(hasard(i) * 34), h = h0 + Math.floor(hasard(i + 50) * 34), y = SOL - 5 - h;
    r(c, x, y, w, h + 6, N1); r(c, x, y, w, 2, N2); r(c, x + w - 1, y, 1, h, N2);
    rects(c, x + 8 + hasard(i + 3) * (w - 22), y - 9, [[0, 0, 6, 9, N1], [-1, -1, 8, 2, N1]]);
    for (let j = y + 10; j < SOL - 40; j += 17) for (let k = x + 7; k < x + w - 9; k += 13) { const a = hasard(i * 31 + j * 7 + k); r(c, k, j, 6, 9, a > .93 ? P3 : N2); r(c, k + 3, j, 1, 9, N1); }
    x += w;
  }
  return c.canvas;
}
function chambreNoire(largeur, { mur = S1, clair = S2, fenetres = [], plafond = 26 } = {}) {   // une pièce découpée dans le noir ; la fenêtre est la seule lumière
  const c = toile(largeur, HAUT);
  r(c, 0, 0, largeur, HAUT, N0); r(c, 8, plafond, largeur - 16, SOL - plafond, mur);
  for (const x of fenetres) for (let j = 46; j < SOL; j++) r(c, x - 20 - (j - 46) * .42, j, 40 + (j - 46) * .5, 1, clair);
  for (const x of fenetres) vitre(c, x, 46);
  r(c, 8, SOL - 7, largeur - 16, 2, N1); r(c, 8, SOL - 5, largeur - 16, 28, N1);
  for (let x = 14; x < largeur - 20; x += 23) r(c, x, SOL + 2 + (x % 3) * 5, 15, 1, N2);
  return c.canvas;
}
function vitre(c, x, y, w = 34, h = 40) {
  r(c, x - w / 2 - 3, y - 3, w + 6, h + 6, N1); r(c, x - w / 2, y, w, h, B2); r(c, x - w / 2, y + h * .6, w, h * .4, B1);
  for (let i = 0; i < 6; i++) r(c, x - w / 2 + hasard(i + x) * (w - 6), y + h * .6 - 2 - hasard(i + 7) * 9, 5, 16, B1);
  for (let i = 0; i < 14; i++) r(c, x - w / 2 + hasard(i * 3 + x) * (w - 1), y + hasard(i + x) * (h - 6), 1, 3 + hasard(i) * 4, B4);
  r(c, x - 1, y, 2, h, N1); r(c, x - w / 2, y + h * .42, w, 2, N1);
}

// prof : part du déplacement de la caméra (0 : immobile, 1 : le sol, plus : devant).
const dehors = (img, planche, dy, extra) => (s) => ({ couches: [[fond(img, planche, dy, 700), .25], ...extra(s)] });
// Un décor dessiné par Rayan, déjà ramené à la grille : une seule couche, qui suit le sol.
const dessin = (im) => { const c = toile(im.width, HAUT); c.drawImage(im, 0, 0); return { dessine: true, couches: [[c.canvas, 1]] }; };
const LIEUX = (img, s) => ({
  place: () => dessin(img['s1-place']),
  memorial: () => dehors(img, 's10', 30, () => [[paves(s.largeur), 1]])(s),
  rue: () => dehors(img, 's10', 24, () => [[facades(s.largeur, 21, 74), 1], [paves(s.largeur), 1]])(s),
  quai: () => dessin(img['s1-quai']),
  quaiFoule: () => dehors(img, 's09', 50, () => [[foule(img, s.largeur), .85], [paves(s.largeur), 1]])(s),
  epilogue: () => dehors(img, 's10', 38, () => [[paves(s.largeur, S2), 1]])(s),
  pontLarge: () => dehors(img, 's10', 38, () => [[null, 'creature'], [tablier(img, s.largeur), 1]])(s),
  pontNuit: () => dehors(img, 's05', 30, () => [[tablier(img, s.largeur), 1], [obstacles(s), 1]])(s),
  pontCrue: () => dehors(img, 's09', 50, () => [[null, 'creature'], [tablier(img, s.largeur), 1]])(s),
  travee: () => dehors(img, 's06', 30, () => [[tablier(img, s.largeur + 120, s.largeur - 30), 1]])(s),
  bureau: () => ({ ...dessin(img['s1-bureau']), dedans: true }),
  chambre: () => ({ ...dessin(img['s1-chambre']), dedans: true }),
  loge: () => ({ dedans: true, dessine: true, couches: [[loge(img, s), 1]] }),
  interieur: () => ({ dedans: true, couches: [[chambreNoire(s.largeur, { fenetres: [{ suzanne: 118, helene: 124, paul: 122, basile: 200, pons: 124 }[s.variante] ?? 118], mur: { helene: S2, pons: N2 }[s.variante] ?? S1, clair: { helene: B1, pons: S1 }[s.variante] ?? S2 }), 1]] }),
  registre: () => ({ dedans: true, couches: [[registre(s), 1], [obstacles(s), 1]] }),
  guichets: () => ({ dedans: true, couches: [[chambreNoire(s.largeur, { fenetres: [226], plafond: 18 }), 1]] }),
});
function loge(img, s) {
  const c = dessin(img['s1-loge']).couches[0][0].getContext('2d');
  if (s.variante === 'crue') { for (let i = 0; i < 60; i++) r(c, hasard(i) * s.largeur - 10, SOL + hasard(i + 5) * 20, 14, 1, B1); r(c, 0, SOL - 1, s.largeur, 1, B2); }
  return c.canvas;
}
function foule(img, largeur) {
  const c = toile(largeur, HAUT);
  for (let x = -40; x < largeur; x += 370) c.drawImage(img.s02, 0, 1325 + 105, 400, 98, x, 24, 400, 98);
  return c.canvas;
}
function registre(s) {
  const c = toile(s.largeur, HAUT);
  r(c, 0, 0, s.largeur, HAUT, N1); r(c, 0, 0, s.largeur, 30, B1);
  for (let x = 0; x < s.largeur; x += 26) { r(c, x, 0, 2, 30, N0); r(c, x + 6 + hasard(x) * 14, hasard(x + 1) * 20, 1, 6, B4); }
  r(c, 0, 30, s.largeur, 3, N0);
  for (let x = 20; x < s.largeur; x += 52) for (let j = 33; j < SOL; j++) r(c, x + (j - 33) * .18, j, 20, 1, N2);
  r(c, 0, SOL - 6, s.largeur, 40, N0); for (let x = 10; x < s.largeur; x += 31) r(c, x, SOL + 5, 18, 1, N2);
  return c.canvas;
}
function obstacles(s) {                              // les cachettes : devant Maud, plus sombres que tout
  const c = toile(s.largeur, HAUT);
  for (const x of s.veille.cachettes) if (s.lieu === 'registre') {
    r(c, x - 13, 50, 26, SOL - 50, S1); for (let j = 54; j < SOL - 8; j += 14) { r(c, x - 11, j, 22, 11, N1); for (let k = 0; k < 7; k++) r(c, x - 10 + k * 3, j + 2 + hasard(x + j + k) * 3, 2, 9, hasard(x * j + k) > .9 ? P3 : N2); }
  } else { rects(c, x - 12, SOL, [[0, -40, 24, 40, N2], [0, -40, 24, 2, S2], [3, -34, 18, 12, N1], [-2, -4, 28, 4, N1]]); }
  return c.canvas;
}
// Au-dessus d'un décor dessiné : ses murs et son ciel montent tout droit.
const prolonger = (im) => { const c = toile(im.width, 160); c.imageSmoothingEnabled = false; c.drawImage(im, 0, 0, im.width, 1, 0, 0, im.width, 160); return c.canvas; };
// Le ciel au-dessus du dessin, pour les écrans en hauteur : un aplat de la même couleur, quelques nuages plats, un bord irrégulier.
function ciel(fond) {
  const c = toile(700, 160), p = fond.getContext('2d').getImageData(0, 0, fond.width, 1).data, n = {};
  for (let i = 0; i < p.length; i += 4) { const k = `rgb(${p[i]},${p[i + 1]},${p[i + 2]})`; n[k] = (n[k] ?? 0) + 1; }
  r(c, 0, 0, 700, 160, Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]);
  for (let i = 0; i < 34; i++) { const x = hasard(i) * 700 - 40, y = hasard(i + 60) * 130, w = 50 + hasard(i + 90) * 120, f = i % 3 ? '#4b637b' : '#53697f'; for (let j = 0; j < 5; j++) r(c, x + hasard(i + j * 7) * 30, y + j * 3, w * (1 - Math.abs(j - 2) * .28), 3, f); }
  return c.canvas;
}
export function construire(img, scene) {
  const l = LIEUX(img, scene)[scene.lieu]();
  return { ...l, ciel: l.dedans ? null : (l.dessine ? prolonger : ciel)(l.couches[0][0]), couches: l.couches.map(([t, prof]) => ({ toile: t, prof })), haut: l.dedans ? N0 : null };
}

// Objets : des rectangles, posés au sol (y = 0) à la place de l'objet.
const OBJETS = {
  affiche: [[-9, -52, 18, 24, N1], [-8, -51, 16, 22, P2], [-5, -47, 10, 1, P3], [-5, -43, 10, 1, P3], [-5, -40, 7, 1, P3]],
  porte: [[-13, -58, 26, 58, N0], [-11, -56, 22, 56, N2], [-8, -52, 16, 20, S1], [6, -26, 2, 3, P3]],
  porteRue: [[-13, -52, 26, 52, N0], [-10, -49, 20, 49, S1], [-10, -49, 20, 8, P3], [5, -22, 2, 3, P2]],
  cadres: [[-16, -74, 10, 13, N1], [-15, -73, 8, 11, P3], [-3, -76, 10, 13, N1], [-2, -75, 8, 11, P3], [10, -73, 10, 13, N1], [11, -72, 8, 11, P3]],
  bureau: [[-44, -24, 62, 4, N0], [-41, -20, 5, 20, N0], [12, -20, 5, 20, N0], [-36, -20, 24, 12, N1], [-30, -26, 14, 2, P1], [-8, -29, 5, 5, N0]],
  valise: [[-12, -15, 24, 15, N0], [-11, -14, 22, 13, S1], [-11, -14, 22, 1, B1], [-11, -8, 22, 1, N1], [-4, -18, 8, 1, N0], [-4, -17, 1, 2, N0], [3, -17, 1, 2, N0], [-8, -9, 2, 3, P3], [6, -9, 2, 3, P3], [-5, -16, 9, 1, P2]],
  table: [[-18, -24, 36, 3, N0], [-15, -21, 3, 21, N0], [12, -21, 3, 21, N0], [-8, -26, 13, 2, P1], [8, -31, 4, 7, N0]],

  livre: [[-7, -29, 13, 3, N1], [-6, -30, 12, 1, P3]],
  bottePosee: [[-3, -85, 6, 10, B3], [-3, -78, 10, 3, B3], [-3, -85, 6, 2, P3], [-3, -76, 10, 1, N0], [-2, -83, 1, 5, B4], [4, -78, 2, 1, P1]],
  caisse: [[-15, -17, 30, 17, N0], [-14, -16, 28, 4, '#4d443c'], [-14, -11, 28, 4, '#4d443c'], [-14, -6, 28, 5, '#4d443c'], [-14, -16, 28, 1, '#6b6055'], [-14, -16, 2, 15, '#2b2624'], [12, -16, 2, 15, '#2b2624'], [-9, -21, 4, 4, B4], [-8, -22, 2, 1, P2], [-2, -21, 4, 4, B4], [-1, -22, 2, 1, P2], [5, -20, 4, 3, B4]],
  botte: [[-14, -42, 28, 2, N0], [-3, -52, 6, 10, P2], [-3, -45, 10, 3, P2], [-3, -52, 6, 2, P3]],
  chaises: [[-19, -34, 2, 34, '#2b2624'], [-18, -34, 1, 34, '#2b2624'], [-19, -32, 13, 3, '#2b2624'], [-19, -26, 13, 2, '#2b2624'], [-8, -34, 2, 18, '#2b2624'], [-20, -17, 15, 1, '#6b6055'], [-20, -16, 15, 2, '#2b2624'], [-8, -14, 2, 14, '#2b2624'], [-18, -7, 11, 1, '#2b2624'], [17, -34, 2, 34, '#2b2624'], [17, -34, 1, 34, '#4d443c'], [6, -32, 13, 3, '#4d443c'], [6, -26, 13, 2, '#4d443c'], [6, -34, 2, 18, '#4d443c'], [5, -17, 15, 1, '#6b6055'], [5, -16, 15, 2, '#4d443c'], [6, -14, 2, 14, '#4d443c'], [7, -7, 11, 1, '#2b2624']],
  tampons: [[-9, -34, 4, 6, N0], [-3, -36, 4, 8, N0], [3, -33, 4, 5, N0], [-9, -29, 4, 1, P3]],   // posés sur le bureau dessiné
  gerbe: [[-14, -8, 28, 8, N1], [-10, -13, 5, 5, P1], [-3, -15, 5, 5, P2], [4, -13, 5, 5, P1], [-6, -9, 4, 4, P2], [2, -9, 4, 4, P2]],
  plan: [[-15, -65, 30, 22, P3], [-14, -64, 28, 20, P2], [-10, -53, 20, 1, N2], [-8, -52, 2, 6, N2], [0, -52, 2, 6, N2], [8, -52, 2, 6, N2]],
  seau: [[-6, -9, 12, 9, N0], [-6, -9, 12, 1, B2], [0, -60, 1, 5, B4]],
  pupitre: [[-10, -30, 20, 3, N0], [-2, -27, 4, 27, N0], [-8, -33, 16, 3, P1]],
  rayon: [[-22, -78, 44, 78, N0], ...[0, 1, 2, 3, 4].flatMap((j) => [0, 1, 2, 3, 4, 5].map((k) => [-19 + k * 7, -74 + j * 15, 5, 11, (j === 2 && k === 3) ? N0 : (j * 3 + k) % 4 ? N2 : S2]))],
  guichet: [[-30, -34, 60, 34, N0], [-30, -76, 60, 6, N0], [-30, -76, 2, 76, N0], [28, -76, 2, 76, N0], [-24, -28, 14, 8, P3], [-7, -28, 14, 8, P3], [10, -28, 14, 8, P3], [-18, -25, 2, 2, N0], [-1, -25, 2, 2, N0], [16, -25, 2, 2, N0]],
  graffiti: [[-12, -30, 3, 1, P1], [-8, -31, 4, 1, P1], [-2, -30, 6, 1, P1], [6, -31, 5, 1, P1], [-11, -27, 8, 1, P1], [0, -27, 7, 1, P1]],
  barriere: [[-14, -44, 4, 44, N0], [-14, -40, 30, 3, N0], [-14, -26, 30, 3, N0], [14, -44, 4, 44, N0], [-8, -38, 14, 9, P3]],
  gants: [[-12, -34, 24, 34, N0], [-8, -28, 16, 9, S2], [-3, -80, 6, 46, N0], [-10, -38, 5, 4, P2], [1, -38, 4, 4, P3], [7, -37, 4, 3, P2]],
  maquette: [[-20, -26, 40, 3, N0], [-17, -23, 3, 23, N0], [14, -23, 3, 23, N0], [-18, -34, 36, 2, P2], [-14, -32, 2, 6, P2], [-5, -32, 2, 6, P2], [4, -32, 2, 6, P1], [13, -32, 2, 6, P2]],
  planche: [[-12, -58, 24, 7, P3], [-9, -56, 7, 1, N1], [1, -56, 8, 1, N1]],
  ardoise: [[-12, -66, 24, 30, N0], [-9, -61, 12, 1, P2], [-9, -56, 9, 1, P2], [-9, -45, 16, 1, P1]],
  carnetTrempe: [[-7, -3, 14, 3, P3], [-6, -4, 6, 1, P2]],
  feu: [[-2, -62, 3, 62, N0], [-5, -6, 9, 6, N0], [-1, -62, 9, 2, N0], [1, -58, 9, 18, N0], [3, -55, 5, 5, O3], [3, -47, 5, 5, O2]],
  bord: [], rien: [], creature: [],
};
export function objet(c, nom, x, img, scene, t, d) {
  if (nom === 'stele') { c.drawImage(img.s07, 70, 450 + 20, 250, 185, x - 48, SOL - 78, 100, 74); return; }   // la vraie pierre de l'opening, réduite
  if (nom === 'fenetre') {
    if (scene.lieu !== 'chambre') return vitre(c, x, 46);
    r(c, x - 18, 70, 2, 2, d.fin === 'conforme' || Math.floor(t / 350) % 9 > 1 ? N1 : O3);   // le feu du pont, deux coups, un silence
    return;
  }
  if (nom === 'feu' && scene.lieu === 'epilogue' && d.fin === 'bac') return rects(c, x, SOL, [[-9, -7, 18, 7, N0], [-9, -7, 18, 1, P3]]);
  rects(c, x, SOL, OBJETS[nom] ?? []);
  if (nom === 'feu' && Math.floor(t / 400) % 5 === 0) rects(c, x, SOL, [[3, -55, 5, 5, N2]]);
}

// Couches de cinématique, 400 x 225, peintes à la demande.
const DOS = [[212, 19], [222, 32], [232, 38], [241, 39], [250, 43], [259, 47], [268, 51], [276, 58], [283, 70]];   // le haut de son dos, relevé dans S02
const surSonDos = (c, gens) => gens.forEach((q, i) => figure(c, q, ...DOS[i + Math.floor((DOS.length - gens.length) / 2)], 0, .36));
const COUCHES = {
  piece: (c) => { r(c, 0, 0, 400, 225, S1); for (let j = 40; j < 225; j++) r(c, 40 - j * .3, j, 150 + j * .6, 1, S2); },
  vitre: (c) => { vitre(c, 105, 30, 90, 104); },
  bureau: (c) => { r(c, 0, 178, 400, 47, N0); r(c, 0, 178, 400, 2, N2); rects(c, 250, 178, [[0, -5, 62, 5, P1], [6, -4, 40, 1, P3], [80, -16, 12, 16, N0], [84, -26, 1, 12, P3]]); },
  table: (c) => { r(c, 0, 0, 400, 225, N1); for (let i = 0; i < 26; i++) r(c, hasard(i) * 380 - 20, i * 9, 90 + hasard(i + 4) * 160, 1, N2); for (let j = 0; j < 225; j++) r(c, 130 - j * .2, j, 150 + j * .55, 1, '#212b3380'); },
  feuille: (c) => { for (let j = 0; j < 118; j++) r(c, 118 - j * .22, 74 + j, 168, 1, P1); for (let i = 0; i < 6; i++) r(c, 128 - i * 3, 92 + i * 13, [110, 128, 70, 120, 96, 40][i], 2, P3); },
  tampon: (c) => { rects(c, 206, 126, [[-26, -70, 52, 62, N0], [-14, -110, 28, 44, N0], [-32, -8, 64, 9, N2]]); },
  tiroir: (c) => { rects(c, 80, 70, [[0, 0, 240, 130, N0], [6, 6, 228, 112, N2], [14, 0, 212, 40, N0], [96, 84, 48, 8, P3]]); for (let i = 0; i < 9; i++) r(c, 104 + i * 21, 82 + hasard(i) * 5, 17, 60, i === 5 ? P1 : P3); },
  lettre: (c) => { for (let j = 0; j < 140; j++) r(c, 110 + j * .08, 50 + j, 186, 1, P1); const l = [130, 150, 90, 140, 96]; l.forEach((w, i) => { for (let x = 0; x < w; x += 9) r(c, 126 + i * 2 + x, 70 + i * 17 + hasard(i * 9 + x) * 3, 7, 2, N2); }); rects(c, 128, 158, [[0, 0, 12, 3, '#8a3d0e'], [0, 0, 3, 14, '#8a3d0e'], [22, 2, 9, 9, '#8a3d0e']]); },
  tamponPose: (c) => { rects(c, 208, 122, [[-6, -6, 74, 30, P1], [-6, -6, 74, 2, S2], [-6, 22, 74, 2, S2], [-6, -6, 2, 30, S2], [66, -6, 2, 30, S2]]); c.fillStyle = S2; c.font = '16px VT323'; c.fillText('À TRAITER', 210, 134); c.font = '13px VT323'; c.fillText('A. L.', 226, 144); },
  cadreFenetre: (c) => { r(c, 0, 0, 400, 26, N0); r(c, 0, 176, 400, 49, N0); r(c, 0, 0, 70, 225, N0); r(c, 330, 0, 70, 225, N0); r(c, 197, 26, 6, 150, N0); r(c, 70, 84, 260, 5, N0); r(c, 60, 172, 280, 6, N2); },
  feuLoin: (c) => { rects(c, 176, 84, [[0, 0, 3, 3, O3], [0, 26, 3, 1, O1], [-1, 30, 4, 1, O1]]); },
  reponse: (c) => { rond(c, 224, 78, 4, O2); rond(c, 224, 78, 2, O4); r(c, 222, 110, 5, 1, O1); },
  lueurIle: (c) => { rond(c, 200, 92, 5, '#c4ba9a40'); rond(c, 200, 92, 2, P1); rects(c, 198, 118, [[0, 0, 5, 1, P3], [-1, 5, 6, 1, P3], [1, 11, 4, 1, P3]]); },
  chaiseVide: (c) => { rects(c, 196, 190, [[0, -26, 26, 3, N0], [0, -56, 3, 56, N0], [23, -26, 3, 26, N0], [-34, -9, 8, 9, P1], [-33, -12, 6, 3, N0]]); },
  portes: (c) => surSonDos(c, ['suzanne', 'helene', 'basile', 'enfant', 'pons', 'lise', 'paul', 'enfant', 'passante']),
  portesPeu: (c) => surSonDos(c, ['lise', 'helene', 'enfant', 'basile', 'passante']),
  herbe: (c) => { r(c, 0, 190, 400, 35, N1); for (let i = 0; i < 130; i++) r(c, hasard(i) * 400, 186 + hasard(i + 9) * 5, 1, 6, N1); },
  eau: (c) => { r(c, 0, 118, 400, 107, B1); for (let i = 0; i < 90; i++) { const y = 118 + hasard(i) * 104; r(c, hasard(i + 200) * 400 - 10, y, 10 + hasard(i + 400) * 34, 1, hasard(i + 600) > .6 ? B3 : S2); } for (let i = 0; i < 26; i++) r(c, 196 + hasard(i) * 108, 118 + hasard(i + 30) * 16, 12, 1, S1); for (let i = 0; i < 12; i++) r(c, 190 + hasard(i + 70) * 14, 122 + i * 5, 3 + hasard(i + 9) * 8, 1, O1); },
  ile: (c) => { for (let j = 0; j < 70; j++) r(c, 60 - j * .9, 140 + j, 280 + j * 1.8, 1, N1); for (let i = 0; i < 6; i++) { const x = 90 + i * 38, h = 26 + hasard(i) * 20; r(c, x, 142 - h, 28, h, N0); r(c, x - 2, 140 - h, 32, 3, N2); r(c, x + 8, 150 - h, 5, 7, i % 2 ? P1 : N2); } r(c, 118, 118, 70, 1, P3); [0, 1, 2, 3].forEach((i) => r(c, 124 + i * 15, 119, 7, 8, i % 2 ? P2 : P3)); ['lise', 'enfant', 'passante', 'pons', 'enfant', 'helene'].forEach((q, i) => figure(c, q, 100 + i * 40, 168 + (i % 2) * 8, 0, .8)); },
  retrouvailles: (c) => { r(c, 0, 190, 400, 40, N1); figure(c, 'suzanne', 178, 192, 0, 1.6); figure(c, 'lise', 226, 192, 0, 1.6, -1); rects(c, 200, 160, [[0, 0, 7, 11, P1], [0, 8, 11, 4, P1]]); },
  lampes: (c) => { for (let i = 0; i < 26; i++) { const x = 20 + i * 14, y = 128 + hasard(i) * 34; rond(c, x, y, 3, '#c4ba9a40'); r(c, x, y, 2, 2, P1); } },
  assise: (c, img) => { rects(c, 196, 196, [[-14, -16, 30, 16, N0], [-14, -10, 30, 1, P3]]); figure(c, 'colette', 200, 184, 0, 1); },
};
const BATTENT = { feuLoin: 0, reponse: 1.3, lueurIle: 0, lampes: 0 };
export const battement = (nom) => BATTENT[nom];
export function peindre(nom, img) {
  const c = toile(400, 225), [genre, qui] = nom.split(':');
  if (genre === 'grand') figure(c, qui, 200, 296, 0, 4, -1);
  else if (genre === 'dos') figure(c, qui, 100, 120, 0, 2);
  else if (genre === 'petite') c.drawImage(img.ferme, 0, 0, 35, 53, 0, 0, 35, 53);
  else COUCHES[nom](c, img);
  return c.canvas;
}
