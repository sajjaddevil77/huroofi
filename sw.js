const C="huroofi-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET"||!r.url.startsWith("http"))return;
 const save=res=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
 /* الصفحة: من الإنترنت أولاً حتى تصل التحديثات. الباقي: من المخزن أولاً */
 if(r.mode==="navigate")e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));
});
