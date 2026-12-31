const C='toc-v3',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','fondo.webp','disco.webp','brazo.webp','eq_rojo.webp','aleatorio_rojo.webp','pausa.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin&&!u.hostname.endsWith('cdnjs.cloudflare.com'))return;
 const go=u.origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
 e.respondWith(go.then(r=>{if(r.ok&&r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)));
});
