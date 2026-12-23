// Réseau d'abord : une mise à jour arrive sans changer de version. Hors-ligne : copie en cache.
const CACHE = 'sous-la-brume-v10';
const FILES = ['./', './index.html', './main.js', './game.js', './langue.js', './carnet.js', './sauvegarde.js', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png', './assets/poses.json', './assets/pluie.mp3', './assets/vt323.woff2', './assets/caveat.woff2',
  ...['ciel', 'ville', 'ruine', 'sol', 'creature', 'flaque', 'feu', 'perso', 'ferme', 'ombre', 'lueur', 'note-0', 'note-1', 'note-2', 'touches', 'couverture', 'papier', 'tache', 'gravure'].map((n) => `./assets/${n}.png`)];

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
