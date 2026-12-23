// L'orchestre : écran titre, partie, scènes. Chaque étape rendue par recit.js est montrée ici, puis la partie est enregistrée.
import { SCENES } from './donnees/index.js';
import { CINEMATIQUES } from './donnees/cinematiques.js';
import { derouler, nouvelle, ouvrir, script } from './recit.js';
import { charger, effacer, exporter, importer, sauver } from './sauvegarde.js';
import { action, lireManette, reglages } from './commandes.js';
import { battement, peindre, planches } from './decors.js';
import { filmDe, jouer } from './opening.js';
import * as pont from './pont.js';
import * as monde from './monde.js';
import * as parole from './parole.js';
import * as menus from './menus.js';
import * as son from './son.js';
import { chargerLangue, tr } from './textes.js';

const $ = (id) => document.getElementById(id);
const store = (() => { try { return localStorage; } catch { return null; } })();   // navigation privée stricte : on joue sans sauvegarde
let p = null, enregistre = '', cles = 0;

function enregistrer() {
  if (!p || !store) return;
  p.pont = pont.etat();
  if (!SCENES[p.scene].debut && document.body.dataset.vue === 'monde') p.x = monde.position();
  const { temps, x, ...fond } = p, texte = JSON.stringify(fond);
  if (texte === enregistre && ++cles % 10) return;   // la position et le temps seuls : toutes les dix secondes
  try { sauver(store, p); enregistre = texte; $('panne').hidden = true; } catch (err) { console.error('Sauvegarde impossible', err); $('panne').hidden = false; }
}
const outils = {
  lire: () => (store ? charger(store) : null),
  sauver: () => { cles = 9; enregistrer(); },
  exporter: () => exporter(p ? { ...p, pont: pont.etat() } : ouvrir(charger(store))),
  importer: (texte) => { const q = importer(texte); if (!q || !store) return false; p = null; sauver(store, q); return true; },
  introduction: () => introduire(false),
};

// Ambiance de chaque lieu : [musique, force de la pluie]. Le pont des audiences reste sans musique : on y écoute.
const AMBIANCE = { pont: [null, .5], pontLarge: ['voix', .45], pontNuit: ['nuit', .5], pontCrue: ['crue', .9], travee: ['voix', .35], quaiFoule: ['crue', .8], registre: ['nuit', .5], guichets: ['nuit', .4], loge: [null, .6], chambre: ['nuit', .45], epilogue: ['fin', 0] };
function ambiance(scene) {
  const [m, f] = AMBIANCE[scene.lieu] ?? ['ville', .45];
  son.musique(scene.partie === 'Épilogue' ? 'fin' : m); son.pluie(scene.partie === 'Épilogue' ? 0 : f, !['pont', 'pontLarge', 'pontNuit', 'pontCrue', 'travee', 'quai', 'quaiFoule', 'place', 'memorial', 'rue', 'epilogue'].includes(scene.lieu));
}
async function introduire(invite) {
  son.musique(null); son.pluie(0);
  try { await jouer($('opening'), () => { son.demarrer(); return son.contexte(); }, invite); } catch (err) { console.error(err); }   // sans lui, le jeu démarre quand même
  if (p) ambiance(SCENES[p.scene]);
}
async function cinematique(id) {
  const f = CINEMATIQUES[id]; parole.effacer(); son.musique(f.musique);
  try {
    const film = filmDe(f, battement), img = { ...pont.img }, peintes = {};
    for (const q of Object.values(film.images)) for (const k of q.c) if (k.i === k.n) peintes[k.n] ??= peindre(k.n, img);
    await jouer($('opening'), () => null, false, film, peintes);
  } catch (err) { console.error(err); }
  ambiance(SCENES[p.scene]);
}

// Montre une étape et rend la réponse du joueur.
async function montrer(e) {
  if (e.dire) return parole.dire(e.dire);
  if (e.lueur) return parole.lueur(e);
  if (e.choix) return parole.choisir(e);
  if (e.lire) return parole.lire(e.lire);
  if (e.cine) return cinematique(e.cine);
  if (e.audience) { parole.effacer(); return pont.audience(e.audience); }
  if (e.dechiffrer) return parole.dechiffrer(e.dechiffrer, p.mots);
  if (e.phraseFinale) return parole.phraseFinale();
  if (e.noir) return parole.carton(e.noir);
  if (e.generique) { await parole.carton(); await menus.generique(p); effacer(store ?? { removeItem() {} }); p = null; location.reload(); return new Promise(() => {}); }
}
async function lancer(etapes) {                    // rend vrai si la scène change
  const g = derouler(etapes, p); let r = g.next();
  while (!r.done) { enregistrer(); const v = await montrer(r.value); if (Object.keys(p.mots).length) pont.apprendre(p.mots); r = g.next(v); }
  enregistrer(); parole.effacer();
  return r.value;
}
async function partie() {
  while (true) {
    const id = p.scene, scene = SCENES[id];
    await parole.carton(); ambiance(scene);
    pont.verrouiller(true);
    if (scene.lieu === 'pont') { monde.quitter(); pont.afficher(); } else { pont.quitter(); await monde.entrer(id, p); }
    parole.lever(); enregistrer();
    let part = scene.debut ? await lancer(scene.debut) : false;
    while (!part) {
      const r = await monde.explorer();
      if (r.pris) { for (const l of r.pris) await parole.dire(l); parole.effacer(); await parole.carton(); monde.recommencerRonde(); parole.lever(); continue; }
      part = await lancer(script(r.objet));
    }
  }
}

$('pause').addEventListener('click', () => p && menus.pause(p, outils));
$('son').addEventListener('click', () => { couperSon(); $('son').blur(); });   // sinon Espace recouperait le son
const couperSon = () => $('son').setAttribute('aria-pressed', son.couper());
addEventListener('keydown', (e) => {
  if (e.repeat || !p) return;
  const a = action(e);
  if (a === 'son') couperSon();
  if (a === 'pause' && !document.querySelector('dialog[open]')) { e.preventDefault(); menus.pause(p, outils); }
});
for (const type of ['keydown', 'pointerup']) addEventListener(type, () => son.demarrer());
addEventListener('pagehide', outils.sauver);
document.addEventListener('visibilitychange', () => { if (document.hidden && p) outils.sauver(); });
setInterval(() => { if (!p || document.hidden || $('menu').open) return; const n = SCENES[p.scene].partie; p.temps[n] = (p.temps[n] ?? 0) + 1; enregistrer(); }, 1000);
(function manette() { lireManette(); requestAnimationFrame(manette); })();
// Le carnet existe une fois le lexique reçu, et jusqu'à ce que l'eau le prenne.
pont.quandChange(enregistrer);
pont.quandCarnet(() => !p || !p.d.C02 || !!p.d.carnetPerdu);

// avant la partie : la suite de ce fichier ne rend la main qu'au générique
navigator.storage?.persist?.().catch(console.error);   // demande au navigateur de ne pas effacer la partie
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error);

try {
  menus.appliquer(); await chargerLangue(); await pont.preparer(); for (const q of ['loisel', 'suzanne', 'basile']) planches[q] = pont.img[`decors/p-${q}`]; await document.fonts?.load('16px VT323').catch(() => {});
  const noms = ['s06', 'lueurs', 'brume-0', 'brume-1'], fonds = {};
  await Promise.all(noms.map(async (n) => { const i = new Image(); i.src = `./assets/opening/${n}.png`; await i.decode(); fonds[n] = i; }));
  $('charge').hidden = true;
  const choix = await menus.titre(fonds, outils);
  if (choix === 'nouvelle') { if (store) effacer(store); await introduire(false); }
  p = choix === 'nouvelle' ? nouvelle() : ouvrir(outils.lire());
  pont.restaurer(p.pont, p.mots);
  document.body.classList.add('jeu');
  window.etat = () => ({ partie: p, ...pont.vue(), ...monde.vue() });   // lu par le robot, jamais par le jeu
  await partie();
} catch (err) {
  console.error(err);
  $('error').textContent = `${tr('Le jeu n’a pas pu se charger. Recharge la page.')} ${err.message}`; $('error').hidden = false;
}
