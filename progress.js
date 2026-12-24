// Progresión: experiencia y niveles, misiones diarias, medallas, reliquia que se carga andando y confeti.
const XP={c:10,r:25,e:60,l:150},TITLES=['Aprendiz','Rastreador','Explorador','Guardián','Hechicero','Archimago','Leyenda'];
const QUESTS=[['walk','Camina 500 m',500],['catch','Captura 5 criaturas',5],['spin','Gira 3 santuarios',3],['solve','Resuelve 2 enigmas',2]];
const MEDALS=[['caught','Cazador de criaturas',[10,50,200]],['species','Sabio del bestiario',[10,25,42]],['km','Caminante (km)',[5,25,100]],['spins','Peregrino de santuarios',[10,60,250]],
 ['hatched','Cuidador de huevos',[3,15,50]],['raids','Cierra grietas',[1,10,40]],['solved','Maestro de enigmas',[5,25,100]],['shiny','Brillo raro',[1,5,20]]];
const RELIC=300;
const level=()=>Math.floor(Math.sqrt((S.xp||0)/40))+1,floorXP=l=>40*(l-1)**2;
const title=()=>TITLES[Math.min(TITLES.length-1,Math.floor((level()-1)/3))];
function quests(){if(!S.q||S.q.day!==day())S.q={day:day(),have:{},done:{},all:false};return S.q}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;const box=document.getElementById('toasts');box.append(e);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>e.remove(),3200)}
function gain(n){const before=level();S.xp=(S.xp||0)+n;if(level()>before){spawn(level()%5===0?'e':'r');S.go.orbs.q+=15;if(level()%3===0)S.go.orbs.l+=5;if(level()%5===0)S.go.orbs.s+=3;toast(`¡Nivel ${level()}! +15 orbes y un cofre`);burst();sfx('level')}}
function advance(k,n){const q=quests(),m=QUESTS.find(x=>x[0]===k);if(!m)return;const[,name,goal]=m;q.have[k]=(q.have[k]||0)+n;
 if(!q.done[k]&&q.have[k]>=goal){q.done[k]=true;S.go.orbs.q+=5;toast(`Misión: ${name} · +50 XP, +5 orbes`);gain(50)}
 if(!q.all&&QUESTS.every(x=>q.done[x[0]])){q.all=true;spawn('e');S.go.orbs.l+=5;S.go.honey+=2;addEgg(2000);toast('¡Todas las misiones! Cofre épico y huevo de 2 km');burst()}}
const statValue=k=>k==='species'?Object.keys(S.own).length:k==='km'?(S.walk||0)/1000:k==='shiny'?Object.keys(S.shiny||{}).length:S.go.stats[k]||0;
const medalTier=k=>MEDALS.find(m=>m[0]===k)[2].filter(t=>statValue(k)>=t).length;
function checkMedals(){for(const[k,name]of MEDALS){const t=medalTier(k);if(t>(S.go.med[k]||0)){S.go.med[k]=t;S.go.dust+=t*500;toast(`Medalla de ${['bronce','plata','oro'][t-1]}: ${name} · +${t*500} polvo`);sfx('level')}}}
// Premio de un cofre resuelto
function onWin(i,fails){const rar=CARDS[i][1],perfect=fails===0;S.shiny=S.shiny||{};
 const shiny=perfect&&Math.random()<.2;if(shiny)S.shiny[i]=true;
 const xp=Math.round(XP[rar]*(perfect?1.5:1)*(shiny?2:1));S.go.stats.solved++;advance('solve',1);gain(xp);return{xp,shiny,perfect}}
function onWalk(d){advance('walk',d);taskEvent('walk',d);S.relic=(S.relic||0)+d;if(S.relic>=RELIC){S.relic%=RELIC;spawn('r');toast('¡Tu reliquia despierta! Cofre raro cerca');navigator.vibrate?.([100,60,100]);burst()}walkItems(d)}
// Confeti
function burst(){const c=document.getElementById('fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const P=Array.from({length:110},()=>({x:c.width/2,y:c.height*.42,vx:(Math.random()-.5)*13,vy:-Math.random()*12-2,s:3+Math.random()*6,h:['#ffd34d','#7c5cff','#4fd8ff','#ff6fae','#7dff9b'][Math.random()*5|0],r:Math.random()*6}));let n=0;
 cancelAnimationFrame(burst.id);(function f(){g.clearRect(0,0,c.width,c.height);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.15;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.h;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}
  if(++n<90)burst.id=requestAnimationFrame(f);else g.clearRect(0,0,c.width,c.height)})()}
// Sonidos propios, generados en el móvil
const SFX={win:[523,659,784,1047],level:[392,523,659,784,1047],tap:[660],throw:[300,420],hit:[880,660],wobble:[240,200],fail:[300,220,160],spin:[523,784,1175],boom:[110,82]};
function sfx(n){if(S.go?.mute)return;try{const a=sfx.a||(sfx.a=new AudioContext());a.resume?.();SFX[n].forEach((f,i)=>{const o=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.09;o.type=n==='boom'||n==='wobble'?'square':'triangle';o.frequency.value=f;v.gain.setValueAtTime(n==='boom'?.08:.13,t);v.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(v).connect(a.destination);o.start(t);o.stop(t+.31)})}catch(e){}}
