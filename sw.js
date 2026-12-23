// Réseau d'abord : une mise à jour arrive sans changer de version. Hors-ligne : copie en cache.
const CACHE = 'sous-la-brume-v16';
const FILES = ['./', './index.html', './main.js', './game.js', './langue.js', './carnet.js', './sauvegarde.js', './opening.js', './pont.js', './monde.js', './parole.js', './menus.js', './recit.js', './decors.js', './veille.js', './commandes.js', './son.js', './textes.js',
  ...['index', 'prologue', 'soir2', 'soir3', 'soir4', 'soir5', 'papiers', 'dechiffrements', 'cinematiques'].map((n) => `./donnees/${n}.js`), ...['ville', 'nuit', 'voix', 'crue', 'fin'].map((n) => `./assets/musique/${n}.mp3`),
  ...['s1-place', 's1-bureau', 's1-chambre', 's1-loge', 's1-quai', 'p-loisel', 'p-suzanne', 'p-basile'].map((n) => `./assets/decors/${n}.png`), './assets/opening/opening.mp3', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png', './assets/poses.json', './assets/pluie.mp3', './assets/vt323.woff2', './assets/caveat.woff2',
  ...['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ferme', 'ombre', 'lueur', 'note-0', 'note-1', 'note-2', 'touches', 'couverture', 'papier', 'tache', 'gravure',
    ...['s01', 's02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 'lueurs', 'brume-0', 'brume-1'].map((n) => `opening/${n}`)].map((n) => `./assets/${n}.png`)];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
// les autres jeux du même domaine github.io partagent les caches : ne supprimer que les nôtres
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sous-la-brume-') && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return res;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
