// Minimal service worker: safe lifecycle only; game assets remain network-loaded.
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
