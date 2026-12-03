// MJM Aloft Flight Planner: minimal service worker so phones can install the planner as an app.
// It always uses the network (forecasts need to be live), and falls back to the last saved page when offline.
const C = 'mjm-fp-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    const copy = res.clone(); caches.open(C).then(c => c.put(r, copy)); return res;
  }).catch(() => caches.match(r, {ignoreSearch: true})));
});
