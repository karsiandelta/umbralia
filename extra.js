// Guía de inicio, retos para cartas repetidas, canje, modo instalable y actualización automática.
function repeatPuzzle(rar){const hard={c:0,r:1,e:2,l:3}[rar];
 const gens=[
  ()=>{const a=2+rnd(9),d=3+rnd(6)+hard*4;return{t:'text',q:`¿Qué número sigue? ${[0,1,2,3].map(i=>a+d*i).join(', ')}, …`,a:[String(a+d*4)],h:'Mira cuánto crece cada vez.'}},
  ()=>{const a=6+rnd(8)+hard*5,b=3+rnd(7),c=5+rnd(20);return{t:'text',q:`El mago pide: ${a} × ${b} + ${c}`,a:[String(a*b+c)],h:'Primero la multiplicación.'}},
  ()=>{const w=['DRAGON','BOSQUE','TESORO','CASTILLO','HECHIZO','LAGUNA','ESPADA','CORONA'][rnd(8)];let m;do{m=[...w].sort(()=>Math.random()-.5).join('')}while(m===w);return{t:'text',q:`Ordena las letras y descubre la palabra mágica: ${m}`,a:[w.toLowerCase()],h:'Empieza por '+w[0]+'.'}},
  ()=>({t:'lights',n:hard>1?4:3}),()=>({t:'simon',n:4+hard}),()=>({t:'slide',n:14+hard*12})];
 return gens[rnd(gens.length)]()}
const spare=()=>Object.values(S.own).reduce((s,n)=>s+Math.max(0,n-1),0);
function trade(){if(spare()<3)return;let left=3;for(const k in S.own)while(left&&S.own[k]>1){S.own[k]--;left--}spawn('e');save();draw();
 openScreen('album');show('<h2>Canje hecho</h2><p>Ha aparecido un cofre épico en el mapa.</p><button onclick="hide()">Vale</button>')}
const HOWTO=`<p><b>Camina</b> y tu personaje andará contigo.</p><p><b>Criaturas:</b> tócalas y lanza el orbe hacia arriba con el dedo. Acierta cuando el aro esté pequeño. Haz círculos antes de soltar para lanzar con efecto.</p><p><b>Santuarios:</b> están en sitios fijos. Haz girar su rueda para conseguir orbes y huevos.</p><p><b>Evolución:</b> con 25 esencias, algunas criaturas despiertan en una forma nueva (míralo en el Bestiario).</p><p><b>Cofres:</b> resuelve su enigma y gana una carta.</p><p><b>Grietas:</b> portales rojos. Lucha con 3 criaturas y atrapa al gigante.</p><p><b>Mapa:</b> arrastra para girar y usa dos dedos para acercar.</p>`;
function intro(force){try{if(!force&&localStorage.getItem('umbralia_intro2'))return;localStorage.setItem('umbralia_intro2','1')}catch(e){}
 show(`<h2>${S.walk>0||Object.keys(S.own).length?'¡Umbralia ha crecido!':'Bienvenido a Umbralia'}</h2>${HOWTO}<p class="msg">Mira por dónde andas, no juegues conduciendo y no entres en propiedades privadas.</p><button onclick="hide()">Empezar</button>`)}
function moveChests(){S.chests=[];while(S.chests.length<4)spawn(S.chests.length?null:'c');save();draw()}
if('serviceWorker'in navigator&&window.self===window.top&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
// Actualización automática: si se publica una versión nueva, el juego se recarga solo (la partida está guardada).
(()=>{if(window.self!==window.top||location.protocol==='file:')return;let seen=null,pending=false;
 const stamp=async()=>{try{const r=await fetch('index.html',{method:'HEAD',cache:'no-store'});return r.ok?r.headers.get('last-modified')||r.headers.get('etag'):null}catch(e){return null}};
 async function check(){const now=await stamp();if(now){if(seen&&now!==seen)pending=true;else seen=now}
  if(pending&&document.getElementById('modal').style.display!=='flex'&&['enc','raid','screen'].every(i=>document.getElementById(i).hidden))location.reload()}
 check();setInterval(check,120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})})();
