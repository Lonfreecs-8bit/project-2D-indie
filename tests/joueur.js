// Un joueur simulé, sans navigateur : il parcourt le récit avec les vraies règles. C'est une simulation, pas un vrai test.
import { SCENES } from '../donnees/index.js';
import { PAPIERS } from '../donnees/papiers.js';
import { derouler, nouvelle, objets, script } from '../recit.js';

const mots = (t) => (t ?? '').split(/\s+/).filter(Boolean).length;
// choisir(id, options) rend la valeur choisie. relancer(p) simule une fermeture : il rend la partie rouverte.
export function jouer(choisir, { p = nouvelle(), relancer, phrase = 'juste', tout = true } = {}) {
  const vues = [], lus = { mots: 0, repliques: 0, marche: 0, cines: [], dechiffrements: 0 };
  let garde = 0;
  scene: while (true) {
    const s = SCENES[p.scene]; vues.push(p.scene);
    const faits = new Set(); let x = p.x ?? s.entree ?? 0;
    const lancer = (etapes) => {
      const g = derouler(etapes, p); let r = g.next();
      while (!r.done) {
        if (++garde > 20000) throw new Error(`Boucle dans ${p.scene}`);
        const e = r.value; let v;
        if (e.dire) { lus.repliques++; lus.mots += mots(e.dire[1]) + mots(e.dire[2]); }
        if (e.choix) { v = choisir(e.choix, e.options.map((o) => o.v), p); lus.mots += e.options.reduce((n, o) => n + mots(o.texte), 0); }
        if (e.lire) lus.mots += PAPIERS[e.lire].lignes.reduce((n, l) => n + mots(l), 0);
        if (e.cine) lus.cines.push(e.cine);
        if (e.dechiffrer) lus.dechiffrements++;
        if (e.phraseFinale) v = phrase;
        if (e.generique) return 'fin';
        if (relancer && relancer.quand()) { p = relancer.ouvrir(p); return 'relance'; }
        r = g.next(v);
      }
      return r.value ? 'va' : 'reste';
    };
    let etat = s.debut ? lancer(s.debut) : 'reste';
    while (etat === 'reste') {
      const o = objets(p.scene, p.d).filter((q) => !faits.has(q.id + (q.id === 'tiroirs' && !p.d.trouve412 ? faits.size : ''))).sort((a, b) => !!a.va - !!b.va)
        .find((q) => tout || q.va || JSON.stringify(q.fais).includes('"pose"') || JSON.stringify(q.fais).includes('"va"') || JSON.stringify(q.fais).includes('"generique"'));
      if (!o) throw new Error(`Bloqué dans ${p.scene}, drapeaux ${JSON.stringify(p.d)}`);
      if (o.id === 'tiroirs' && !p.d.trouve412) { if (++garde > 5000) throw new Error('Tiroir jamais trouvé'); } else faits.add(o.id);
      lus.marche += Math.abs(o.x - x); x = o.x;
      etat = lancer(script(o));
    }
    if (etat === 'fin') return { p, vues, lus };
    if (etat === 'relance') continue scene;
  }
}
export const CHEMINS = {
  bac: { pv: 'doute', piece: 'copie', basile: 'juste', loisel: 'accuse', voix: 'traduit' },
  prend: { pv: 'aveu', piece: 'laissee', basile: 'mensonge', excuse: 'non', m1: 'garde', m2: 'garde', m3: 'adouci', loisel: 'tait', voix: 'traduit' },
  conforme: { pv: 'tu', piece: 'prise', basile: 'mensonge', excuse: 'oui', m4: 'adouci', loisel: 'seul', voix: 'tait' },
  sans: { pv: 'aveu', piece: 'laissee', basile: 'juste', loisel: 'seul', voix: 'tait' },
};
let tour = 0;
export const suivre = (chemin) => (id, options) => (id === 'tiroir' || id === 'liasse' ? options[tour++ % options.length] : chemin[id] ?? (options.includes('juste') ? 'juste' : options[0]));
