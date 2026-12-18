'use strict';
// Only public, read-only assets are eligible. The phrase book never leaves local storage.
const prefix='paper4-public-', cacheName=prefix+'ideas6';
const base=self.registration.scope;
const assets=['./','style.css?v=ideas6','bank.js?v=ideas6','app.js?v=ideas6','lessons.js?v=ideas6','expressions.js','answers.js','translations.js?v=ideas6','workshop.js?v=ideas6','reports.js','notes.js','mark.svg','harbour.svg','site.webmanifest','app-192.png','app-512.png'];
const files=new Set(assets.map(path=>new URL(path,base).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll([...files].map(url=>new Request(url,{cache:'reload'})));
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
