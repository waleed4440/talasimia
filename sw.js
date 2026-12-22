/* Talasimia Studio service worker: offline support, updates come first from the network */
var V='talasimia-v4';
var CORE=['./','index.html','dicecity.html','skybound.html','exam.html','studio.html','hints.html','social.html','suggestions.html','404.html','style.css','app.js','favicon.png','favicon.ico','manifest.webmanifest'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==self.location.origin)return;
  var heavy=/\.(jpg|jpeg|png|webp|zip)$/i.test(u.pathname);
  if(heavy){
    e.respondWith(caches.match(r).then(function(hit){
      return hit||fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});return res});
    }));
    return;
  }
  e.respondWith(fetch(r).then(function(res){
    var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});return res;
  }).catch(function(){
    return caches.match(r).then(function(hit){return hit||(r.mode==='navigate'?caches.match('index.html'):Response.error())});
  }));
});
