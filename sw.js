const CACHE="stock-v19-final";

self.addEventListener("install",e=>{
  e.waitUntil(
    caches.open(CACHE).then(c=>c.addAll([
      "./",
      "./index.html",
      "./manifest.json"
    ]))
  );
});

self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;

  if(e.request.url.includes("script.google")){
    e.respondWith(fetch(e.request));
    return;
  }

  e.respondWith(
    fetch(e.request).catch(()=>caches.match(e.request))
  );
});

self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys().then(keys=>
      Promise.all(keys.map(k=>k!==CACHE && caches.delete(k)))
    )
  );
});