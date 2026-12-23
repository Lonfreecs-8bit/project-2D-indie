// Fait d'un docs/gemini/soir-N.md une page à boutons « Copier », lisible sur iPad, en un seul fichier.
// node tools/gemini.mjs soir-1
import { readFileSync, writeFileSync } from 'node:fs';
const nom = process.argv[2] ?? 'soir-1', dossier = new URL('../docs/gemini/', import.meta.url), lire = (f, e) => readFileSync(new URL(f, dossier), e);
const md = lire(`${nom}.md`, 'utf8'), html = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cite = (t) => t.match(/^>.*(?:\n>.*)*/m)[0].replace(/^> ?/gm, '');
const partie = (n) => md.split(/^## /m).find((p) => p.startsWith(`${n}.`));
const image = (f) => `data:image/png;base64,${lire(f).toString('base64')}`;
const bloc = (t) => `<button type="button" class="copier">Copier</button><pre tabindex="0">${html(t)}</pre>`;
const objets = [3, 4].flatMap((n) => partie(n).split(/^### /m).slice(1).map((p) => ({
  nom: p.split('\n')[0].replace(/^\d+\. /, ''), sert: p.match(/^Sert : (.*?)\. Fichier/m)?.[1] ?? 'personnage',
  fichier: p.match(/ramener\.py (\S+)/)[1], format: p.match(/ (\d+)x(\d+) --/).slice(1).reduce((l, h) => l / h) > 2 ? '21:9' : '16:9',
  texte: `${cite(p)}\n\n${p.match(/```json\n([\s\S]*?)\n```/)[1]}`,
})));
if (objets.length < 1 || objets.some((o) => !o.texte.includes('interdits'))) throw new Error('un objet est incomplet');
const fautes = [...partie(5).matchAll(/^- \*\*(.+?) :\*\* « (.+) »$/gm)], liste = [...partie(6).matchAll(/^- \[ \] (?!Je pose)(.+)$/gm)];
writeFileSync(new URL(`${nom}.html`, dossier), `<!DOCTYPE html>
<html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Images Gemini, ${nom.replace('-', ' ')}</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0 auto; max-width: 720px; padding: 24px 16px 80px; background: #0b0e12; color: #d8d0b6; font: 18px/1.5 system-ui, sans-serif; }
  h1 { font-size: 28px; line-height: 1.2; } h2 { margin: 48px 0 12px; font-size: 22px; } h3 { margin: 0; font-size: 21px; }
  p { margin: 8px 0; } section { margin: 0 0 20px; padding: 16px; background: #171e26; border-radius: 10px; }
  .info { color: #9fb3c1; } b { color: #fff; font-weight: 600; }
  pre { margin: 12px 0 0; padding: 12px; max-height: 190px; overflow: auto; background: #0b0e12; border-radius: 6px; color: #b0ac98; font: 14px/1.5 ui-monospace, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  .copier { width: 100%; min-height: 52px; margin-top: 12px; border: 0; border-radius: 8px; background: #c4ba9a; color: #0b0e12; font: 600 18px system-ui, sans-serif; }
  .copier.fait { background: #6b8596; } :focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
  img { display: block; width: 100%; margin: 12px 0; border-radius: 6px; } label { display: flex; gap: 12px; align-items: center; min-height: 44px; } input { flex: none; width: 24px; height: 24px; }
</style>
<h1>Images Gemini, ${nom.replace('-', ' ')}</h1>
<p>${objets.length} images. Une seule conversation Gemini pour toutes.</p>
<h2>D’abord, une seule fois</h2>
<section><h3>Les trois images à joindre</h3><p class="info">Appui long sur chaque image, puis « Enregistrer ».</p><img src="${image('reference-style.png')}" alt="Le style du jeu"><img src="${image('reference-maud.png')}" alt="Maud, planche de poses"><img src="${image('reference-decor.png')}" alt="La richesse de décor voulue"></section>
<section><h3>Le message de départ</h3><p class="info">Colle-le avec les trois images. Gemini répond « prêt ».</p>${bloc(cite(partie(2)))}</section>
<h2>Ensuite, une image à la fois</h2>
${objets.map((o, i) => `<section><h3>${i + 1}. ${html(o.nom)}</h3><p class="info">Sert : ${html(o.sert)}</p><p>Format <b>${o.format}</b>, nom du fichier <b>${o.fichier}</b></p>${bloc(o.texte)}</section>`).join('\n')}
<h2>Si l’image ne va pas</h2>
${fautes.map(([, f, t]) => `<section><h3>${html(f)}</h3>${bloc(t)}</section>`).join('\n')}
<h2>Avant de m’envoyer l’image</h2>
<section>${liste.map(([, t]) => `<label><input type="checkbox">${html(t)}</label>`).join('')}<p>Puis envoie-la-moi ici, dans la conversation.</p></section>
<script>
  for (const b of document.querySelectorAll('.copier')) b.onclick = async () => {
    const p = b.nextElementSibling; let ok = true;
    try { await navigator.clipboard.writeText(p.textContent); }
    catch { const s = getSelection(); s.selectAllChildren(p); ok = document.execCommand('copy'); if (ok) s.removeAllRanges(); }
    b.textContent = ok ? 'Copié' : 'Texte choisi : appuie sur Copier'; b.classList.toggle('fait', ok); setTimeout(() => { b.textContent = 'Copier'; b.classList.remove('fait'); }, 2500);
  };
</script></html>
`);
console.log(objets.map((o) => `${o.nom} ${o.format} ${o.fichier}`).join('\n'));
