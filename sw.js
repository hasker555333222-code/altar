const prefix='altar-demo-'+self.registration.scope+'-',cache=prefix+'d15136fec107';
const files=['./index.html','./russyn.bin','./valley.webp','./lake.webp','./cross.webp','./icon192.png','./icon180.png','./icon512.png','./app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 let url=new URL(e.request.url),base=self.registration.scope;
 url.hash='';
 if(e.request.mode==='navigate'&&url.searchParams.has('v'))url.searchParams.delete('v');
 if(url.href===base)url=new URL('index.html',base);
 if(!files.some(s=>new URL(s,base).href===url.href))return;
 e.respondWith(caches.open(cache).then(async c=>(await c.match(url.href))||fetch(e.request)));
});