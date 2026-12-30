const CACHE='tangca-v6';
const FILES=['./','index.html','pwa.js','tabs.js','tet.js','glass.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tangca-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
