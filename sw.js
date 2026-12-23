/* Keeps a copy of the app on the phone so it works without internet.
   This file never needs to change. New versions arrive only through the app's Update button. */
const NAME='timetable-app';
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('update'))return;
 const want=e.request.mode==='navigate'?'./index.html':e.request;
 e.respondWith(caches.open(NAME).then(c=>c.match(want,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
