const name='field-guide-2026-05',home=new URL('./',self.location).href
async function update(){let r=await fetch(home,{cache:'no-store'});if(!r.ok||r.redirected||!(await r.clone().text()).includes('GRC / EMT · USA'))throw Error('Guide unavailable');await (await caches.open(name)).put(home,r)}
self.addEventListener('install',e=>e.waitUntil(update().then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.mode==='navigate'&&u.origin===location.origin&&['/','/index.html'].includes(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(home)))})
