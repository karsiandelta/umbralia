// Grietas: combate con un equipo de 3 cartas contra un guardián enorme. Al vencer, su carta queda sellada.
let RD=null;
const advantage=(a,b)=>BEATS[ELEM[a]]===ELEM[b]?1.6:BEATS[ELEM[b]]===ELEM[a]?.7:1;
function openRaid(spot){const boss=spot.rift.card,rar=CARDS[boss][1],mine=Object.keys(S.own).map(Number).filter(i=>S.own[i]).sort((a,b)=>power(b)*advantage(b,boss)-power(a)*advantage(a,boss));
 if(!mine.length){return show('<h2>Grieta</h2><p>Necesitas al menos una carta para entrar. ¡Resuelve alguna primero!</p><button onclick="hide()">Vale</button>')}
 RD={spot,boss,rar,team:mine.slice(0,3),mine};$('raid').hidden=false;lobby()}
function lobby(){const{boss,rar,team,mine,spot}=RD,left=60-new Date().getMinutes(),el=EN[ELEM[boss]],good=Object.keys(BEATS).find(k=>BEATS[k]===ELEM[boss]);
 $('raid').innerHTML=`<div class="rhead"><button class="x" id="rx">${ICON.close}</button><b>${spot.tower?spot.name:`Grieta ${'★'.repeat({r:1,e:2,l:3}[rar])} en ${spot.name}`}</b><span>${spot.tower?'':`Se cierra en ${left} min`}</span></div>
 <img class="rboss" src="${creatureImg(boss).src}" alt=""><h2 style="color:${R[rar][1]}">${CARDS[boss][0]}</h2><p>${el[1]} ${el[0]} · le hace daño extra: <b>${EN[good][1]} ${EN[good][0]}</b></p>
 <p>Tu equipo (toca para cambiar, máximo 3)</p><div class="team">${mine.slice(0,30).map(i=>`<button data-i="${i}" class="${team.includes(i)?'on':''}"><img src="${creatureImg(i).src}" alt="${CARDS[i][0]}"><small>${EN[ELEM[i]][1]} ${power(i)}</small></button>`).join('')}</div>
 <button id="rgo" class="bigbtn" ${team.length?'':'disabled'}>¡Luchar!</button>`;
 $('rx').onclick=closeRaid;$('rgo').onclick=fight;
 $('raid').querySelectorAll('.team button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,n=team.indexOf(i);if(n>=0)team.splice(n,1);else{if(team.length>=3)team.shift();team.push(i)}lobby()})}
function fight(){const{boss,rar,team,spot}=RD,max=spot.tower?towerHp(spot.tower):{r:1600,e:3000,l:4800}[rar];
 Object.assign(RD,{hp:max,max,time:60,energy:0,cur:0,members:team.map(i=>({i,max:100+Math.round(power(i)/3),hp:100+Math.round(power(i)/3)})),warn:0,dodged:false,next:2.6,lastTap:0,over:false});
 $('raid').innerHTML=`<div class="rhead"><button class="x" id="rx">${ICON.close}</button><b>${CARDS[boss][0]}</b><span class="pill">${ICON.timer}<span id="rtime"></span></span></div><div class="bar2 boss"><u id="rhp"></u></div>
 <div id="arena"><img class="rboss" id="rimg" src="${creatureImg(boss).src}" alt=""><div id="warn" hidden>¡Cuidado!</div><div id="weak" hidden></div><p class="tip">Toca para atacar. ¡El punto brillante hace triple daño!</p></div>
 <div class="mine"><img id="rmine" alt=""><div><b id="rname"></b><div class="bar2"><u id="rmhp"></u></div><div class="bar2 en"><u id="ren"></u></div></div></div>
 <div class="row"><button id="rdodge" class="s">Esquivar</button><button id="rspell">Hechizo</button></div>`;
 $('rx').onclick=closeRaid;
 $('arena').onpointerdown=ev=>{const now=performance.now();if(RD.over||now-RD.lastTap<130)return;RD.lastTap=now;const m=RD.members[RD.cur];hurtBoss(power(m.i)/13*advantage(m.i,boss),ev);if(!RD)return;RD.energy=Math.min(100,RD.energy+5);rpaint()};
 $('rspell').onclick=()=>{if(RD.over||RD.energy<100)return;RD.energy=0;const m=RD.members[RD.cur];sfx('boom');$('arena').classList.add('flash');setTimeout(()=>$('arena')?.classList.remove('flash'),350);hurtBoss(power(m.i)*.9*advantage(m.i,boss));rpaint()};
 RD.weak=2;$('weak').onpointerdown=ev=>{ev.stopPropagation();if(RD.over)return;const m=RD.members[RD.cur];$('weak').hidden=true;RD.weak=2+Math.random()*2;sfx('hit');navigator.vibrate?.(30);hurtBoss(power(m.i)/13*3*advantage(m.i,boss),ev);if(!RD)return;RD.energy=Math.min(100,RD.energy+15);rpaint()};
 $('rdodge').onclick=()=>{if(RD.warn>0){RD.dodged=true;$('rmine').classList.add('dodge');setTimeout(()=>$('rmine')?.classList.remove('dodge'),400)}};
 rpaint();clearInterval(RD.timer);RD.timer=setInterval(step,100)}
function hurtBoss(d,ev){d=Math.round(d);RD.hp-=d;sfx('tap');const a=$('arena'),n=document.createElement('span');n.className='dmg';n.textContent=d;const b=a.getBoundingClientRect();n.style.left=(ev?ev.clientX-b.left:b.width/2)+'px';n.style.top=(ev?ev.clientY-b.top:b.height/2)+'px';a.append(n);setTimeout(()=>n.remove(),600);
 $('rimg').classList.remove('hit');void $('rimg').offsetWidth;$('rimg').classList.add('hit');if(RD.hp<=0)finish(true)}
function step(){if(!RD||RD.over||document.hidden)return;RD.time-=.1;RD.next-=.1;
 if(RD.warn>0){RD.warn-=.1;if(RD.warn<=0){$('warn').hidden=true;const m=RD.members[RD.cur];if(!RD.dodged){m.hp-=(RD.spot.tower?towerHit(RD.spot.tower):{r:24,e:36,l:48}[RD.rar])*(advantage(RD.boss,m.i)>1?1.3:1);sfx('fail');navigator.vibrate?.(90);$('arena').classList.add('hurt');setTimeout(()=>$('arena')?.classList.remove('hurt'),300)}
    if(m.hp<=0){m.hp=0;if(RD.cur+1<RD.members.length){RD.cur++;toast(`¡Sale ${CARDS[RD.members[RD.cur].i][0]}!`)}else return finish(false)}}}
 else if(RD.next<=0){RD.warn=1;RD.dodged=false;RD.next=2.2+Math.random()*1.6;$('warn').hidden=false}
 RD.weak-=.1;const w=$('weak');if(RD.weak<=0){if(w.hidden){w.hidden=false;w.style.left=25+Math.random()*50+'%';w.style.top=25+Math.random()*45+'%';RD.weak=1.3}else{w.hidden=true;RD.weak=1.5+Math.random()*2}}
 if(RD.time<=0)return finish(false);rpaint()}
function rpaint(){if(!RD||RD.over)return;const m=RD.members[RD.cur];$('rhp').style.width=Math.max(0,RD.hp/RD.max*100)+'%';$('rtime').textContent=`${Math.ceil(RD.time)} s`;$('rmhp').style.width=m.hp/m.max*100+'%';$('ren').style.width=RD.energy+'%';$('rspell').disabled=RD.energy<100;
 if($('rmine').dataset.i!=m.i){$('rmine').dataset.i=m.i;$('rmine').src=creatureImg(m.i).src;$('rname').textContent=`${CARDS[m.i][0]} · ${power(m.i)}`}}
function finish(win){const r=RD;if(r.over)return;r.over=true;clearInterval(r.timer);
 if(r.spot.tower)return towerEnd(win,r.spot.tower,r.boss);
 if(!win){sfx('fail');closeRaid();return show('<h2>La grieta resiste</h2><p>Sube de nivel tus cartas o usa el elemento que le hace daño extra. Puedes volver a intentarlo.</p><button onclick="hide()">Vale</button>')}
 const big=r.rar==='l',dust={r:300,e:700,l:1500}[r.rar],xp={r:80,e:180,l:350}[r.rar],lupa={r:1,e:2,l:3}[r.rar];S.go.raids[r.spot.key]=r.spot.rift.hour;S.go.dust+=dust;addLupas(lupa);S.go.stats.raids++;gain(xp);if(r.rar!=='r'&&Math.random()<.5)addEgg(2000);if(big)S.go.prints=Math.min(5,S.go.prints+1);checkMedals();sfx('level');burst();closeRaid();
 const prize=pendingCard(r.boss,{shiny:Math.random()<1/12,rift:1});
 show(`<h2>¡Grieta vencida!</h2><img class="rboss" src="${creatureImg(r.boss).src}" alt=""><p class="msg">+${xp} XP · +${dust} polvo · +${lupa} lupa${lupa>1?'s':''}${big?' · +1 huella':''}</p><p>El guardián deja su carta sellada. Resuelve su enigma para quedártela.</p><div class="row"><button id="rcatch">Resolver</button><button class="s" onclick="hide()">Luego (está en la mochila)</button></div>`);
 $('rcatch').onclick=()=>openPending(prize)}
function closeRaid(){if(RD)clearInterval(RD.timer);RD=null;$('raid').hidden=true;$('raid').innerHTML=''}
