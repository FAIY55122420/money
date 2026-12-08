var V="money-v5",F=["./","./index.html","./manifest.webmanifest","./icon-v2-180.png","./icon-v2-192.png","./icon-v2-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(F.map(function(u){return fetch(u,{cache:"reload"}).then(function(r){if(!r.ok)throw 0;return c.put(u,r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||e.request.url.indexOf(self.location.origin)!==0)return;
  e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(function(r){
    if(r.ok){var c=r.clone();caches.open(V).then(function(ch){ch.put(e.request,c)})}
    return r
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match("./index.html")})}));
});
