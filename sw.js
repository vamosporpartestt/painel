// Busca sempre a versão nova; sem internet, mostra a última que foi aberta.
const C='vp-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','logo.svg','icone-192.png','manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}return r}).catch(()=>caches.match(u.origin+u.pathname).then(r=>r||Response.error())))});
