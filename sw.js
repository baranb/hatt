/* Hatt kabuğu: açılış ekranı ve simgeler internetsiz de açılsın */
var C='hatt-kabuk-v1',D=['./','index.html','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(D)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(e.request.mode==='navigate'?'index.html':e.request,c)});return r}).catch(function(){return caches.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})}))});
