/* Copyright (c) 2026 f1nnqq9-creator. Licensed under AGPL-3.0.
     SPDX-License-Identifier: AGPL-3.0-or-later */
'use strict';
// Only public, read-only assets are eligible. The phrase book never leaves local storage.
const prefix='paper4-public-', cacheName=prefix+'paper110';
const base=self.registration.scope;
const assets=['./','papers.js?v=paper110','papers.css?v=paper110','style.css?v=paper110','bank.js?v=paper110','app.js?v=paper110','lessons.js?v=paper110','expressions.js','answers.js','translations.js?v=paper110','workshop.js?v=paper110','reports.js','notes.js','mark.svg','harbour.svg','site.webmanifest','app-192.png','app-512.png'];
// Cache paper photos on first use only. Keep them out of the install download.
const photos=["images/2018/4.1.webp", "images/2019/5.2.webp", "images/2012/1.3.webp", "images/2012/2.2-a.webp", "images/2012/2.2-b.webp", "images/2012/3.3-a.webp", "images/2012/3.3-b.webp", "images/2012/3.3-c.webp", "images/2012pp/1.1.webp", "images/2012pp/1.2.webp", "images/2012pp/1.3.webp", "images/2013/10.1-a.webp", "images/2013/10.1-b.webp", "images/2013/10.1-c.webp", "images/2013/2.3-a.webp", "images/2013/2.3-b.webp", "images/2013/2.3-c.webp", "images/2013/2.3-d.webp", "images/2013/6.1.webp", "images/2013/9.1-a.webp", "images/2013/9.1-b.webp", "images/2013/9.3.webp", "images/2014/1.2.webp", "images/2014/2.1.webp", "images/2014/2.2.webp", "images/2014/2.3.webp", "images/2014/3.3.webp", "images/2014/4.2.webp", "images/2014/6.2.webp", "images/2014/8.1-a.webp", "images/2014/8.1-b.webp", "images/2014/8.1-c.webp", "images/2015/1.1-a.webp", "images/2015/1.1-b.webp", "images/2015/1.1-c.webp", "images/2015/2.3.webp", "images/2015/3.3.webp", "images/2015/4.3.webp", "images/2015/6.2-a.webp", "images/2015/6.2-b.webp", "images/2015/6.2-c.webp", "images/2015/6.3.webp", "images/2015/7.1.webp", "images/2015/9.2.webp", "images/2016/1.2-a.webp", "images/2016/1.2-b.webp", "images/2016/2.2.webp", "images/2016/3.3.webp", "images/2016/5.1.webp", "images/2016/6.3.webp", "images/2016/9.1.webp", "images/2016/9.3-a.webp", "images/2016/9.3-b.webp", "images/2017/3.3.webp", "images/2017/6.2.webp", "images/2017/6.3-a.webp", "images/2017/6.3-b.webp", "images/2017/6.3-c.webp", "images/2017/7.2-a.webp", "images/2017/7.2-b.webp", "images/2017/7.2-c.webp", "images/2017/7.2-d.webp", "images/2017/7.2-e.webp", "images/2017/7.2-f.webp", "images/2018/6.1.webp", "images/2018/7.1.webp", "images/2018/8.2.webp", "images/2018/8.3.webp", "images/2019/1.2.webp", "images/2019/1.3.webp", "images/2019/2.2.webp", "images/2019/4.1.webp", "images/2019/6.3.webp", "images/2019/7.2-a.webp", "images/2019/7.2-b.webp", "images/2019/7.3.webp", "images/2019/8.1.webp", "images/2019/8.2.webp", "images/2023/1.2.webp", "images/2023/2.1.webp", "images/2023/2.3-a.webp", "images/2023/2.3-b.webp", "images/2023/3.2.webp", "images/2023/3.3.webp", "images/2023/5.2.webp", "images/2023/5.3.webp", "images/2023/6.1-a.webp", "images/2023/6.1-b.webp", "images/2023/6.3-a.webp", "images/2023/6.3-b.webp", "images/2023/6.3-c.webp", "images/2023/7.1.webp", "images/2023/8.3.webp", "images/2024/1.1-a.webp", "images/2024/1.1-b.webp", "images/2024/1.3.webp", "images/2024/2.2.webp", "images/2024/3.3-a.webp", "images/2024/3.3-b.webp", "images/2024/5.1.webp", "images/2024/6.1-a.webp", "images/2024/6.1-b.webp", "images/2024/7.1-a.webp", "images/2024/7.1-b.webp", "images/2024/7.1-c.webp", "images/2024/7.2.webp", "images/2024/7.3.webp", "images/2024/8.1.webp", "images/2024/8.3.webp", "images/2025/1.1.webp", "images/2025/1.3.webp", "images/2025/2.1.webp", "images/2025/4.1.webp", "images/2025/4.3.webp", "images/2025/5.1.webp", "images/2025/6.1.webp", "images/2025/6.3-a.webp", "images/2025/6.3-b.webp", "images/2025/6.3-c.webp", "images/2025/7.1.webp", "images/2025/7.2.webp", "images/2025/8.1.webp", "images/2025/8.2-a.webp", "images/2025/8.2-b.webp", "images/2026/1.1.webp", "images/2026/2.1.webp", "images/2026/5.3.webp"];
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
