/* COMEBACK. — web sürümü kapandı (14 Aralık 2026).
   Bu dosya yalnız eski kurulumlar için duruyor: önbelleği siler, bildirim aboneliğini bırakır, kendini kaldırır
   ve açık pencereleri yeniler (kapanış sayfası ağdan gelir). İstekleri tutmaz. */
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { const l = await caches.keys(); await Promise.all(l.map((k) => caches.delete(k))); } catch (x) { /* yok */ }
    try { const a = await self.registration.pushManager.getSubscription(); if (a) await a.unsubscribe(); } catch (x) { /* yok */ }
    let pencereler = [];
    try { pencereler = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); } catch (x) { /* yok */ }
    try { await self.registration.unregister(); } catch (x) { /* yok */ }
    pencereler.forEach((c) => { try { if (c.navigate) c.navigate(c.url).catch(() => {}); } catch (x) { /* yok */ } });
  })());
});
