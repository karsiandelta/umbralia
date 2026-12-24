// Reglas del juego: partida guardada, criaturas, santuarios, objetos, huevos, cofres y GPS.
const $=i=>document.getElementById(i),KEY='umbralia1';
let S={own:{},chests:[],x:0,y:0,walk:0,streak:0,day:'',today:{walk:0,solved:0,claimed:0},n:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
// Las partidas anteriores se conservan: solo se añade lo nuevo que falte.
function upgradeSave(){const d={orbs:{q:30,l:5,s:2},honey:3,incense:1,incenseUntil:0,dust:500,ess:{},lv:{},wild:[],seen:{},shr:{},raids:{},eggs:[{km:500,walked:0}],buddy:null,buddyWalk:0,orbWalk:0,med:{},uid:1,mute:false,
  stats:{caught:0,spins:0,hatched:0,raids:0,solved:0}};
 const g=S.go=Object.assign({},d,{tasks:[],stamps:0,stampDay:''},S.go);g.orbs=Object.assign({},d.orbs,g.orbs);g.stats=Object.assign({},d.stats,g.stats);g.wild=(g.wild||[]).filter(w=>CARDS[w.id]);
 for(const k in S.own)g.seen[k]=1;S.chests=(S.chests||[]).filter(c=>CARDS[c.id])}
upgradeSave();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(o=0)=>new Date(Date.now()+o*864e5).toLocaleDateString('sv');
const rnd=n=>Math.random()*n|0;
const dist=c=>Math.hypot(c.x-S.x,c.y-S.y);
const ORBS={q:{name:'Orbe de cuarzo',k:1},l:{name:'Orbe de luna',k:1.5},s:{name:'Orbe solar',k:2.2}};
const ess=i=>S.go.ess[i]||0,cardLv=i=>S.go.lv[i]||1;
const basePower=i=>({c:100,r:180,e:300,l:500})[CARDS[i][1]]+(i*37)%60;
const power=(i,lv=cardLv(i),shiny=S.shiny?.[i])=>Math.round(basePower(i)*(1+.12*(lv-1))*(shiny?1.1:1)*(1+.05*(typeof mastery==='function'?mastery(i):0)+.02*(typeof hearts==='function'?hearts(i):0)));
const lvCost=i=>({dust:100*cardLv(i),ess:Math.ceil(cardLv(i)/2)+1});
const lvMax=()=>Math.min(20,level()+2);
function powerUp(i){const c=lvCost(i);if(cardLv(i)>=lvMax()||S.go.dust<c.dust||ess(i)<c.ess)return false;S.go.dust-=c.dust;S.go.ess[i]-=c.ess;S.go.lv[i]=cardLv(i)+1;save();sfx('win');return true}
function newDay(){if(S.day===day())return;S.streak=S.day===day(-1)?S.streak+1:1;S.day=day();S.today={walk:0,solved:0,claimed:0};
 spawn(S.streak>=3?'r':null);const g=S.go;g.orbs.q=Math.max(Math.min(g.orbs.q+10,Math.max(150,g.orbs.q)),20);g.honey++;if(S.streak%7===0){g.orbs.s+=5;addEgg(2000)}setTimeout(()=>toast(`Regalo del día ${S.streak}: +10 orbes y 1 miel`),900);save()}
function rarity(){S.n++;if(S.n%12==0)return'l';if(S.n%6==0)return'e';const r=Math.random();return r<.64?'c':r<.88?'r':r<.98?'e':'l'}
function spawn(force){const r=force||rarity();let pool=CARDS.map((c,i)=>i).filter(i=>CARDS[i][1]===r&&!evolved(i));
 const fresh=pool.filter(i=>!S.own[i]&&!S.chests.some(c=>c.id===i));if(fresh.length)pool=fresh;
 const a=Math.random()*6.283,d=50+Math.random()*130;S.chests.push({id:pool[rnd(pool.length)],x:S.x+Math.cos(a)*d,y:S.y+Math.sin(a)*d});
 if(S.chests.length>6)S.chests.shift()}
// ---------- Criaturas salvajes ----------
const featured=()=>'BFM'[Math.floor(Date.now()/864e5)%3];
function wildCard(rar){const pool=CARDS.map((c,i)=>i).filter(i=>CARDS[i][1]===rar&&!evolved(i)),night=isNight();
 const w=pool.map(i=>(NIGHT.includes(i)?night?3:.35:1)*(ELEM[i]===featured()?2:1)*(S.own[i]?1:1.3));let r=Math.random()*w.reduce((a,b)=>a+b,0);
 for(let n=0;n<pool.length;n++)if((r-=w[n])<=0)return pool[n];return pool[0]}
function spawnWild(near){const r=Math.random(),rar=r<.66?'c':r<.89?'r':r<.98?'e':'l',a=Math.random()*6.283,d=near?14+Math.random()*(REACH-18):REACH+5+Math.random()*120;
 const id=wildCard(rar);S.go.wild.push({uid:S.go.uid++,id,x:S.x+Math.cos(a)*d,y:S.y+Math.sin(a)*d,exp:Date.now()+(240+rnd(360))*1000,shiny:Math.random()<1/40});S.go.seen[id]=S.go.seen[id]||1;announce(S.go.wild.at(-1))}
let lastNear=0;
function announce(w){const r=CARDS[w.id][1];if((r==='e'||r==='l')&&gpsOn){toast(`¡Algo ${r==='l'?'legendario':'épico'} ha aparecido cerca!`);navigator.vibrate?.([80,60,80]);sfx('boom')}}
function tickWild(){const g=S.go,now=Date.now(),before=g.wild.map(w=>w.uid).join();g.wild=g.wild.filter(w=>w.exp>now&&dist(w)<260);
 const target=g.incenseUntil>now?12:7,filling=g.wild.length<3;
 if(!g.wild.some(w=>dist(w)<=REACH)&&now-lastNear>(g.incenseUntil>now?8000:25000)&&g.wild.length<target+2){lastNear=now;spawnWild(true)}
 while(g.wild.length<target){spawnWild(false);if(!filling)break}
 return before!==g.wild.map(w=>w.uid).join()}
// ---------- Santuarios y grietas: lugares fijos del mundo real ----------
let origin=null;
const DLAT=.0011;
const chash=(a,b,c)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483029);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const SHRINE_NAMES=[['Fuente','Fuente'],['Menhir','Menhir'],['Arco','Arco'],['Altar','Altar'],['Seta','Seta antigua']],SHRINE_OF=['del Alba','de las Hadas','del Cuervo','de la Luna Rota','del Viajero','de los Susurros','del Trébol','de la Brasa','del Eco','de las Mareas','del Búho','de la Escarcha'];
let spotCache={key:'',list:[]};
function visibleSpots(){if(!origin)return[];const cos=Math.cos(origin.la*Math.PI/180),dlon=DLAT/Math.cos(Math.round(origin.la)*Math.PI/180);
 const la=origin.la-(S.y-origin.y)/110540,lo=origin.lo+(S.x-origin.x)/(111320*cos),ci=Math.floor(la/DLAT),cj=Math.floor(lo/dlon),hour=Math.floor(Date.now()/36e5);
 for(const k in S.go.raids)if(S.go.raids[k]<hour)delete S.go.raids[k];
 const key=[ci,cj,hour,origin.la,origin.x,Object.keys(S.go.raids).length,JSON.stringify(S.go.raids)].join();if(spotCache.key===key)return spotCache.list;
 const list=[];for(let i=ci-2;i<=ci+2;i++)for(let j=cj-2;j<=cj+2;j++){if(chash(i,j,1)>.6)continue;
  const pla=(i+.15+.7*chash(i,j,2))*DLAT,plo=(j+.15+.7*chash(i,j,3))*dlon,type=chash(i,j,4)*5|0,k=i+':'+j;
  const s={key:k,type,name:SHRINE_NAMES[type][1]+' '+SHRINE_OF[chash(i,j,5)*SHRINE_OF.length|0],x:origin.x+(plo-origin.lo)*111320*cos,y:origin.y-(pla-origin.la)*110540};
  if(chash(i,j,6)<.14&&chash(i,j,hour)<.6&&S.go.raids[k]!==hour){const pool=CARDS.map((c,n)=>n).filter(n=>!evolved(n)&&CARDS[n][1]===(chash(j,i,hour)<.45?'r':chash(j,i,hour)<.85?'e':'l'));s.rift={card:pool[chash(i+hour,j,7)*pool.length|0],hour}}
  list.push(s)}
 spotCache={key,list};return list}
const SHRINE_WAIT=5*60e3;
const shrineReady=s=>Date.now()-(S.go.shr[s.key]||0)>SHRINE_WAIT;
// ---------- Objetos y huevos ----------
function addEgg(km){if(S.go.eggs.length>=6)return false;S.go.eggs.push({km,walked:0});return true}
function spinReward(s){const g=S.go,got={q:2+rnd(3)},r=Math.random;S.go.shr[s.key]===undefined&&(got.first=true);
 if(r()<.3)got.l=1+rnd(2);if(r()<.07)got.s=1;if(r()<.25)got.honey=1;if(r()<.05)got.incense=1;
 if(r()<.22){const km=[500,500,500,1000,1000,2000][rnd(6)];if(addEgg(km))got.egg=km}
 g.orbs.q+=got.q;g.orbs.l+=got.l||0;g.orbs.s+=got.s||0;g.honey+=got.honey||0;g.incense+=got.incense||0;g.shr[s.key]=Date.now();
 for(const k in g.shr)if(Date.now()-g.shr[k]>30*864e5)delete g.shr[k];
 g.stats.spins++;advance('spin',1);taskEvent('spin',1);got.task=newTask();gain(got.first?60:20);checkMedals();save();return got}
const hatchQueue=[];
function walkItems(d){const g=S.go;g.orbWalk+=d;while(g.orbWalk>=120){g.orbWalk-=120;if(g.orbs.q<150)g.orbs.q++}
 g.eggs.slice(0,2).forEach(e=>e.walked+=d);for(const e of g.eggs.slice(0,2))if(e.walked>=e.km){g.eggs.splice(g.eggs.indexOf(e),1);hatchQueue.push(e)}
 if(g.buddy!=null){g.buddyWalk+=d;if(g.buddyWalk>=250){g.buddyWalk-=250;g.ess[g.buddy]=ess(g.buddy)+1;toast(`${CARDS[g.buddy][0]} te trae 1 esencia`)}}}
function hatch(e){const r=Math.random(),rar=e.km<=500?r<.6?'c':r<.95?'r':'e':e.km<=1000?r<.55?'r':r<.95?'e':'l':r<.7?'e':'l';
 const i=wildCard(rar),shiny=Math.random()<1/15,xp=e.km/5;const res=addCreature(i,shiny,{ess:8,dust:e.km,xp});S.go.stats.hatched++;checkMedals();save();sfx('win');burst();
 show(`<h2>¡El huevo se ha abierto!</h2><div class="big reveal">${cardSVG(i,false,shiny)}</div><p class="msg">${res.fresh?'¡Criatura nueva! ':''}+${res.ess} esencias · +${e.km} polvo · +${xp} XP</p><button onclick="hide()">Guardar</button>`)}
// Añade una criatura a la colección y reparte los premios
function addCreature(i,shiny,o){const fresh=!S.own[i];S.own[i]=(S.own[i]||0)+1;S.go.seen[i]=1;if(shiny){S.shiny=S.shiny||{};S.shiny[i]=true}
 S.go.ess[i]=ess(i)+o.ess;S.go.dust+=o.dust;gain(o.xp+(fresh?100:0));return{fresh,ess:o.ess}}
// ---------- Ventanas ----------
function show(h){$('box').innerHTML=h;$('modal').style.display='flex'}
let timers=[];function hide(){timers.forEach(clearTimeout);timers=[];$('modal').style.display='none'}
const busyScreen=()=>!$('screen').hidden||!$('enc').hidden||!$('raid').hidden||document.hidden;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.!¡¿?°º]/g,'').trim();
// Pinta un enigma o puzle dentro de z. say = mensajes, win = resuelto, miss = fallo (opcional).
function runPuzzle(z,p,say,win,miss){let fails=0;const wrong=()=>{fails++;if(miss&&miss(fails))return;say(fails>=2&&p.h?'Pista: '+p.h:'No es eso. Prueba otra vez.')},ok=()=>win(fails);
 if(p.t==='text'){z.innerHTML=`<p>${p.q}</p><form><input autocomplete="off" aria-label="Respuesta"><button>Responder</button></form>`;
  z.querySelector('form').onsubmit=e=>{e.preventDefault();p.a.map(norm).includes(norm(z.querySelector('input').value))?ok():wrong()}}
 if(p.t==='pick'){z.innerHTML=`<p style="white-space:pre-line">${p.q}</p><div class="row"></div>`;
  p.o.forEach((o,n)=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>n===p.a?ok():wrong();z.lastChild.append(b)})}
 const grid=(n,cnt,fn)=>{const d=document.createElement('div');d.className='pz';d.style.gridTemplateColumns=`repeat(${n},1fr)`;z.append(d);
  return[...Array(cnt)].map((_,j)=>{const b=document.createElement('button');b.className='s';b.onclick=()=>fn(j);d.append(b);return b})};
 if(p.t==='lights'){const n=p.n,v=Array(n*n).fill(false);z.innerHTML='<p>Apaga todas las luces. Cada toque cambia esa casilla y sus vecinas.</p>';
  const flip=j=>{const x=j%n,y=j/n|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<n&&Y<n)v[Y*n+X]^=1})};
  do{for(let j=0;j<n*n;j++)if(Math.random()<.4)flip(j)}while(!v.some(Boolean));
  const paint=()=>bs.forEach((b,j)=>b.classList.toggle('on',!!v[j]));
  const bs=grid(n,n*n,j=>{flip(j);paint();if(!v.some(Boolean))ok()});paint()}
 if(p.t==='slide'){z.innerHTML='<p>Ordena del 1 al 8, con el hueco al final.</p>';const v=[1,2,3,4,5,6,7,8,0];
  const adj=(a,b)=>Math.abs(a%3-b%3)+Math.abs((a/3|0)-(b/3|0))===1,sw=j=>{const h=v.indexOf(0);if(adj(h,j)){v[h]=v[j];v[j]=0;return true}},done=()=>v.join()==='1,2,3,4,5,6,7,8,0';
  let prev=-1;for(let m=0;m<p.n||done();){const j=rnd(9),h=v.indexOf(0);if(j!==prev&&sw(j)){prev=h;m++}}
  const paint=()=>bs.forEach((b,j)=>{b.textContent=v[j]||'';b.style.visibility=v[j]?'':'hidden'});
  const bs=grid(3,9,j=>{if(sw(j)){paint();if(done())ok()}});paint()}
 if(p.t==='simon'){z.innerHTML=`<p>Mira la secuencia de ${p.n} luces y repítela.</p>`;const seq=[...Array(p.n)].map(()=>rnd(4));let pos=0,busy=true;
  const flash=j=>{bs[j].classList.add('on');timers.push(setTimeout(()=>bs[j].classList.remove('on'),350))};
  const play=()=>{timers.forEach(clearTimeout);timers=[];bs.forEach(b=>b.classList.remove('on'));busy=true;pos=0;seq.forEach((j,n)=>timers.push(setTimeout(()=>flash(j),600+n*600)));timers.push(setTimeout(()=>{busy=false;say('Tu turno')},600+p.n*600))};
  const bs=grid(2,4,j=>{if(busy)return;flash(j);if(seq[pos]!==j){busy=true;say('Fallaste. Pulsa «Ver otra vez».');fails++;miss&&miss(fails)}else if(++pos===p.n)ok()});
  ['▲','●','■','★'].forEach((s,j)=>bs[j].textContent=s);
  const b=document.createElement('button');b.textContent='Ver otra vez';b.onclick=play;z.append(b);play()}}
function puzzle(c){const i=c.id,k=CARDS[i],p=S.own[i]?c.p||(c.p=repeatPuzzle(k[1])):k[4];
 show(`<h2 style="color:${R[k[1]][1]}">Cofre · carta ${R[k[1]][0].toLowerCase()}</h2><div id="pz"></div><p class="msg" id="msg"></p><button class="s" onclick="hide()">Dejarlo para luego</button>`);
 runPuzzle($('pz'),p,t=>$('msg').textContent=t,fails=>{sfx('win');S.own[i]=(S.own[i]||0)+1;S.go.seen[i]=1;S.go.ess[i]=ess(i)+3;S.go.orbs.q+=5;S.go.dust+=100;
  S.chests.splice(S.chests.indexOf(c),1);spawn();const got=onWin(i,fails);checkMedals();save();draw();burst();
  show(`<h2>${got.shiny?'¡Carta brillante!':'¡Carta conseguida!'}</h2><div class="big reveal">${cardSVG(i,false,got.shiny)}</div><p class="msg">+${got.xp} XP · +5 orbes · +100 polvo${got.perfect?' · ¡A la primera!':''}</p><div class="row"><button onclick="hide()">Guardar</button></div>`)})}
// ---------- Andar, tocar y GPS ----------
let gpsOn=false,last=null,target=null,lastFast=0,fastRun=0,watch=null,note='';
const PREVIEW=window.self!==window.top;
const tooFast=()=>Date.now()-lastFast<15000;
function draw(){hud();syncWorld()}
function move(x,y){const d=Math.hypot(x-S.x,y-S.y);S.x=x;S.y=y;S.today.walk+=d;S.walk+=d;onWalk(d);save();draw()}
setInterval(()=>{if(!target||gpsOn||busyScreen())return;const dx=target.x-S.x,dy=target.y-S.y,d=Math.hypot(dx,dy);if(d<2){move(target.x,target.y);target=null}else move(S.x+dx/d*Math.min(d,2.2),S.y+dy/d*Math.min(d,2.2))},60);
function onTapGround(x,y){if(PREVIEW)target={x,y}}
function onTapThing(kind,ref){sfx('tap');if(tooFast())return toast('Vas muy deprisa. Juega parado o andando.');
 const d=Math.round(dist(ref)),limit=kind==='rift'?REACH+20:REACH+4;
 if(d>limit){if(PREVIEW)target={x:ref.x,y:ref.y};return toast(`Acércate un poco más: está a ${d} m`)}
 if(kind==='wild')openEncounter({card:ref.id,shiny:ref.shiny,wild:ref});else if(kind==='chest')puzzle(ref);else if(kind==='shrine')openShrine(ref);else openRaid(ref)}
function removeWild(w){S.go.wild=S.go.wild.filter(x=>x!==w);save();syncWorld()}
function startGPS(){const no=()=>{note='Aquí no se puede usar el GPS.';hud()};if(!navigator.geolocation)return no();
 navigator.wakeLock?.request('screen').catch(()=>{});
 if(watch!==null)navigator.geolocation.clearWatch(watch);$('gps').hidden=true;
 watch=navigator.geolocation.watchPosition(p=>{const{latitude:la,longitude:lo,accuracy:ac}=p.coords;$('gps').hidden=true;
  if(ac>(gpsOn?50:500)){note='Señal GPS débil: sal a un sitio abierto.';return hud()}note=ac>50?'Señal GPS débil: sal a un sitio abierto.':'';
  const first=!gpsOn;gpsOn=true;target=null;
  if(first){origin={la,lo,x:S.x,y:S.y};last={x:S.x,y:S.y,t:p.timestamp};streets(origin);tickWild();draw()}
  const x=origin.x+(lo-origin.lo)*111320*Math.cos(origin.la*Math.PI/180),y=origin.y-(la-origin.la)*110540,d=Math.hypot(x-last.x,y-last.y);
  if(ac>50||d<Math.max(3,Math.min(12,ac*.4)))return;const now=p.timestamp,fast=d/Math.max(1,(now-last.t)/1000)>4.5;last={x,y,t:now};
  fastRun=fast?fastRun+1:0;if(fastRun>1)lastFast=Date.now();// un salto suelto del GPS no bloquea el juego
  if(d>100||fast){S.x=x;S.y=y;tickWild();save();draw();if(fastRun===2)toast('Vas muy deprisa: así no suma distancia.')}else move(x,y)},
  er=>{if(er.code===1){$('gps').hidden=false}note=er.code===1?'Ubicación denegada. Actívala en los ajustes.':'Buscando señal GPS… sal a un sitio abierto.';hud()},{enableHighAccuracy:true,maximumAge:1000})}
// ---------- Interfaz del mapa ----------
let nearBefore=0;
function hud(){const l=level(),a=floorXP(l),b=floorXP(l+1),pct=Math.min(1,Math.max(0,((S.xp||0)-a)/(b-a)));
 $('lvl').textContent=l;$('ttl').textContent=title();$('xpring').style.setProperty('--p',pct*100+'%');
 $('orbs').textContent=S.go.orbs.q+S.go.orbs.l+S.go.orbs.s;$('relicbar').style.width=(S.relic||0)/RELIC*100+'%';
 const near=S.go.wild.filter(w=>dist(w)<=REACH).length+S.chests.filter(c=>dist(c)<=REACH).length;if(near>nearBefore&&gpsOn)navigator.vibrate?.(150);nearBefore=near;
 const inc=S.go.incenseUntil-Date.now();
 $('hint').innerHTML=note||(tooFast()?'Vas muy deprisa: el juego se pausa.':!gpsOn&&!PREVIEW?'Buscando tu posición GPS…':inc>0?`Incienso: ${Math.ceil(inc/60000)} min`:`Hoy abundan las criaturas de ${EN[featured()][0]} ${EN[featured()][1]}`);
 const list=S.go.wild.slice().sort((a,b)=>dist(a)-dist(b)).slice(0,3),key=list.map(w=>w.uid+':'+Math.round(dist(w)/10)).join();
 if($('radar').dataset.k!==key){$('radar').dataset.k=key;$('radar').innerHTML='<small>Cerca</small>'+list.map(w=>`<span><img src="${creatureImg(w.id,w.shiny).src}" alt="${CARDS[w.id][0]}"><i>${Math.round(dist(w)/10)*10} m</i></span>`).join('')}}
// Que la pantalla siga encendida al volver al juego
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&gpsOn)navigator.wakeLock?.request('screen').catch(()=>{})});
function tick(){if(document.hidden)return;if(!busyScreen()&&(gpsOn||PREVIEW)){if(tickWild())save();draw()}
 if(hatchQueue.length&&!busyScreen()&&$('modal').style.display!=='flex')hatch(hatchQueue.shift())}
