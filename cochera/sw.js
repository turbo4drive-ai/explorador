/* Glovebox · guarda la app en el móvil para que abra al instante y sin internet */
const V="cochera-00128426",SHELL=['./', './index.html', './car-mask.webp', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './manifest.webmanifest'],BASE=new URL("./",self.registration.scope).pathname;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("cochera-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin!==location.origin||!u.pathname.startsWith(BASE))return;
 if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put("./index.html",cp))}return x}).catch(()=>caches.match("./index.html")));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&x.type==="basic"){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})));
});
