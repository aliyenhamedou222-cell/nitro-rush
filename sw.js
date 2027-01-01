const C='nitro-v16';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
/* page: network-first so updates reach players immediately; cache fallback = solo offline after first load. API/admin never cached. */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname.startsWith('/admin'))return;
e.respondWith(caches.open(C).then(async c=>{
try{const r=await fetch(e.request);if(r&&r.ok&&['/','/index.html','/manifest.json'].includes(u.pathname))c.put(e.request,r.clone());return r}
catch(err){if(e.request.mode==='navigate')return (await c.match('./'))||Response.error();return Response.error()}}))});
