
const key='orbit-lens-v2-'+"ed15ad35f5be3689"
const files=["index.html","level.js","mark.svg","apple-touch-icon.png","app.webmanifest","assets/index-CU7P5Iqz.css","assets/index-DxD3ZLqM.js","assets/worker-BqWqZR3X.js","type/barlow-700-normal.woff2","type/barlow-900-italic.woff2"]
const root=self.registration.scope
const url=p=>new URL(p,root).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.map(p=>new Request(url(p),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const item of await caches.keys())if(item.startsWith('orbit-lens-v2-')&&item!==key)await caches.delete(item)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 const route=new URL(req.url);route.search='';route.hash=''
 const relative=route.href.slice(root.length)
 if(relative===''||relative==='index.html'){
  event.respondWith((async()=>{
   const cached=await caches.match(url('index.html'),{cacheName:key})
   if(!navigator.onLine&&cached)return cached
   try{
    const r=await Promise.race([fetch(req,{cache:'no-cache'}),new Promise((_,reject)=>setTimeout(reject,2500))])
    return r.ok||!cached?r:cached
   }catch(e){if(cached)return cached;throw e}
  })())
 }else if(files.includes(relative)){
  event.respondWith(caches.match(url(relative),{cacheName:key}).then(r=>r||fetch(req)))
 }
})
