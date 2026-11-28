const C='localai-v1',SKIP=['huggingface.co','raw.githubusercontent.com','r.jina.ai','wikipedia.org'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||SKIP.some(h=>u.hostname.endsWith(h)))return;
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match('./index.html'))));
});
