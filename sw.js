const ver='picnic-321379-3'
self.addEventListener('install',e=>e.waitUntil(caches.open(ver).then(c=>c.addAll(['./','./game.bin','./vision_bundle.mjs','./pose.task','./vision_wasm_internal.js','./vision_wasm_internal.wasm','./vision_wasm_nosimd_internal.js','./vision_wasm_nosimd_internal.wasm'].map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('picnic-321379-1'),caches.delete('picnic-321379-2')])))
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(ver).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))})
