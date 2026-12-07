const PREFIX='/__phantom_preview__/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.origin!==self.location.origin||!url.pathname.includes(PREFIX))return;event.respondWith((async()=>{const response=await caches.match(event.request,{ignoreSearch:true});return response||new Response('Preview asset missing. Close this preview and generate it again.',{status:404,headers:{'Content-Type':'text/plain'}})})())});
