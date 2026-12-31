const V='garam-v3.0.3',F=['./','index.html','manifest.json','garam-180.png','garam-192.png','garam-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
self.onfetch=e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))};
