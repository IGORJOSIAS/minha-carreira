// Guarda o app no aparelho para abrir sem internet.
const CACHE = 'carreira-v15';
const MAN = 'manuais-v1'; // PDFs e leitor: ficam entre as versões do app
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './equipe/', './equipe/manifest.webmanifest', './ver.html'];
const LEITOR = ['./vendor/pdf.min.mjs', './vendor/pdf.worker.min.mjs'];
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FILES)), caches.open(MAN).then(c => c.addAll(LEITOR))]).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && !k.startsWith('manuais')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // a planilha nunca fica em cache
  // Manuais e leitor de PDF: do aparelho primeiro; baixa e guarda na primeira vez.
  if (/\/(manuais|vendor)\//.test(u.pathname)) {
    e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(n => { if (n.ok) { const cp = n.clone(); caches.open(MAN).then(c => c.put(e.request, cp)); } return n; })));
    return;
  }
  // Rede primeiro (pega atualizações), cache quando estiver offline.
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
