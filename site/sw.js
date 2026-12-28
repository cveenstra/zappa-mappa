// Works without a signal. tools/stamp.mjs writes the next two values.
const CACHE = 'zm-323b01f4b161';
const FILES = [
  './', 'index.html', 'style.css', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon.svg', 'fonts/barlow-latin-400-normal.woff2', 'fonts/barlow-latin-600-normal.woff2', 'fonts/barlow-semi-condensed-latin-500-normal.woff2', 'fonts/barlow-semi-condensed-latin-700-normal.woff2', 'fonts/shrikhand-latin-400-normal.woff2', 'js/app.js', 'js/core/bites.js', 'js/core/graph.js', 'js/core/layout.js', 'js/core/paging.js', 'js/core/route.js', 'js/core/search.js', 'js/core/state.js', 'js/core/text.js', 'js/data/albums.js', 'js/data/also.js', 'js/data/elephant.js', 'js/data/evidence.js', 'js/data/extras.js', 'js/data/guides.js', 'js/data/ideas.js', 'js/data/lines-b.js', 'js/data/lines.js', 'js/data/opening.js', 'js/data/players.js', 'js/data/sources.js', 'js/data/tastes.js', 'js/data/tiles.js', 'js/data/tracks.js', 'js/ui/cards.js', 'js/ui/full.js', 'js/ui/map.js', 'js/ui/poster.js', 'js/ui/signs.js', 'js/ui/views.js'
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('zm-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit ?? fetch(e.request)));
});
