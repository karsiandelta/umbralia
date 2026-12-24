// Encuentro: se lanza el orbe con el dedo. Las criaturas épicas y legendarias se sellan además con un enigma.
let EN_=null;
const CATCH={c:.62,r:.45,e:.3,l:.2},FLEE={c:.06,r:.09,e:.12,l:.14},GAIN={c:[3,100],r:[5,150],e:[8,300],l:[12,600]};
function openEncounter(o){const el=$('enc');el.hidden=false;const cv=$('encv'),rar=CARDS[o.card][1];
 EN_={...o,rar,cv,g:cv.getContext('2d'),orb:S.go.orbs.q?'q':S.go.orbs.l?'l':'s',state:'ready',t0:performance.now(),honey:false,parts:[],drag:null,shake:0,hop:0,nextHop:2500,msgT:0,throws:o.boss?10:null,seal:false};
 const e=EN_;S.go.seen[o.card]=1;
 $('encname').innerHTML=`${o.shiny?'✨ ':''}${CARDS[o.card][0]} <small style="color:${R[rar][1]}">${R[rar][0]} · ${EN[ELEM[o.card]][1]} ${EN[ELEM[o.card]][0]} · Poder ${power(o.card,1,o.shiny)}</small>${S.own[o.card]?'':'<em>¡Nueva!</em>'}`;
 encSize();encBar();say(o.boss?'La grieta se cierra. ¡Lanza y atrápalo!':S.go.orbs[EN_.orb]?'Arrastra el orbe hacia arriba para lanzarlo':'No te quedan orbes: gira santuarios o camina 120 m.');sfx(rar==='l'||rar==='e'?'boom':'tap');
 cancelAnimationFrame(encLoop.id);encLoop.id=requestAnimationFrame(encLoop)}
function say(t){$('encmsg').textContent=t}
function encSize(){if(!EN_)return;const cv=EN_.cv,k=Math.min(2,devicePixelRatio);cv.width=cv.clientWidth*k;cv.height=cv.clientHeight*k;EN_.g.setTransform(k,0,0,k,0,0);const W_=cv.clientWidth,H=cv.clientHeight;
 Object.assign(EN_,{W:W_,H,size:Math.min(W_*.56,H*.3),cx:W_/2,cy:H*.42,sx:W_/2,sy:H-120});EN_.bg=backdrop(W_,H,k)}
addEventListener('resize',encSize);
function backdrop(w,h,k){const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);const[a,b]=skyColors(),el=ELEM[EN_.card];
 const gr=g.createLinearGradient(0,0,0,h*.55);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle=isNight()?'#fff':'#fffaa8';g.shadowColor=g.fillStyle;g.shadowBlur=30;g.beginPath();g.arc(w*.8,h*.17,isNight()?22:30,0,7);g.fill();g.shadowBlur=0;
 if(isNight())for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${hash(i,9)})`;g.fillRect(hash(i,1)*w,hash(i,2)*h*.4,2,2)}
 const hills={B:['#4f9f7a','#3f8f62','#62bd73','#3f9a5c'],F:['#9a5a6a','#a8563f','#d99456','#b4683c'],M:['#4a7fb0','#3a6fa8','#59c2c4','#2f8fb0']}[el];
 const hill=(y,amp,col,seed)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+20;x+=20)g.lineTo(x,h*y-Math.sin(x/w*5+seed)*amp-hash(seed,x)*8);g.lineTo(w,h);g.fill()};
 hill(.46,h*.05,hills[0],1);hill(.5,h*.03,hills[1],4);hill(.53,h*.01,hills[2],2);
 // detalles del lugar según el elemento
 for(let i=0;i<14;i++){const x=hash(i,3)*w,y=h*.56+hash(i,4)*h*.34;if(Math.abs(x-w/2)<w*.3&&y<h*.66)continue;const s=5+(y/h-.5)*30;g.fillStyle=hills[3];
  if(el==='B'){g.beginPath();g.moveTo(x-s,y);g.lineTo(x,y-s*2.4);g.lineTo(x+s,y);g.fill()}else if(el==='F'){g.beginPath();g.ellipse(x,y,s*1.3,s*.7,0,Math.PI,0);g.fill()}else{g.strokeStyle='#d8fbff88';g.lineWidth=2;g.beginPath();g.arc(x,y,s*1.4,Math.PI*1.15,Math.PI*1.85);g.stroke()}}
 g.fillStyle='#ffffff30';g.beginPath();g.ellipse(w/2,h*.42+EN_.size*.5,EN_.size*.75,EN_.size*.17,0,0,7);g.fill();g.strokeStyle='#ffffff66';g.lineWidth=3;g.stroke();return c}
function drawOrb(g,x,y,r,type,rot){g.save();g.translate(x,y);g.rotate(rot);const col={q:['#e9fbff','#4fd8ff','#155e9e'],l:['#f6ecff','#b98aff','#44208f'],s:['#fff8d8','#ffc53d','#b4540a']}[type];
 const gr=g.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);gr.addColorStop(0,col[0]);gr.addColorStop(.45,col[1]);gr.addColorStop(1,col[2]);g.shadowColor=col[1];g.shadowBlur=r*.8;g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowBlur=0;
 g.strokeStyle='#ffffffcc';g.lineWidth=r*.09;g.fillStyle='#ffffffdd';
 if(type==='q'){g.beginPath();for(let i=0;i<=6;i++){const a=i*Math.PI/3;g.lineTo(Math.cos(a)*r*.55,Math.sin(a)*r*.55)}g.stroke()}
 if(type==='l'){g.beginPath();g.arc(0,0,r*.55,.5,Math.PI*2-.9);g.quadraticCurveTo(-r*.3,0,Math.cos(.5)*r*.55,Math.sin(.5)*r*.55);g.fill()}
 if(type==='s'){for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(-r*.1,r*.3);g.lineTo(0,r*.75);g.lineTo(r*.1,r*.3);g.fill()}g.beginPath();g.arc(0,0,r*.22,0,7);g.fill()}
 g.restore()}
function sparks(x,y,col,n=22){for(let i=0;i<n;i++){const a=Math.random()*7,v=1+Math.random()*5;EN_.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,life:1,col,r:2+Math.random()*4})}}
const ringRadius=(e,t)=>e.size*.46*(1-((t/1500)%1)*.78);
function encLoop(ms){const e=EN_;if(!e)return;encLoop.id=requestAnimationFrame(encLoop);const{g,W:w,H:h,size}=e,t=ms-e.t0;
 g.save();if(e.shake>0){e.shake-=.04;g.translate((Math.random()-.5)*e.shake*16,(Math.random()-.5)*e.shake*16)}g.drawImage(e.bg,0,0,w,h);
 // saltos de la criatura
 if(e.state==='ready'&&e.rar!=='c'&&t>e.nextHop){e.hopStart=ms;e.hopDx=(Math.random()-.5)*w*(e.rar==='r'?.12:.24);e.nextHop=t+2200+Math.random()*2500}
 let ox=0,oy=Math.sin(ms/420)*6;if(e.hopStart){const q=(ms-e.hopStart)/900;if(q>=1)e.hopStart=0;else{ox=Math.sin(q*Math.PI)*e.hopDx;oy-=Math.sin(q*Math.PI)*h*.07}}
 e.px=e.cx+ox;e.py=e.cy+oy;
 const hidden=e.state==='wobble'||e.state==='absorb'&&ms-e.at>250;
 if(!hidden){g.fillStyle='#0004';g.beginPath();g.ellipse(e.px,e.cy+size*.5,size*.3,size*.07,0,0,7);g.fill();
  const k=e.state==='absorb'?Math.max(0,1-(ms-e.at)/250):e.pop?Math.min(1,(ms-e.pop)/300):Math.min(1,t/450),img=creatureImg(e.card,e.shiny),s=size*k;if(img.complete)g.drawImage(img,e.px-s/2,(e.state==='absorb'?e.hy:e.py)-s/2,s,s);
  if(e.state==='ready'||e.state==='drag'){const rr=ringRadius(e,t),p=catchChance(1),col=p>.6?'#7dff6b':p>.35?'#ffd34d':p>.2?'#ff9a3d':'#ff5a5a';
   g.lineWidth=2.5;g.strokeStyle='#ffffffaa';g.beginPath();g.arc(e.px,e.py,size*.46,0,7);g.stroke();g.lineWidth=4;g.strokeStyle=col;g.beginPath();g.arc(e.px,e.py,rr,0,7);g.stroke()}}
 // el orbe
 const r=34;
 if(e.state==='ready'&&S.go.orbs[e.orb]+(e.boss?1:0)>0)drawOrb(g,e.sx,e.sy+Math.sin(ms/300)*3,r,e.orb,Math.sin(ms/900)*.3);
 if(e.state==='drag')drawOrb(g,e.drag.x,e.drag.y,r,e.orb,e.drag.spin);
 if(e.state==='fly'){const f=e.f,q=Math.min(1,(ms-f.t)/650),x=f.x+(f.tx-f.x)*q+f.curve*Math.sin(q*Math.PI),y=f.y+(f.ty-f.y)*q-Math.sin(q*Math.PI)*h*.14;drawOrb(g,x,y,r*(1-q*.45),e.orb,q*11);
  if(f.spin&&Math.random()<.7)e.parts.push({x,y,vx:0,vy:.5,life:.8,col:'#fff27a',r:3});if(q>=1)land(ms)}
 if(e.state==='absorb'){drawOrb(g,e.hx,e.hy,r*.7,e.orb,0);const q=(ms-e.at)/250;if(q<1){g.strokeStyle='#fff';g.lineWidth=6*(1-q);g.beginPath();g.arc(e.hx,e.hy,q*size*.7,0,7);g.stroke()}
  if(ms-e.at>550){e.state='wobble';e.at=ms;e.done=0}}
 if(e.state==='wobble'){const q=ms-e.at,fall=Math.min(1,q/400),gy=e.cy+size*.45,y=e.hy+(gy-e.hy)*fall*fall,n=Math.floor((q-500)/750),phase=(q-500)%750;
  drawOrb(g,e.hx,y,r*.7,e.orb,q>500&&phase<300?Math.sin(phase/300*Math.PI*2)*.5:0);
  if(n>=0&&n>=e.done&&n<e.shakes){e.done=n+1;sfx('wobble');navigator.vibrate?.(40)}
  if(q>500+750*e.shakes+150){e.ok?caught(y):escape(y)}}
 e.parts=e.parts.filter(p=>p.life>0);for(const p of e.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.life-=.022;g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}g.globalAlpha=1;g.restore()}
function catchChance(bonus,spin){const e=EN_;return Math.min(.97,(e.boss?.34:CATCH[e.rar])*ORBS[e.orb].k*bonus*(spin?1.2:1)*(e.honey?1.6:1)*(1+Math.min(level(),30)*.01))}
function land(ms){const e=EN_,f=e.f,d=Math.hypot(f.tx-e.px,f.ty-e.py);
 if(d>e.size*.45){say(f.ty>e.py+e.size*.45?'Te has quedado corto':f.ty<e.py-e.size*.45?'¡Demasiado fuerte!':'¡Casi!');sparks(f.tx,f.ty,'#ffffff',8);sfx('fail');return again()}
 const ratio=ringRadius(e,ms-e.t0)/(e.size*.46),near=d<e.size*.25,[word,bonus]=near&&ratio<.45?['¡Excelente!',1.7]:near&&ratio<.72?['¡Genial!',1.4]:near?['¡Bien!',1.15]:['¡Tocado!',1];
 const p=catchChance(bonus,f.spin),step=Math.cbrt(p);let n=0;while(n<3&&Math.random()<step)n++;
 // captura crítica: un lanzamiento centrado a veces atrapa de golpe
 e.critical=near&&!e.boss&&Math.random()<.04+Object.keys(S.own).length*.002;if(e.critical)n=3;
 Object.assign(e,{state:'absorb',at:ms,hx:f.tx,hy:f.ty,shakes:Math.max(1,n),ok:n===3,bonus,spinThrow:f.spin,shake:.8,honey:false});if(n===3)e.shakes=e.critical?1:3;
 if(bonus>1.3)taskEvent('great',1);say((e.critical?'¡Captura crítica! ':'')+word+(f.spin?' Lanzamiento con efecto':''));sparks(f.tx,f.ty,'#ffe08a');sfx('hit');navigator.vibrate?.(60);encBar()}
function again(){const e=EN_;e.state='ready';if(e.boss){if(e.throws<=0){return endEncounter(`El ${CARDS[e.card][0]} se ha esfumado en la grieta.`)}}
 else if(!S.go.orbs[e.orb]){const k=['q','l','s'].find(k=>S.go.orbs[k]);if(k)e.orb=k;else return endEncounter('Te has quedado sin orbes. Gira santuarios o camina para conseguir más.')}encBar()}
function escape(y){const e=EN_;sparks(e.hx,y,'#ff8ad8');sfx('fail');e.pop=performance.now();
 if(!e.boss&&!e.special&&Math.random()<FLEE[e.rar]){if(e.wild)removeWild(e.wild);return endEncounter(`${CARDS[e.card][0]} ha huido.`)}
 say('¡Se ha escapado!');again()}
function caught(y){const e=EN_;e.state='held';sparks(e.hx,y,'#ffd34d',50);sfx('win');
 if((e.rar==='e'||e.rar==='l')&&!e.seal&&!e.boss)return sealPuzzle();reward()}
function sealPuzzle(){const e=EN_,p=S.own[e.card]?repeatPuzzle(e.rar):CARDS[e.card][4];
 show(`<h2 style="color:${R[e.rar][1]}">Sella el orbe</h2><p>Es muy poderosa. Resuelve el enigma para que no salga. Tienes 3 intentos.</p><div id="pz"></div><p class="msg" id="msg"></p><button class="s" id="letgo">Dejarla ir</button>`);
 const fail=()=>{hide();e.pop=performance.now();if(e.wild)removeWild(e.wild);if(e.special)endTrail();endEncounter(`El sello se ha roto y ${CARDS[e.card][0]} se ha ido.`)};
 $('letgo').onclick=fail;runPuzzle($('pz'),p,t=>$('msg').textContent=t,()=>{hide();e.seal=true;S.go.stats.solved++;advance('solve',1);reward()},n=>{if(n>=3){fail();return true}})}
function reward(){const e=EN_,i=e.card,[es,dust]=GAIN[e.rar],xp=Math.round(XP[e.rar]*(e.bonus>1.3?1.5:1)+(e.spinThrow?10:0)),shiny=e.shiny;
 const extra=catchBonus(e),res=addCreature(i,shiny,{ess:es+extra.ess,dust:dust+extra.dust,xp:xp+extra.xp});if(e.special)endTrail();S.go.stats.caught++;advance('catch',1);onCatch(i,e.bonus,e.spinThrow);if(e.wild)removeWild(e.wild);checkMedals();save();draw();burst();closeEncounter();
 show(`<h2>${res.fresh?'¡Criatura nueva!':'¡Capturada!'}${shiny?' ✨':''}</h2><div class="big reveal">${cardSVG(i,false,S.shiny?.[i])}</div><p class="msg">+${xp+extra.xp+(res.fresh?100:0)} XP · +${es+extra.ess} esencias · +${dust+extra.dust} polvo</p>${extra.lines.map(l=>`<p class="bonus">${l}</p>`).join('')}<div class="row"><button onclick="hide()">Seguir</button></div>`)}
function endEncounter(text){closeEncounter();save();draw();show(`<h2>Oh…</h2><p>${text}</p><button onclick="hide()">Vale</button>`)}
function closeEncounter(){cancelAnimationFrame(encLoop.id);EN_=null;$('enc').hidden=true}
function encBar(){const e=EN_;if(!e)return;$('orbbtn').innerHTML=e.boss?`${orbIcon(e.orb)}<small>Grieta ×${e.throws}</small>`:`${orbIcon(e.orb)}<small>${ORBS[e.orb].name} ×${S.go.orbs[e.orb]}</small>`;
 $('honeybtn').innerHTML=`${ICON.honey}<small>${e.honey?'¡Puesta!':'Miel ×'+S.go.honey}</small>`;$('honeybtn').classList.toggle('lit',e.honey)}
function encInit(){const cv=$('encv');const pos=ev=>{const b=cv.getBoundingClientRect();return{x:ev.clientX-b.left,y:ev.clientY-b.top,t:performance.now()}};
 cv.onpointerdown=ev=>{const e=EN_;if(!e||e.state!=='ready')return;const p=pos(ev);if(p.y<e.H*.6)return;if(!e.boss&&!S.go.orbs[e.orb])return;cv.setPointerCapture(ev.pointerId);e.state='drag';e.drag={...p,path:[p],turn:0,ang:null,spin:0}};
 cv.onpointermove=ev=>{const e=EN_;if(!e||e.state!=='drag')return;const p=pos(ev),d=e.drag,dx=p.x-d.x,dy=p.y-d.y;if(Math.hypot(dx,dy)>3){const a=Math.atan2(dy,dx);if(d.ang!==null){let da=a-d.ang;da=Math.atan2(Math.sin(da),Math.cos(da));d.turn+=da;d.spin+=da*.5}d.ang=a}
  d.x=p.x;d.y=p.y;d.path.push(p);if(d.path.length>40)d.path.shift()};
 cv.onpointerup=cv.onpointercancel=ev=>{const e=EN_;if(!e||e.state!=='drag')return;const p=pos(ev),d=e.drag;let a=d.path[d.path.length-1];for(let i=d.path.length-1;i>=0;i--){a=d.path[i];if(p.t-a.t>90)break}
  const dt=Math.max(16,p.t-a.t),vx=(p.x-a.x)/dt,vy=(p.y-a.y)/dt;if(vy>-.3||ev.type==='pointercancel'){e.state='ready';return}
  const speed=-vy/(e.H/800),D=e.sy-e.cy,reach=D*Math.min(1.6,.45+.45*Math.sqrt(speed)),ty=p.y>e.sy-reach?e.sy-reach:p.y-20,spin=Math.abs(d.turn)>5;
  const curve=spin?-Math.sign(d.turn)*e.W*.18:0,tx=p.x+Math.max(-1,Math.min(1,vx/-vy))*(p.y-ty)*.8;
  e.f={x:p.x,y:p.y,tx,ty,t:performance.now(),curve,spin};e.state='fly';if(e.boss)e.throws--;else S.go.orbs[e.orb]--;save();encBar();sfx('throw');say('')};
 $('flee').onclick=()=>{const e=EN_;if(!e||e.state==='absorb'||e.state==='wobble'||e.state==='held')return;closeEncounter();draw()};
 $('orbbtn').onclick=()=>{const e=EN_;if(!e||e.state!=='ready'||e.boss)return;const list=['q','l','s'],n=list.indexOf(e.orb);for(let i=1;i<4;i++){const k=list[(n+i)%3];if(S.go.orbs[k]){e.orb=k;break}}encBar()};
 $('honeybtn').onclick=()=>{const e=EN_;if(!e||e.honey||!S.go.honey||e.state!=='ready')return;S.go.honey--;e.honey=true;save();encBar();say('¡Ñam! Ahora es más fácil atraparla');sparks(e.px,e.py,'#ffd34d');sfx('win')}}
