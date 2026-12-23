// Trois couches réglables : musique, ambiance (pluie), effets. Le navigateur n'autorise le son qu'après un geste.
import { reglages } from './commandes.js';
let ctx, bus = {}, muet = false, pluieGain, pluieFiltre, enCours = null, voulue = null, ambiance = { force: .5, dedans: false };
const tampons = {};
const regler = () => (muet || document.hidden ? ctx?.suspend() : ctx?.resume())?.catch(console.error);
export const contexte = () => ctx;
export const estMuet = () => muet;
export function couper() { muet = !muet; regler(); return muet; }
document.addEventListener('visibilitychange', regler);

async function lire(nom) {
  const res = await fetch(`./assets/${nom}.mp3`);
  if (!res.ok) throw new Error(`Son introuvable : ${nom}.mp3`);
  return ctx.decodeAudioData(await res.arrayBuffer());
}
const charger = (nom) => (tampons[nom] ??= lire(nom));
export async function demarrer() {               // à chaque geste ; ne fait quelque chose que la première fois
  if (ctx) { if (ctx.state !== 'running') regler(); return; }
  ctx = new AudioContext();
  for (const k of ['musique', 'ambiance', 'effets']) { bus[k] = new GainNode(ctx, { gain: reglages[k] }); bus[k].connect(ctx.destination); }
  regler();
  if (voulue) musique(voulue);
  try {
    pluieGain = new GainNode(ctx, { gain: 0 }); pluieFiltre = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 18000 });
    const boucle = new AudioBufferSourceNode(ctx, { buffer: await charger('pluie'), loop: true, loopStart: .2, loopEnd: 24.2 });
    boucle.connect(pluieFiltre).connect(pluieGain).connect(bus.ambiance); boucle.start(0, .2);
    pluie(ambiance.force, ambiance.dedans);
  } catch (err) { console.error(err); }
}
export function volumes() { for (const k of Object.keys(bus)) bus[k].gain.setTargetAtTime(reglages[k], ctx.currentTime, .05); }
export function pluie(force, dedans = false) {   // dedans : la pluie passe derrière un mur
  ambiance = { force, dedans };
  if (!pluieGain) return;
  pluieGain.gain.setTargetAtTime(force, ctx.currentTime, .5); pluieFiltre.frequency.setTargetAtTime(dedans ? 700 : 18000, ctx.currentTime, .3);
}
export async function musique(nom) {             // fondu de 2,5 s ; null : silence
  voulue = nom;
  if (!ctx || enCours?.nom === nom) return;
  const avant = enCours; enCours = { nom };
  if (avant?.gain) { avant.gain.gain.setTargetAtTime(0, ctx.currentTime, .8); avant.source.stop(ctx.currentTime + 5); }
  if (!nom) return;
  try {
    const moi = enCours, buffer = await charger(`musique/${nom}`);
    if (enCours !== moi) return;
    // seule la musique en cours reste décodée : elles pèsent lourd en mémoire
    for (const k of Object.keys(tampons)) if (k.startsWith('musique/') && k !== `musique/${nom}`) delete tampons[k];
    moi.gain = new GainNode(ctx, { gain: 0 }); moi.source = new AudioBufferSourceNode(ctx, { buffer, loop: true, loopStart: .05, loopEnd: buffer.duration - .1 });
    moi.source.connect(moi.gain).connect(bus.musique); moi.source.start(0, .05);
    moi.gain.gain.setTargetAtTime(1, ctx.currentTime, 1);
  } catch (err) { console.error(err); }
}
// Effets fabriqués sans fichier : un bruit bref, filtré.
const EFFETS = { parapluie: [.12, 900, .8, 4], pas: [.05, 420, .16, 3], tampon: [.18, 260, 1, 5], page: [.16, 3200, .12, 1.5], porte: [.3, 180, .7, 2.5], refus: [.09, 300, .4, 3] };
export function effet(nom) {
  if (!ctx || ctx.state !== 'running') return;
  const [duree, frequence, gain, chute] = EFFETS[nom], n = Math.floor(ctx.sampleRate * duree), buffer = new AudioBuffer({ length: n, sampleRate: ctx.sampleRate }), d = buffer.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** chute;
  const source = new AudioBufferSourceNode(ctx, { buffer });
  source.connect(new BiquadFilterNode(ctx, { type: 'lowpass', frequency: frequence })).connect(new GainNode(ctx, { gain })).connect(bus.effets);
  source.start();
}
