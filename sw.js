/* GORDVIK – Service Worker: macht die App offline-fähig.
   Nach jedem Update hier die Versionsnummer erhöhen. */
const VERSION = 'gordvik-v2.14.0';
const SHELL = ['./', './index.html', './styles.css', './app.js', './config.js', './exercises.js', './body.js', './food.js', './scan.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon.svg', './fonts/inter-var.woff', './fonts/sora-var.woff'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === self.location.origin;
  const cdn = /(^|\.)fonts\.(googleapis|gstatic)\.com$|(^|\.)cdn\.jsdelivr\.net$/.test(u.hostname);
  if (!same && !cdn) return; // Datenbank-Anfragen (Supabase) nie zwischenspeichern
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); return res })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => {
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)) } return res }).catch(() => hit);
    return hit || net;
  }));
});

// Push-Nachricht bei Pausenende
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {} } catch (_) { }
  e.waitUntil(self.registration.showNotification(d.title || 'Pause vorbei', {
    body: d.body || 'Weiter geht’s – nächster Satz!', icon: './icons/icon-192.png', badge: './icons/icon-192.png',
    tag: d.tag || 'rest', renotify: true, vibrate: [200, 100, 200]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
