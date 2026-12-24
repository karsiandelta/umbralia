// Aventura: motivos para salir y para volver. Evento del día, rastros, manadas, reto semanal,
// maestría, colecciones, primeros pasos y combate por estrellas. Nada se pierde por no entrar y nada se paga.
const G=()=>S.go;
(()=>{const g=S.go,d={count:{},sets:{},prints:1,printDay:'',trail:null,week:null,firstCatch:'',firstSpin:'',combo:0,best:0,guide:null,swarmAt:0,floor:1,exp:[],love:{},petDay:'',riddle:{day:'',done:0,p:null},wise:0,log:{day:'',caught:0,spins:0,walk:0,prev:null}};for(const k in d)if(g[k]===undefined)g[k]=d[k]})();
// ---------- Evento de cada día de la semana y hora mágica ----------
const EVENTS=[
 ['Domingo dorado','Las capturas dan el doble de experiencia','sun'],
 ['Lunes de esencias','Las capturas dan el doble de esencias','drop'],
 ['Martes de polvo','Las capturas dan el doble de polvo','dust'],
 ['Miércoles de santuarios','Cada santuario da el doble de orbes','orb'],
 ['Jueves de nidos','Los huevos avanzan un 50 % más deprisa','eggs'],
 ['Viernes brillante','Salen el triple de criaturas brillantes','spark'],
 ['Sábado de manadas','Las manadas aparecen mucho más a menudo','paw']];
const today=()=>new Date().getDay(),magicHour=()=>new Date().getHours()===18;
// ---------- Diario ----------
function logDay(){const l=G().log;if(l.day!==day()){l.prev=l.day?{day:l.day,caught:l.caught,spins:l.spins,walk:l.walk}:null;Object.assign(l,{day:day(),caught:0,spins:0,walk:0})}return l}
// ---------- Maestría por criatura ----------
const MASTERY=[3,10,25];
const caughtCount=i=>Math.max(G().count[i]||0,S.own[i]||0);
const mastery=i=>MASTERY.filter(n=>caughtCount(i)>=n).length;
const stars=i=>'★'.repeat(mastery(i))+'☆'.repeat(3-mastery(i));
{const base=addCreature;addCreature=function(i,shiny,o){const before=mastery(i);G().count[i]=caughtCount(i)+1;const res=base(i,shiny,o),now=mastery(i);
 if(now>before){const dust=[300,1000,2500][now-1];G().dust+=dust;G().ess[i]=ess(i)+5;setTimeout(()=>{toast(`Maestría ${'★'.repeat(now)} de ${CARDS[i][0]}: +5 % de poder y ${dust} polvo`);sfx('level')},700)}return res}}
// ---------- Colecciones ----------
const SETS=[
 ['Vecinos del estanque',[1,24,20,30,10],{dust:1500,s:3}],
 ['Bichos de jardín',[3,7,21,22],{dust:800,l:5}],
 ['Trastos encantados',[26,28,13,5],{dust:1200,print:1}],
 ['Bosque antiguo',[0,2,31,29],{dust:1200,egg:2000}],
 ['Corazones de brasa',[6,27,14,33],{dust:1500,s:3}],
 ['Cielo nocturno',[4,12,32,25],{dust:1500,print:2}],
 ['Grandes leyendas',[18,19,35],{dust:5000,s:10}],
 ['Despertares',[36,37,38,39,40,41],{dust:5000,s:10}]];
const has=i=>!!S.own[i]||!!G().count[i];
const rewardList=r=>[r.dust&&`${r.dust} polvo`,r.l&&`${r.l} orbes de luna`,r.s&&`${r.s} orbes solares`,r.egg&&`huevo de ${r.egg/1000} km`,r.print&&`${r.print} huella${r.print>1?'s':''}`,r.q&&`${r.q} orbes`,r.honey&&`${r.honey} mieles`,r.incense&&`${r.incense} incienso`].filter(Boolean).join(', ');
function give(r){const g=G();g.dust+=r.dust||0;g.orbs.q+=r.q||0;g.orbs.l+=r.l||0;g.orbs.s+=r.s||0;g.honey+=r.honey||0;g.incense+=r.incense||0;g.prints=Math.min(5,g.prints+(r.print||0));if(r.egg&&!addEgg(r.egg))g.dust+=r.egg}
function claimSet(n){const[name,ids,r]=SETS[n];if(G().sets[n]||!ids.every(has))return;G().sets[n]=1;give(r);gain(300);save();burst();sfx('level');toast(`Colección «${name}»: ${rewardList(r)}`);openScreen('sets')}
// ---------- Reto semanal de caminata (solo premia, nunca quita) ----------
const WEEK=[[3000,{l:8,dust:600,print:1}],[8000,{egg:2000,dust:1500,incense:1}],[15000,{s:10,dust:3000,print:2}]];
const monday=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toLocaleDateString('sv')};
function week(){const g=G();if(!g.week||g.week.k!==monday())g.week={k:monday(),m:0,done:0};return g.week}
{const base=walkItems;walkItems=function(d){if(today()===4)G().eggs.slice(0,2).forEach(e=>e.walked+=d*.5);
 const w=week();w.m+=d;logDay().walk+=d;while(w.done<WEEK.length&&w.m>=WEEK[w.done][0]){const[m,r]=WEEK[w.done++];give(r);burst();sfx('level');toast(`Reto semanal: ${m/1000} km · ${rewardList(r)}`)}base(d)}}
// ---------- Extras de cada captura ----------
function catchBonus(e){const g=G(),lines=[];let xp=0,dust=0,ess=0;const base=XP[e.rar],[es,du]=GAIN[e.rar];
 if(g.firstCatch!==day()){g.firstCatch=day();xp+=base*2+100;dust+=du*2;lines.push('Primera captura del día: triple premio')}
 if(e.bonus>1.3){g.combo++;g.best=Math.max(g.best,g.combo);if(g.combo>1){const x=Math.min(g.combo,10)*10;xp+=x;lines.push(`Racha de buenos lanzamientos ×${g.combo}: +${x} XP`)}}else g.combo=0;
 if(today()===0){xp+=base;lines.push('Domingo dorado: experiencia doble')}if(today()===1){ess+=es;lines.push('Lunes de esencias: esencias dobles')}if(today()===2){dust+=du;lines.push('Martes de polvo: polvo doble')}
 if(e.critical){xp+=50;lines.push('Captura crítica: +50 XP')}
 if(e.special)g.stats.trails=(g.stats.trails||0)+1;
 if(e.bonus>1.3)advance('great',1);
 logDay().caught++;return{xp,dust,ess,lines}}
{const base=spinReward;spinReward=function(s){const g=G(),first=g.firstSpin!==day(),got=base(s);logDay().spins++;
 if(first){g.firstSpin=day();got.q+=5;got.l=(got.l||0)+2;g.orbs.q+=5;g.orbs.l+=2;setTimeout(()=>toast('Primer santuario del día: +5 orbes y 2 de luna'),600)}
 if(today()===3){g.orbs.q+=got.q;got.q*=2}
 if(g.prints<5&&Math.random()<.08){g.prints++;setTimeout(()=>toast('¡Has encontrado una huella misteriosa! Síguela desde Aventura'),1200)}save();return got}}
{const base=spawnWild;spawnWild=function(near){base(near);if(today()===5&&Math.random()<.05)G().wild.at(-1).shiny=true}}
// ---------- Manadas: de repente aparecen muchas de la misma ----------
const swarmGap=()=>(today()===6?5:14)*6e4*(.7+Math.random()*.6);
function swarm(){const r=Math.random()<.75?'c':'r',id=wildCard(r);for(let k=0;k<5;k++){const a=k*1.26+Math.random(),d=k<2?18+Math.random()*16:45+Math.random()*60;
  G().wild.push({uid:G().uid++,id,x:S.x+Math.cos(a)*d,y:S.y+Math.sin(a)*d,exp:Date.now()+3e5,shiny:Math.random()<1/25,swarm:1})}
 G().seen[id]=1;toast(`¡Manada de ${CARDS[id][0]}! Se irá en 5 minutos`);navigator.vibrate?.([60,50,60,50,120]);sfx('level');save();draw()}
// ---------- Rastros: seguir unas huellas hasta una criatura especial ----------
const geoAt=(x,y)=>({la:origin.la-(y-origin.y)/110540,lo:origin.lo+(x-origin.x)/(111320*Math.cos(origin.la*Math.PI/180))});
const trailPos=()=>{const t=G().trail;if(!t||!origin)return null;return{x:origin.x+(t.lo-origin.lo)*111320*Math.cos(origin.la*Math.PI/180),y:origin.y-(t.la-origin.la)*110540}};
function aim(t){const a=Math.random()*6.283,d=220+Math.random()*230;Object.assign(t,geoAt(S.x+Math.cos(a)*d,S.y+Math.sin(a)*d));t.from=Math.round(d)}
function startTrail(){const g=G();if(g.trail||!g.prints)return;if(!origin)return toast('Espera a tener señal GPS');g.prints--;
 g.trail={card:wildCard(Math.random()<.15?'l':'e'),shiny:Math.random()<1/10};aim(g.trail);save();closeScreen();sfx('spin');toast('Las huellas empiezan aquí. ¡Sigue la flecha!')}
function moveTrail(){if(!G().trail||!origin)return;aim(G().trail);save();toast('Las huellas van ahora hacia otro lado')}
function investigate(){const t=G().trail,p=trailPos();if(!p||EN_)return;if(tooFast())return toast('Vas muy deprisa. Juega parado o andando.');if(dist(p)>REACH)return;
 openEncounter({card:t.card,shiny:t.shiny,special:true});say('¡Has llegado al final del rastro! No huirá')}
function endTrail(){G().trail=null;save()}
// ---------- Primeros pasos para quien empieza ----------
const STARTERS=[21,6,24];
const STEPS=[
 {t:'Atrapa una criatura: tócala y lanza el orbe',ok:()=>G().stats.caught>0,r:{q:10,honey:2}},
 {t:'Gira un santuario (acércate a menos de 40 m)',ok:()=>G().stats.spins>0,r:{l:5}},
 {t:'Mejora una criatura en el Bestiario',ok:()=>Object.values(G().lv).some(v=>v>1),r:{dust:500}},
 {t:'Camina 200 metros',ok:()=>S.walk-G().guide.walk0>=200,r:{incense:1,print:1}},
 {t:'Resuelve el enigma de un cofre',ok:()=>G().stats.solved>0,r:{egg:1000,dust:500}}];
function chooseStarter(){show(`<h2>Elige tu primer compañero</h2><p>Te seguirá por el mapa y te traerá esencias al andar.</p><div class="starters">${STARTERS.map(i=>`<button class="s" data-i="${i}"><img alt="" src="${creatureImg(i).src}"><b>${CARDS[i][0]}</b><small style="color:${EN[ELEM[i]][2]}">${EN[ELEM[i]][1]} ${EN[ELEM[i]][0]}</small></button>`).join('')}</div>`);
 $('box').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,g=G();S.own[i]=1;g.count[i]=1;g.seen[i]=1;g.buddy=i;g.ess[i]=10;g.dust+=300;g.guide={step:0,walk0:S.walk};save();draw();hide();sfx('win');burst();toast(`¡${CARDS[i][0]} se une a ti!`)})}
const isNew=()=>!G().guide&&!G().stats.caught&&!Object.keys(S.own).length;
{const base=intro;intro=function(force){if(!force&&isNew()){try{localStorage.setItem('umbralia_intro2','1')}catch(e){}return chooseStarter()}base(force)}}
const guideLeft=()=>{const g=G().guide;return g?STEPS.map((s,n)=>n).filter(n=>!(g.done||{})[n]):[]};
function checkGuide(){const g=G().guide;if(!g||busyScreen())return;g.done=g.done||{};const n=guideLeft().find(n=>STEPS[n].ok());if(n===undefined)return;const s=STEPS[n];g.done[n]=1;give(s.r);gain(60);save();sfx('level');burst();toast(`¡Hecho! Premio: ${rewardList(s.r)}`);if(!guideLeft().length)setTimeout(()=>toast('Ya sabes todo lo básico. ¡A explorar Umbralia!'),1500)}
// ---------- Avisos en el mapa ----------
document.body.insertAdjacentHTML('beforeend','<div id="quest"><button id="guidechip" hidden></button><div id="trailchip" hidden><span id="arrow"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M22 12L4 3l4 9-4 9z" fill="#ffcf5c" stroke="#1b1140" stroke-width="1.5" stroke-linejoin="round"/></svg></span><span id="trailtxt"></span><button id="trailgo" hidden>¡Investigar!</button><button id="trailmove" class="s" aria-label="No puedo llegar: cambiar de sitio">↻</button></div></div>');
$('guidechip').onclick=()=>openScreen('aventura');$('trailgo').onclick=investigate;$('trailmove').onclick=moveTrail;
let marks=null;
function trailMarks(){if(!W)return null;if(marks)return marks;const g=new THREE.Group(),col=basic('#ffd34d',{transparent:true,opacity:.95,depthWrite:false});
 const steps=[0,1,2,3,4].map(n=>{const p=new THREE.Group();[[0,0,1.5],[-1.2,1.9,.55],[0,2.4,.6],[1.2,1.9,.55]].forEach(([x,z,r])=>{const m=mesh(new THREE.CircleGeometry(r,10),col,x,0,-z,p);m.rotation.x=-Math.PI/2});g.add(p);return p});
 const beam=mesh(new THREE.CylinderGeometry(2,5,70,14,1,true),basic('#ffd34d',{transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}),0,35,0,g);W.scene.add(g);return marks={g,steps,beam}}
function trailFrame(){const m=trailMarks();let p=trailPos();if(p&&dist(p)>1500){aim(G().trail);p=trailPos()}const el=$('trailchip');if(!p){el.hidden=true;if(m)m.g.visible=false;return}el.hidden=false;
 const dx=p.x-S.x,dz=p.y-S.y,d=Math.hypot(dx,dz),yaw=W?W.yaw:0;
 const ang=Math.atan2(dx*Math.cos(yaw)-dz*Math.sin(yaw),-dx*Math.sin(yaw)-dz*Math.cos(yaw));$('arrow').style.transform=`rotate(${ang-Math.PI/2}rad)`;
 const near=d<=REACH;$('trailtxt').textContent=near?'¡Algo se esconde aquí!':`${Math.round(d/5)*5} m · ${d<90?'¡Muy caliente!':d<180?'Caliente':d<300?'Templado':'Frío'}`;
 el.dataset.t=near||d<90?'hot':d<180?'warm':'cold';$('trailgo').hidden=!near;$('arrow').hidden=near;$('trailmove').hidden=near;
 if(!m)return;m.g.visible=true;m.beam.position.set(p.x,35,p.y);const t=performance.now()/1000;
 m.steps.forEach((s,n)=>{const k=14+n*11+(t*5)%11;s.visible=k<d-8;s.position.set((W.px)+dx/d*k,1,(W.pz)+dz/d*k);s.rotation.y=Math.atan2(-dx,-dz);s.scale.setScalar(1-n*.1)})}
setInterval(()=>{if(!document.hidden&&$('screen').hidden)trailFrame()},100);
function adventureTick(){if(document.hidden)return;const g=G(),now=Date.now();logDay();week();
 if(g.printDay!==day()){g.printDay=day();if(g.prints<3)g.prints++}
 const free=!busyScreen()&&$('modal').style.display!=='flex'&&(gpsOn||PREVIEW);
 if(free&&!tooFast()&&g.stats.caught>=3){if(!g.swarmAt||g.swarmAt<now-36e5)g.swarmAt=now+swarmGap()/2;else if(now>g.swarmAt){g.swarmAt=now+swarmGap();swarm()}}
 if(free&&magicHour()&&g.incenseUntil<now+5000){g.incenseUntil=now+6e4}
 if(free)checkGuide();
 const left=guideLeft(),chip=$('guidechip');chip.hidden=!left.length;if(!chip.hidden){const txt=`<b>Paso ${STEPS.length-left.length+1}/${STEPS.length}</b> ${STEPS[left[0]].t}`;if(left[0]!==1&&left[0]!==4&&chip.innerHTML!==txt)chip.innerHTML=txt;if(!chip.innerHTML)chip.innerHTML=txt}}
setInterval(adventureTick,1000);
{const base=hud;hud=function(){base();if(!note&&!tooFast()&&(gpsOn||PREVIEW)){const e=EVENTS[today()];$('hint').innerHTML=magicHour()?`${ico('sun')} Hora mágica: salen muchas más criaturas`:G().incenseUntil>Date.now()?$('hint').innerHTML:`${ico(e[2])} ${e[0]}`}}}
// ---------- Criatura del día: sale mucho más y cuenta doble para la maestría ----------
const dayNumber=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const featPool=()=>CARDS.map((c,i)=>i).filter(i=>!evolved(i)&&(CARDS[i][1]==='c'||CARDS[i][1]==='r'));
const featCard=()=>{const p=featPool();return p[chash(dayNumber(),7,11)*p.length|0]};
{const base=wildCard;wildCard=function(rar){const f=featCard();return CARDS[f][1]===rar&&Math.random()<.35?f:base(rar)}}
{const base=onCatch;onCatch=function(i,bonus,spin){base(i,bonus,spin);if(i===featCard()){G().count[i]=caughtCount(i)+1;save()}}}
const featHtml=()=>{const f=featCard();return`<div class="item"><img alt="" src="${creatureImg(f).src}"><div><b>Criatura del día: ${CARDS[f][0]}</b><small>Hoy sale mucho más y cada captura cuenta doble para su maestría.</small></div></div>`};
// ---------- Cariño del compañero ----------
const hearts=i=>Math.min(5,Math.floor((G().love[i]||0)/1000));
{const base=walkItems;walkItems=function(d){const b=G().buddy;if(b!=null){const h=hearts(b);G().love[b]=(G().love[b]||0)+d;if(hearts(b)>h){toast(`${CARDS[b][0]} te quiere más: ${'♥'.repeat(hearts(b))} (+2 % de poder)`);sfx('level')}}base(d)}}
const buddyHtml=()=>{const b=G().buddy;if(b==null||!S.own[b])return'<p class="center">Elige un compañero en el Bestiario: andará contigo y te traerá regalos.</p>';const h=hearts(b),done=G().petDay===day();
 return`<div class="item"><img id="budimg" alt="" src="${creatureImg(b,S.shiny?.[b]).src}"><div><b>${CARDS[b][0]}</b><small><span class="hearts">${'♥'.repeat(h)}${'♡'.repeat(5-h)}</span> Camina con él para ganar corazones.</small></div><button id="pet">${done?'Acariciar':'Acariciar '+ico('chest')}</button></div>`};
function petBuddy(){const g=G(),b=g.buddy;sfx('spin');const img=$('budimg');img.classList.remove('jump');void img.offsetWidth;img.classList.add('jump');
 advance('pet',1);if(g.petDay===day())return toast(`${CARDS[b][0]} está feliz`);g.petDay=day();g.love[b]=(g.love[b]||0)+200;
 const gifts=[{q:8},{honey:2},{l:3},{dust:400},{s:1},{incense:1}],r=gifts[rnd(gifts.length)];give(r);if(hearts(b)>=3&&Math.random()<.2&&g.prints<5){g.prints++;toast('¡También ha olfateado una huella misteriosa!')}
 save();burst();toast(`${CARDS[b][0]} te regala: ${rewardList(r)}`);setTimeout(()=>{if($('screen').dataset.n==='aventura'&&!$('screen').hidden)openScreen('aventura')},700)}
// ---------- El enigma del mago: uno al día, se puede hacer en casa ----------
function seeded(n,fn){const real=Math.random;let s=n%233280||1;Math.random=()=>(s=(s*9301+49297)%233280)/233280;try{return fn()}finally{Math.random=real}}
const riddleHtml=()=>{const done=G().riddle.day===day()&&G().riddle.done;return`<div class="item"><div><b>El enigma del mago</b><small>${done?'Resuelto. Mañana habrá otro.':'Uno nuevo cada día, sin salir de casa. Premio: orbes y polvo; cada tres resueltos, una huella.'}${G().wise?` Llevas ${G().wise} resueltos.`:''}</small></div><button id="riddle" ${done?'disabled':''}>${done?ico('check'):'Resolver'}</button></div>`};
function dailyRiddle(){const g=G();if(g.riddle.day!==day())g.riddle={day:day(),done:0,p:seeded(dayNumber()*7919,()=>repeatPuzzle('r'))};if(g.riddle.done)return;
 show('<h2>El enigma del mago</h2><div id="pz"></div><p class="msg" id="msg"></p><button class="s" onclick="hide()">Más tarde</button>');
 runPuzzle($('pz'),g.riddle.p,t=>$('msg').textContent=t,()=>{g.riddle.done=1;g.wise++;g.stats.wise=g.wise;g.stats.solved++;advance('solve',1);const third=g.wise%3===0;give(third?{print:1,dust:300}:{q:8,dust:300});gain(80);checkMedals();save();hide();burst();sfx('win');toast(third?'¡Bien resuelto! +1 huella y 300 de polvo':'¡Bien resuelto! +8 orbes y 300 de polvo');openScreen('aventura')})}
// ---------- Pantallas ----------
SCREENS.aventura=b=>{const g=G(),e=EVENTS[today()],w=week(),l=logDay(),top=WEEK.at(-1)[0],tick=v=>ico(v?'check':'todo');
 b.innerHTML=`<div class="event">${ico(e[2],'big-ico')}<div><b>${e[0]}</b><small>${e[1]}. Además, de 18 a 19 h es la hora mágica.</small></div></div>`+
 (guideLeft().length?`<h3>Primeros pasos</h3>${STEPS.map((s,n)=>{const ok=!guideLeft().includes(n);return`<div class="quest ${ok?'ok':''}"><span>${tick(ok)} ${s.t}</span></div>`}).join('')}`:'')+featHtml()+buddyHtml()+riddleHtml()+towerHtml()+expHtml()+
 `<h3>Rastros misteriosos</h3><div class="item"><div><b>Huellas: ${g.prints}</b><small>${g.trail?'Estás siguiendo un rastro. Mira la flecha del mapa.':'Sigue las huellas andando: al final espera una criatura épica o legendaria que no huye.'}</small></div>${g.trail?'<button id="drop" class="s">Dejarlo</button>':`<button id="trail" ${g.prints?'':'disabled'}>Seguir</button>`}</div><small class="center">Ganas una huella al día y a veces en los santuarios.</small>`+
 `<h3>Reto de la semana: ${(w.m/1000).toFixed(1)} km</h3><div class="weekbar"><u style="width:${Math.min(100,w.m/top*100)}%"></u></div>${WEEK.map(([m,r],n)=>`<div class="quest ${n<w.done?'ok':''}"><span>${tick(n<w.done)} ${m/1000} km</span><small>${rewardList(r)}</small></div>`).join('')}`+
 `<h3>Hoy</h3><div class="quest ${g.firstCatch===day()?'ok':''}"><span>${tick(g.firstCatch===day())} Primera captura: triple premio</span></div><div class="quest ${g.firstSpin===day()?'ok':''}"><span>${tick(g.firstSpin===day())} Primer santuario: orbes extra</span></div>`+
 `<p class="center">Llevas ${l.caught} capturas, ${l.spins} santuarios y ${Math.round(l.walk)} m.${l.prev?`<br><small>La última vez: ${l.prev.caught} capturas y ${Math.round(l.prev.walk)} m.</small>`:''}<br><small>Mejor racha de lanzamientos: ${g.best}</small></p><div class="row"><button id="gosets">Colecciones</button></div>`;
 if($('trail'))$('trail').onclick=startTrail;if($('drop'))$('drop').onclick=()=>{endTrail();openScreen('aventura')};$('gosets').onclick=()=>openScreen('sets');if($('pet'))$('pet').onclick=petBuddy;if($('riddle'))$('riddle').onclick=dailyRiddle;if($('tower'))$('tower').onclick=openTower;
  b.querySelectorAll('[data-send]').forEach(x=>x.onclick=()=>pickExpedition());b.querySelectorAll('[data-back]').forEach(x=>x.onclick=()=>claimExpedition(+x.dataset.back))};
SCREENS.sets=b=>{b.innerHTML=SETS.map(([name,ids,r],n)=>{const got=ids.filter(has).length,done=G().sets[n];return`<div class="set ${done?'done':''}"><b>${name} <small>${got}/${ids.length}</small></b><div>${ids.map(i=>has(i)?`<img alt="${CARDS[i][0]}" title="${CARDS[i][0]}" src="${creatureImg(i).src}">`:G().seen[i]?`<img alt="Vista" class="dim" src="${creatureImg(i).src}">`:'<i>?</i>').join('')}</div><small>Premio: ${rewardList(r)}</small>${done?`<em>${ICON.check} Completada</em>`:got===ids.length?`<button data-n="${n}">Recoger premio</button>`:''}</div>`}).join('');
 b.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>claimSet(+x.dataset.n))};
{const base=openScreen;openScreen=function(n){base(n);if(n==='aventura')$('stitle').textContent='Aventura';if(n==='sets')$('stitle').textContent='Colecciones';
 if(n==='menu'){const grid=$('sbody').querySelector('.mgrid');if(!grid)return;for(const[k,name,icon]of[['sets','Colecciones',ICON.sets],['aventura','Aventura',ICON.adventure]]){const x=document.createElement('button');x.innerHTML=`${icon}<span>${name}</span>`;x.onclick=()=>openScreen(k);grid.prepend(x)}}}}
MEDALS.push(['trails','Sigue las huellas',[1,10,40]],['wise','Aprendiz del mago',[3,15,50]]);
// Quien ya jugaba recibe una vez el aviso de las novedades
setTimeout(()=>{try{if(localStorage.getItem('umbralia_news3'))return;const used=S.walk>0||G().stats.caught>0;if(used&&$('modal').style.display==='flex')return;localStorage.setItem('umbralia_news3','1');if(!used||busyScreen())return}catch(e){return}
 show(`<h2>Novedades</h2><p><b>Aventura</b> (en el menú): evento de cada día, criatura del día, enigma del mago y reto semanal.</p><p><b>Rastros:</b> sigue las huellas andando hasta una criatura especial.</p><p><b>Manadas, colecciones, maestría</b> y un compañero que te hace regalos.</p><button id="newsgo">Ver Aventura</button> <button class="s" onclick="hide()">Luego</button>`);$('newsgo').onclick=()=>openScreen('aventura')},2500);
// ---------- Torre del Umbral: plantas sin fin que se pueden subir desde casa ----------
const towerHp=n=>Math.round(600*1.16**(n-1)),towerHit=n=>18*1.07**(n-1);
const towerBoss=n=>{const r=n%10===0?'l':n%5===0?'e':n<4?'c':'r',p=CARDS.map((c,i)=>i).filter(i=>CARDS[i][1]===r&&!evolved(i));return p[chash(n,3,29)*p.length|0]};
const towerPrize=n=>{const r={dust:80+n*40};if(n%5===0){r.s=3;r.egg=1000}else r.q=4;if(n%10===0)r.print=1;return r};
let towerHtml=()=>{const n=G().floor;return`<h3>Torre del Umbral</h3><div class="item"><img alt="" src="${creatureImg(towerBoss(n)).src}"><div><b>Planta ${n}: ${CARDS[towerBoss(n)][0]}</b><small>Premio: ${rewardList(towerPrize(n))}. Cada planta es más dura: mejora a tu equipo.</small></div><button id="tower">Subir</button></div>`};
function openTower(){const n=G().floor,boss=towerBoss(n),mine=Object.keys(S.own).map(Number).filter(i=>S.own[i]).sort((a,b)=>power(b)*advantage(b,boss)-power(a)*advantage(a,boss));
 if(!mine.length)return toast('Primero captura una criatura');RD={spot:{tower:n,name:`Torre del Umbral · planta ${n}`},boss,rar:CARDS[boss][1],team:mine.slice(0,3),mine};closeScreen();$('raid').hidden=false;lobby()}
function towerEnd(win,n,boss){closeRaid();if(!win){sfx('fail');return show(`<h2>Planta ${n}</h2><p>Aún resiste. Mejora a tus criaturas en el Bestiario o elige las que le hacen daño extra.</p><button onclick="hide()">Vale</button>`)}
 const r=towerPrize(n),g=G();g.floor=n+1;advance('tower',1);give(r);gain(30+n*5);g.stats.floors=n;checkMedals();save();sfx('level');burst();draw();
 show(`<h2>¡Planta ${n} superada!</h2><img class="rboss" alt="" src="${creatureImg(boss).src}"><p class="msg">${rewardList(r)}</p><button onclick="hide();openScreen('aventura')">Seguir</button>`)}
MEDALS.push(['floors','Escalador de la torre',[5,15,30]]);
// ---------- Expediciones: las criaturas que no usas salen a buscar cosas mientras no juegas ----------
const slots=()=>level()>=10?3:level()>=5?2:1;
const busyCards=()=>G().exp.map(x=>x.i);
const left=x=>{const m=Math.max(0,Math.ceil((x.end-Date.now())/60000));return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};
let expHtml=()=>{const g=G(),rows=g.exp.map((x,n)=>{const ready=Date.now()>=x.end;return`<div class="item"><img alt="" src="${creatureImg(x.i).src}"><div><b>${CARDS[x.i][0]}</b><small>${ready?'¡Ha vuelto con algo!':'Vuelve en '+left(x)}</small></div><button data-back="${n}" ${ready?'':'disabled'}>Recibir</button></div>`});
 for(let k=g.exp.length;k<slots();k++)rows.push('<div class="item"><div><b>Hueco libre</b><small>Envía una criatura y traerá polvo y esencias. Si no entras, te espera.</small></div><button data-send>Enviar</button></div>');
 return`<h3>Expediciones</h3>${rows.join('')}${slots()<3?`<small class="center">Otro hueco en el nivel ${slots()<2?5:10}.</small>`:''}`};
function pickExpedition(){const list=Object.keys(S.own).map(Number).filter(i=>S.own[i]&&!busyCards().includes(i)&&i!==G().buddy).sort((a,b)=>power(b)-power(a));
 if(!list.length)return toast('No tienes criaturas libres: captura más');
 show(`<h2>¿Quién va de expedición?</h2><p><small>Cuanto más poder, más polvo trae.</small></p><div class="team">${list.slice(0,20).map(i=>`<button data-i="${i}"><img alt="${CARDS[i][0]}" src="${creatureImg(i).src}"><small>${power(i)}</small></button>`).join('')}</div><button class="s" onclick="hide()">Cancelar</button>`);
 $('box').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;show(`<h2>${CARDS[i][0]}</h2><p>¿Cuánto tiempo?</p><div class="row">${[1,4,8].map(h=>`<button data-h="${h}">${h} h</button>`).join('')}</div><div class="row"><button class="s" onclick="hide()">Cancelar</button></div>`);
  $('box').querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{const h=+x.dataset.h;G().exp.push({i,h,end:Date.now()+h*36e5});advance('exp',1);save();hide();sfx('spin');toast(`${CARDS[i][0]} parte de expedición`);openScreen('aventura')})})}
function claimExpedition(n){const g=G(),x=g.exp[n];if(!x||Date.now()<x.end)return;g.exp.splice(n,1);
 const dust=Math.round(x.h*120*(1+power(x.i)/800)),es=x.h+2,r={dust};if(Math.random()<x.h*.05)r.print=1;if(x.h===8&&Math.random()<.5)r.egg=2000;else if(x.h>=4)r.q=x.h*2;
 give(r);g.ess[x.i]=ess(x.i)+es;gain(x.h*25);save();burst();sfx('win');openScreen('aventura');toast(`${CARDS[x.i][0]} trae: ${rewardList(r)} y ${es} esencias`)}
let told=0;setInterval(()=>{const n=G().exp.filter(x=>Date.now()>=x.end).length;if(n>told&&!busyScreen())toast('Una expedición ha vuelto: recógela en Aventura');told=n},5000);
// ---------- Punto rojo: algo espera a que lo recojas ----------
function pending(){const g=G(),q=g.exp.some(x=>Date.now()>=x.end),t=g.tasks.some(x=>x.have>=TASKS[x.id].n),s=SETS.some(([,ids],n)=>!g.sets[n]&&ids.every(has)),
 pet=g.buddy!=null&&!!S.own[g.buddy]&&g.petDay!==day(),rid=!(g.riddle.day===day()&&g.riddle.done);return{aventura:q||pet||rid,quests:t,sets:s}}
function dots(){const p=pending();$('menubtn').classList.toggle('dot-on',p.aventura||p.quests||p.sets);
 if($('screen').dataset.n!=='menu')return;const names={aventura:'Aventura',sets:'Colecciones',quests:'Misiones'};
 $('sbody').querySelectorAll('.mgrid button').forEach(b=>{const k=Object.keys(names).find(k=>b.textContent.trim()===names[k]);b.classList.toggle('dot-on',!!(k&&p[k]))})}
setInterval(()=>{if(!document.hidden)dots()},1500);
{const base=openScreen;openScreen=function(n){base(n);dots()}}
// ---------- Misiones distintas cada día: andar y capturar siempre, y dos que van cambiando ----------
const EXTRA_QUESTS=[['spin','Gira 3 santuarios',3],['solve','Resuelve 2 enigmas (el del mago cuenta)',2],['great','Haz 3 lanzamientos ¡Genial! o mejores',3],['tower','Supera 2 plantas de la torre',2],['pet','Acaricia a tu compañero',1],['exp','Envía una expedición',1]];
function setQuests(){const n=dayNumber(),a=n%EXTRA_QUESTS.length,b=(a+1+n%(EXTRA_QUESTS.length-1))%EXTRA_QUESTS.length;QUESTS.splice(0,QUESTS.length,['walk','Camina 500 m',500],['catch','Captura 5 criaturas',5],EXTRA_QUESTS[a],EXTRA_QUESTS[b])}
setQuests();
{const base=quests;quests=function(){if(!S.q||S.q.day!==day())setQuests();return base()}}
// ---------- Más enigmas, sin repetir hasta haberlos visto todos ----------
const RIDDLES=[
 ['Todos me pisan y yo no piso a nadie; todos preguntan por mí y yo no pregunto por nadie. ¿Qué soy?',['camino','el camino','un camino','calle','la calle'],'Lo usas para llegar.'],
 ['Tengo hojas y no soy árbol, tengo lomo y no soy caballo. ¿Qué soy?',['libro','el libro','un libro'],'Se lee.'],
 ['Cuanto más seca, más mojada se queda. ¿Qué es?',['toalla','la toalla','una toalla'],'Está en el baño.'],
 ['Pasa por el agua y no se moja. ¿Qué es?',['sombra','la sombra','una sombra','luz','la luz'],'Te acompaña al sol.'],
 ['Sube llena y baja vacía; si no se da prisa, la sopa se enfría. ¿Qué es?',['cuchara','la cuchara','una cuchara'],'Está en la mesa.'],
 ['Tengo un ojo y no puedo ver. ¿Qué soy?',['aguja','la aguja','una aguja'],'Sirve para coser.'],
 ['Silbo sin boca, corro sin pies, te doy en la cara y no me ves. ¿Qué soy?',['viento','el viento','aire','el aire'],'Mueve las hojas.'],
 ['Tengo teclas blancas y negras, pero no abro ninguna puerta. ¿Qué soy?',['piano','el piano','un piano','teclado'],'Hace música.'],
 ['Si me tienes, quieres contarme; si me cuentas, ya no me tienes. ¿Qué soy?',['secreto','el secreto','un secreto'],'Se dice al oído.'],
 ['Siempre sube y nunca baja. ¿Qué es?',['edad','la edad','mi edad','los años'],'Se celebra una vez al año.'],
 ['¿Cuántas veces puedes restar 5 a 25?',['1','una','una vez','una sola','solo una'],'Después de la primera ya no es 25.'],
 ['Un padre y su hijo suman 36 años. El padre tiene 30 más que el hijo. ¿Cuántos años tiene el hijo?',['3','tres','3 años','tres años'],'No son 6: comprueba la resta.'],
 ['Hay 3 manzanas y te llevas 2. ¿Cuántas tienes tú?',['2','dos'],'Las que te has llevado.'],
 ['En cada esquina de un cuarto cuadrado hay un gato, y cada gato ve tres gatos. ¿Cuántos gatos hay?',['4','cuatro'],'Cada uno ve a los otros.'],
 ['Si ayer fue el día después del lunes, ¿qué día es hoy?',['miercoles'],'Primero averigua qué día fue ayer.'],
 ['¿Qué número sigue? 1, 4, 9, 16, 25, …',['36'],'1×1, 2×2, 3×3…'],
 ['¿Qué palabra se escribe «incorrectamente» en todos los diccionarios?',['incorrectamente'],'Lee otra vez la pregunta.'],
 ['Antes de que se descubriera el Everest, ¿cuál era la montaña más alta del mundo?',['everest','el everest','monte everest','el monte everest'],'Que nadie la conociera no la hacía más baja.'],
 ['Me alimentas y crezco; me das de beber y muero. ¿Qué soy?',['fuego','el fuego','un fuego','hoguera','la hoguera'],'Da calor.'],
 ['Tengo cabeza y cola de metal, pero no tengo cuerpo. ¿Qué soy?',['moneda','la moneda','una moneda'],'Se guarda en el bolsillo.'],
 ['Cuantos más pasos das, más dejas atrás. ¿Qué son?',['huellas','las huellas','pasos','los pasos','pisadas','las pisadas'],'Míralas en la arena.'],
 ['Se rompe cada mañana y nadie lo barre. ¿Qué es?',['alba','el alba','dia','el dia','amanecer','el amanecer'],'Ocurre cuando sale el sol.']];
{const base=repeatPuzzle;repeatPuzzle=function(rar){if(Math.random()>.6)return base(rar);const g=G();g.usedRiddles=g.usedRiddles||[];let free=RIDDLES.map((r,i)=>i).filter(i=>!g.usedRiddles.includes(i));
 if(!free.length){g.usedRiddles=[];free=RIDDLES.map((r,i)=>i)}const i=free[Math.random()*free.length|0];g.usedRiddles.push(i);const[q,a,h]=RIDDLES[i];return{t:'text',q,a,h}}}
// ---------- Flecha en el paso de la guía hacia lo que hay que buscar ----------
function guideHint(){const left=guideLeft(),chip=$('guidechip');if(chip.hidden||(left[0]!==1&&left[0]!==4))return;const list=left[0]===1?visibleSpots().filter(s=>!s.rift):S.chests;if(!list.length)return;
 const d=Math.min(...list.map(dist)),t=`<b>Paso ${STEPS.length-left.length+1}/${STEPS.length}</b> ${STEPS[left[0]].t}<small> · el más cercano, a ${Math.round(d/5)*5} m</small>`;if(chip.innerHTML!==t)chip.innerHTML=t}
setInterval(guideHint,1000);
// El aviso de arriba lleva a Aventura; el cariño y la colección no se pierden al despertar una criatura
$('hint').onclick=()=>openScreen('aventura');$('hint').style.pointerEvents='auto';
for(const k in S.own)G().count[k]=Math.max(G().count[k]||0,S.own[k]||0);
{const base=evolve;evolve=function(i){const to=EVO[i],love=G().love[i]||0,wasBuddy=G().buddy===i,ok=base(i);if(ok&&wasBuddy&&G().buddy===to){G().love[to]=Math.max(G().love[to]||0,love);save()}return ok}}
// ---------- Todo no de golpe: la torre y las expediciones se abren al subir de nivel ----------
const UNLOCK={exp:2,tower:3};
const locked=(title,lv,text)=>`<h3>${title}</h3><div class="item">${ico('lock')}<div><b>Se abre en el nivel ${lv}</b><small>${text}</small></div></div>`;
{const t=towerHtml;towerHtml=function(){return level()<UNLOCK.tower?locked('Torre del Umbral',UNLOCK.tower,'Combates planta a planta, sin salir de casa.'):t()};
 const e=expHtml;expHtml=function(){return level()<UNLOCK.exp?locked('Expediciones',UNLOCK.exp,'Tus criaturas salen a buscar premios por ti.'):e()};
 const o=openScreen;openScreen=function(n){o(n);const b=$('tower');if(n==='aventura'&&level()<UNLOCK.tower&&b)b.remove()};
 const q=setQuests;setQuests=function(){q();if(level()<UNLOCK.tower)for(let i=QUESTS.length-1;i>=0;i--)if(QUESTS[i][0]==='tower'||QUESTS[i][0]==='exp'&&level()<UNLOCK.exp)QUESTS[i]=QUESTS.some(x=>x[0]==='spin')?['great','Haz 2 lanzamientos ¡Genial! o mejores',2]:['spin','Gira 2 santuarios',2]}
 if(!S.q||!Object.keys(S.q.have||{}).length)setQuests();
 const g=gain;gain=function(n){const a=level();g(n);const b=level();for(const[l,txt]of[[UNLOCK.exp,'¡Nuevo! Expediciones, en Aventura'],[UNLOCK.tower,'¡Nuevo! La Torre del Umbral, en Aventura']])if(a<l&&b>=l)setTimeout(()=>toast(txt),1200)}}
