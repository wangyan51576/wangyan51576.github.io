// 仅缓存页面外壳，音视频和天气数据仍走网络
var CACHE = "home-shell-v1";
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"]); }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET" || /\.(mp3|mp4|apk)$/i.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(function(r){
    var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); return r;
  }).catch(function(){ return caches.match(e.request); }));
});
