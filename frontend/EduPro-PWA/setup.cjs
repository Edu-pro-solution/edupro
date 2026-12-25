const fs=require('fs'),path=require('path');
const pkg=JSON.parse(fs.readFileSync('package.json'));
const file='public/index.html';
let html=fs.readFileSync(file,'utf8');
if(!html.includes('</head>'))throw Error('Missing </head>');
const hook='node EduPro-PWA/offline.cjs';
if(!(pkg.scripts.postbuild||'').includes(hook)){
 pkg.scripts.postbuild=[pkg.scripts.postbuild,hook].filter(Boolean).join(' && ');
}
html=html.replace(/<link\b[^>]*rel=["']manifest["'][^>]*>/gi,'');
if(!html.includes('id="edupro-install"'))html=html.replace('</head>',`
<script id="edupro-install">
if (/^\\/cbt(?:\\/|$)/.test(location.pathname)) {
  function add(tag,attrs){document.head.appendChild(Object.assign(document.createElement(tag),attrs))}
  add('link',{rel:'manifest',href:'/edupro.webmanifest'});
  add('link',{rel:'apple-touch-icon',href:'/edupro-icon.png'});
  add('meta',{name:'apple-mobile-web-app-title',content:'EduPro'});
  add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  add('meta',{name:'theme-color',content:'#042954'});
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) {
    window.addEventListener('load',async()=>{
      if(!('serviceWorker' in navigator))return;
      const box=document.createElement('div');
      box.setAttribute('role','status');
      box.style.cssText='position:fixed;z-index:2147483647;bottom:12%;left:50%;transform:translateX(-50%);background:#042954;color:white;padding:12px 18px;border-radius:12px;text-align:center;font:15px system-ui;width:min(80%,340px)';
      function say(msg){box.textContent=msg;document.body.appendChild(box)}
      try{
        const reg=await navigator.serviceWorker.register('/edupro-sw.js',{scope:'/cbt',updateViaCache:'none'});
        if(!reg.active){
          say('Saving practice files for offline use. Keep EduPro open.');
          const worker=reg.installing||reg.waiting;
          if(worker)worker.addEventListener('statechange',()=>{
            if(worker.state==='activated'||worker.state==='redundant'){
              say(worker.state==='activated'?'Practice files saved for offline use.':'Offline download failed. Reopen online to retry.');
              setTimeout(()=>box.remove(),5000);
            }
          });
        }
      }catch(e){say('Offline setup unavailable. Reopen online to retry.');setTimeout(()=>box.remove(),5000)}
    });
  }
}
</script>
</head>`);
fs.copyFileSync(path.join(__dirname,'icon.png'),'public/edupro-icon.png');
fs.writeFileSync('public/edupro.webmanifest',JSON.stringify({name:'EduPro JAMB CBT',short_name:'EduPro',id:'/cbt',start_url:'/cbt',scope:'/cbt',display:'standalone',background_color:'#ffffff',theme_color:'#042954',icons:[{src:'/edupro-icon.png',sizes:'192x192',type:'image/png'}]},null,2));
fs.writeFileSync(file,html);
fs.writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
