// Guía de inicio, retos para cartas repetidas, canje y modo instalable.
const rnd=n=>Math.random()*n|0;
function repeatPuzzle(rar){const hard={c:0,r:1,e:2,l:3}[rar];
 const gens=[
  ()=>{const a=2+rnd(9),d=3+rnd(6)+hard*4;return{t:'text',q:`¿Qué número sigue? ${[0,1,2,3].map(i=>a+d*i).join(', ')}, …`,a:[String(a+d*4)],h:'Mira cuánto crece cada vez.'}},
  ()=>{const a=6+rnd(8)+hard*5,b=3+rnd(7),c=5+rnd(20);return{t:'text',q:`El mago pide: ${a} × ${b} + ${c}`,a:[String(a*b+c)],h:'Primero la multiplicación.'}},
  ()=>{const w=['DRAGON','BOSQUE','TESORO','CASTILLO','HECHIZO','LAGUNA','ESPADA','CORONA'][rnd(8)];let m;do{m=[...w].sort(()=>Math.random()-.5).join('')}while(m===w);return{t:'text',q:`Ordena las letras y descubre la palabra mágica: ${m}`,a:[w.toLowerCase()],h:'Empieza por '+w[0]+'.'}},
  ()=>({t:'lights',n:hard>1?4:3}),()=>({t:'simon',n:4+hard}),()=>({t:'slide',n:14+hard*12})];
 return gens[rnd(gens.length)]()}
const spare=()=>Object.values(S.own).reduce((s,n)=>s+n-1,0);
function trade(){if(spare()<3)return;let left=3;for(const k in S.own)while(left&&S.own[k]>1){S.own[k]--;left--}spawn('e');save();album();stats();draw();
 show('<h2>Canje hecho</h2><p>Ha aparecido un cofre épico en el mapa.</p><button onclick="hide()">Vale</button>')}
function intro(force){try{if(!force&&localStorage.getItem('umbralia_intro'))return;localStorage.setItem('umbralia_intro','1')}catch(e){}
 show(`<h2>Bienvenido a Umbralia</h2><p>1. Camina: tu personaje anda contigo. Acércate a un cofre.<br>2. Resuelve su enigma.<br>3. Colecciona las ${CARDS.length} cartas y decora tu casa.</p><p>En «Yo» puedes crear tu personaje con una foto.</p><p class="msg">Mira por dónde andas, no juegues conduciendo y no entres en propiedades privadas. Si un cofre cae en mal sitio, cámbialo.</p><button onclick="hide()">Empezar</button>`)}
function moveChests(){S.chests=[];while(S.chests.length<4)spawn(S.chests.length?null:'c');save();draw();hide()}
function helpBox(){show(`<h2>Ayuda</h2><div class="row"><button onclick="intro(true)">Cómo se juega</button><button class="s" onclick="moveChests()">Cambiar los cofres de sitio</button><button class="s" onclick="hide()">Cerrar</button></div>`)}
if('serviceWorker'in navigator&&window.self===window.top&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
// Actualización automática: si se publica una versión nueva, el juego se recarga solo (la partida está guardada).
(()=>{if(window.self!==window.top||location.protocol==='file:')return;let seen=null,pending=false;
 const stamp=async()=>{try{const r=await fetch('index.html',{method:'HEAD',cache:'no-store'});return r.ok?r.headers.get('last-modified')||r.headers.get('etag'):null}catch(e){return null}};
 async function check(){const now=await stamp();if(now){if(seen&&now!==seen)pending=true;else seen=now}
  if(pending&&document.getElementById('modal').style.display!=='flex'&&!document.querySelector('#avmsg')?.textContent.startsWith('Creando'))location.reload()}
 check();setInterval(check,120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})})();
