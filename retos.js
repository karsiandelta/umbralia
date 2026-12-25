// Retos que se inventan solos: cada vez salen con datos nuevos, y no se repite un tipo
// hasta que han salido todos. Todos tienen solución. Además, acertijos nuevos.
const pick=a=>a[rnd(a.length)],mix=a=>shuffle([...a]);
const level03=rar=>({c:0,r:1,e:2,l:3}[rar]||0);
const BEASTS=['el búho','la rana','el zorro','el cuervo','el ciervo'];
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
const Cap=s=>s[0].toUpperCase()+s.slice(1);
// quita las pistas que sobran sin perder la solución única
const prune=(clues,all,fits)=>{let out=[...clues];for(const c of mix(clues)){const rest=out.filter(x=>x!==c);if(all.filter(s=>rest.every(r=>fits(r,s))).length===1)out=rest}return out};

// ---------- Acueducto: girar piezas hasta que el agua llegue ----------
const turn=m=>((m<<1)|(m>>3))&15,STEP=[[0,-1],[1,0],[0,1],[-1,0]];// bits: N=1 E=2 S=4 O=8
function flow(n,m,from,to){const wet=new Set();if(!(m[from*n]&8))return{wet,done:false};const q=[from*n];wet.add(from*n);
 while(q.length){const k=q.pop(),x=k%n,y=k/n|0;for(let d=0;d<4;d++){if(!(m[k]>>d&1))continue;const X=x+STEP[d][0],Y=y+STEP[d][1],j=Y*n+X;
   if(X<0||Y<0||X>=n||Y>=n||wet.has(j)||!(m[j]>>((d+2)%4)&1))continue;wet.add(j);q.push(j)}}
 const end=to*n+n-1;return{wet,done:wet.has(end)&&!!(m[end]&2)}}
function makePipes(n){for(;;){const from=rnd(n),path=[[0,from]],seen=new Set([from*n]);
 while(path.at(-1)[0]<n-1){const[x,y]=path.at(-1),next=mix([0,1,1,2]).map(d=>[x+STEP[d][0],y+STEP[d][1]]).find(([X,Y])=>X>=0&&Y>=0&&Y<n&&!seen.has(Y*n+X));if(!next)break;seen.add(next[1]*n+next[0]);path.push(next)}
 if(path.at(-1)[0]<n-1||path.length<n+1)continue;
 const to=path.at(-1)[1],sol=Array(n*n).fill(0).map(()=>pick([5,10,3,6,12,9])),dir=([ax,ay],[bx,by])=>STEP.findIndex(([dx,dy])=>ax+dx===bx&&ay+dy===by);
 path.forEach((c,i)=>{const a=i?dir(c,path[i-1]):3,b=i<path.length-1?dir(c,path[i+1]):1;sol[c[1]*n+c[0]]=1<<a|1<<b});
 for(let t=0;t<50;t++){const m=sol.map(v=>{for(let r=rnd(4);r--;)v=turn(v);return v});if(!flow(n,m,from,to).done)return{t:'pipes',n,from,to,m,sol,h:'Empieza por la entrada de la izquierda y arregla pieza a pieza.'}}}}

// ---------- Pociones: cada frasco de un solo color ----------
const POTION=['#e0554f','#4fbdff','#5fd67a','#ffd34d','#c45cff'];
const canPour=(a,b)=>a.length&&b.length<4&&(!b.length||b.at(-1)===a.at(-1))&&!(b.length===0&&a.every(c=>c===a[0]));
const sorted=v=>v.every(f=>!f.length||f.length===4&&f.every(c=>c===f[0]));
function pour(v,i,j){const w=v.map(f=>[...f]),c=w[i].at(-1);while(w[i].length&&w[i].at(-1)===c&&w[j].length<4)w[j].push(w[i].pop());return w}
function solvePotions(v){const seen=new Set();let tries=0;const go=s=>{if(sorted(s))return[];const k=s.map(f=>f.join('')).sort().join('|');if(seen.has(k)||++tries>20000)return null;seen.add(k);
  for(let i=0;i<s.length;i++)for(let j=0;j<s.length;j++){if(i===j||!canPour(s[i],s[j]))continue;const r=go(pour(s,i,j));if(r)return[[i,j],...r]}return null};return go(v)}
function makePotions(k){for(;;){const all=mix([...Array(k*4)].map((_,i)=>i%k)),v=[...Array(k)].map((_,i)=>all.slice(i*4,i*4+4)).concat([[],[]]);
 if(!sorted(v)&&solvePotions(v))return{t:'potions',v,h:'Intenta vaciar un frasco entero cuanto antes.'}}}

// ---------- Orden de llegada con pistas ----------
function makeRace(n){const names=mix(BEASTS).slice(0,n),all=perms(names),sol=pick(all),at=(s,x)=>s.indexOf(x);
 const fits=(c,s)=>c[0]==='antes'?at(s,c[1])<at(s,c[2]):c[0]==='justo'?at(s,c[2])-at(s,c[1])===1:c[0]==='no'?at(s,c[1])!==c[2]:true;
 const pool=[];for(const a of names){for(const b of names){if(a!==b&&at(sol,a)<at(sol,b))pool.push(['antes',a,b]);if(at(sol,b)-at(sol,a)===1)pool.push(['justo',a,b])}for(const p of[0,n-1])if(at(sol,a)!==p)pool.push(['no',a,p])}
 const clues=[];let left=all;for(const c of mix(pool)){const next=left.filter(s=>fits(c,s));if(next.length<left.length){clues.push(c);left=next}if(left.length===1)break}
 const text=c=>c[0]==='antes'?`${Cap(c[1])} llegó antes que ${c[2]}.`:c[0]==='justo'?`${Cap(c[1])} llegó justo antes que ${c[2]}.`:`${Cap(c[1])} no llegó ${c[2]?'en último lugar':'en primer lugar'}.`;
 return{t:'race',names:mix(names),sol,clues:prune(clues,all,fits).map(text),h:`El primero en llegar fue ${sol[0]}.`}}

// ---------- El candado de tres cifras ----------
function makeLock(){const all=[];for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)if(a!==b&&a!==c&&b!==c)all.push(''+a+b+c);
 const key=pick(all),mark=(g,k)=>{const ok=[0,1,2].filter(i=>g[i]===k[i]).length,any=[...g].filter(d=>k.includes(d)).length;return ok+'/'+(any-ok)};
 const fits=(c,s)=>mark(c[0],s)===c[1];let left=all;const clues=[];
 while(left.length>1){const g=pick(all);if(g===key)continue;const c=[g,mark(g,key)],next=left.filter(s=>fits(c,s));if(next.length<left.length*.6||clues.length>5&&next.length<left.length){clues.push(c);left=next}}
 const say=m=>{const[ok,far]=m.split('/').map(Number);if(!ok&&!far)return'ninguna cifra está';const parts=[];if(ok)parts.push(`${ok} en su sitio`);if(far)parts.push(`${far} en otro sitio`);return parts.join(' y ')};
 return{t:'text',q:'Abre el candado de tres cifras (ninguna se repite):<br>'+prune(clues,all,fits).map(([g,m])=>`<b>${[...g].join(' ')}</b> → ${say(m)}`).join('<br>'),a:[key],h:`La primera cifra es ${key[0]}.`}}

// ---------- Runas con valor escondido ----------
function makeRunes(hard){const[A,B,C]=mix(['☾','★','◆','●','▲','♣']),a=2+rnd(6+hard*2),b=1+rnd(7),c=1+rnd(6);
 const q=hard>1?`${A} + ${B} × ${C}`:`${A} + ${B} + ${C}`,r=hard>1?a+b*c:a+b+c;
 return{t:'text',q:`Cada runa vale un número.<br>${A} + ${A} + ${A} = ${3*a}<br>${A} + ${B} + ${B} = ${a+2*b}<br>${B} + ${C} + ${C} = ${b+2*c}<br><b>¿Cuánto es ${q}?</b>`,a:[String(r)],h:`${A} vale ${a}.`+(hard>1?' Y la multiplicación va primero.':'')}}

// ---------- El tapiz: ¿qué casilla falta? ----------
function makeTapestry(){const sh=mix(['▲','●','■','◆','★']).slice(0,3),shift=rnd(3),num=(r,c)=>(r+c+shift)%3+1,cell=(r,c)=>sh[r].repeat(num(r,c));
 const grid=[0,1,2].map(r=>[0,1,2].map(c=>r===2&&c===2?'？':cell(r,c)).join('　|　')).join('\n'),right=cell(2,2),n=num(2,2);
 const o=mix([right,sh[2].repeat(n%3+1),sh[2].repeat((n+1)%3+1),sh[rnd(2)].repeat(n)]);
 return{t:'pick',q:`El tapiz sigue una regla. ¿Qué falta?\n\n${grid}`,o,a:o.indexOf(right),h:'En cada fila y cada columna hay una vez una, dos y tres figuras.'}}

// ---------- Pasos en la niebla ----------
function makeSteps(len){for(;;){const path=[rnd(16)];while(path.length<len){const k=path.at(-1),opts=[k-4,k+4,k%4?k-1:-1,k%4<3?k+1:-1].filter(j=>j>=0&&j<16&&!path.includes(j));if(!opts.length)break;path.push(pick(opts))}
 if(path.length===len)return{t:'steps',path,h:'Fíjate en la forma que dibuja el camino, no en cada casilla.'}}}

// ---------- Recuento relámpago ----------
function makeCount(hard){const sh=mix(['☾','★','◆','♣','●']).slice(0,3),field=Array(25).fill(''),spots=mix([...Array(25).keys()]).slice(0,11+hard*3);
 spots.forEach(k=>field[k]=pick(sh));const what=pick(sh);field[spots[0]]=what;return{t:'count',field,what,secs:5-hard*.7,n:field.filter(x=>x===what).length,h:'Cuenta por filas, de arriba abajo.'}}

// ---------- Farolas, espejo, piedras y cerradura ----------
function makeLamps(n){let v;do v=[...Array(n*n)].map(()=>Math.random()<.45?1:0);while(v.filter(Boolean).length<n);
 return{t:'lamps',n,rows:[...Array(n)].map((_,y)=>v.slice(y*n,y*n+n).reduce((a,b)=>a+b)),cols:[...Array(n)].map((_,x)=>v.filter((b,k)=>k%n===x&&b).length),h:'Empieza por las filas o columnas que piden muchas, o ninguna.'}}
function makeMirror(many){const v=mix([...Array(16).keys()]).slice(0,many);return{t:'mirror',v,h:'Lo que está a la izquierda del original va a la derecha en tu copia.'}}
function makeStones(k){const v=[];while(v.length<8){const n=2+rnd(28);if(!v.includes(n))v.push(n)}const chosen=mix(v).slice(0,k);return{t:'stones',v,k,sum:chosen.reduce((a,b)=>a+b),h:`Una de las piedras buenas es la ${chosen[0]}.`}}
function makeDials(n){const d=Array(n).fill(0);do{for(let i=0;i<n;i++)for(let r=rnd(4);r--;){d[i]=(d[i]+1)%4;d[(i+1)%n]=(d[(i+1)%n]+1)%4}}while(d.every(x=>!x));
 return{t:'dials',d,h:'Cada botón mueve su rueda y la siguiente. Deja bien la primera y sigue en orden.'}}

// ---------- Cómo se juega cada uno ----------
const grid4=(z,fn,cols=4)=>cells(z,cols,cols*cols,fn);
const restart=(z,fn)=>{z.append(btn('Empezar de nuevo',fn));fn()};
Object.assign(PUZZLES,{
 pipes(z,p,say,win){el('p','',z,'El acueducto está roto. Gira las piezas para que el agua vaya de la entrada (izquierda) a la salida (derecha).');let m,over=false;
  const d=el('div','pipes',z);d.style.gridTemplateColumns=`repeat(${p.n},1fr)`;
  const bs=[...Array(p.n*p.n)].map((_,k)=>{const b=btn('',()=>{if(over)return;m[k]=turn(m[k]);if(paint()){over=true;win()}});b.setAttribute('aria-label','Pieza '+(k+1));d.append(b);return b});
  const paint=()=>{const f=flow(p.n,m,p.from,p.to);bs.forEach((b,k)=>{const x=k%p.n,y=k/p.n|0,c=f.wet.has(k)?'#4fd8ff':'#8d8672';
    b.innerHTML=`<svg viewBox="0 0 10 10">${[[5,0],[10,5],[5,10],[0,5]].map(([a,e],i)=>m[k]>>i&1?`<path d="M5 5L${a} ${e}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`:'').join('')}</svg>`;
    b.classList.toggle('in',x===0&&y===p.from);b.classList.toggle('out',x===p.n-1&&y===p.to)});return f.done};
  restart(z,()=>{m=[...p.m];over=false;paint()})},
 potions(z,p,say,win){el('p','',z,'Deja cada frasco de un solo color. Toca un frasco y luego dónde verterlo: solo sobre el mismo color o en uno vacío.');let v,from=-1,over=false;
  const d=el('div','potions',z);const bs=p.v.map((_,i)=>{const b=btn('',()=>{if(over)return;if(from<0){if(v[i].length)from=i}else{if(i!==from){if(canPour(v[from],v[i]))v=pour(v,from,i);else say('Ahí no se puede verter.')}from=-1}paint();if(sorted(v)){over=true;win()}});b.setAttribute('aria-label','Frasco '+(i+1));d.append(b);return b});
  const paint=()=>bs.forEach((b,i)=>{b.innerHTML=v[i].map(c=>`<i style="background:${POTION[c]}">${'●▲■◆★'[c]}</i>`).join('');b.classList.toggle('on',i===from)});
  restart(z,()=>{v=p.v.map(f=>[...f]);from=-1;over=false;paint()})},
 race(z,p,say,win,miss){el('p','',z,'Antes del alba hubo una carrera. Toca a los corredores en orden de llegada.');el('div','river',z,p.clues.join('<br>'));
  const view=el('p','river',z),row=el('div','row',z);let got=[];
  const start=()=>{got=[];view.textContent='1.º …';row.innerHTML='';p.names.forEach(n=>{const b=btn(n,()=>{got.push(n);b.disabled=true;view.textContent=got.map((x,i)=>`${i+1}.º ${x}`).join(' · ');
     if(got.length<p.names.length)return;if(got.join()===p.sol.join())return win();miss(1);say('No cuadra con las pistas. Otra vez.');start()});row.append(b)})};
  z.append(btn('Empezar de nuevo',start));start()},
 steps(z,p,say,win,miss){el('p','',z,`Las huellas aparecen y se borran. Repite los ${p.path.length} pasos en el mismo orden.`);let i=0,busy=true;
  const bs=grid4(z,k=>{if(busy)return;if(k!==p.path[i]){busy=true;miss(1);return say('Te has salido del camino. Pulsa «Ver otra vez».')}bs[k].textContent=++i;bs[k].classList.add('on');if(i===p.path.length){busy=true;win()}});
  const clear=()=>bs.forEach(b=>{b.textContent='';b.classList.remove('on')});
  const play=()=>{timers.forEach(clearTimeout);timers=[];clear();busy=true;i=0;say('Mira…');p.path.forEach((k,n)=>timers.push(setTimeout(()=>{bs[k].textContent=n+1;bs[k].classList.add('on')},300+n*450)));
   timers.push(setTimeout(()=>{clear();busy=false;say('Tu turno')},1100+p.path.length*450))};z.append(btn('Ver otra vez',play));play()},
 count(z,p,say,win,miss){el('p','',z,`Mira bien: después te preguntaré cuántas ${p.what} había.`);const d=el('div','field',z),row=el('div','row',z);let ask=0;
  const show5=()=>{timers.forEach(clearTimeout);timers=[];d.innerHTML=p.field.map(x=>`<span>${x}</span>`).join('');row.innerHTML='';say('');
   timers.push(setTimeout(()=>{d.innerHTML=`<p>¿Cuántas <b>${p.what}</b> había?</p>`;const lo=Math.max(0,p.n-2+(ask++%3));[0,1,2,3,4].forEach(k=>row.append(btn(lo+k,()=>{if(lo+k===p.n)return win();miss(1);say('No. Mira otra vez.');show5()})))},p.secs*1000))};show5()},
 lamps(z,p,say,win){el('p','',z,'Enciende las farolas: cada número dice cuántas hay encendidas en su fila o columna.');let v,over=false;
  const d=el('div','pz lamps',z);d.style.gridTemplateColumns=`repeat(${p.n+1},1fr)`;const bs=[],rl=[],cl=[];
  for(let y=0;y<p.n;y++){for(let x=0;x<p.n;x++){const k=y*p.n+x,b=btn('',()=>{if(over)return;v[k]^=1;if(paint()){over=true;win()}});b.setAttribute('aria-label',`Farola ${x+1}, ${y+1}`);bs[k]=b;d.append(b)}rl[y]=el('b','',d,p.rows[y])}
  for(let x=0;x<p.n;x++)cl[x]=el('b','',d,p.cols[x]);
  const paint=()=>{bs.forEach((b,k)=>{b.textContent=v[k]?'✦':'';b.classList.toggle('on',!!v[k])});let ok=true;
   for(let i=0;i<p.n;i++){const r=[...Array(p.n)].filter((_,x)=>v[i*p.n+x]).length,c=[...Array(p.n)].filter((_,y)=>v[y*p.n+i]).length;rl[i].classList.toggle('done',r===p.rows[i]);cl[i].classList.toggle('done',c===p.cols[i]);if(r!==p.rows[i]||c!==p.cols[i])ok=false}return ok};
  restart(z,()=>{v=Array(p.n*p.n).fill(0);over=false;paint()})},
 mirror(z,p,say,win){el('p','',z,'El lago refleja al revés. Marca abajo el reflejo del dibujo de arriba, como en un espejo puesto a su derecha.');
  const top=el('div','pz mini',z);top.style.gridTemplateColumns='repeat(4,1fr)';for(let k=0;k<16;k++)el('i',p.v.includes(k)?'on':'',top);
  const want=new Set(p.v.map(k=>k-k%4+3-k%4));let got,over=false;
  const bs=grid4(z,k=>{if(over)return;got.has(k)?got.delete(k):got.add(k);paint();if(got.size===want.size&&[...got].every(x=>want.has(x))){over=true;win()}});
  const paint=()=>bs.forEach((b,k)=>b.classList.toggle('on',got.has(k)));restart(z,()=>{got=new Set();over=false;paint()})},
 stones(z,p,say,win){el('p','',z,`El puente de piedra pide exactamente <b>${p.sum}</b> con <b>${p.k}</b> piedras. Toca las que quieras usar.`);let got,over=false;const view=el('p','river',z);
  const bs=cells(z,4,8,i=>{if(over)return;if(got.has(i))got.delete(i);else{if(got.size>=p.k)return say('Ya has puesto todas. Quita alguna.');got.add(i)}say('');paint()});
  const paint=()=>{const s=[...got].reduce((a,i)=>a+p.v[i],0);bs.forEach((b,i)=>{b.textContent=p.v[i];b.classList.toggle('on',got.has(i))});view.textContent=`Llevas ${s} con ${got.size} piedras`;if(s===p.sum&&got.size===p.k){over=true;win()}};
  restart(z,()=>{got=new Set();over=false;paint()})},
 dials(z,p,say,win){el('p','',z,'La cerradura de lunas: pon todas en luna llena (●). Cada botón gira su rueda y también la de al lado (la última arrastra a la primera).');let d,over=false;
  const view=el('p','dials',z),row=el('div','row',z);const paint=()=>view.innerHTML=d.map((x,i)=>`<span><b>${'●◐○◑'[x]}</b><small>${i+1}</small></span>`).join('');
  d=[...p.d];d.forEach((_,i)=>row.append(btn('Girar '+(i+1),()=>{if(over)return;d[i]=(d[i]+1)%4;const j=(i+1)%d.length;d[j]=(d[j]+1)%4;paint();if(d.every(x=>!x)){over=true;win()}})));
  restart(z,()=>{d=[...p.d];over=false;paint()})}
});

// ---------- Acertijos nuevos ----------
RIDDLES.push(...[
 ['Tengo agujas y no coso, marco las horas sin descanso. ¿Qué soy?','reloj','Puede ir en la muñeca.'],
 ['De día me quedo en un rincón, de noche salgo a mirar; cuanto más mayor me ves, más redonda es mi cara. ¿Quién soy?','luna','Sale en el cielo.'],
 ['Tengo ciudades sin casas, ríos sin agua y montes sin árboles. ¿Qué soy?','mapa','Sirve para no perderse.'],
 ['Me soplas y me apago, me enciendes y lloro cera. ¿Qué soy?','vela','Alumbra en la oscuridad.'],
 ['Tengo dientes de metal y abro lo que está cerrado. ¿Qué soy?','llave','Va en un llavero.'],
 ['Vuelo sin alas y lloro sin ojos; cuando estoy gris, coge el paraguas. ¿Qué soy?','nube','Está en el cielo.'],
 ['Te imito en todo sin decir palabra y vivo colgado en la pared. ¿Qué soy?','espejo','Te ves en él.'],
 ['Tengo cuatro patas y no camino, sobre mí comen y escriben. ¿Qué soy?','mesa','Está en el comedor.'],
 ['Nazco en la montaña, corro sin piernas y muero en el mar. ¿Qué soy?','rio','Lleva agua dulce.'],
 ['Soy redondo, ruedo y me dan patadas sin enfadarme. ¿Qué soy?','balon','Se usa en el fútbol.',['pelota']],
 ['Tengo corona y no soy rey, por dentro dulce y por fuera pincho. ¿Qué fruta soy?','piña','Es tropical.',['pina','anana','ananas']],
 ['Cien hermanas en una caja; si froto la cabeza de una, arde. ¿Qué son?','cerillas','Sirven para encender.',['cerilla','fosforos','fosforo']],
 ['Camino contigo todo el día, me piso y no me quejo, por la noche descanso bajo la cama. ¿Qué soy?','zapato','Va en el pie.',['zapatos','zapatilla','zapatillas']],
 ['Tengo cuello y no tengo cabeza, guardo agua o vino. ¿Qué soy?','botella','Suele ser de vidrio.'],
 ['Aparezco cuando llueve con sol, tengo siete colores y nadie me puede tocar. ¿Qué soy?','arcoiris','Es un arco en el cielo.',['arco iris']],
 ['Soy pequeño, llevo mi casa encima y dejo un rastro de plata. ¿Quién soy?','caracol','Va muy despacio.'],
 ['Canto al amanecer sin ser cantante y llevo cresta sin ser punk. ¿Quién soy?','gallo','Vive en el corral.'],
 ['Tejo sin agujas una red entre las ramas. ¿Quién soy?','araña','Tiene ocho patas.',['arana']],
 ['De noche brillo en el campo sin ser estrella. ¿Quién soy?','luciernaga','Es un insecto.'],
 ['Tengo trompa y no soy músico, orejas como abanicos. ¿Quién soy?','elefante','Es enorme y gris.'],
 ['Te sigo en los días de sol y me escondo cuando está nublado. ¿Qué soy?','sombra','Tiene tu forma.'],
 ['Sin mí no hay pan, me sacan del trigo y soy blanca. ¿Qué soy?','harina','Se amasa con agua.'],
 ['Tengo páginas, días y meses, y cada año me cambian. ¿Qué soy?','calendario','Cuelga en la cocina.',['almanaque']],
 ['Estoy lleno de agujeros y aun así guardo agua. ¿Qué soy?','esponja','Se usa en la ducha.']
].map(([q,a,h,more=[]])=>[q,[a,'la '+a,'el '+a,'un '+a,'una '+a,'las '+a,'los '+a,...more.flatMap(m=>[m,'la '+m,'el '+m,'un '+m,'una '+m,'las '+m,'los '+m])],h]));

// ---------- El mazo de retos: sale todo antes de repetir ----------
const classic=repeatPuzzle;
const MAKERS={
 pipes:h=>makePipes(h>1?4:3),potions:h=>makePotions(h>1?4:3),race:h=>makeRace(h>1?5:4),lock:()=>makeLock(),runes:h=>makeRunes(h),tapestry:()=>makeTapestry(),
 steps:h=>makeSteps(4+h),count:h=>makeCount(h),lamps:h=>makeLamps(h>1?5:4),mirror:h=>makeMirror(4+h),stones:h=>makeStones(h>1?4:3),dials:h=>makeDials(h>1?4:3),
 classic:(h,rar)=>classic(rar)};
function riddleNext(){const g=S.go;g.usedRiddles=g.usedRiddles||[];let free=RIDDLES.map((r,i)=>i).filter(i=>!g.usedRiddles.includes(i));if(!free.length){g.usedRiddles=[];free=RIDDLES.map((r,i)=>i)}
 const i=pick(free);g.usedRiddles.push(i);const[q,a,h]=RIDDLES[i];return{t:'text',q,a,h}}
repeatPuzzle=function(rar){const g=S.go;
 // tres acertijos y dos de los de siempre por cada vuelta completa a los retos nuevos
 if(!g.bag||!g.bag.length)g.bag=mix([...Object.keys(MAKERS),'classic','riddle','riddle','riddle']);
 let k=g.bag.pop();if(k===g.lastKind&&g.bag.length){g.bag.unshift(k);k=g.bag.pop()}g.lastKind=k;
 return k==='riddle'||!MAKERS[k]?riddleNext():MAKERS[k](level03(rar),rar)};
