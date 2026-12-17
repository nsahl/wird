const IMG='wird-img-v1',APP='wird-app-v1';
const CORE=['./','index.html','manifest.webmanifest','amiri-400.woff2','amiri-700.woff2','icon-192.png','icon-512.png'];
const cn=p=>/\/(k-|q-)[^\/]*$|\.webp$|\.woff2$/.test(p)?IMG:APP;
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wird-')&&k!==IMG&&k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||/(\/|index\.html)$/.test(u.pathname)){
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(APP).then(c=>c.put('index.html',y))}return x}).catch(()=>caches.match('index.html',{ignoreSearch:true})));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(cn(u.pathname)).then(c=>c.put(r,y))}return x})))});
