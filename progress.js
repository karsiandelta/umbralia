// Progresión: experiencia y niveles, misiones diarias, reliquia que se carga andando y cartas brillantes.
const XP={c:10,r:25,e:60,l:150},TITLES=['Aprendiz','Rastreador','Explorador','Guardián','Hechicero','Archimago','Leyenda'];
const QUESTS=[['walk','Camina 500 m',500],['solve','Resuelve 3 enigmas',3],['perfect','Acierta 1 a la primera',1]];
const RELIC=300;
const level=()=>Math.floor(Math.sqrt((S.xp||0)/40))+1,floorXP=l=>40*(l-1)**2;
const title=()=>TITLES[Math.min(TITLES.length-1,Math.floor((level()-1)/3))];
function quests(){if(!S.q||S.q.day!==day())S.q={day:day(),have:{walk:0,solve:0,perfect:0},done:{},all:false};return S.q}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;const box=document.getElementById('toasts');box.append(e);while(box.children.length>2)box.firstChild.remove();setTimeout(()=>e.remove(),3200)}
function gain(n){const before=level();S.xp=(S.xp||0)+n;if(level()>before){spawn(level()%5===0?'e':'r');toast(`¡Nivel ${level()}! Aparece un cofre`);burst()}}
function advance(k,n){const q=quests(),[,name,goal]=QUESTS.find(x=>x[0]===k);q.have[k]+=n;
 if(!q.done[k]&&q.have[k]>=goal){q.done[k]=true;toast(`Misión: ${name} · +50 XP`);gain(50)}
 if(!q.all&&QUESTS.every(x=>q.done[x[0]])){q.all=true;spawn('e');toast('¡Las 3 misiones! Cofre épico en el mapa');burst()}}
function onWin(i,fails){const rar=CARDS[i][1],perfect=fails===0;S.shiny=S.shiny||{};
 const shiny=perfect&&Math.random()<.2;if(shiny)S.shiny[i]=true;
 const xp=Math.round(XP[rar]*(perfect?1.5:1)*(shiny?2:1));advance('solve',1);if(perfect)advance('perfect',1);gain(xp);return{xp,shiny,perfect}}
function onWalk(d){advance('walk',d);S.relic=(S.relic||0)+d;if(S.relic>=RELIC){S.relic%=RELIC;spawn('r');toast('¡Tu reliquia despierta! Cofre raro cerca');navigator.vibrate?.([100,60,100]);burst()}}
function hud(){const l=level(),q=quests(),a=floorXP(l),b=floorXP(l+1),pct=v=>Math.min(100,Math.max(0,v*100))+'%';
 document.getElementById('hud').innerHTML=`<div class="lvl"><b>${l}</b><div><span>${title()}</span><i><u style="width:${pct(((S.xp||0)-a)/(b-a))}"></u></i></div></div>
 <div class="lvl relic"><b>◆</b><div><span>Reliquia ${Math.round(S.relic||0)}/${RELIC} m</span><i><u style="width:${pct((S.relic||0)/RELIC)}"></u></i></div></div>`;
 document.getElementById('quests').innerHTML=QUESTS.map(([k,n,g])=>`<div class="quest ${q.done[k]?'ok':''}"><span>${q.done[k]?'✔':'○'} ${n}</span><small>${Math.min(g,Math.round(q.have[k]))}/${g}</small></div>`).join('')}
// Confeti
function burst(){const c=document.getElementById('fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const P=Array.from({length:110},()=>({x:c.width/2,y:c.height*.42,vx:(Math.random()-.5)*13,vy:-Math.random()*12-2,s:3+Math.random()*6,h:['#ffd34d','#7c5cff','#4fd8ff','#ff6fae','#7dff9b'][Math.random()*5|0],r:Math.random()*6}));let n=0;
 cancelAnimationFrame(burst.id);(function f(){g.clearRect(0,0,c.width,c.height);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.15;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.h;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}
  if(++n<90)burst.id=requestAnimationFrame(f);else g.clearRect(0,0,c.width,c.height)})()}
