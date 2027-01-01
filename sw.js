// Keeps the app opening with no signal: its files are stored on the phone after the first visit.
// Change VERSION whenever new files are published.
const VERSION = 'ww-v85';
const PHOTOS = 'ww-photos-2'; // photos are kept as they are looked at, the newest 160
const FILES = ['./', 'index.html', 'manifest.webmanifest',
  'fonts/alegreya-sans-latin-400-normal.woff2', 'fonts/alegreya-sans-latin-500-normal.woff2',
  'fonts/alegreya-sans-latin-700-normal.woff2', 'fonts/alegreya-sans-latin-800-normal.woff2',
  'seed.json', 'icons/swan-gold.png', 'icons/swan-white.png', 'icons/swan-pale.png', 'icons/club-192.png', 'icons/club-512.png',
  'icons/club-touch.png', 'icons/favicon-32.png', 'icons/trackman-range.webp',
  'icons/trackman-range-grey.webp', 'icons/trackman-range-2.webp', 'icons/golf-ireland.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'no-cache'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('ww-') && k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
const HOME = new URL('./', self.registration.scope).pathname;
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(HOME)) return;
  if (url.pathname.includes('/videos/')) return; // straight from the site: phones ask for a video in pieces, and it's too big to keep
  if (req.mode === 'navigate') {
    if (url.pathname !== HOME && url.pathname !== HOME + 'index.html') return;
    const saved = () => caches.match('index.html');
    const net = fetch(req).then(async r => {
      if (r.type === 'opaqueredirect') return r; // the app has moved to a new address: follow it there, don't open the old saved copy
      if (!r.ok) return saved().then(h => h || r);
      const copy = r.clone(); await r.clone().arrayBuffer(); // the whole page has to arrive: half of one shows blank
      caches.open(VERSION).then(c => c.put('index.html', copy)); return r; });
    net.catch(() => {});
    const slow = new Promise(r => setTimeout(r, 4000)).then(saved).then(h => h || net); // a weak signal: open the saved app
    e.respondWith(Promise.race([net, slow]).catch(saved));
    return;
  }
  if (url.pathname.includes('/photos/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(PHOTOS).then(async c => { await c.put(req, copy);
        const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - 160))) await c.delete(k); }); }
      return r; })));
    return;
  }
  const fresh = ['seed.json', 'manifest.webmanifest'].find(f => url.pathname === HOME + f);
  if (fresh) { // the newest copy when there's a signal: never older than the page, nor pointing to an old icon
    const saved = () => caches.match(fresh), net = fetch(req).then(async r => { if (!r.ok) return (await saved()) || r; await r.clone().arrayBuffer(); return r; });
    net.catch(() => {});
    e.respondWith(Promise.race([net, new Promise(r => setTimeout(r, 4000)).then(saved).then(h => h || net)]).catch(saved));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
