// Les textes sont écrits en français dans les données et passent par tr() à l'affichage. Une langue = un fichier { "phrase française": "traduction" }.
// tools/textes.mjs fabrique la liste à traduire. Une phrase sans traduction reste en français.
import { reglages } from './commandes.js';
let table = {};
export const tr = (s) => table[s] || s;
export const LANGUES = { fr: 'Français' };   // ajouter ici « en » quand textes/en.json existe
export async function chargerLangue() {
  table = {};
  if (reglages.langue === 'fr' || !LANGUES[reglages.langue]) return;
  try { table = await (await fetch(`./textes/${reglages.langue}.json`)).json(); } catch (err) { console.error('Langue introuvable', err); }
}
