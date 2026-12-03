/* Service worker: luu san tep de chay khong can mang.
   Tep da luu duoc mo ngay, dong thoi tai ban moi nhat ngam; lan mo ke tiep se dung ban moi.
   Chi can doi VERSION khi them/bo tep trong danh sach FILES. */
const VERSION='lew-v2';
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
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,r.clone());return r;}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit;}
    return (await net)||(e.request.mode==='navigate'?await c.match('./index.html'):Response.error());
  })());
});
