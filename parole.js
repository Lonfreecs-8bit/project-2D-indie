// Tout ce qui se lit et se choisit : répliques, choix, papiers, traductions. Chaque fonction rend une promesse, tenue quand le joueur a fini.
import { NOMS } from './donnees/index.js';
import { PAPIERS } from './donnees/papiers.js';
import { DECHIFFREMENTS, DERNIERE } from './donnees/dechiffrements.js';
import { action, naviguer } from './commandes.js';
import { barrer, jugerPhrase, phraseJuste } from './recit.js';
import { mots } from './pont.js';
import { effet } from './son.js';
import { tr } from './textes.js';

const $ = (id) => document.getElementById(id), bande = $('dire'), noir = $('noir');
const el = (nom, texte, classe) => Object.assign(document.createElement(nom), { textContent: texte ?? '', className: classe ?? '' });
const SENS = { na: 'moi', su: 'toi', sira: 'gens', shuru: 'entendre', keso: 'porter', shira: 'lumière' };   // mots déjà sus quand une traduction commence

// Attend une touche ou un doigt. Un court délai évite de passer deux répliques d'un coup.
let suite = null, depuis = 0;
const attendre = () => new Promise((ok) => { suite = ok; depuis = performance.now(); });
const avancer = () => { if (!suite || performance.now() - depuis < 160 || document.querySelector('dialog[open]')) return; const f = suite; suite = null; f(); };
addEventListener('keydown', (e) => { if (suite && !e.repeat && ['agir', 'signal', 'right'].includes(action(e))) { e.preventDefault(); avancer(); } });
addEventListener('pointerup', (e) => { if (!e.target.closest('button, dialog')) avancer(); });

function montrer(...enfants) { delete bande.dataset.qui; bande.replaceChildren(...enfants); bande.hidden = false; }
export const effacer = () => { bande.hidden = true; bande.replaceChildren(); };
export async function dire([qui, texte, geste]) {
  const l = [];
  if (geste) l.push(el('p', tr(geste), 'geste'));
  if (qui !== 'note') l.push(el('p', tr(NOMS[qui]), 'qui'));
  l.push(el('p', tr(texte), qui === 'note' ? 'main' : 'texte'));
  montrer(...l); bande.dataset.qui = qui;   // celui qui parle bouge la main
  await attendre();
}
export async function lueur({ lueur: signes, geste }) {
  const l = [el('p', tr(geste), 'geste')];
  if (signes.length) { const s = el('p', '', 'signes'); s.append(mots(signes, '#ffb84a')); s.setAttribute('aria-label', signes.join(' ')); l.unshift(s); }
  montrer(...l);
  await attendre();
}
export function choisir({ question, options }) {
  return new Promise((ok) => {
    const liste = el('div', '', 'choix');
    for (const o of options) {
      const b = el('button', tr(o.texte));
      b.addEventListener('click', () => { if (performance.now() - ne < 250) return; bande.removeEventListener('keydown', fleches); effet('page'); effacer(); ok(o.v); });
      liste.append(b);
    }
    const ne = performance.now(), fleches = (e) => naviguer(e, liste);
    bande.addEventListener('keydown', fleches);
    montrer(...(question ? [el('p', tr(question), 'geste')] : []), liste);
    liste.firstChild.focus();
  });
}
// Ouvre un dialogue et attend qu'il se ferme.
const fermeture = (d) => new Promise((ok) => d.addEventListener('close', () => { document.activeElement?.blur(); ok(d.returnValue); }, { once: true }));
export async function lire(id) {
  const p = PAPIERS[id], d = $('papier'), corps = $('papier-corps');
  corps.className = p.main ? 'manuscrit' : ''; corps.replaceChildren(el('h2', tr(p.titre)));
  if (p.signes) {
    const t = el('div', '', 'lexique');
    for (const [m, s] of p.signes) { const l = el('p'); l.append(mots([m], '#12181f'), el('span', tr(s))); if (id === 'lexique' && m === 'keso') l.classList.add('gomme'); t.append(l); }
    if (p.cache) { corps.append(el('p', tr(p.lignes[0])), t); t.firstChild.append(el('b', tr(p.tampon), 'tampon')); p.lignes.slice(1).forEach((l) => corps.append(el('p', tr(l)))); }
    else corps.append(t);
  }
  if (!p.cache) { p.lignes.forEach((l) => corps.append(el('p', tr(l)))); if (p.tampon) corps.append(el('b', tr(p.tampon), 'tampon')); }
  effacer(); effet('page'); d.showModal(); $('papier-fermer').focus();
  await fermeture(d);
}
$('papier-fermer').addEventListener('click', () => $('papier').close());

// Traduire une phrase : tous les mots inconnus d'un coup. Une erreur ne dit jamais où elle est ; un mot faux est barré après trois essais ou deux minutes.
export async function dechiffrer(id, appris) {
  const { phrase, inconnus, francais } = DECHIFFREMENTS[id], d = $('traduire'), choix = {}, barres = {}, boutons = [];
  const tete = $('traduire-phrase'), corps = $('traduire-mots'), avis = $('traduire-avis'), dire_ = $('traduire-dire'), melange = (l) => l.map((v, i) => [Math.sin(i * 91 + id.length * 7 + v.length), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const signe = (m) => { const f = el('span', '', m[0] === '!' ? 'signe ombre' : 'signe'); f.append(mots([m.replace('!', '')], '#12181f'), el('i')); return f; };
  const cases = phrase.map((m) => [m, signe(m)]);
  tete.replaceChildren(...cases.map(([, f]) => f)); corps.replaceChildren(); avis.textContent = tr('Tout doit être juste en même temps.');
  const relire = () => {
    for (const [m, f] of cases) f.lastChild.textContent = m in inconnus ? tr(choix[m] ?? '?') : tr(appris[m] ?? SENS[m] ?? '…');
    for (const [m, s, b] of boutons) { b.setAttribute('aria-pressed', choix[m] === s); b.disabled = !!barres[m]?.includes(s); }
    dire_.disabled = Object.keys(inconnus).some((m) => !choix[m]);
  };
  for (const [m, i] of Object.entries(inconnus)) {
    const bloc = el('section'), liste = el('div', '', 'etiquettes'); bloc.append(signe(m), el('p', tr(i.note), 'main'), liste);
    bloc.firstChild.lastChild.remove();
    for (const s of melange([i.juste, ...i.faux])) { const b = el('button', tr(s)); b.addEventListener('click', () => { choix[m] = choix[m] === s ? undefined : s; relire(); if (!dire_.disabled) dire_.scrollIntoView({ block: 'nearest' }); }); liste.append(b); boutons.push([m, s, b]); }
    corps.append(bloc);
  }
  let essais = 0;
  const aider = () => { const x = barrer(id, barres); if (!x) return; (barres[x[0]] ??= []).push(x[1]); if (choix[x[0]] === x[1]) choix[x[0]] = undefined; relire(); };
  const minuterie = setInterval(() => { if (!document.hidden) aider(); }, 120000);
  dire_.textContent = tr('Écrire');
  dire_.onclick = () => {
    if (dire_.dataset.fini) return d.close('fini');
    if (phraseJuste(id, choix)) {
      avis.textContent = `« ${tr(francais)} »`; avis.className = 'main trouve'; dire_.dataset.fini = '1'; dire_.textContent = tr('Continuer');
      for (const [, , b] of boutons) b.disabled = true; effet('page');
    } else { essais++; avis.textContent = tr(essais % 2 ? 'Ça ne tient pas ensemble.' : 'Il y a au moins une erreur.'); effet('refus'); if (essais % 3 === 0) aider(); }
  };
  delete dire_.dataset.fini; avis.className = 'main'; relire(); effacer(); d.showModal(); boutons[0][2].focus();
  do await fermeture(d); while (!dire_.dataset.fini && (d.showModal(), true));   // Échap ne fait pas sauter l'énigme
  clearInterval(minuterie);
}
$('traduire').addEventListener('keydown', (e) => naviguer(e, $('traduire')));
$('traduire').addEventListener('cancel', (e) => e.preventDefault());

// La dernière phrase, sans carnet : trois mots, de mémoire. Rend 'juste' ou 'fausse', et c'est définitif.
export async function phraseFinale() {
  const choisis = [];
  for (const options of DERNIERE.mots) choisis.push(await choisir({ question: `« ${choisis.map(tr).join(' ')}${choisis.length ? ' ' : ''}… »`, options: options.map((v) => ({ v, texte: v })) }));
  await dire(['maud', `${choisis.map(tr).join(' ')}.`]);
  return jugerPhrase(choisis);
}
export async function carton(texte) {
  effacer(); noir.textContent = tr(texte ?? ''); noir.classList.add('la');
  await new Promise((ok) => { setTimeout(ok, 350); });
  if (texte) { const passe = attendre(); await Promise.race([passe, new Promise((ok) => { setTimeout(ok, 2200); })]); suite = null; }
}
export const lever = () => noir.classList.remove('la');
