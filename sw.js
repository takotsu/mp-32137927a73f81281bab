const CACHE='picnic-321379-69'
const release=Number(CACHE.split('-').pop())
const root=self.registration.scope
const key=path=>new URL(path,root).href
const assets=['./','./home.html','./play.html','./picnic-180-v37.png','./picnic.webmanifest','./apple-touch-icon.png','./favicon.png','./game.bin','./field66.js','./cards69.bin','./pose.task','./hand.task','./face.tflite','./vision_bundle.mjs','./vision_wasm_internal.js','./vision_wasm_internal.wasm','./vision_wasm_nosimd_internal.js','./vision_wasm_nosimd_internal.wasm']
const paths=new Set(assets.map(key))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 // Validate the encrypted payload before replacing a working offline copy.
 const file=await fetch(key('./game.bin')+'?v='+release,{cache:'no-store'})
 if(!file.ok)throw Error('game download')
 const bytes=await file.arrayBuffer()
 const hash=await crypto.subtle.digest('SHA-256',bytes)
 if(Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')!=='0d62aeaf866e7962735a529a39a8d91f732b5d2f98f41f9297030410192d8e6d')throw Error('version mismatch')
 const cardFile=await fetch(key('./cards69.bin')+'?v='+release,{cache:'no-store'})
 if(!cardFile.ok)throw Error('cards download')
 const cardBytes=await cardFile.arrayBuffer()
 const cardHash=await crypto.subtle.digest('SHA-256',cardBytes)
 if(Array.from(new Uint8Array(cardHash),v=>v.toString(16).padStart(2,'0')).join('')!=='03c23bc315e780080cb9522946b8f5baa0ce42e668ac9c081ade414bbdece279')throw Error('cards mismatch')
 await cache.put(key('./cards69.bin'),new Response(cardBytes,{headers:{'Content-Type':'application/octet-stream'}}))
 await cache.addAll(assets.filter(x=>x!=='./game.bin'&&x!=='./cards69.bin').map(path=>new Request(key(path),{cache:'reload'})))
 await cache.put(key('./game.bin'),new Response(bytes,{headers:{'Content-Type':'application/octet-stream'}}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const names=await caches.keys()
 await Promise.all(names.filter(n=>/^picnic-321379-\d+$/.test(n)&&Number(n.split('-').pop())<release).map(n=>caches.delete(n)))
})()))
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET')return
 const url=new URL(request.url);url.hash=''
 if(url.href===key('./index.html'))url.href=root
 if(!paths.has(url.href))return
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(url.href))||fetch(request)})())
})
self.addEventListener('message',event=>{
 if(event.data==='picnic-version'&&event.ports[0])event.ports[0].postMessage(release)
})
