// DATACON CAIXA — service worker. Guarda SÓ o aplicativo (página e ícones) para abrir sem internet.
// Dados da empresa nunca passam por aqui: Firestore, servidor e Firebase são de outros endereços e não são interceptados.
const VERSAO = 'datacon-caixa-v3.8.0';
const B = new URL(self.registration.scope).pathname;
const APP = [B, B + 'index.html', B + 'manifest.webmanifest', B + 'icone.svg', B + 'icone-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(APP))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // página: rede primeiro (versão nova sempre), sem rede usa a guardada
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(VERSAO).then((x) => x.put(B + 'index.html', c)); } return r; }).catch(() => caches.match(B + 'index.html')));
    return;
  }
  if (/\.(png|svg|webmanifest)$/.test(u.pathname)) e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request)));
});
