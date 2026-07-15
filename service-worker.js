const CACHE='cappelletti-v2-premium-images';
const ASSETS=[
  './','index.html','styles.css','config.js','app.js','manifest.webmanifest',
  'assets/logo.webp','assets/hero-cappelletti.webp','assets/arancini-premium.webp',
  'assets/risotto-scoglio-premium.webp','assets/pasta-scoglio-premium.webp',
  'assets/milanesa-parmesana-premium.webp','assets/menu-1.webp','assets/menu-2.webp',
  'assets/menu-3.webp','assets/icon-192.png','assets/icon-512.png'
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
