// Offline support: the page, fonts and icons are cached on install; the page is served network-first so updates arrive.
const CACHE = 'test-slovo-v20';
const FILES = ["./","./index.html","./manifest.webmanifest","./manifest-en.webmanifest","./manifest-neon.webmanifest","./manifest-neon-en.webmanifest","./manifest-glass.webmanifest","./manifest-glass-en.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./icon-neon-192.png","./icon-neon-512.png","./apple-touch-icon-neon.png","./icon-glass-192.png","./icon-glass-512.png","./apple-touch-icon-glass.png","./fonts/caveat-cyrillic-500-normal.woff2","./fonts/caveat-latin-500-normal.woff2","./fonts/amatic-sc-cyrillic-700-normal.woff2","./fonts/amatic-sc-latin-700-normal.woff2","./fonts/oswald-cyrillic-600-normal.woff2","./fonts/oswald-latin-600-normal.woff2","./fonts/golos-text-cyrillic-500-normal.woff2","./fonts/golos-text-latin-500-normal.woff2","./fonts/golos-text-cyrillic-700-normal.woff2","./fonts/golos-text-latin-700-normal.woff2","./fonts/lobster-cyrillic-400-normal.woff2","./fonts/lobster-latin-400-normal.woff2","./fonts/rubik-cyrillic-900-italic.woff2","./fonts/rubik-latin-900-italic.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('test-slovo-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return res; }).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
