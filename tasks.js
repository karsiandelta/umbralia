// Encargos de santuario, sellos de la semana y evoluciones.
const TASKS=[
 {k:'catch',n:3,t:'Resuelve 3 cartas',r:{dust:500}},
 {k:'catchB',n:2,t:'Consigue 2 cartas de Bosque',r:{dust:400}},
 {k:'catchF',n:2,t:'Consigue 2 cartas de Brasa',r:{dust:400}},
 {k:'catchM',n:2,t:'Consigue 2 cartas de Marea',r:{dust:400}},
 {k:'clean',n:3,t:'Resuelve 3 cartas a la primera',r:{meet:'r'}},
 {k:'cleanR',n:1,t:'Resuelve a la primera una carta rara o mejor',r:{meet:'r'}},
 {k:'walk',n:400,t:'Camina 400 m',r:{egg:1000}},
 {k:'spin',n:3,t:'Gira 3 santuarios',r:{lupa:2}},
 {k:'catchR',n:1,t:'Consigue una carta rara o mejor',r:{meet:'e'}}];
const rewardText=r=>r.lupa?`${r.lupa} lupas`:r.dust?`${r.dust} polvo`:r.egg?`un sobre de ${r.egg/1000} km`:r.meet==='e'?'una carta épica':'una carta rara';
function newTask(){const g=S.go;if(g.tasks.length>=3||Math.random()>.7)return null;const free=TASKS.map((t,i)=>i).filter(i=>!g.tasks.some(x=>x.id===i));const id=free[rnd(free.length)];g.tasks.push({id,have:0});return TASKS[id].t}
function taskEvent(k,n){for(const x of S.go?.tasks||[]){const t=TASKS[x.id];if(t.k!==k||x.have>=t.n)continue;x.have+=n;if(x.have>=t.n)toast(`Encargo cumplido: recoge tu premio en Misiones`)}}
function claimTask(n){const g=S.go,x=g.tasks[n],t=TASKS[x.id],r=t.r;if(x.have<t.n)return;if(r.egg&&g.eggs.length>=6)return toast('No te caben más sobres: camina para abrir alguno.');
 g.tasks.splice(n,1);addLupas(r.lupa||0);g.dust+=r.dust||0;if(r.egg)addEgg(r.egg);gain(80);save();sfx('win');burst();
 if(r.meet){closeScreen();openPending(pendingCard(wildCard(r.meet),{shiny:Math.random()<1/15,rift:1}))}else{toast(`Premio: ${rewardText(r)} · +80 XP`);openScreen('quests')}}
// Un sello el primer día que consigues una carta; con 7 sellos, premio gordo.
function stamp(){const g=S.go;if(g.stampDay===day())return;g.stampDay=day();g.stamps++;
 if(g.stamps<7){g.dust+=150;toast(`Sello ${g.stamps}/7 de la semana · +150 polvo`)}
 else{g.stamps=0;addLupas(5);g.dust+=2000;addEgg(2000);toast('¡7 sellos! 5 lupas, 2000 de polvo y un sobre de 2 km');burst();sfx('level')}}
function onCatch(i,perfect){taskEvent('catch',1);taskEvent('catch'+ELEM[i],1);if(perfect){taskEvent('clean',1);if(CARDS[i][1]!=='c')taskEvent('cleanR',1)}if(CARDS[i][1]!=='c')taskEvent('catchR',1);stamp()}
// Despertar: se resuelve el enigma de la forma nueva. La carta original se conserva.
function evolve(i){const to=EVO[i];if(to===undefined||ess(i)<EVO_COST||!S.own[i])return false;S.go.ess[i]-=EVO_COST;const lv=cardLv(i),shiny=S.shiny?.[i];
 if(S.go.buddy===i)S.go.buddy=to;addCreature(to,shiny,{ess:0,dust:500,xp:200});S.go.seen[to]=2;S.go.lv[to]=Math.max(lv,cardLv(to));S.go.stats.solved++;checkMedals();save();draw();return true}
function evolveShow(i){const to=EVO[i];if(ess(i)<EVO_COST)return;hide();openCard({card:to,duty:'Más tarde',done:()=>awaken(i)})}
function awaken(i){const to=EVO[i];if(!evolve(i))return;closeScreen();sfx('level');
 show(`<div class="evo"><img class="from" src="${creatureImg(i).src}" alt=""><img class="to" src="${creatureImg(to).src}" alt=""></div><div id="evoafter"><h2>¡${CARDS[i][0]} ha despertado!</h2><p class="msg">Carta nueva: ${CARDS[to][0]}</p><button onclick="hide()">¡Genial!</button></div>`);
 setTimeout(()=>{if($('modal').style.display==='flex')burst()},2200)}
