// Takvim. — servis çalışanı: bildirimleri gösterir, sayfayı çevrimdışıyken önbellekten açar.
const C = 'takvim-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('/takvim/')).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put('/takvim/', cp)); } return res; })
    .catch(() => caches.match('/takvim/')));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.includes('/ben/') || c.url.includes('/takvim/')) return c.focus(); }
    return self.clients.openWindow('/ben/#takvim');
  }));
});
