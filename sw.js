// Offline play for the web version. The Android app carries the files itself and runs no service worker.
// VERSION goes up with every push that changes the game, together with BUILD in js/rules.js (tests/project.test.js checks both).
const VERSION = 'selene-loop-0.102.0';
// sounds/leaves.mp3, the music, is left out for its size: it is fetched once it is switched on, and kept from then on
const FILES = [
  'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/art.css',
  'css/fonts/selene-display-500.woff2', 'css/fonts/selene-display-600.woff2',
  'css/fonts/selene-text-400.woff2', 'css/fonts/selene-text-500.woff2', 'css/fonts/selene-text-600.woff2',
  'css/fonts/selene-mono-400.woff2', 'css/fonts/selene-mono-500.woff2',
  'css/art/bead.webp', 'css/art/bough.webp', 'css/art/burl.webp', 'css/art/button.webp', 'css/art/crown.webp',
  'css/art/eddy.webp', 'css/art/eddy-rings.webp', 'css/art/whorl.webp', 'css/art/ember.webp', 'css/art/flame.webp', 'css/art/gardens.webp', 'css/art/grafts.webp', 'css/art/grove.webp',
  'css/art/menu-bough.webp', 'css/art/menu-crown.webp', 'css/art/menu-grafts.webp', 'css/art/menu-lens.webp', 'css/art/menu-mind.webp', 'css/art/menu-roots.webp', 'css/art/menu-taproot.webp', 'css/art/mind.webp', 'css/art/pearl.webp', 'css/art/rootlet.webp', 'css/art/roots.webp', 'css/art/runner.webp',
  'css/art/boarder.webp', 'css/art/boughs.webp', 'css/art/coast.webp', 'css/art/current.webp', 'css/art/dark.webp', 'css/art/hall.webp', 'css/art/hearth.webp', 'css/art/height.webp', 'css/art/hive.webp', 'css/art/kernel.webp', 'css/art/nursery.webp', 'css/art/orbit.webp', 'css/art/river.webp', 'css/art/tessaly.webp', 'css/art/thorn.webp', 'css/art/turn.webp', 'css/art/watch.webp', 'css/art/whole.webp', 'css/art/wild.webp', 'css/art/wild-all.webp', 'css/art/wild-reach.webp', 'css/art/wild-snare.webp', 'css/art/wild-wall.webp',
  'css/art/ship.webp', 'css/art/slice.webp', 'css/art/taproot.webp', 'css/art/trunk.webp', 'css/art/vault.webp', 'css/art/wood.webp',
  'js/fault.js', 'js/rules.js', 'js/story.js', 'js/ship-mesh.js', 'js/ship.js', 'js/app.js',
  'sounds/eddy.mp3', 'sounds/feat.mp3', 'sounds/fire.mp3', 'sounds/ground.mp3', 'sounds/return.mp3', 'sounds/ring.mp3', 'sounds/story.mp3',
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
