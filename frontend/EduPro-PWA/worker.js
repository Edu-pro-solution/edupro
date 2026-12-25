self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const todo=['/cbt',...files];
 async function save(){
   while(todo.length){
     const url=todo.shift();
     const r=await fetch(url,{cache:'reload',credentials:'omit'});
     if(!r.ok || (url!='/cbt' && /text\/html/i.test(r.headers.get('content-type'))))throw Error(url);
     await cache.put(url,r);
   }
 }
 await Promise.all(Array.from({length:4},save));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('edupro-cbt-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const page=r.mode==='navigate'&&/^\/cbt(?:\/|$)/.test(u.pathname);
 if(!page&&!files.some(f=>encodeURI(f)===u.pathname))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(page?'/cbt':u.pathname))||fetch(r)));
});
