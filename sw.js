// Red primero; si no hay conexión, lo guardado. Solo archivos propios del juego.
const C='umbralia-11',A='umbralia-arte-1',ART=Array.from({length:42},(_,i)=>['art/'+i+'.webp','art/s'+i+'.webp']).flat(),BASE=['./','index.html','ui.css','cards.css','cartas.html','estilo.html','adventure.css','three.min.js','cards.js','creatures.js','icons.js','cardart.js','map.js','world.js','avatar.js','home.js','extra.js','progress.js','game.js','tasks.js','enigmas.js','raid.js','menu.js','adventure.js','retos.js','fonts/nunito-700.ttf','fonts/nunito-900.ttf','fonts/cinzel-900.ttf'];
// Lo imprescindible se guarda al instalar; las ilustraciones se van guardando después, una a una y sin bloquear.
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
async function keepArt(){const c=await caches.open(A);for(const u of ART)try{if(!await c.match(u))await c.add(u)}catch(e){return}}
self.addEventListener('message',e=>{if(e.data==='art')e.waitUntil(keepArt())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(e.request.url.includes('/art/')?A:C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
