/* Service worker: luu san moi tep de chay khong can mang. Doi VERSION khi cap nhat app. */
const VERSION='lew-v1';
const FILES=[
 "./fonts/baloo-2-latin-500-normal.woff2",
 "./fonts/baloo-2-latin-700-normal.woff2",
 "./fonts/baloo-2-latin-800-normal.woff2",
 "./fonts/baloo-2-vietnamese-500-normal.woff2",
 "./fonts/baloo-2-vietnamese-700-normal.woff2",
 "./fonts/baloo-2-vietnamese-800-normal.woff2",
 "./fonts/fonts.css",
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
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):undefined)));
});
