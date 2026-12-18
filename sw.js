// Funziona anche senza internet: tiene in memoria i file dell'app.
// Quando cambi index.html, aumenta il numero di versione qui sotto.
const VERSION = 'v11';
const CACHE = 'meowlingo-' + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('meowlingo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // pagina: prima la rete (così arrivano gli aggiornamenti), poi la copia salvata
  if (req.mode === 'navigate') {
    // se la rete non risponde entro 3 secondi si usa la copia salvata
    // no-store: salta la cache del browser (GitHub tiene le pagine 10 minuti), così l'aggiornamento arriva subito
    const net = fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' })).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); } return r; });
    const slow = new Promise(res => setTimeout(res, 3000)).then(() => caches.match('./index.html'));
    e.respondWith(Promise.race([net.catch(() => caches.match('./index.html')), slow.then(c => c || net)]));
    return;
  }
  // file dell'app: prima la copia salvata
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
