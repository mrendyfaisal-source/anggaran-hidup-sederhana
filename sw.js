const CACHE='anggaran-sederhana-v43-20261223-autodebit-jenius-diganti-bni';
const FILES=['./','index.html','manifest.json','apple-touch-icon.png','icon-512.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const network=fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r});
 const cached=caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'));
 const slow=new Promise(res=>setTimeout(()=>res(null),2500));
 e.respondWith(Promise.race([network,slow]).then(r=>r||cached.then(c=>c||network)).catch(()=>cached));
});
