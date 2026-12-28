// Service worker: shell offline. network-first (bach l-update dima yw9a3 mn ba3d deploy)
const C = "soa-shell-v46";
const SHELL = [
  "/studio.css", "/theme.js", "/assets/ridge.svg",
  "/", "/index.html", "/app.js", "/insights.js", "/style.css", "/firebase.js", "/firebase-config.js",
  "/soa.svg", "/manifest.webmanifest", "/logo-emblem.webp", "/icon-192.png",
  "/assets/old-wooden-gate.jpg", "/turns.html", "/turns.js"
];
const SDK = [
  ...["app","auth","firestore"].map(name=>"https://www.gstatic.com/firebasejs/10.14.1/firebase-"+name+".js"),
  ...["react","react-dom"].map(name=>"https://cdnjs.cloudflare.com/ajax/libs/"+name+"/18.3.1/umd/"+name+".production.min.js")
];
self.addEventListener("install", e=>e.waitUntil((async()=>{
  const cache=await caches.open(C);
  await cache.addAll(SHELL);
  await Promise.allSettled(SDK.map(url=>cache.add(url)));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e=>e.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(k=>k.startsWith("soa-shell-") && k!==C).map(k=>caches.delete(k))
)).then(()=>self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;
  const sdk=SDK.includes(r.url);
  if(!sdk && (u.origin!==location.origin || !SHELL.includes(u.pathname))) return;
  e.respondWith((async()=>{
    const cache=await caches.open(C);
    if(sdk){
      const hit=await cache.match(r.url);
      if(hit)return hit;
    }
    try {
      const res=await fetch(r);
      if(res.ok)await cache.put(sdk?r.url:u.pathname,res.clone()).catch(()=>{});
      return res;
    } catch {
      return (await cache.match(sdk?r.url:u.pathname)) || Response.error();
    }
  })());
});
