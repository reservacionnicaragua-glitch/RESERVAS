// Permite instalar la página como app y abrirla aunque la conexión esté lenta.
// Siempre intenta primero la versión nueva de internet; la copia guardada es solo de respaldo.
const CACHE = 'salon-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;   // los datos (Apps Script) nunca se guardan
  e.respondWith(
    fetch(r).then(resp => {
      if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
      return resp;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
