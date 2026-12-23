// Offline play for the web version. The Android app carries the files itself and runs no service worker.
// VERSION goes up with every push that changes the game, together with BUILD in js/rules.js (tests/project.test.js checks both).
const VERSION = 'selene-loop-0.11.0';
const FILES = [
  'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/art.css',
  'css/fonts/selene-display-500.woff2', 'css/fonts/selene-display-600.woff2',
  'css/fonts/selene-text-400.woff2', 'css/fonts/selene-text-500.woff2', 'css/fonts/selene-text-600.woff2',
  'css/fonts/selene-mono-400.woff2', 'css/fonts/selene-mono-500.woff2',
  'art/bead.webp', 'art/bough.webp', 'art/burl.webp', 'art/button.webp', 'art/crown.webp', 'art/ember.webp',
  'art/flame.webp', 'art/gardens.webp', 'art/grafts.webp', 'art/hex.webp', 'art/mind.webp', 'art/pearl.webp',
  'art/rootlet.webp', 'art/roots.webp', 'art/runner.webp', 'art/slice.webp', 'art/taproot.webp', 'art/wood.webp',
  'js/rules.js', 'js/story.js', 'js/app.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];
// 'reload' skips the browser's own cache, which GitHub Pages lets it keep for 10 minutes. One failed file fails the install, and the old version stays.
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('selene-loop-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Network first, so updates arrive; the cache when offline.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const net = r.mode === 'navigate' ? fetch(r.url, {cache:'no-cache', credentials:'same-origin'}) : fetch(r, {cache:'no-cache'});
  e.respondWith(net.then(x => { if (x.ok) { const y = x.clone(); caches.open(VERSION).then(c => c.put(r, y)).catch(() => {}); } return x; })
    .catch(() => caches.match(r, {ignoreSearch:true}).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
