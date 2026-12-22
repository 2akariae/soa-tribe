// Service worker: shell offline. network-first (bach l-update dima yw9a3 mn ba3d deploy)
const C = "soa-shell-v12";
const SHELL = [
  "/", "/index.html", "/app.js", "/style.css", "/firebase.js", "/firebase-config.js",
  "/soa.svg", "/manifest.webmanifest", "/logo-emblem.webp", "/icon-192.png",
  "/assets/old-wooden-gate.jpg", "/turns.html", "/turns.js"
];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range") || u.pathname.endsWith(".mp4")) return;
  e.respondWith(fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then((m) => m || (u.pathname.startsWith("/turns.") ? Response.error() : caches.match("/index.html")))));
});
