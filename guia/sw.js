// Service worker de la guia de Thenca Lodge: deja la guia disponible sin internet.
// Con internet siempre pide la version nueva; sin internet usa la guardada.
const CACHE = 'thenca-guia-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: 'reload' }).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r, c)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
