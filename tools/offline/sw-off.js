// Offline play switched off: this takes the place of sw.js. A phone that still has the old worker picks this up the next time it opens the page with a signal; it clears what was kept and removes itself.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tl-offline-')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()));});
