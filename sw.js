// Có mạng thì lấy bản mới nhất, mất mạng thì chơi bằng bản đã cất trên máy.
const BOX='nha-may-nho',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 const key=q.mode=='navigate'?'./':q;
 const net=fetch(q.mode=='navigate'?new Request(q.url,{cache:'no-cache'}):q).then(async r=>{if(r.ok)(await caches.open(BOX)).put(key,r.clone());return r});
 const slow=new Promise(ok=>setTimeout(ok,5000)).then(()=>caches.match(key));
 e.respondWith(Promise.race([net,slow.then(r=>r||net)]).catch(()=>caches.match(key).then(r=>r||Response.error())));
 e.waitUntil(net.catch(()=>{}))});
