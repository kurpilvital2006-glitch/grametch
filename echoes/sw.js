// Offline cache. VERSION and FILES are filled in by tools/web.sh
const VERSION='eota-4b3830061a',FILES=["./", "icon-180.png", "icon-192.png", "icon-512.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.js", "index.wasm", "manifest.webmanifest", "world-0.bin", "world-1.bin", "world-2.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION&&n.startsWith('eota-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html',{ignoreSearch:true})));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(q=>{if(q.ok){const c=q.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return q})))});
