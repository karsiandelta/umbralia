// Red primero; si no hay conexión, lo guardado. Solo archivos propios del juego.
const C='umbralia-4',BASE=['./','index.html','ui.css','cards.css','cartas.html','estilo.html','adventure.css','three.min.js','cards.js','creatures.js','art.js','icons.js','cardart.js','map.js','world.js','avatar.js','home.js','extra.js','progress.js','game.js','tasks.js','encounter.js','raid.js','menu.js','adventure.js','fonts/nunito-700.ttf','fonts/nunito-900.ttf','fonts/cinzel-900.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
