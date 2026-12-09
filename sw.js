/* Valia · service worker: l'app funciona sense connexió un cop oberta. Versió 55f0cc75d4 */
const CACHE = 'valia-v5.7-55f0cc75d4';
const ASSETS = ["./", "index.html", "guia.html", "qr.js", "app.css?v=55f0cc75d4", "app.js?v=55f0cc75d4", "manifest.webmanifest", "img/btt-torre-cim.webp", "img/castell.webp", "img/ciclistes-tardor-platans.webp", "img/esglesia-turo.webp", "img/excursionista-muntanya.webp", "img/familia-cistells.webp", "img/placa-esglesia-escultura.webp", "img/poble-horts.webp", "img/restaurant.webp", "img/riera-tardor.webp", "img/sant-miquel-del-fai.webp", "img/torre-bandera.webp", "img/wm-castell-vell-llinars.webp", "img/wm-congost.webp", "img/wm-dolmen-cellecs.webp", "img/wm-fageda-santa-fe.webp", "img/wm-farmacia-balvey.webp", "img/wm-font-lleo.webp", "img/wm-gallecs-camps.webp", "img/wm-gallecs.webp", "img/wm-pla-calma.webp", "img/wm-placa-font-lleo.webp", "img/wm-porxada.webp", "img/wm-puiggracios.webp", "img/wm-termes-romanes.webp", "img/wm-turo-home.webp", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/icon.svg", "icons/logo.svg", "data/punts.geojson", "data/rutes/caldes.geojson", "data/rutes/calma.geojson", "data/rutes/cardedeu.geojson", "data/rutes/congost.geojson", "data/rutes/fageda.geojson", "data/rutes/fai.geojson", "data/rutes/gallecs.geojson", "data/rutes/index.json", "data/rutes/llinars.geojson", "data/rutes/megalits.geojson", "data/rutes/porxada.geojson", "data/rutes/puig.geojson", "data/rutes/turo.geojson"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('valia') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put('index.html', c)); return res; }).catch(() => caches.match('index.html'))); return; }
  if (u.origin === location.origin || u.hostname.endsWith('fonts.gstatic.com') || u.hostname.endsWith('fonts.googleapis.com')) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; })));
  }
});
