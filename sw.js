// يعرض الملفات المحفوظة فوراً، ويجلب الأحدث في الخلفية للمرة القادمة
const CACHE = 'qaada-files';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  const own = url.origin === location.origin;
  if (r.method !== 'GET' || (!own && url.hostname !== 'cdn.jsdelivr.net')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const key = own && r.mode === 'navigate' ? url.pathname : r;
    const hit = await c.match(key);
    const fresh = fetch(own ? new Request(r.url, { cache: 'no-cache' }) : r).then(res => {
      if (res.ok || res.type === 'opaque') c.put(key, res.clone());
      return res;
    });
    if (!hit) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return hit;
  }));
});
