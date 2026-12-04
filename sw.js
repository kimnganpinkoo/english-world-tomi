/* Service worker: luu san tep de chay khong can mang.
   Trang chinh (index.html) luon lay ban moi nhat tu mang truoc; mat mang moi dung ban da luu.
   Chi can doi VERSION khi them/bo tep trong danh sach FILES. */
const VERSION='lew-v3';
const FILES=[
 "./fonts/baloo-2-latin-500-normal.woff2",
 "./fonts/baloo-2-latin-700-normal.woff2",
 "./fonts/baloo-2-latin-800-normal.woff2",
 "./fonts/baloo-2-vietnamese-500-normal.woff2",
 "./fonts/baloo-2-vietnamese-700-normal.woff2",
 "./fonts/baloo-2-vietnamese-800-normal.woff2",
 "./fonts/fonts.css",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png",
 "./index.html",
 "./manifest.webmanifest",
 "./vendor/htm.js",
 "./vendor/react-dom.min.js",
 "./vendor/react.min.js"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  const isPage=req.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/');
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    if(isPage){
      try{
        const r=await fetch(req,{cache:'reload'});
        if(r&&r.ok){c.put('./index.html',r.clone());}
        return r;
      }catch(err){
        return (await c.match('./index.html'))||Response.error();
      }
    }
    const hit=await c.match(req,{ignoreSearch:true});
    if(hit)return hit;
    try{const r=await fetch(req);if(r&&r.ok&&url.origin===location.origin)c.put(req,r.clone());return r;}catch(err){return Response.error();}
  })());
});
