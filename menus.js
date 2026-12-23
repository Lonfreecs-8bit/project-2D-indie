// Écran titre, options, crédits, pause. Du texte sur la scène, une seule action principale par écran.
import { DEFAUT, action, garderReglages, naviguer, nomTouche, reglages } from './commandes.js';
import { dessiner } from './opening.js';
import { couper, effet, estMuet, volumes } from './son.js';
import { LANGUES, chargerLangue, tr } from './textes.js';

const $ = (id) => document.getElementById(id), menu = $('menu'), corps = $('menu-corps');
const el = (nom, texte, classe) => Object.assign(document.createElement(nom), { textContent: texte ?? '', className: classe ?? '' });
export function appliquer() {
  document.documentElement.style.setProperty('--taille', reglages.taille);
  document.body.classList.toggle('calme', reglages.calme);
  document.documentElement.lang = reglages.langue;
}
const bouton = (texte, f, classe) => { const b = el('button', tr(texte), classe); b.addEventListener('click', () => { effet('page'); f(b); }); return b; };
let retour = null, capture = null;
function page(titre, enfants, enArriere) {
  retour = enArriere; capture = null;
  corps.replaceChildren(el('h2', tr(titre)), ...enfants);
  if (!menu.open) menu.showModal();
  corps.querySelector('button, input')?.focus();
}
const fermer = () => { if (menu.open) menu.close(); document.activeElement?.blur(); };
menu.addEventListener('cancel', (e) => { e.preventDefault(); if (capture) return; retour?.(); });
menu.addEventListener('keydown', (e) => {
  if (capture) { e.preventDefault(); e.stopPropagation(); capture(e); return; }
  if (action(e) === 'pause') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) retour?.(); return; }
  naviguer(e, menu);
});

function options(enArriere) {
  const curseur = (texte, cle, max = 1, min = 0, pas = .1) => {
    const l = el('label', tr(texte)), i = Object.assign(document.createElement('input'), { type: 'range', min, max, step: pas, value: reglages[cle] });
    i.addEventListener('input', () => { reglages[cle] = +i.value; appliquer(); try { volumes(); } catch { /* le son n'a pas démarré */ } garderReglages(); });
    l.append(i); return l;
  };
  page('Options', [
    curseur('Musique', 'musique'), curseur('Pluie', 'ambiance'), curseur('Effets', 'effets'), curseur('Taille du texte', 'taille', 1.4, .9, .1),
    bouton(`${tr('Son')} : ${tr(estMuet() ? 'coupé' : 'en marche')}`, () => { couper(); options(enArriere); }),
    bouton(`${tr('Animations')} : ${tr(reglages.calme ? 'réduites' : 'complètes')}`, () => { reglages.calme = !reglages.calme; appliquer(); garderReglages(); options(enArriere); }),
    bouton(`${tr('Langue')} : ${LANGUES[reglages.langue] ?? LANGUES.fr}`, async () => { const l = Object.keys(LANGUES); reglages.langue = l[(l.indexOf(reglages.langue) + 1) % l.length]; garderReglages(); await chargerLangue(); appliquer(); options(enArriere); }),
    bouton('Touches', () => touches(() => options(enArriere))), bouton('Retour', enArriere),
  ], enArriere);
}
const NOMS = { left: 'Gauche', right: 'Droite', agir: 'Agir', signal: 'Parapluie', carnet: 'Carnet', pause: 'Pause', son: 'Couper le son' };
function touches(enArriere) {
  page('Touches', [
    ...Object.entries(NOMS).map(([a, nom]) => bouton(`${tr(nom)} : ${nomTouche(reglages.touches[a])}`, (b) => {
      b.textContent = `${tr(nom)} : …`;
      capture = (e) => {
        if (['Tab', 'Meta', 'Control', 'Alt', 'Shift'].includes(e.key)) return;
        const code = /^[a-z]$/i.test(e.key) ? `Key${e.key.toUpperCase()}` : e.code, autre = Object.keys(NOMS).find((k) => reglages.touches[k] === code);
        if (autre) reglages.touches[autre] = reglages.touches[a];   // deux actions n'ont jamais la même touche : on échange
        reglages.touches[a] = code; garderReglages(); touches(enArriere);
      };
    })),
    bouton('Touches d’origine', () => { reglages.touches = { ...DEFAUT }; garderReglages(); touches(enArriere); }), bouton('Retour', enArriere),
  ], enArriere);
}
export const CREDITS = [
  ['Une histoire de', '@fedofeed_pixel'], ['Écriture, code et musique', 'avec l’aide de Claude'], ['Images', '@fedofeed_pixel, avec l’aide de Gemini. Décors provisoires faits par code'],
  ['Pluie', 'bmccoy2, Freesound, CC BY 4.0'], ['Polices', 'VT323 et Caveat, licence SIL OFL 1.1'],
];
const credits = (enArriere) => page('Crédits', [...CREDITS.map(([a, b]) => { const p = el('p', '', 'credit'); p.append(el('span', tr(a)), document.createTextNode(tr(b))); return p; }), bouton('Retour', enArriere)], enArriere);
const heures = (temps) => { const m = Math.floor(Object.values(temps).reduce((n, s) => n + s, 0) / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };

// Copie de secours : un fichier à garder, un fichier à rouvrir.
function copie(outils, enArriere) {
  page('Copie de secours', [
    ...(outils.lire() ? [bouton('Enregistrer ma partie dans un fichier', () => {
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([outils.exporter()], { type: 'application/json' })), download: 'what-it-meant-to-say.json' });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    })] : []),
    bouton('Ouvrir un fichier', () => $('fichier').click()), el('p', '', 'message'), bouton('Retour', enArriere),
  ], enArriere);
  $('fichier').onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (f && outils.importer(await f.text())) return location.reload();
    corps.querySelector('.message').textContent = tr('Ce fichier n’est pas une partie du jeu. Rien n’a changé.');
  };
}
export function pause(p, outils) {
  if (document.querySelector('dialog[open]')) return;
  const ici = () => page('Pause', [
    bouton('Reprendre', fermer), bouton('Options', () => options(ici)), bouton('Copie de secours', () => copie(outils, ici)), bouton('Revoir l’introduction', () => { fermer(); outils.introduction(); }),
    bouton('Quitter vers le titre', () => { outils.sauver(); location.reload(); }), el('p', `${tr('Temps de jeu')} : ${heures(p.temps)}`, 'message'),
  ], fermer);
  ici();
}
// L'écran titre : une image presque immobile, elle au loin. Aucun son tant que le joueur n'a rien touché.
const FILM_TITRE = { doux: true, duree: 1e9, chocs: [], voix: [], lumiere: (n, t) => .82 + .18 * Math.sin(t * .5), plans: [[-10, 'TITRE', 1.14, 1.14, 176, 108, 176, 108], [1e9, null]],
  images: { TITRE: { brume: .6, base: 124, c: [
    { n: 'fond', y: 0, i: 's06', prof: [.9, .5] }, { n: 'creature', y: 225, i: 's06', s: 450, l: 8, prof: [.95, .8] }, { n: 'pont', y: 675, i: 's06', prof: [1, 1] }] } } };
export function titre(img, outils) {
  const vue = $('titre'), c = $('titre-image').getContext('2d'), liste = $('titre-menu'), debut = performance.now(); let vivant = true;
  document.body.dataset.vue = 'titre'; vue.hidden = false;
  const cadrer = () => { c.canvas.width = 1200; c.canvas.height = Math.round(1200 * innerHeight / innerWidth); };
  cadrer(); addEventListener('resize', cadrer);
  const boucle = () => {
    if (!vivant) return;
    if (!document.hidden) dessinerTitre(c, img, (performance.now() - debut) / 1000);
    setTimeout(() => requestAnimationFrame(boucle), 40);   // presque immobile : 20 images par seconde suffisent
  };
  boucle();
  return new Promise((ok) => {
    const partir = (choix) => { vivant = false; removeEventListener('resize', cadrer); fermer(); vue.hidden = true; ok(choix); };
    const accueil = () => {
      fermer();
      const lignes = [];
      if (outils.lire()) lignes.push(bouton('Continuer', () => partir('continuer')));
      lignes.push(bouton('Nouvelle partie', (b) => { if (!outils.lire() || b.dataset.sur) return partir('nouvelle'); b.dataset.sur = '1'; b.textContent = tr('Effacer la partie et recommencer ?'); }));
      lignes.push(bouton('Options', () => options(accueil)), bouton('Copie de secours', () => copie(outils, accueil)), bouton('Crédits', () => credits(accueil)));
      liste.replaceChildren(...lignes); liste.firstChild.focus();
    };
    vue.onkeydown = (e) => naviguer(e, liste);
    accueil();
  });
}
export function dessinerTitre(c, img, t) {
  dessiner(c, img, reglages.calme ? 1 : t, reglages.calme, FILM_TITRE);
}
// Le générique. Si la dernière phrase a été comprise, « It » devient « She ». Le jeu ne le commente pas.
export function generique(p) {
  const g = $('generique'), elle = p.d.phrase === 'juste' || p.d.fin === 'sans', nom = $('generique-titre');
  nom.replaceChildren('What ', el('span', elle ? 'She' : 'It', 'it'), ' Meant to Say');
  $('generique-corps').replaceChildren(...CREDITS.map(([a, b]) => { const q = el('p', '', 'credit'); q.append(el('span', tr(a)), document.createTextNode(tr(b))); return q; }), el('p', `${tr('Temps de jeu')} : ${heures(p.temps)}`, 'credit'));
  g.showModal(); $('generique-fin').focus();
  return new Promise((ok) => { $('generique-fin').onclick = () => { g.close(); ok(); }; g.oncancel = (e) => e.preventDefault(); });
}
