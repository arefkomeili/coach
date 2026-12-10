const CACHE='coach-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png',...["ex-0077-relaxation.svg", "ex-0077-tension.svg", "ex-0129-relaxation.svg", "ex-0129-tension.svg", "ex-0198-relaxation.svg", "ex-0198-tension.svg", "ex-0224-relaxation.svg", "ex-0224-tension.svg", "ex-wg-bird-dog-1.svg", "ex-wg-bird-dog-3.svg", "ex-wg-dumbbell-bent-over-row-1.svg", "ex-wg-dumbbell-bent-over-row-3.svg", "ex-wg-dumbbell-glute-bridge-1.svg", "ex-wg-dumbbell-glute-bridge-3.svg", "ex-wg-dumbbell-romanian-deadlift-1.svg", "ex-wg-dumbbell-romanian-deadlift-3.svg", "ex-wg-goblet-squat-1.svg", "ex-wg-goblet-squat-3.svg", "ex-wg-one-arm-dumbbell-row-1.svg", "ex-wg-one-arm-dumbbell-row-3.svg", "ex-wg-plank-1.svg", "ex-wg-standing-dumbbell-press-1.svg", "ex-wg-standing-dumbbell-press-3.svg"],
 ...['arabic','latin'].flatMap(n=>[400,700,900].map(w=>`vazirmatn-${n}-${w}-normal.woff2`))];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit||caches.match('index.html'));
    return hit||net;
  }));
});
