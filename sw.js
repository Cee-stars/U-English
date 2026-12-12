/* U-English — Service Worker
   アプリシェル（自分のオリジンのファイル）だけをキャッシュする。
   YouGlish / YouTube への通信は一切インターセプトしない。 */

var VERSION = "u-english-v1";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", function(event){
  event.waitUntil(
    caches.open(VERSION).then(function(cache){
      /* 1つ失敗しても install 全体を失敗させない */
      return Promise.all(SHELL.map(function(url){
        return cache.add(new Request(url, { cache: "reload" })).catch(function(){});
      }));
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return (k === VERSION) ? null : caches.delete(k);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(event){
  var req = event.request;

  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  /* 別オリジン（youglish.com / youtube.com など）は素通し */
  if (url.origin !== self.location.origin) return;

  /* 同一オリジン: ネットワーク優先 + キャッシュへ書き戻し、失敗時はキャッシュ */
  event.respondWith(
    fetch(req).then(function(res){
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(VERSION).then(function(cache){ cache.put(req, copy); }).catch(function(){});
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 504, statusText: "Offline" });
      });
    })
  );
});
