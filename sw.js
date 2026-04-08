var CACHE='ae-tracker-v1';
var FILES=['./index.html','./manifest.json'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}));
  self.skipWaiting();
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(names){
    return Promise.all(names.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}));
  }));
  self.clients.claim();
});

self.addEventListener('fetch',function(e){
  e.respondWith(
    fetch(e.request).then(function(r){
      var clone=r.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,clone)});
      return r;
    }).catch(function(){return caches.match(e.request)})
  );
});
