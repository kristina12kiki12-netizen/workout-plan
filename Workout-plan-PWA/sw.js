/* Offline shell for the static workout app. No personal workout data is sent or cached by this worker. */
const ROOT = new URL('./', self.location.href);
const PREFIX = 'workout-plan:' + ROOT.href + ':';
const CACHE = PREFIX + 'v9-pwa-1';
const ASSETS = ['./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'].map(p=>new URL(p,ROOT).href);
const HTML = ASSETS[0];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for(const key of await caches.keys()) if(key.startsWith(PREFIX) && key!==CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method!=='GET') return;
  const url = new URL(request.url);
  if(url.origin!==ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  if(request.mode==='navigate' && (url.pathname===ROOT.pathname || url.pathname===new URL(HTML).pathname)) {
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try {
        const response=await fetch(request);
        if(response.ok) {
          await cache.put(HTML,response.clone());
          return response;
        }
        return await cache.match(HTML)||response;
      } catch {
        return await cache.match(HTML)||Response.error();
      }
    })());
  } else if(ASSETS.includes(url.href)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const saved=await cache.match(request);
      if(saved) return saved;
      const response=await fetch(request);
      if(response.ok) await cache.put(request,response.clone());
      return response;
    })());
  }
});
