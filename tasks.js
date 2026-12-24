// Encargos de santuario, sellos de la semana y evoluciones.
const TASKS=[
 {k:'catch',n:3,t:'Captura 3 criaturas',r:{q:10}},
 {k:'catchB',n:2,t:'Captura 2 criaturas de Bosque 🌿',r:{dust:400}},
 {k:'catchF',n:2,t:'Captura 2 criaturas de Brasa 🔥',r:{dust:400}},
 {k:'catchM',n:2,t:'Captura 2 criaturas de Marea 💧',r:{dust:400}},
 {k:'great',n:3,t:'Haz 3 lanzamientos ¡Genial! o mejores',r:{meet:'r'}},
 {k:'curve',n:1,t:'Atrapa una criatura con un lanzamiento con efecto',r:{meet:'r'}},
 {k:'walk',n:400,t:'Camina 400 m',r:{egg:1000}},
 {k:'spin',n:3,t:'Gira 3 santuarios',r:{l:5}},
 {k:'catchR',n:1,t:'Captura una criatura rara o mejor',r:{meet:'e'}}];
const rewardText=r=>r.q?`${r.q} orbes`:r.l?`${r.l} orbes de luna`:r.dust?`${r.dust} polvo`:r.egg?`un huevo de ${r.egg/1000} km`:r.meet==='e'?'encuentro con una criatura épica':'encuentro con una criatura rara';
function newTask(){const g=S.go;if(g.tasks.length>=3||Math.random()>.7)return null;const free=TASKS.map((t,i)=>i).filter(i=>!g.tasks.some(x=>x.id===i));const id=free[rnd(free.length)];g.tasks.push({id,have:0});return TASKS[id].t}
function taskEvent(k,n){for(const x of S.go?.tasks||[]){const t=TASKS[x.id];if(t.k!==k||x.have>=t.n)continue;x.have+=n;if(x.have>=t.n)toast(`Encargo cumplido: recoge tu premio en Misiones`)}}
function claimTask(n){const g=S.go,x=g.tasks[n],t=TASKS[x.id],r=t.r;if(x.have<t.n)return;if(r.egg&&g.eggs.length>=6)return toast('No te caben más huevos: camina para abrir alguno.');
 g.tasks.splice(n,1);g.orbs.q+=r.q||0;g.orbs.l+=r.l||0;g.dust+=r.dust||0;if(r.egg)addEgg(r.egg);gain(80);save();sfx('win');burst();
 if(r.meet){closeScreen();openEncounter({card:wildCard(r.meet),shiny:Math.random()<1/15})}else{toast(`Premio: ${rewardText(r)} · +80 XP`);openScreen('quests')}}
// Un sello el primer día que capturas; con 7 sellos, premio gordo.
function stamp(){const g=S.go;if(g.stampDay===day())return;g.stampDay=day();g.stamps++;
 if(g.stamps<7){g.orbs.q+=5;toast(`Sello ${g.stamps}/7 de la semana · +5 orbes`)}
 else{g.stamps=0;g.orbs.s+=10;g.dust+=2000;addEgg(2000);toast('¡7 sellos! 10 orbes solares, 2000 polvo y un huevo de 2 km');burst();sfx('level')}}
function onCatch(i,bonus,spin){taskEvent('catch',1);taskEvent('catch'+ELEM[i],1);if(spin)taskEvent('curve',1);if(CARDS[i][1]!=='c')taskEvent('catchR',1);stamp()}
function evolve(i){const to=EVO[i];if(to===undefined||ess(i)<EVO_COST||!S.own[i])return false;S.go.ess[i]-=EVO_COST;const lv=cardLv(i),shiny=S.shiny?.[i];
 if(S.own[i]>1)S.own[i]--;else delete S.own[i];if(S.go.buddy===i&&!S.own[i])S.go.buddy=to;
 addCreature(to,shiny,{ess:0,dust:500,xp:200});S.go.lv[to]=Math.max(lv,cardLv(to));checkMedals();save();draw();return true}
function evolveShow(i){const to=EVO[i];if(!evolve(i))return;closeScreen();sfx('level');
 show(`<div class="evo"><img class="from" src="${creatureImg(i).src}" alt=""><img class="to" src="${creatureImg(to).src}" alt=""></div><div id="evoafter"><h2>¡${CARDS[i][0]} ha despertado!</h2><p class="msg">Ahora es ${CARDS[to][0]}</p><button onclick="hide()">¡Genial!</button></div>`);
 setTimeout(()=>{if($('modal').style.display==='flex')burst()},2200)}
