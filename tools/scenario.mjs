// Écrit docs/scenario/ à partir des données du jeu : une seule source, jamais deux versions. node tools/scenario.mjs
import { writeFileSync } from 'node:fs';
import { PARTIES, NOMS } from '../donnees/index.js';
import { PAPIERS } from '../donnees/papiers.js';
import { DECHIFFREMENTS } from '../donnees/dechiffrements.js';
import { CINEMATIQUES } from '../donnees/cinematiques.js';
import { surLeQuai } from '../recit.js';
import { jouer, suivre, CHEMINS } from '../tests/joueur.js';

const D = new URL('../docs/scenario/', import.meta.url), ecrire = (n, t) => writeFileSync(new URL(n, D), t);
const TETE = '<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->\n';
const cond = (si) => Object.entries(si).map(([k, v]) => (v === true ? `\`${k}\`` : v === false ? `pas \`${k}\`` : `\`${k}\` = ${[v].flat().join(' ou ')}`)).join(' et ');
function etape(e, r = '') {
  const suite = (l) => (l ?? []).map((x) => etape(x, `${r}  `)).join('');
  if (Array.isArray(e)) return `${r}- ${e[0] === 'note' ? '*Maud écrit :*' : `**${NOMS[e[0]]} :**`} ${e[1]}${e[2] ? ` *(${e[2]})*` : ''}\n`;
  if (e.pose) return `${r}- Drapeau posé : ${Object.keys(e.pose).map((k) => `\`${k}\``).join(', ')}\n`;
  if (e.si) return `${r}- Si ${cond(e.si)} :\n${suite(e.puis) || `${r}  - rien\n`}${e.sinon ? `${r}- Sinon :\n${suite(e.sinon)}` : ''}`;
  if (e.choix) return `${r}- **Choix${e.libre ? ' (libre, on peut recommencer)' : ` \`${e.choix}\``}**${e.question ? ` : ${e.question}` : ''}\n${e.options.map((o) => `${r}  - ▸ ${o.texte}${e.libre ? '' : ` (\`${o.v}\`)`}\n${(o.puis ?? []).map((x) => etape(x, `${r}    `)).join('')}`).join('')}`;
  if (e.lire) { const p = PAPIERS[e.lire]; return `${r}- À lire, « ${p.titre} » : ${p.lignes.join(' ')}${p.signes ? ` Signes : ${p.signes.map(([m, s]) => `${m}${s ? ` = ${s}` : ' (sens caché)'}`).join(', ')}.` : ''}${p.tampon ? ` Tampon : ${p.tampon}.` : ''}\n`; }
  if (e.cine) return `${r}- Cinématique ${e.cine} : ${CINEMATIQUES[e.cine].titre}\n`;
  if (e.lueur) return `${r}- Elle dit${e.lueur.length ? ` *${e.lueur.join(' ')}*` : ', sans un mot'} : ${e.geste}\n`;
  if (e.audience) return `${r}- Audience \`${e.audience}\` (énigmes du prototype, dans \`pont.js\`)\n`;
  if (e.dechiffrer) { const d = DECHIFFREMENTS[e.dechiffrer]; return `${r}- Énigme : traduire « ${d.francais} »\n${Object.entries(d.inconnus).map(([m, i]) => `${r}  - *${m}* : ${i.note} Réponse : ${i.juste}. Fausses pistes : ${i.faux.join(', ')}.\n`).join('')}`; }
  if (e.phraseFinale) return `${r}- **Dernière phrase**, sans carnet : *Na sumu ko kesonpu*. Juste : « Je vous porterai. »\n`;
  if (e.noir) return `${r}- Noir : « ${e.noir} »\n`;
  if (e.fin) return `${r}- Le jeu calcule la fin.\n`;
  if (e.va) return `${r}- Sauvegarde, puis scène \`${e.va}\`.\n`;
  return `${r}- Générique. Le titre change si la phrase a été bien traduite.\n`;
}
const plat = (l) => (l ?? []).flatMap((e) => [e, ...(Array.isArray(e) ? [] : [...plat(e.puis), ...plat(e.sinon), ...(e.options ?? []).flatMap((o) => plat(o.puis))])]);
let total = [0, 0]; const lignes = [], noms = { Prologue: 'prologue', Épilogue: 'epilogue' };
for (const [partie, scenes] of Object.entries(PARTIES)) {
  let t = `${TETE}# ${partie}\n\n`; const m = [0, 0];
  for (const [id, s] of Object.entries(scenes)) {
    m[0] += s.minutes[0]; m[1] += s.minutes[1];
    const tout = [...plat(s.debut), ...(s.objets ?? []).flatMap((o) => plat(o.fais))];
    const poses = new Set(tout.flatMap((e) => (e.pose ? Object.keys(e.pose) : e.choix && !e.libre ? [e.choix] : e.fin ? ['fin'] : []))), lus = new Set([...tout.flatMap((e) => Object.keys(e.si ?? {})), ...(s.objets ?? []).flatMap((o) => Object.keys(o.si ?? {})), ...Object.keys(s.veille?.durcir ?? {})]);
    t += `## ${s.titre} (\`${id}\`)\n\n**Lieu :** ${s.lieu}${s.variante ? `, ${s.variante}` : ''}. **But :** ${s.but}. **Durée visée :** ${s.minutes.join(' à ')} min. **Sauvegarde :** à l’entrée et à chaque drapeau.\n\n`;
    if (s.indices) t += `**Indices :** ${s.indices.join(' ; ')}.\n\n`;
    if (s.note) t += `**Note :** ${s.note}\n\n`;
    if (s.veille) t += `**Se cacher :** ${s.veille.qui === 'suzanne' ? 'Suzanne' : 'le veilleur'} fait sa ronde. Une averse couvre les pas. Se faire prendre ramène à l’entrée, rien n’est perdu.\n${(s.veille.pris).map((e) => etape(e)).join('')}\n`;
    if (poses.size || lus.size) t += `**Drapeaux posés :** ${[...poses].join(', ') || 'aucun'}. **Lus :** ${[...lus].join(', ') || 'aucun'}.\n\n`;
    if (s.debut) t += `${s.debut.map((e) => etape(e)).join('')}\n`;
    for (const o of s.objets ?? []) t += `### ${o.nom}\n${o.si ? `Visible si ${cond(o.si)}.\n` : ''}\n${o.va ? `- Sauvegarde, puis scène \`${o.va}\`.\n` : o.fais.map((e) => etape(e)).join('')}\n`;
  }
  const f = `${noms[partie] ?? partie.toLowerCase().replace(' ', '-')}.md`;
  ecrire(f, t); total = total.map((n, i) => n + m[i]); lignes.push(`| [${partie}](${f}) | ${Object.keys(scenes).length} | ${m[0]} à ${m[1]} |`);
}
// Plancher mesuré par simulation : lecture à 200 mots par minute, marche à 30 cellules par seconde, énigmes à 40 s chacune.
const { lus } = jouer(suivre(CHEMINS.bac)), cine = lus.cines.reduce((n, id) => n + CINEMATIQUES[id].plans.at(-1).fin_s, 0);
const plancher = Math.round(lus.mots / 200 + lus.marche / 30 / 60 + cine / 60 + lus.dechiffrements * 40 / 60 + 97 / 60);
ecrire('README.md', `${TETE}# Le scénario

| Partie | Scènes | Minutes visées |
|---|---|---|
${lignes.join('\n')}
| **Total** | | **${total[0]} à ${total[1]}** |

**Attention : ces minutes sont celles que vise le lore, pas des mesures.** Un calcul sans hésitation (200 mots par minute, 40 secondes par traduction) donne un plancher d’environ **${plancher} minutes** : ${lus.mots} mots lus, ${lus.repliques} répliques, ${Math.round(cine / 60)} min de cinématiques, ${lus.dechiffrements} traductions, sans compter les audiences du prototype (environ 10 min avec de vrais joueurs) ni les infiltrations. L’écart avec les 3 heures visées est grand : le contenu écrit ne les remplit probablement pas. Le point est dans [a-trancher](../a-trancher.md). Seul un vrai test donnera la durée réelle.

Autres documents : [choix et conséquences](choix.md), [story-board](story-board.md), [inventaire](inventaire.md), [homalo](homalo.md), [marque du titre](marque-du-titre.md).
`);
ecrire('story-board.md', `${TETE}# Story-board des 14 cinématiques

Chaque plan suit le format de l’annexe D, dans \`donnees/cinematiques.js\`, et le jeu lit ce même fichier. Tous les décors sont \`provisoire\`. Une couche « S10.maud » reprend l’opening.

${Object.entries(CINEMATIQUES).map(([id, f]) => `## ${id}. ${f.titre} (${f.plans.at(-1).fin_s} s)\n\n${f.plans.map((p) => `**${p.id}**, de ${p.debut_s} à ${p.fin_s} s. ${p.moment} *${p.emotion}.*\n\n\`\`\`text\n┌${'─'.repeat(46)}┐\n${p.couches.map((q) => `│ ${`${q.z.toFixed(2)} ${q.nom}`.padEnd(44)} │`).join('\n')}\n└${'─'.repeat(46)}┘ ${p.camera.mouvement}, zoom ${p.camera.zoom.join(' à ')}\n\`\`\`\n\nSon : ${[p.son.musique, p.son.effet].filter(Boolean).join(' ; ') || 'silence'}.\n`).join('\n')}`).join('\n')}`);
// Tableau des choix : qui le pose, qui le relit.
const CALCUL = { m1: 'présence de Suzanne', m2: 'présence de Suzanne', m3: 'présence d’Hélène', m4: 'présence de Paul', m5: 'présence de Basile comme témoin', m6: 'présence de Pons', m7: 'présence des enfants', m8: 'fin cachée', piece: 'preuve devant la foule', loisel: 'preuve devant la foule', voix: 'calcul de la fin' };
const lecteurs = {}; const tousChoix = [];
for (const s of Object.entries(PARTIES).flatMap(([p, q]) => Object.entries(q).map(([id, x]) => [p, id, x]))) {
  const [, id, x] = s, tout = [...plat(x.debut), ...(x.objets ?? []).flatMap((o) => plat(o.fais))];
  for (const e of tout) { if (e.si) for (const k of Object.keys(e.si)) (lecteurs[k] ??= new Set()).add(id); if (e.choix && !e.libre) tousChoix.push([s[0], id, e]); }
  for (const k of [...(x.objets ?? []).flatMap((o) => Object.keys(o.si ?? {})), ...Object.keys(x.veille?.durcir ?? {})]) (lecteurs[k] ??= new Set()).add(id);
}
const combos = [['Tout juste', {}], ['Tout adouci', 'adouci'], ['Tout gardé', 'garde']].map(([n, v]) => [n, surLeQuai(Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((i) => [`m${i}`, typeof v === 'string' ? v : 'juste'])))]);
ecrire('choix.md', `${TETE}# Choix et conséquences

Un test vérifie que chaque drapeau posé est lu plus tard.

| Soir | Choix | Réponses | Relu dans |
|---|---|---|---|
${tousChoix.map(([p, , e]) => `| ${p} | \`${e.choix}\`${e.question ? ` ${e.question}` : ''} | ${e.options.map((o) => o.texte).join(' / ')} | ${[...(lecteurs[e.choix] ?? []), CALCUL[e.choix]].filter(Boolean).join(', ')} |`).join('\n')}

## Qui vient sur le quai

| Messages | Présents |
|---|---|
${combos.map(([n, q]) => `| ${n} | ${q.length} : ${q.join(', ') || 'personne'} |`).join('\n')}

Paul ne vient que si le message est adouci. Hélène et les enfants ne viennent que si on dit juste. Il n’y a donc pas de réponse parfaite.

## Les quatre fins

| Fin | Condition |
|---|---|
| Le bac | Phrase juste, avec cinq destinataires ou une preuve |
| Celle qui prend | Phrase juste, sans l’un ni l’autre |
| Procès-verbal conforme | Phrase fausse, ou silence |
| Sans interprète | Les huit messages justes, puis le silence |

**Preuve :** la pièce 412 prise, si Maud la montre en accusant Loisel ; ou laissée, si Maud parle seule à Loisel, qui avoue ; ou copiée, si elle l’accuse devant au moins trois destinataires.
`);
console.log(total, 'plancher', plancher, lus.mots, 'mots');
