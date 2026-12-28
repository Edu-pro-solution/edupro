const cacheName="edupro-cbt-f546fa5c51b6017e", files=["/assets/css/animate.min.css","/assets/css/bootstrap.min.css","/assets/css/elegantFont.css","/assets/css/flaticon.css","/assets/css/fontawesome-all.min.css","/assets/css/magnific-popup.css","/assets/css/main.css","/assets/css/meanmenu.css","/assets/css/odometer-theme-default.css","/assets/css/styles.css","/assets/css/swiper-bundle.min.css","/assets/css/swipper.css","/assets/fonts/ElegantIcons.woff","/assets/fonts/fa-brands-400.ttf","/assets/fonts/fa-brands-400.woff","/assets/fonts/fa-brands-400.woff2","/assets/fonts/fa-duotone-900.ttf","/assets/fonts/fa-duotone-900.woff","/assets/fonts/fa-duotone-900.woff2","/assets/fonts/fa-light-300.ttf","/assets/fonts/fa-light-300.woff","/assets/fonts/fa-light-300.woff2","/assets/fonts/fa-regular-400.ttf","/assets/fonts/fa-regular-400.woff","/assets/fonts/fa-regular-400.woff2","/assets/fonts/fa-solid-900.ttf","/assets/fonts/fa-solid-900.woff","/assets/fonts/fa-solid-900.woff2","/assets/js/ajax-form.js","/assets/js/appair.min.js","/assets/js/back-to-top.min.js","/assets/js/bootstrap.bundle.min.js","/assets/js/imagesloaded.pkgd.min.js","/assets/js/isotope.pkgd.min.js","/assets/js/jquery.counterup.min.js","/assets/js/jquery.magnific-popup.min.js","/assets/js/jquery.meanmenu.min.js","/assets/js/jquery.min.js","/assets/js/jquery.scrollUp.min.js","/assets/js/main.js","/assets/js/mouse-wheel.min.js","/assets/js/odometer.min.js","/assets/js/parallex.js","/assets/js/swipper-bundle.min.js","/assets/js/waypoints.min.js","/assets/js/wow.min.js","/static/css/main.71fe041e.css","/static/js/17.a2eed9c3.chunk.js","/static/js/184.487c48c3.chunk.js","/static/js/248.90799d77.chunk.js","/static/js/290.7ff70f5b.chunk.js","/static/js/32.e83eb445.chunk.js","/static/js/337.64a60c38.chunk.js","/static/js/37.5a3d70c0.chunk.js","/static/js/521.526297d9.chunk.js","/static/js/529.342d47ec.chunk.js","/static/js/533.f99b2406.chunk.js","/static/js/561.8eca1c36.chunk.js","/static/js/567.4ef42cfe.chunk.js","/static/js/589.e2ce734a.chunk.js","/static/js/616.07d6671f.chunk.js","/static/js/642.5e57d9bc.chunk.js","/static/js/65.2b3fb950.chunk.js","/static/js/675.d220e1c0.chunk.js","/static/js/722.07b03e44.chunk.js","/static/js/732.c5fcfb1c.chunk.js","/static/js/759.ad338349.chunk.js","/static/js/81.a441891a.chunk.js","/static/js/816.eeef166d.chunk.js","/static/js/86.c7f2e23e.chunk.js","/static/js/885.befbff93.chunk.js","/static/js/902.3cbdfa81.chunk.js","/static/js/922.82df16e6.chunk.js","/static/js/957.daa3cd74.chunk.js","/static/js/977.43e992a6.chunk.js","/static/js/986.b095f6d0.chunk.js","/static/js/main.f329c4e0.js","/edupro.webmanifest","/edupro-icon.png"];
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
