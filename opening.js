// L'opening et les cinématiques : des tableaux découpés en couches, une caméra lente. Tout est en cellules (400 x 225), comme les images.
// Un film est une donnée : {images, plans, chocs, voix, duree}. Celui de l'opening est ici ; les autres viennent de donnees/cinematiques.js, par filmDe().
export const DUREE = 97, TITRE = 91.5;
const LARGE = 400, HAUT = 225, FONDU = .375;

// n : couche, y : sa place dans l'image, s : ombre qui baisse la lumière, l : halo, e : eau [haut, hauteur, place]. g : gouttes [x, y, retard, durée].
const IMAGES = {
  S01: {brume: .45, c: [{n: 'fond', y: 0, s: 225, l: 0, e: [100, 125, 450]}, {n: 'toits', y: 950}]},
  S02: {c: [{n: 'fond', y: 0}, {n: 'creature', y: 225, s: 450, l: 1}, {n: 'pont', y: 675, s: 900, l: 2, e: [150, 50, 1125]}, {n: 'foule', y: 1325, s: 1550, l: 3}], g: [[196, 81, 2.42, 3.09], [200, 68, 1.55, 2.26], [192, 66, 0.16, 2.41], [204, 65, 1.23, 1.87], [184, 64, 0.15, 3.4], [189, 60, 1.96, 2.18], [207, 48, 1.3, 3.36]]},
  S03: {c: [{n: 'fond', y: 0}, {n: 'creature', y: 225, s: 450, l: 4}], g: [[214, 165, 2.69, 3.15], [186, 149, 1.18, 2.59], [189, 149, 2.03, 1.9], [226, 145, 1.67, 2.23], [229, 145, 2.64, 1.9], [162, 141, 2.04, 3.19], [196, 139, 0.68, 3.23]]},
  S04: {dedans: true, c: [{n: 'fond', y: 0, s: 225, l: 5}, {n: 'lampe', y: 450}, {n: 'main', y: 675}]},
  S05: {c: [{n: 'fond', y: 0, s: 225, l: 6}, {n: 'grille', y: 450, s: 675, l: 7}, {n: 'gardes', y: 900}]},
  S06: {sec: true, c: [{n: 'fond', y: 0}, {n: 'creature', y: 225, s: 450, l: 8}, {n: 'pont', y: 675, e: [140, 85, 900]}, {n: 'objets', y: 1240}]},
  S07: {c: [{n: 'fond', y: 0}, {n: 'arbres', y: 225}, {n: 'stele', y: 450}, {n: 'parapluies', y: 675}]},
  S08: {c: [{n: 'fond', y: 0}, {n: 'pont_loin', y: 225}, {n: 'creature', y: 450, s: 675, l: 9}, {n: 'pont', y: 900, s: 1125, l: 10}], g: [[160, 99, 2.62, 1.83], [165, 83, 2.12, 1.8], [155, 80, 1.51, 2.5], [170, 79, 0.61, 2.32], [145, 73, 2.42, 2.31], [151, 73, 0.45, 2.92], [173, 71, 1.35, 3.08]]},
  S09: {c: [{n: 'fond', y: 0, s: 225, l: 11, e: [135, 90, 450]}, {n: 'pont', y: 810}, {n: 'garde', y: 1035, s: 1260, l: 12}, {n: 'feu', y: 1485, s: 1710, l: 13}]},
  S10: {c: [{n: 'fond', y: 0}, {n: 'creature', y: 225, s: 450, l: 14}, {n: 'pont', y: 675, s: 900, l: 15}, {n: 'maud', y: 1125, s: 1350, l: 16}], g: [[194, 108, 0.71, 2.31], [200, 92, 2.4, 2.61], [188, 85, 1.52, 2.18], [204, 82, 0.04, 3.29], [184, 79, 0.26, 3.15], [191, 73, 1.1, 3.32], [197, 70, 1.2, 3.3]]},
};
// Profondeur d'une couche : sa part du déplacement, sa part du zoom.
const PROFONDEUR = {
  fond: [.86, .45], pont_loin: [.93, .75], arbres: [.93, .8], creature: [.95, .85], grille: [1, 1], stele: [1, 1], pont: [1.04, 1.1], garde: [1.1, 1.2],
  main: [1.1, 1.25], maud: [1.1, 1.3], gardes: [1.15, 1.5], objets: [1.2, 1.45], lampe: [1.2, 1.5], foule: [1.22, 1.6], feu: [1.22, 1.45], toits: [1.35, 1.9], parapluies: [1.35, 1.9],
};
const BASE = { S02: 128, S03: 225, S06: 124, S08: 185, S10: 185 };   // là où la créature tient au sol
// début, image, zoom de/à, centre x et y de/à, fondu avec le plan d'avant
export const PLANS = [
  [0, 'S01', 1.05, 1.16, 200, 86, 200, 126], [9.5, 'S02', 1.42, 1.07, 214, 160, 207, 87, 1],
  [17.5, 'S03', 1.04, 1.12, 196, 92, 204, 98, 1], [22, 'S03', 2.05, 2.25, 192, 92, 200, 140],
  [27.5, 'S04', 1.08, 1.17, 180, 100, 200, 116], [31.625, 'S04', 2.15, 2.3, 190, 134, 196, 138],
  [35.5, 'S05', 1.04, 1.13, 200, 112, 200, 120], [39.333, 'S06', 1.2, 1.1, 226, 132, 178, 118],
  [45.5, 'S07', 1.5, 1.42, 186, 72, 190, 104, 1], [49.25, 'S07', 1.9, 1.6, 212, 168, 200, 154], [53.25, null],
  [53.625, 'S08', 1.42, 1.06, 172, 66, 196, 96], [58.375, 'S08', 2.3, 2.15, 168, 62, 162, 74], [62, 'S08', 1.55, 1.4, 160, 168, 172, 88],
  [66.5, 'S09', 1.2, 1.08, 176, 92, 192, 142, 1], [73.5, 'S10', 2, 1.85, 212, 168, 203, 158, 1],
  [78.5, 'S10', 1.75, 1.95, 200, 78, 196, 70], [82.625, 'S10', 1.16, 1.01, 203, 146, 200, 115], [88.125, null],
];
export const VOIX = [
  [3.2, 8.2, 'Il y a dix-neuf ans, le fleuve a recouvert Sainte-Ondée.'],
  [10.4, 14.3, 'Trois jours plus tôt, la chose nous avait parlé.'],
  [18.8, 21.7, 'Une seule phrase, faite de lumière.'],
  [28, 30.5, 'Nous l’avons fait traduire.'],
  [31.6, 34.3, '« Je vous prendrai. »'],
  [36, 38.4, 'Alors nous avons fermé le pont.'],
  [40, 43, 'Au matin, soixante-quatre des nôtres avaient disparu.'],
  [46, 52, 'Nous avons gravé leurs noms dans la pierre. Et nous avons donné un nom à la chose.'],
  [54.7, 57.5, 'Kewiku. Celle qui prend.'],
  [58.4, 64.6, 'Depuis cette nuit, la chose se tient au pont rompu. Et chaque soir, elle parle.'],
  [67.4, 70.4, 'Aujourd’hui, le fleuve monte de nouveau.'],
  [74.2, 77.3, 'Nous avons donc fait venir une interprète.'],
  [78.6, 81.3, 'Qu’elle écrive ce que la chose dit.'],
  [82.6, 84.4, 'Rien de plus.'],
];
const CHOCS = [[31.625, 1.2], [35.5, .9], [53.625, 1.9]];   // la caméra tremble avec les coups graves

export const OPENING = { images: IMAGES, plans: PLANS, chocs: CHOCS, voix: VOIX, duree: DUREE, lumiere };
export const plan = (t, plans = PLANS) => plans.findLastIndex((p) => t >= p[0]);
export const sousTitre = (t) => VOIX.find(([a, b]) => t >= a && t < b)?.[2] ?? '';

const { sin, cos, exp, min, max, floor } = Math;
const borne = (v, a, b) => min(b, max(a, v));
const doux = (k) => k * k * (3 - 2 * k);
function lumiere(n, t) {                        // elle bat quand elle parle
  if (n === 'S03') return .66 + .34 * max(...[17.5, 20.5, 22, 23.5, 25.5].map((b) => (t < b ? 0 : exp((b - t) * 1.8))));
  if (n === 'S08') return t < 58 ? (.9 + .1 * sin(t * 1.7)) * min(1, .35 + (t - 53.625) * 6) : .78 + .22 * sin(t * 2.6) ** 2;
  if (n === 'S09') return (t * 1.2) % 1 < .55 ? 1 : .3;
  if (n === 'S06') return .75 + .25 * sin(t * 1.5);
  if (n === 'S10' && t >= 83.9) return .8 + .2 * min(1, (t - 83.9) / 3);
  return .9 + .1 * sin(t * 2);
}
const hasard = (i) => { const v = sin(i * 127.1 + 11.7) * 43758.5453; return v - floor(v); };
const PLUIE = Array.from({ length: 230 }, (_, i) => [hasard(i), hasard(i + 300), hasard(i + 600), hasard(i + 900)]);

// Traduit une cinématique de l'annexe D en film. « S10.maud » reprend la couche de l'opening ; les autres noms sont des toiles peintes par decors.js.
export function filmDe({ plans }, battement = () => undefined) {
  const images = {}, chocs = [];
  for (const p of plans) {
    images[p.id] = { dedans: p.interieur, sec: p.interieur || p.sansPluie, base: 185, c: p.couches.map(({ nom, z, x, y, e }) => {
      const [planche, couche] = nom.split('.'), q = IMAGES[planche]?.c.find((k) => k.n === couche);
      const pose = x || y || e !== 1 ? { pose: [x, y, e] } : {}, prof = [1 + (.5 - z) * .4, Math.max(.4, 1 + (.5 - z) * 1.25)];
      return q ? { ...q, i: planche.toLowerCase(), prof, ...pose } : { n: nom, i: nom, y: 0, prof, bat: battement(nom), ...pose };
    }) };
    if (p.choc) chocs.push([p.choc, 1.2]);
  }
  const duree = plans.at(-1).fin_s;
  return { images, chocs, duree, voix: [], doux: true, lumiere: (n, t) => .9 + .1 * sin(t * 2),
    plans: [...plans.map((p, i) => [p.debut_s, p.id, ...p.camera.zoom, ...p.camera.centre.flat(), i && !p.choc ? 1 : 0]), [duree, null]] };
}

export function dessiner(c, img, t, calme = false, film = OPENING) {
  const { images: IMAGES, plans: PLANS, chocs: CHOCS, lumiere } = film;
  const { width: W, height: H } = c.canvas, u = W / LARGE;
  const dalle = (nom, p, dx) => {               // la brume, une tuile qui se répète
    c.setTransform(p * u, 0, 0, p * u, 0, 0);
    for (let x = -(((dx % LARGE) + LARGE) % LARGE); x < LARGE / p; x += LARGE) c.drawImage(img[nom], x, 0);
  };
  const pluie = (de, a, taille, t) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = `rgba(150, 178, 200, ${.16 + .05 * taille})`;
    const l = max(2, Math.round(u * taille * .6));
    for (const [x, ph, v, h] of PLUIE.slice(de, a)) c.fillRect(floor(((x * 1.1 + 9 - .02 * t * taille) % 1.1) * W / l) * l, floor(((ph + t * (1 + v * .45) * (.8 + taille * .4)) % 1) * H * 1.2 - H * .15), l, floor((5 + h * 7) * l * 1.5));
  };
  const tableau = (i) => {
    const [d, n, z0, z1, x0, y0, x1, y1] = PLANS[i], k0 = borne((t - d) / (PLANS[i + 1][0] - d), 0, 1), k = calme ? 1 : doux(k0) * .65 + k0 * .35;
    const { c: couches, g: gouttes = [], dedans: ferme, sec, brume = .75, base: socle = BASE[n] } = IMAGES[n], g = lumiere(n, t), z = z0 * (z1 / z0) ** k, zr = Math.sqrt(z0 * z1);
    const dedans = (zoom, x, y) => [borne(x, 200 / zoom, LARGE - 200 / zoom), borne(y, H / u / zoom / 2, max(H / u / zoom / 2, HAUT - H / u / zoom / 2))];
    let [cx, cy] = dedans(z, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k), sx = 0, sy = 0;
    const [ax, ay] = dedans(z0, x0, y0), [bx, by] = dedans(z1, x1, y1), rx = (ax + bx) / 2, ry = (ay + by) / 2;
    if (!calme) {
      cx += .5 * sin(t * .9) + .3 * sin(t * 2.3 + 1); cy += .4 * sin(t * 1.1 + 2) + .25 * sin(t * 2.7);
      for (const [a, force] of CHOCS) if (t >= a && t < a + 1.2) { const e = exp((a - t) / .3) * force; sx += e * sin((t - a) * 61); sy += e * cos((t - a) * 47); }
    }
    const dehors = !ferme;
    couches.forEach((q, rang) => {
      if (q.bat !== undefined && !calme && (t + 3 - q.bat) % 3 > .4 && !((t + 3 - q.bat) % 3 > .7 && (t + 3 - q.bat) % 3 < 1.1)) return;   // deux coups, un silence
      const s = img[q.i ?? n.toLowerCase()], [dp, dz] = q.prof ?? PROFONDEUR[q.n], zl = zr * (z / zr) ** dz, e = zl * u;
      let lx = rx + (cx - rx) * dp, ly = ry + (cy - ry) * dp, penche = 0, souffle = 1, base = 0;
      if (!rang) [lx, ly] = dedans(zl, lx, ly);
      if (q.n === 'creature' && !calme) {       // elle respire et se balance, tenue par la base
        base = socle; penche = .006 * sin(t * .8 + 1); souffle = 1 + .006 * sin(t * 1.15);
      }
      if (q.n === 'creature' && n === 'S10' && t >= 83.9) { base = socle; penche -= .028 * doux(min(1, (t - 83.9) / 3.6)); }   // elle se penche : elle écoute
      const flotte = calme ? 0 : q.n === 'objets' ? .8 * sin(t * 1.3) : q.n === 'maud' ? .3 * sin(t * 1.6) : 0;
      c.setTransform(e, 0, -penche * e, e * souffle, W / 2 + (sx * dp - lx * zl) * u + penche * base * e, H / 2 + (sy * dp + flotte - ly * zl) * u + e * base * (1 - souffle));
      if (q.pose) c.transform(q.pose[2], 0, 0, q.pose[2], q.pose[0], q.pose[1]);
      c.drawImage(s, 0, q.y, LARGE, HAUT, 0, 0, LARGE, HAUT);
      if (q.e && !calme) c.drawImage(s, 0, q.e[2] + (floor(t * 8 / 3) % 4) * q.e[1], LARGE, q.e[1], 0, q.e[0], LARGE, q.e[1]);
      const alpha = c.globalAlpha;
      if ('s' in q) { c.globalAlpha = alpha * (1 - g); c.drawImage(s, 0, q.s, LARGE, HAUT, 0, 0, LARGE, HAUT); c.globalAlpha = alpha; }
      if (q.n === 'creature' && !calme) {
        c.fillStyle = n === 'S03' ? '#ffb84a' : '#f59a34';
        for (const [x, y, retard, T] of gouttes) {
          const v = (t + retard) % T, yy = y + 1 + floor(38 * v * v * (n === 'S03' ? 2 : 1));
          if (v < T * .8 && yy < HAUT - 2) c.fillRect(x, yy, n === 'S03' ? 2 : 1, n === 'S03' ? 3 : 2);
        }
      }
      if ('l' in q) {
        c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; c.globalAlpha = alpha * g * .8;
        c.drawImage(img.lueurs, 0, q.l * 57, 100, 57, 2, 2, LARGE, 228);
        c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = false; c.globalAlpha = alpha;
      }
      if (dehors && !rang) { c.globalAlpha = alpha * brume; dalle('brume-0', zl, lx + t * 2); c.globalAlpha = alpha; if (!sec && !calme) pluie(0, 170, .7, t); }
      if ((q.n === 'creature' || q.n === 'pont') && n !== 'S03' && !ferme && !(n === 'S06' && rang > 1)) { c.globalAlpha = alpha * .3; dalle('brume-1', z * 1.3, cx - t * 3); c.globalAlpha = alpha; }
    });
    if (dehors && !sec && !calme) pluie(170, 230, 1.5, t + 7);
  };
  const i = plan(t, PLANS);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = false;
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  if (!PLANS[i][1]) return;
  tableau(i);
  // fondu : le plan suivant apparaît par-dessus la fin de celui-ci, puis finit d'arriver
  const suite = PLANS[i + 1], [d, , , , , , , , entre] = PLANS[i];
  const voile = (j, a) => { c.globalAlpha = a; tableau(j); c.globalAlpha = 1; };
  if (suite[8] && t > suite[0] - FONDU) voile(i + 1, (t - suite[0] + FONDU) / (2 * FONDU));
  if (entre && t < d + FONDU) voile(i - 1, (d + FONDU - t) / (2 * FONDU));
  c.setTransform(1, 0, 0, 1, 0, 0);
  const ombre = c.createRadialGradient(W / 2, H / 2, W * .24, W / 2, H / 2, W * .58);
  ombre.addColorStop(0, '#0000'); ombre.addColorStop(1, '#0009');
  c.fillStyle = ombre; c.fillRect(0, 0, W, H);
  const noir = film.doux ? 1 - borne(min(t / .5, (film.duree - t) / .5), 0, 1) : 1 - min(borne((t - 1.4) / 2.4, 0, 1), t > 52.5 && t < 53.3 ? borne((53.25 - t) / .75, 0, 1) : 1);
  if (noir) { c.fillStyle = `rgba(0, 0, 0, ${noir})`; c.fillRect(0, 0, W, H); }
}

const charger = (nom) => new Promise((ok, ko) => {
  const i = new Image();
  i.onload = () => ok([nom, i]);
  i.onerror = () => ko(new Error(`Image introuvable : ${nom}.png`));
  i.src = `./assets/opening/${nom}.png`;
});

// Joue un film dans la fenêtre. peintes : toiles déjà prêtes, par nom. sonore() rend le contexte audio, créé pendant le geste du joueur. Se termine à la fin, ou quand le joueur passe.
export async function jouer(fenetre, sonore, invite, film = OPENING, peintes = {}) {
  const $ = (s) => fenetre.querySelector(s), toile = $('canvas'), c = toile.getContext('2d'), passer = $('#passer'), texte = $('#dit'), titre = $('#nom'), debut = $('#debut');
  const calme = document.body.classList.contains('calme') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cadrer = () => { toile.width = 1600; toile.height = Math.round(1600 / borne(innerWidth / innerHeight, 16 / 9, 21 / 9)); };
  let fini, source, tampon, audio, t = 0, avant = 0, cale = 0, cacher, vivant = true;
  const fin = new Promise((ok) => { fini = ok; });
  const montrer = () => { passer.hidden = false; passer.focus(); clearTimeout(cacher); cacher = setTimeout(() => { passer.hidden = true; }, 4000); };
  const geste = (e) => {                        // premier geste : montrer le bouton. Second geste, sur lui : passer.
    if (e.target === passer || e.metaKey || e.ctrlKey || e.key?.toLowerCase() === 'm') return;
    if (e.type === 'keydown') e.preventDefault();
    if (film.doux && e.type === 'keydown' && !e.repeat && t > .4) return fini();   // une cinématique se passe d'une touche
    if (!e.repeat) montrer();
  };
  const jouerSon = () => {                      // recale le son sur l'image : après une coupure, une mise en veille, un appel
    source?.stop();
    source = new AudioBufferSourceNode(audio, { buffer: tampon });
    source.connect(audio.destination); source.start(0, t); cale = audio.currentTime - t;
  };
  const boucle = (now) => {
    if (!vivant) return;
    const son = tampon && audio?.state === 'running';
    t += min(100, max(0, now - avant)) / 1000; avant = now;
    if (son && t < film.duree) { if (!source || Math.abs(audio.currentTime - cale - t) > .25) jouerSon(); else t = max(t - .02, audio.currentTime - cale); }
    if (t >= film.duree) return fini();
    dessiner(c, img, t, calme, film);
    const s = film.doux ? '' : sousTitre(t);
    if (texte.textContent !== s) texte.textContent = s;
    titre.classList.toggle('allume', !film.doux && t >= TITRE);
    titre.classList.toggle('eteint', !film.doux && t >= DUREE - 1.1);
    requestAnimationFrame(boucle);
  };
  let img;
  fenetre.addEventListener('cancel', (e) => { e.preventDefault(); if (debut.hidden) montrer(); });
  addEventListener('resize', cadrer);
  cadrer(); passer.hidden = true; texte.textContent = ''; titre.className = ''; debut.hidden = !invite;
  fenetre.showModal();
  try {
    const noms = [...new Set([...Object.entries(film.images).flatMap(([n, q]) => q.c.map((k) => k.i ?? n.toLowerCase())), 'lueurs', 'brume-0', 'brume-1'])].filter((n) => !peintes[n]);
    const pret = Promise.all([Promise.all(noms.map(charger)).then(Object.fromEntries), film.doux ? null : fetch('./assets/opening/opening.mp3').then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null)]);
    if (invite) { debut.focus(); await new Promise((ok) => { debut.onclick = ok; }); }
    audio = sonore();
    passer.onclick = () => fini();
    const [images, octets] = await pret;
    img = { ...images, ...peintes }; debut.hidden = true;
    if (octets && audio) tampon = await audio.decodeAudioData(octets).catch((err) => { console.error(err); return null; });
    for (const type of ['keydown', 'pointerdown']) addEventListener(type, geste);
    avant = performance.now();
    requestAnimationFrame(boucle);
    await fin;
  } finally {
    vivant = false; clearTimeout(cacher); source?.stop();
    removeEventListener('resize', cadrer);
    for (const type of ['keydown', 'pointerdown']) removeEventListener(type, geste);
    fenetre.close();
  }
}
