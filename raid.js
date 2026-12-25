// Grietas y torre: no se ataca a nadie. El guardián está atrapado en una maraña de hilos de luz
// y hay que desenredarla moviendo los nudos hasta que ningún hilo se cruce. Las cartas que te
// acompañan ayudan con un don según su elemento.
let RD=null;
const GIFTS={
 B:['Raíz','Lleva un nudo a su sitio y lo deja anclado'],
 F:['Ascua','Quema un hilo que estorbe'],
 M:['Marea','Regala movimientos extra']};

// ---------- La maraña: siempre tiene solución ----------
const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function toSegment(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
// Dos hilos se estorban si se cortan o se pisan. Coordenadas de 0 a 100.
function clash(P,[a,b],[c,d]){const A=P[a],B=P[b],C=P[c],D=P[d];
 if(a===c||a===d||b===c||b===d)return false;
 if(cross(A,B,C)*cross(A,B,D)<0&&cross(C,D,A)*cross(C,D,B)<0)return true;
 return toSegment(C,A,B)<2.5||toSegment(D,A,B)<2.5||toSegment(A,C,D)<2.5||toSegment(B,C,D)<2.5}
function tangled(P,E){const bad=new Set();for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(clash(P,E[i],E[j]))bad.add(i).add(j);
 // un nudo encima de un hilo ajeno también cuenta
 E.forEach(([a,b],i)=>P.forEach((p,k)=>{if(k!==a&&k!==b&&toSegment(p,P[a],P[b])<3)bad.add(i)}));return bad}
function weave(n){for(;;){
 const P=[];for(let t=0;t<600&&P.length<n;t++){const p={x:8+Math.random()*84,y:8+Math.random()*84};if(P.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>(n>10?19:23)))P.push(p)}
 if(P.length<n)continue;
 const all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b,Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y)]);all.sort((x,y)=>x[2]-y[2]);
 let E=[];for(const[a,b]of all){if(P.some((p,k)=>k!==a&&k!==b&&toSegment(p,P[a],P[b])<4))continue;if(E.every(e=>!clash(P,e,[a,b])))E.push([a,b])}
 // se quitan hilos al azar sin dejar ningún nudo con menos de dos
 const deg=Array(n).fill(0);E.forEach(([a,b])=>{deg[a]++;deg[b]++});
 for(const e of [...E].sort(()=>Math.random()-.5)){if(E.length<=Math.round(n*1.7))break;const[a,b]=e;if(deg[a]>2&&deg[b]>2){deg[a]--;deg[b]--;E=E.filter(x=>x!==e)}}
 if(tangled(P,E).size)continue;
 // desordenar: los nudos se reparten en un círculo
 for(let t=0;t<200;t++){const order=[...P.keys()].sort(()=>Math.random()-.5),S0=order.map(k=>({x:50+40*Math.cos(k/n*6.283),y:50+40*Math.sin(k/n*6.283)}));
  if(tangled(S0,E).size>=E.length*.5)return{sol:P,pos:S0,E}}
}}

// ---------- Entrada ----------
const ownCards=()=>Object.keys(S.own).map(Number).filter(i=>S.own[i]).sort((a,b)=>power(b)-power(a));
// El equipo propuesto lleva un don de cada elemento, si lo tienes.
function bestTeam(mine){const team=['B','F','M'].map(e=>mine.find(i=>ELEM[i]===e)).filter(i=>i!==undefined);for(const i of mine){if(team.length>=3)break;if(!team.includes(i))team.push(i)}return team}
function openRaid(spot){const boss=spot.rift.card,mine=ownCards();
 if(!mine.length)return show('<h2>Grieta</h2><p>Necesitas al menos una carta para entrar. ¡Resuelve alguna primero!</p><button onclick="hide()">Vale</button>');
 RD={spot,boss,rar:CARDS[boss][1],team:bestTeam(mine),mine};$('raid').hidden=false;lobby()}
const knotCount=()=>RD.spot.tower?Math.min(13,6+Math.floor((RD.spot.tower-1)/2)):{r:7,e:9,l:11}[RD.rar]||7;
// Movimientos: más cartas mejoradas (más poder) dan más margen.
const moveCount=(n,team)=>n*2+2+Math.min(6,Math.floor(team.reduce((s,i)=>s+power(i),0)/250));
function lobby(){const{boss,rar,team,mine,spot}=RD,left=60-new Date().getMinutes(),n=knotCount();
 $('raid').innerHTML=`<div class="rhead"><button class="x" id="rx">${ICON.close}</button><b>${spot.tower?spot.name:`Grieta ${'★'.repeat({r:1,e:2,l:3}[rar])} en ${spot.name}`}</b><span>${spot.tower?'':`Se cierra en ${left} min`}</span></div>
 <img class="rboss" src="${creatureImg(boss).src}" alt=""><h2 style="color:${R[rar][1]}">${CARDS[boss][0]}</h2>
 <p>Está atrapado en una maraña de ${n} nudos. Muévelos hasta que ningún hilo se cruce.</p>
 <p>Te acompañan (toca para cambiar, máximo 3). Tienes <b>${moveCount(n,team)}</b> movimientos.</p>
 <ul class="gifts">${team.map(i=>`<li>${EN[ELEM[i]][1]} <b>${GIFTS[ELEM[i]][0]}</b> · ${GIFTS[ELEM[i]][1]}</li>`).join('')}</ul>
 <div class="team">${mine.slice(0,30).map(i=>`<button data-i="${i}" class="${team.includes(i)?'on':''}" aria-label="${CARDS[i][0]}"><img src="${creatureImg(i).src}" alt=""><small>${EN[ELEM[i]][1]} ${power(i)}</small></button>`).join('')}</div>
 <button id="rgo" class="bigbtn" ${team.length?'':'disabled'}>Desenredar</button>`;
 $('rx').onclick=closeRaid;$('rgo').onclick=untangle;
 $('raid').querySelectorAll('.team button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=team.indexOf(i);if(k>=0)team.splice(k,1);else{if(team.length>=3)team.shift();team.push(i)}lobby()})}

// ---------- El desenredo ----------
function untangle(){const{boss,team,spot}=RD,n=knotCount(),web=weave(n);
 Object.assign(RD,{...web,moves:moveCount(n,team),gifts:team.map(i=>({i,used:false})),fixed:new Set(),drag:-1,from:null,over:false});
 $('raid').innerHTML=`<div class="rhead"><button class="x" id="rx">${ICON.close}</button><b>${CARDS[boss][0]}</b><span class="pill" id="rmoves"></span></div>
 <p class="rinfo" id="rinfo"></p>
 <div id="web"><img src="${creatureImg(boss).src}" alt=""><svg viewBox="0 0 100 100"></svg></div>
 <div class="gbar">${RD.gifts.map((g,k)=>`<button class="s" data-g="${k}"><img src="${creatureImg(g.i).src}" alt="${CARDS[g.i][0]}"><span>${GIFTS[ELEM[g.i]][0]}</span></button>`).join('')}</div>
 <button id="rnew" class="s">Otra maraña</button>`;
 $('rx').onclick=closeRaid;$('rnew').onclick=untangle;
 $('raid').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>gift(+b.dataset.g));
 const svg=$('web').querySelector('svg');
 const at=ev=>{const r=svg.getBoundingClientRect();return{x:Math.max(5,Math.min(95,(ev.clientX-r.left)/r.width*100)),y:Math.max(5,Math.min(95,(ev.clientY-r.top)/r.height*100))}};
 svg.onpointerdown=ev=>{if(RD.over||RD.drag>=0)return;const p=at(ev);let best=-1,d=9;RD.pos.forEach((q,k)=>{const e=Math.hypot(p.x-q.x,p.y-q.y);if(e<d){d=e;best=k}});
  if(best<0)return;if(RD.fixed.has(best))return toast('Ese nudo ya está anclado');
  RD.drag=best;RD.from={...RD.pos[best]};RD.pointer=ev.pointerId;try{svg.setPointerCapture(ev.pointerId)}catch(e){}sfx('tap');paintWeb()};
 svg.onpointermove=ev=>{if(!RD||RD.drag<0||ev.pointerId!==RD.pointer)return;RD.pos[RD.drag]=at(ev);paintWeb()};
 svg.onpointerup=svg.onpointercancel=ev=>{if(!RD||RD.drag<0||ev.pointerId!==RD.pointer)return;const k=RD.drag;RD.drag=-1;
  if(Math.hypot(RD.pos[k].x-RD.from.x,RD.pos[k].y-RD.from.y)<2){RD.pos[k]=RD.from;return paintWeb()}
  RD.moves--;navigator.vibrate?.(15);check()};
 paintWeb()}
function paintWeb(){const{pos,E,drag,fixed,moves}=RD,bad=tangled(pos,E);
 $('web').querySelector('svg').innerHTML=E.map(([a,b],i)=>`<line class="${bad.has(i)?'bad':'ok'}" x1="${pos[a].x}" y1="${pos[a].y}" x2="${pos[b].x}" y2="${pos[b].y}"/>`).join('')+
  pos.map((p,k)=>`<circle data-k="${k}" class="${fixed.has(k)?'fix':k===drag?'drag':''}" cx="${p.x}" cy="${p.y}" r="${k===drag?5:3.8}"/>`).join('');
 $('rmoves').textContent=`${moves} mov.`;
 $('rinfo').textContent=bad.size?`Arrastra los nudos. Hilos cruzados (en rojo): ${bad.size}`:'¡La maraña se deshace!';
 // cuanto menos enredo, más se ve al guardián
 $('web').querySelector('img').style.opacity=.25+.7*(1-bad.size/E.length);return bad.size}
function check(){if(!paintWeb())return finish(true);if(RD.moves<=0)finish(false)}
function gift(k){const g=RD.gifts[k];if(RD.over||g.used||RD.drag>=0)return;const e=ELEM[g.i];
 if(e==='B'){const bad=tangled(RD.pos,RD.E),score=j=>RD.E.filter(([a,b],i)=>bad.has(i)&&(a===j||b===j)).length;
  const free=[...RD.pos.keys()].filter(j=>!RD.fixed.has(j)&&Math.hypot(RD.pos[j].x-RD.sol[j].x,RD.pos[j].y-RD.sol[j].y)>3).sort((a,b)=>score(b)-score(a));
  if(!free.length)return toast('Ya no hay nada que anclar');RD.pos[free[0]]={...RD.sol[free[0]]};RD.fixed.add(free[0])}
 else if(e==='F'){const bad=[...tangled(RD.pos,RD.E)];if(!bad.length)return;
  const hits=i=>RD.E.filter((x,j)=>j!==i&&clash(RD.pos,RD.E[i],x)).length;RD.E.splice(bad.sort((a,b)=>hits(b)-hits(a))[0],1)}
 else RD.moves+=Math.ceil(RD.E.length/3);
 g.used=true;const b=$('raid').querySelector(`[data-g="${k}"]`);b.disabled=true;sfx('boom');toast(`${CARDS[g.i][0]}: ${GIFTS[e][0]}`);check()}
function finish(win){const r=RD;if(r.over)return;r.over=true;
 if(!win){sfx('fail');r.moves=0;$('rinfo').textContent='Sin movimientos: la maraña resiste.';
  const bar=$('raid').querySelector('.gbar');bar.innerHTML='<button id="ragain">Intentar otra vez</button>';$('ragain').onclick=untangle;return}
 sfx('level');$('web').classList.add('free');
 setTimeout(()=>{if(RD===r)prize(r)},900)}
function prize(r){if(r.spot.tower)return towerEnd(true,r.spot.tower,r.boss);
 const big=r.rar==='l',dust={r:300,e:700,l:1500}[r.rar],xp={r:80,e:180,l:350}[r.rar],lupa={r:1,e:2,l:3}[r.rar];S.go.raids[r.spot.key]=r.spot.rift.hour;S.go.dust+=dust;addLupas(lupa);S.go.stats.raids++;gain(xp);if(r.rar!=='r'&&Math.random()<.5)addEgg(2000);if(big)S.go.prints=Math.min(5,S.go.prints+1);checkMedals();sfx('level');burst();closeRaid();
 const card=pendingCard(r.boss,{shiny:Math.random()<1/12,rift:1});
 show(`<h2>¡Guardián libre!</h2><img class="rboss" src="${creatureImg(r.boss).src}" alt=""><p class="msg">+${xp} XP · +${dust} polvo · +${lupa} lupa${lupa>1?'s':''}${big?' · +1 huella':''}</p><p>En agradecimiento te deja su carta sellada. Resuelve su enigma para quedártela.</p><div class="row"><button id="rcatch">Resolver</button><button class="s" onclick="hide()">Luego (está en la mochila)</button></div>`);
 $('rcatch').onclick=()=>openPending(card)}
function closeRaid(){RD=null;$('raid').hidden=true;$('raid').innerHTML=''}
