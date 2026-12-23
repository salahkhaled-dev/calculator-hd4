var C='app-cache';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(res){var c2=res.clone();caches.open(C).then(function(c){c.put(e.request,c2)});return res;}).catch(function(){
    return caches.match(e.request).then(function(r){return r||caches.match('index.html')});
  }));
});
