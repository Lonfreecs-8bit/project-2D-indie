// Joue tout le jeu dans Chromium, du titre au générique : npm run robot [clavier|manette|tactile|fermetures|horsligne]
// C'est une simulation : il connaît les réponses. Il cherche les blocages, les pertes et les erreurs, pas le plaisir de jouer.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { SCENES } from '../donnees/index.js';
import { DECHIFFREMENTS, DERNIERE } from '../donnees/dechiffrements.js';
import { JUSTE, NOTES } from '../carnet.js';
import { AVEU, PHRASES, eclats } from '../langue.js';
import { objets } from '../recit.js';
import { cachee, prudence } from '../veille.js';
import { CHEMINS } from './joueur.js';

const { chromium } = createRequire('/')('playwright');   // celui de la machine : le jeu n'a aucune dépendance
const RACINE = new URL('..', import.meta.url), CAPTURES = process.env.CAPTURES, VITESSE = +(process.env.VITESSE ?? 4);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const serveur = createServer((q, r) => { try { const f = q.url.split('?')[0], d = readFileSync(new URL(`.${f === '/' ? '/index.html' : f}`, RACINE)); r.writeHead(200, { 'content-type': TYPES[extname(f) || '.html'] ?? 'text/plain' }).end(d); } catch { r.writeHead(404).end(); } });
await new Promise((ok) => serveur.listen(0, ok));
const URL_JEU = `http://localhost:${serveur.address().port}/`, dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
const choixParTexte = {};                          // « scène|texte » -> [identifiant du choix, valeur]
const fouiller = (id, l) => { for (const e of l ?? []) { if (Array.isArray(e)) continue; if (e.choix) for (const o of e.options) { choixParTexte[`${id}|${o.texte}`] = [e.choix, o.v]; fouiller(id, o.puis); } fouiller(id, e.puis); fouiller(id, e.sinon); } };
for (const [id, s] of Object.entries(SCENES)) { fouiller(id, s.debut); for (const o of s.objets ?? []) fouiller(id, o.fais); }

// Le temps du jeu va plus vite, les règles restent les mêmes. Avec VITESSE=1, tout est à vitesse réelle.
const accelerer = (k) => {
  const p0 = performance.now(), vrai = performance.now.bind(performance), raf = requestAnimationFrame.bind(window), st = setTimeout.bind(window), si = setInterval.bind(window);
  performance.now = () => p0 + (vrai() - p0) * k;
  window.requestAnimationFrame = (f) => raf(() => f(performance.now()));
  window.setTimeout = (f, d, ...a) => st(f, d / k, ...a); window.setInterval = (f, d, ...a) => si(f, d / k, ...a);
};
const fausseManette = () => { const pad = { connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false })) }; window.pad = pad; navigator.getGamepads = () => [pad]; };
const ENTREES = {
  clavier: (page) => { const T = { left: 'ArrowLeft', right: 'ArrowRight', signal: 'Space', agir: 'Enter', carnet: 'c', haut: 'ArrowUp', bas: 'ArrowDown' }; return { tenir: (a) => page.keyboard.down(T[a]), lacher: (a) => page.keyboard.up(T[a]) }; },
  manette: (page) => { const B = { left: 14, right: 15, signal: 2, agir: 0, carnet: 3, haut: 12, bas: 13 }, f = (a, on) => page.evaluate(([i, on]) => { pad.buttons[i].pressed = on; }, [B[a], on]); return { tenir: (a) => f(a, true), lacher: (a) => f(a, false) }; },
  tactile: async (page) => {
    const cdp = await page.context().newCDPSession(page), S = { left: '#left', right: '#right', signal: '#signal', agir: '#agir', carnet: '#ouvrir' };
    const centre = async (l) => { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); if (!b || b.width < 40 || b.height < 40) throw new Error(`Cible tactile trop petite : ${await l.evaluate((e) => e.outerHTML.slice(0, 90))} ${JSON.stringify(b)}`); return [b.x + b.width / 2, b.y + b.height / 2]; };
    return { tenir: async (a) => { if (!(await page.locator(S[a]).isVisible())) return; const [x, y] = await centre(page.locator(S[a])); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); }, lacher: () => cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }),
      toucher: async (l) => { const [x, y] = await centre(l); await page.touchscreen.tap(x, y); }, ailleurs: () => page.touchscreen.tap(20, page.viewportSize().height - 60) };
  },
};

export async function partie({ entree = 'clavier', chemin = 'bac', fermetures = 0, horsLigne = false, taille = [1280, 720] }) {
  const nav = await chromium.launch(), ctx = await nav.newContext({ viewport: { width: taille[0], height: taille[1] }, hasTouch: entree === 'tactile', isMobile: entree === 'tactile' });
  if (VITESSE !== 1) await ctx.addInitScript(accelerer, VITESSE);
  if (entree === 'manette') await ctx.addInitScript(fausseManette);
  const erreurs = [], vues = [], faits = new Set(), t0 = Date.now(); let page, io, fermees = 0, pertes = 0, prochaine = 1, pas = 0, liasse = 0;
  const ouvrir = async () => {
    page = await ctx.newPage();
    page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text())); page.on('pageerror', (e) => erreurs.push(e.message));
    page.on('requestfailed', (r) => { if (!/ERR_ABORTED/.test(r.failure()?.errorText)) erreurs.push(`${r.url()} ${r.failure()?.errorText}`); });
    await page.goto(URL_JEU); io = await ENTREES[entree](page); await page.waitForSelector('#titre-menu button', { timeout: 30000 });
  };
  const image = async (nom) => { if (CAPTURES) { mkdirSync(CAPTURES, { recursive: true }); await page.screenshot({ path: `${CAPTURES}/${nom}.png` }); } };
  const appuyer = async (a, ms = 60) => { await io.tenir(a); await dormir(ms); await io.lacher(a); };
  const active = (l) => l.evaluate((e) => e === document.activeElement);
  // Choisir un bouton comme un joueur : au doigt, ou avec les flèches puis Entrée.
  const activer = async (l, touche = 'bas', valider = true) => {
    if (io.toucher) { await io.toucher(l); return dormir(40); }
    for (let i = 0; i < 60 && !(await active(l)); i++) { await appuyer(touche, 34); await dormir(20); }
    if (!(await active(l))) throw new Error(`Bouton hors d'atteinte : ${await l.textContent()}`);
    if (valider) await appuyer('agir', 34); await dormir(40);
  };
  const ecran = () => page.evaluate(() => {
    const ouvert = [...document.querySelectorAll('dialog[open]')].at(-1)?.id, e = window.etat?.();
    return { ouvert, titre: !document.getElementById('titre').hidden, dire: document.getElementById('dire').hidden ? null : document.getElementById('dire').textContent, vue: document.body.dataset.vue, agir: document.getElementById('agir').hidden ? null : document.getElementById('agir').firstChild?.data, passer: !document.getElementById('passer').hidden, erreur: document.getElementById('error').hidden ? '' : document.getElementById('error').textContent, panne: !document.getElementById('panne').hidden, ...e, mots: e?.choix, choix: [...document.querySelectorAll('#dire .choix button')].map((b) => b.textContent) };
  });
  const carnet = async (mots) => {
    await appuyer('carnet'); await page.waitForSelector('#carnet[open]'); await dormir(150);
    for (const [m, s] of Object.entries(mots)) {
      const n = await page.locator('#fiches button').evaluateAll((l, cle) => l.findIndex((b) => b.getAttribute('aria-label')?.includes(cle)), NOTES[m]), fiche = page.locator('#fiches button').nth(n);
      if (io.toucher) await io.toucher(fiche); else for (let i = 0; i < 12 && (await fiche.getAttribute('aria-pressed')) !== 'true'; i++) { await appuyer('bas', 34); await dormir(20); }
      const mot = page.locator('#mots button:visible', { hasText: new RegExp(`^${s}$`) });
      if ((await mot.count()) && (await mot.getAttribute('aria-pressed')) !== 'true' && !(await mot.isDisabled())) await activer(mot, 'right');
    }
    await image(`carnet-${mots.keso ? 2 : 1}`); if (await page.locator('#carnet[open]').count()) { if (io.toucher) await io.toucher(page.locator('#fermer')); else await appuyer('carnet'); } await dormir(100);
  };
  let tenu = null; const marcher = async (dir) => { if (tenu === dir) return; if (tenu) await io.lacher(tenu); tenu = null; if (dir) { await io.tenir(dir); tenu = dir; } };

  try {
  await ouvrir(); await image('titre');
  if (horsLigne) { await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForFunction(async () => (await Promise.all((await caches.keys()).map(async (k) => (await (await caches.open(k)).keys()).length))).some((n) => n > 40)); await page.reload(); await page.waitForSelector('#titre-menu button'); await ctx.setOffline(true); serveur.closeAllConnections?.(); await page.reload(); await page.waitForSelector('#titre-menu button'); }
  await activer(page.getByRole('button', { name: 'Nouvelle partie' }));
  let derniere = Date.now(), empreinte = '';
  while (true) {
    const e = await ecran(); if (e.erreur) throw new Error(e.erreur); if (e.panne) throw new Error('Sauvegarde en panne');
    const p = e.partie, trace = JSON.stringify([e.ouvert, e.dire, p?.scene, p?.d, e.talk?.i, e.choix, Math.round(e.x / 20), Math.round(e.pontX / 6), e.garde?.prises]);
    if (trace !== empreinte) { empreinte = trace; derniere = Date.now(); pas++; if (process.env.TRACE) console.log(trace.slice(0, 160), Math.round(e.x)); } else if (Date.now() - derniere > 60000) throw new Error(`Bloqué : ${trace.slice(0, 500)}`);
    if (p && vues.at(-1) !== p.scene) { vues.push(p.scene); }
    if (e.ouvert === 'generique') { await image('generique'); const titre = await page.textContent('#generique-titre'); await activer(page.locator('#generique-fin')); await page.waitForSelector('#titre-menu button'); const reste = await page.getByRole('button', { name: 'Continuer' }).count(); await nav.close();
      return { entree, chemin, fin: p.d.fin, titre, scenes: new Set(vues).size, fermees, pertes, erreurs, reste, secondes: Math.round((Date.now() - t0) / 1000) }; }
    // fermeture brutale : l'onglet est tué, sans prévenir le jeu
    if (fermees < fermetures && p && pas >= prochaine && !e.titre) {
      const avant = await page.evaluate(() => { const { partie: p } = window.etat(); return JSON.stringify([p.scene, p.d, p.mots, window.etat().choix, window.etat().gravure]); });
      await dormir(30); const cdp = await ctx.newCDPSession(page); cdp.send('Page.crash').catch(() => {}); await dormir(80); page.close().catch(() => {}); tenu = null;
      await ouvrir(); await activer(page.getByRole('button', { name: 'Continuer' })); await page.waitForFunction(() => window.etat?.().partie);
      const apres = await page.evaluate(() => { const { partie: p } = window.etat(); return [p.scene, p.d, p.mots, window.etat().choix, window.etat().gravure]; }), [sc, d, m, c, g] = JSON.parse(avant);
      const garde = (a, b) => Object.entries(a).every(([k, v]) => !v || b[k] === v);
      if (!(garde(d, apres[1]) && garde(m, apres[2]) && garde(c, apres[3]) && (!g || apres[4]) && (sc === apres[0] || p.scene !== apres[0]))) { pertes++; console.log('PERTE', avant, JSON.stringify(apres)); }
      fermees++; prochaine = pas + 6; continue;
    }
    if (e.ouvert === 'opening') { await marcher(null); await dormir(150); if (e.passer) await activer(page.locator('#passer')).catch(() => {}); else if (io.ailleurs) await io.ailleurs(); else await appuyer('agir'); await dormir(120); continue; }
    if (e.ouvert === 'papier') { await marcher(null); await image(`papier-${p.scene}-${pas}`); await activer(page.locator('#papier-fermer')); continue; }
    if (e.ouvert === 'plaque') { await image('plaque'); if (io.toucher) await io.toucher(page.locator('#refermer')); else await appuyer('carnet'); await dormir(100); continue; }
    if (e.ouvert === 'carnet') { if (io.toucher) await io.toucher(page.locator('#fermer')); else await appuyer('carnet'); await dormir(100); continue; }
    if (e.ouvert === 'traduire') {
      const lues = await page.locator('#traduire-mots .main').allTextContents(), ph = Object.values(DECHIFFREMENTS).find((d) => Object.values(d.inconnus).every((i, k) => i.note === lues[k])) ;
      const lignes = page.locator('#traduire-mots section');
      if (await page.locator('#traduire-avis.trouve').count() === 0) for (const [n, i] of Object.values(ph.inconnus).entries()) { const b = lignes.nth(n).getByRole('button', { name: i.juste, exact: true }); if ((await b.getAttribute('aria-pressed')) !== 'true') await activer(b, 'right'); }
      await image(`traduire-${p.scene}-${pas}`); await activer(page.locator('#traduire-dire'), 'right'); await dormir(100); continue;
    }
    if (e.choix.length) {
      await marcher(null); const vus = e.choix.map((t) => choixParTexte[`${p.scene}|${t}`]);
      let n;
      if (!vus[0]) n = DERNIERE.mots.reduce((r, l, k) => (l.every((x, j) => x === e.choix[j]) ? e.choix.indexOf(DERNIERE.juste[k]) : r), 0);
      else { const [id] = vus[0], v = { tiroir: '3', liasse: liasse++ ? '11' : '12' }[id] ?? CHEMINS[chemin][id] ?? 'juste'; n = Math.max(0, vus.findIndex((x) => x[1] === v)); }   // une première liasse fausse, pour voir le retour en arrière
      await dormir(300 / VITESSE); await image(`choix-${p.scene}`); await activer(page.locator('#dire .choix button').nth(n)); await dormir(60); continue;
    }
    if (e.dire !== null) { await marcher(null); await dormir(180 / VITESSE); if (CAPTURES && !faits.has(`d${p.scene}`)) { faits.add(`d${p.scene}`); await image(`dire-${p.scene}`); } if (io.ailleurs) await io.ailleurs(); else await appuyer('agir', 30); await dormir(20); continue; }
    if (!p || !e.libre) { await marcher(null); await dormir(60); continue; }
    if (e.vue === 'pont' && e.etape) {
      const { phase, i, n } = e.talk;
      if (e.etape === 'pilier' && !e.gravure) { if (e.pontX < 52) await marcher('right'); else if (e.pontX > 58) await marcher('left'); else { await marcher(null); await appuyer('signal', 700 / VITESSE); await dormir(150); } continue; }
      if (e.pontX < 74) { await marcher('right'); await dormir(30); continue; }
      await marcher(null); if (e.etape === 'arrivee') { await dormir(100); continue; }
      if (phase === 'ecoute' && n === 0) { for (let k = eclats(PHRASES[i]); k > 0; k--) { await appuyer('signal', 160 / VITESSE + 30); await dormir(160 / VITESSE + 30); } await dormir(200); continue; }
      const { keso: _, ...sauf } = JUSTE;
      if (i === AVEU && phase === 'fini') { const veut = e.etape === 'relire' ? { ...sauf, keso: 'porter' } : sauf; if (Object.entries(veut).some(([m, s]) => e.mots?.[m] !== s)) { await image(`pont-${e.etape}`); await carnet(veut); } }
      await dormir(120); continue;
    }
    if (e.vue === 'monde' && e.explore) {
      const reste = objets(p.scene, p.d).filter((o) => !faits.has(`${p.scene}/${o.id}`)).sort((a, b) => !!a.va - !!b.va), o = reste[0] ?? objets(p.scene, p.d).at(-1), v = SCENES[p.scene].veille;
      if (CAPTURES && !faits.has(`m${p.scene}`)) { faits.add(`m${p.scene}`); await dormir(200); await image(`monde-${p.scene}`); }
      if (Math.abs(e.x - o.x) < 13 && e.agir === o.nom) { await marcher(null); await appuyer('agir'); await dormir(80); if (!(await page.evaluate(() => window.etat().explore)) && (o.id !== 'tiroirs' || p.d.trouve412)) faits.add(`${p.scene}/${o.id}`); continue; }
      const dir = e.x < o.x ? 'right' : 'left';
      if (v && dir === 'right') { const va = cachee(v, e.x, false) || e.x < v.garde[0] - 66 ? prudence(e.garde, v, e.x, o.x) : 1; await marcher(va ? dir : null); await dormir(8); continue; }
      await marcher(dir); await dormir(Math.abs(e.x - o.x) < 12 ? 5 : 20); continue;
    }
    await dormir(50);
  }
  } catch (err) { await image('blocage').catch(() => {}); await nav.close(); throw new Error(`${err.message}\n${[...new Set(erreurs)].slice(0, 5).join('\n')}`); }
}

const demande = process.argv[2] ?? 'tout', essais = {
  clavier: { entree: 'clavier', chemin: 'bac' }, manette: { entree: 'manette', chemin: 'prend' }, tactile: { entree: 'tactile', chemin: 'conforme', taille: [844, 390] },
  portrait: { entree: 'tactile', chemin: 'sans', taille: [390, 844] }, fermetures: { entree: 'clavier', chemin: 'sans', fermetures: 50 }, horsligne: { entree: 'clavier', chemin: 'prend', horsLigne: true } };
let rate = 0;
for (const [nom, o] of Object.entries(essais)) if (demande === 'tout' || demande.split(',').includes(nom)) {
  try { const r = await partie(o), bon = r.fin === o.chemin && r.scenes >= 25 && !r.erreurs.length && !r.pertes && r.fermees === (o.fermetures ?? 0) && !r.reste; if (!bon) rate++; console.log(bon ? 'OK  ' : 'RATÉ', nom, JSON.stringify(r)); }
  catch (err) { rate++; console.log('RATÉ', nom, err.message); }
}
serveur.closeAllConnections?.(); serveur.close(); process.exit(rate ? 1 : 0);
