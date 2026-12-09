// Offline support: the page, fonts and icons are cached on install; the page is served network-first so updates arrive.
const CACHE = 'test-privychka-v2';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./manifest-en.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fonts/cormorant-garamond-cyrillic-300-normal.woff2", "./fonts/cormorant-garamond-latin-300-normal.woff2", "./fonts/cormorant-garamond-cyrillic-400-normal.woff2", "./fonts/cormorant-garamond-latin-400-normal.woff2", "./fonts/cormorant-garamond-cyrillic-400-italic.woff2", "./fonts/cormorant-garamond-latin-400-italic.woff2", "./fonts/cormorant-garamond-cyrillic-600-normal.woff2", "./fonts/cormorant-garamond-latin-600-normal.woff2", "./fonts/pixelify-sans-fix-cyrillic-400-normal.woff2", "./fonts/pixelify-sans-fix-latin-400-normal.woff2", "./fonts/pixelify-sans-fix-cyrillic-500-normal.woff2", "./fonts/pixelify-sans-fix-latin-500-normal.woff2", "./fonts/pixelify-sans-fix-cyrillic-600-normal.woff2", "./fonts/pixelify-sans-fix-latin-600-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('test-privychka-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return res; }).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
