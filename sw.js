const packageFiles=['index.html','manifest.webmanifest','sw.js','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png','maskable-512.png','cara.png','cara0.jpg','cara2.jpg','cara3.jpg','cara5.jpg','arena.jpg','LEEME.txt']
const prefix='penaltis-'+self.registration.scope+'-',cacheName=prefix+'3.8.0'
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(packageFiles.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 let url=new URL(event.request.url),scope=self.registration.scope
 if(event.request.method!=='GET'||!url.href.startsWith(scope))return
 url.search='';url.hash=''
 const file=url.href.slice(scope.length)||'index.html'
 if(!packageFiles.includes(file))return
 event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(new URL(file,scope).href))||fetch(event.request)))
})
