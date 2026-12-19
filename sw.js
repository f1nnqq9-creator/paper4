'use strict';
// Only public, read-only assets are eligible. The phrase book never leaves local storage.
const prefix='paper4-public-', cacheName=prefix+'photos2';
const base=self.registration.scope;
const assets=['./','style.css?v=photos2','bank.js?v=photos2','app.js?v=photos2','lessons.js?v=photos2','expressions.js','answers.js','translations.js?v=photos2','workshop.js?v=photos2','reports.js','notes.js','mark.svg','harbour.svg','site.webmanifest','app-192.png','app-512.png'];
// Cache paper photos on first use only. Keep them out of the install download.
const photos=[
 ...['1.1','2.1','5.3'].map(n=>'images/2026/'+n+'.webp'),
 ...['1.1','1.3','2.1','4.1','4.3','5.1','6.1','6.3-a','6.3-b','6.3-c','7.1','7.2','8.1','8.2-a','8.2-b'].map(n=>'images/2025/'+n+'.webp')
];
const files=new Set([...assets,...photos].map(path=>new URL(path,base).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(assets.map(path=>new Request(new URL(path,base),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const {request}=event;
 const url=new URL(request.url);
 url.hash='';
 if(url.href===base+'index.html')url.href=base;
 if(request.method!=='GET'||!files.has(url.href))return;
 if(request.destination==='image'&&url.href.startsWith(base+'images/')){
  event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   const existing=await cache.match(url.href);
   if(existing)return existing;
   const response=await fetch(request);
   if(response.ok&&!response.redirected&&response.headers.get('content-type')?.startsWith('image/')){
    try{await cache.put(url.href,response.clone())}catch{}
   }
   return response;
  })());
  return;
 }
 const live=fetch(request);
 event.waitUntil(live.then(async response=>{
  if(response.ok&&!response.redirected){
   const copy=response.clone();
   await (await caches.open(cacheName)).put(url.href,copy);
  }
 }).catch(()=>{}));
 event.respondWith(live.catch(async()=>{
  const cached=await (await caches.open(cacheName)).match(url.href);
  return cached||Response.error();
 }));
});
