// Cartas y enigmas. Lo que aparece en el mapa son cartas selladas: se tocan y se resuelven.
// Cada carta tiene su propio acertijo o puzle; al repetirla sale un reto distinto.
const GAIN={c:[3,100],r:[5,150],e:[8,300],l:[12,600]};
const Q=(q,a,h)=>({t:'text',q,a,h}),O=(q,o,a,h)=>({t:'pick',q,o,a,h});
const PUZ=[
 /* 0 Duende */ Q('Cuanto más le quitas, más grande se hace. ¿Qué es?',['agujero','hoyo','pozo','zanja'],'Se hace con una pala.'),
 /* 1 Rana */ {t:'frogs',h:'Nunca juntes dos ranas del mismo color si aún tienen que avanzar. Empieza así: una avanza y la otra la salta.'},
 /* 2 Seta */ Q('¿Qué número sigue? 2, 4, 8, 16, …',['32','treinta y dos'],'Cada uno es el doble del anterior.'),
 /* 3 Caracol */ Q('Oro parece, plata no es. ¿Qué fruta es?',['platano','banana','banano'],'Lee la primera frase muy despacio.'),
 /* 4 Murciélago */ Q('Cada letra se ha movido un puesto hacia delante en el abecedario: MVOB. ¿Qué palabra era?',['luna'],'La M era una L.'),
 /* 5 Gólem */ Q('El padre de Nora tiene cinco hijas: Lala, Lele, Lili, Lolo y… ¿cómo se llama la quinta?',['nora'],'Vuelve a leer el principio.'),
 /* 6 Zorro */ Q('Si 3 zorros cazan 3 ratones en 3 minutos, ¿cuántos zorros hacen falta para cazar 100 ratones en 100 minutos?',['3','tres','3 zorros','tres zorros'],'En 3 minutos, el grupo de tres caza tres. ¿Cuántos cazan por minuto?'),
 /* 7 Luciérnaga */ {t:'lights',n:3},
 /* 8 Hada */ Q('Si me nombras, desaparezco. ¿Qué soy?',['silencio'],'Lo pide una biblioteca.'),
 /* 9 Grifo */ {t:'path',h:'Ve primero por los bordes y no dejes casillas aisladas.'},
 /* 10 Sirena */ {t:'simon',n:5},
 /* 11 Trol */ {t:'river',h:'La cabra cruza primero, y en algún momento tendrá que volver.'},
 /* 12 Búho */ {t:'clock',q:'El búho salió a las 9:50 y su vuelo duró 2 horas y 35 minutos. Pon el reloj a la hora en que llegó.',a:[12,25],h:'Suma primero las horas y después los minutos.'},
 /* 13 Armadura */ {t:'slide',n:40},
 /* 14 Fénix */ Q('Mira y describe: 1, 11, 21, 1211, 111221, … ¿Qué sigue?',['312211'],'Lee en voz alta el número anterior: «un uno…».'),
 /* 15 Basilisco */ Q('Cada letra se ha movido tres puestos en el abecedario: HVSHMR. ¿Qué palabra esconde?',['espejo'],'La H era una E.'),
 /* 16 Unicornio */ {t:'lights',n:4},
 /* 17 Kraken */ {t:'balance',h:'Divide las monedas en tres grupos de tres y compara dos grupos.'},
 /* 18 Dragón */ {t:'code',pos:4,sym:6,tries:10,h:'Cambia pocas lunas cada vez para saber cuál influye.'},
 /* 19 Reina */ Q('Hay 100 antorchas apagadas y pasan 100 guardianes. El primero cambia todas; el segundo, una de cada dos; el tercero, una de cada tres… y así hasta el centésimo. ¿Cuántas quedan encendidas?',['10','diez'],'Una antorcha queda encendida si su número tiene una cantidad impar de divisores.'),
 /* 20 Medusa */ Q('¿Qué tiene dientes y no puede comer?',['peine','sierra','serrucho','ajo','tenedor','engranaje','cremallera'],'Pasa por tu pelo.'),
 /* 21 Erizo */ Q('Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera. ¿Qué es?',['pera'],'La respuesta está en la última palabra.'),
 /* 22 Topo */ {t:'dig',h:'El número dice cuántos pasos (sin diagonales) faltan hasta la gema.'},
 /* 23 Cerdito */ {t:'pairs',h:'Levanta las cartas en orden, fila a fila, y recuerda dónde está cada dibujo.'},
 /* 24 Ajolote */ Q('Entras a oscuras con una sola cerilla. Hay una vela, una lámpara y una chimenea. ¿Qué enciendes primero?',['cerilla','fosforo','el cerillo','cerillo'],'Antes de todo lo demás…'),
 /* 25 Gato */ Q('Cuanto más grande es, menos se ve. ¿Qué es?',['oscuridad','niebla','la noche','noche'],'Se va al encender la luz.'),
 /* 26 Tetera */ {t:'jugs',h:'Llena la jarra de 5 y vierte en la de 3: te quedan 2.'},
 /* 27 Cuervo */ {t:'coins',total:68,num:6,h:'Empieza por la moneda más grande y ajusta con las pequeñas.'},
 /* 28 Libro */ {t:'order',q:'El libro se ha comido el orden de un refrán. Toca las palabras en su sitio.',words:['A','caballo','regalado','no','le','mires','el','diente'],h:'Empieza por «A caballo…».'},
 /* 29 Ciervo */ Q('En una carrera adelantas al que va segundo. ¿En qué puesto te pones?',['2','segundo','2º','en el segundo','dos'],'No has adelantado al primero.'),
 /* 30 Cangrejo */ {t:'hanoi',h:'Para mover la torre de tres, el primer paso es llevar la pequeña a la tercera barra.'},
 /* 31 Ent */ {t:'magic',h:'Cada fila, columna y diagonal suma 15.'},
 /* 32 Polilla */ Q('Un caracol sube un pozo de 10 metros: cada día sube 3 y cada noche baja 2. ¿Qué día sale?',['8','ocho','el 8','octavo','dia 8','el dia 8','el octavo'],'El último día ya no resbala.'),
 /* 33 Salamandra */ Q('Tres ascuas suman 30. Un ascua y dos carbones suman 20. Un carbón y dos llamas suman 9. ¿Cuánto es ascua + carbón × llama?',['20','veinte'],'Primero la multiplicación.'),
 /* 34 Serpiente */ O('Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas?',['100 minutos','5 minutos','20 minutos'],1,'¿Cuánto tarda una máquina en hacer una pieza?'),
 /* 35 Oso */ {t:'euler',h:'Empieza en una de las dos estrellas centrales: son las únicas con un número impar de caminos.'},
 /* 36 Señor del Musgo */ Q('Mirando un retrato, un hombre dice: «No tengo hermanos ni hermanas, pero el padre de ese hombre es el hijo de mi padre». ¿Quién está en el retrato?',['su hijo','hijo','mi hijo','el hijo'],'¿Quién es «el hijo de mi padre» para alguien sin hermanos?'),
 /* 37 Sapo Faro */ O('Fuera de una sala cerrada hay tres interruptores y solo uno enciende el faro. Puedes entrar una única vez. ¿Cómo sabes cuál es?',['Enciendo dos a la vez y entro','Enciendo uno un rato, lo apago, enciendo otro y entro','Los voy probando deprisa y entro'],1,'Una bombilla también da calor.'),
 /* 38 Abuela Seta */ O('Tres cofres, un tesoro y SOLO UN letrero dice la verdad.\nOro: «El tesoro está aquí».\nPlata: «El tesoro no está aquí».\nBronce: «El tesoro no está en el de oro».\n¿Dónde está?',['Oro','Plata','Bronce'],1,'Supón cada caso y cuenta cuántos letreros dicen la verdad.'),
 /* 39 Zorro Volcán */ O('Dos mechas distintas tardan 1 hora en quemarse cada una, pero no a ritmo constante. ¿Cómo mides 45 minutos?',['Quemo una entera y tres cuartos de la otra','Enciendo una por los dos lados y la otra por uno; al acabar la primera, enciendo el otro lado de la segunda','Enciendo las dos por los dos lados a la vez'],1,'Encender los dos extremos hace que dure la mitad.'),
 /* 40 Puercoespino */ Q('De un enjambre, un quinto va al lirio y un tercio al rosal. Tres veces la diferencia entre esos dos grupos va al jazmín. Queda una sola abeja. ¿Cuántas eran?',['15','quince'],'Prueba con un número que se pueda partir en 5 y en 3.'),
 /* 41 Jabalí */ {t:'queens',n:5,fix:[0,1],h:'Coloca las siguientes a salto de caballo de la anterior.'}
];
// ---------- Puzles propios ----------
const btn=(t,fn,cls='s')=>{const b=document.createElement('button');b.className=cls;b.innerHTML=t;b.onclick=fn;return b};
const el=(tag,cls,parent,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;parent&&parent.append(e);return e};
const cells=(z,cols,n,fn)=>{const d=el('div','pz',z);d.style.gridTemplateColumns=`repeat(${cols},1fr)`;return[...Array(n)].map((_,j)=>{const b=btn('',()=>fn(j));d.append(b);return b})};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const PATH={walls:[6,13],start:0},EULER={p:[[10,20],[50,20],[90,20],[10,80],[50,80],[90,80]],e:[[0,1],[1,2],[3,4],[4,5],[1,4],[0,4],[1,3],[1,5],[2,4]]};
const PUZZLES={
 frogs(z,p,say,win){let v;el('p','',z,'Cambia de lado las ranas: las verdes van a la derecha y las rojas a la izquierda. Avanzan una piedra o saltan una rana.');
  const bs=cells(z,5,5,j=>{const f=v[j];if(!f)return;const d=f===1?1:-1,to=v[j+d]===0?j+d:v[j+2*d]===0&&v[j+d]?j+2*d:-1;if(to<0)return say('Esa rana no puede moverse.');v[to]=f;v[j]=0;paint();if(v.join()==='2,2,0,1,1')win()}),
  paint=()=>bs.forEach((b,j)=>{b.innerHTML=v[j]?'<i class="frog f'+v[j]+'">'+(v[j]===1?'▶':'◀')+'</i>':''});
  const reset=()=>{v=[1,1,0,2,2];paint()};z.append(btn('Empezar de nuevo',reset));reset()},
 dig(z,p,say,win,miss){let gem,left;const info=el('p','',z);const bs=cells(z,5,25,j=>{const b=bs[j];if(b.textContent)return;const d=Math.abs(j%5-gem%5)+Math.abs((j/5|0)-(gem/5|0));
   if(!d){b.textContent='◆';return win()}b.textContent=d;b.classList.add('on');if(!--left){miss(1);say('El túnel se derrumba. La gema cambia de sitio.');reset()}else txt()});
  const txt=()=>info.textContent=`Encuentra la gema. Cada excavación dice a cuántos pasos está. Te quedan ${left}.`,reset=()=>{gem=rnd(25);left=5;bs.forEach(b=>{b.textContent='';b.classList.remove('on')});txt()};reset()},
 pairs(z,p,say,win){const v=shuffle([...'▲▲●●■■★★◆◆♣♣']),done=new Set();let open=[],busy=false;el('p','',z,'Encuentra las seis parejas de bellotas marcadas.');
  const bs=cells(z,4,12,j=>{if(busy||done.has(j)||open.includes(j))return;open.push(j);paint();if(open.length<2)return;const[a,b]=open;if(v[a]===v[b]){done.add(a).add(b);open=[];paint();if(done.size===12)win()}else{busy=true;timers.push(setTimeout(()=>{open=[];busy=false;paint()},700))}}),
  paint=()=>bs.forEach((b,j)=>{const up=done.has(j)||open.includes(j);b.textContent=up?v[j]:'';b.classList.toggle('on',up)});paint()},
 path(z,p,say,win){let way;el('p','',z,'Dibuja el mapa: recorre todas las casillas libres sin repetir, paso a paso.');
  const bs=cells(z,4,16,j=>{if(PATH.walls.includes(j))return;const k=way.indexOf(j);if(k>=0){way.length=k+1;return paint()}const h=way.at(-1);if(Math.abs(h%4-j%4)+Math.abs((h/4|0)-(j/4|0))!==1)return say('Solo a una casilla vecina.');way.push(j);paint();if(way.length===16-PATH.walls.length)win()}),
  paint=()=>bs.forEach((b,j)=>{const k=way.indexOf(j);b.textContent=PATH.walls.includes(j)?'▒':k<0?'':k+1;b.classList.toggle('on',k>=0)});
  const reset=()=>{way=[PATH.start];paint()};z.append(btn('Empezar de nuevo',reset));reset()},
 river(z,p,say,win,miss){const N=['Lobo','Cabra','Col'];let side,boat;el('p','',z,'El barquero cruza al lobo, la cabra y la col. En la barca solo cabe uno. Sin el barquero, el lobo se come a la cabra y la cabra se come la col.');
  const view=el('p','river',z),row=el('div','row',z);
  const cross=i=>{if(i>=0){if(side[i]!==boat)return say('Está en la otra orilla.');side[i]^=1}boat^=1;const alone=k=>side[k]!==boat;
   if((alone(0)&&alone(1)&&side[0]===side[1])||(alone(1)&&alone(2)&&side[1]===side[2])){miss(1);say(alone(0)&&side[0]===side[1]?'El lobo se ha comido la cabra. Otra vez.':'La cabra se ha comido la col. Otra vez.');return reset()}say('');paint();if(side.every(s=>s===1))win()};
  const paint=()=>{const at=s=>N.filter((n,i)=>side[i]===s).join(', ')||'—';view.innerHTML=`Orilla de salida: <b>${at(0)}</b>${boat===0?' · barca aquí':''}<br>Otra orilla: <b>${at(1)}</b>${boat===1?' · barca aquí':''}`},reset=()=>{side=[0,0,0];boat=0;paint()};
  N.forEach((n,i)=>row.append(btn('Llevar '+n.toLowerCase(),()=>cross(i))));row.append(btn('Cruzar solo',()=>cross(-1)));reset()},
 clock(z,p,say,win,miss){let h=12,m=0;el('p','',z,p.q);const face=el('div','clock',z),row=el('div','row',z);
  const hand=(a,l,w)=>`<line x1="50" y1="50" x2="${50+Math.sin(a)*l}" y2="${50-Math.cos(a)*l}" stroke="#ffd34d" stroke-width="${w}" stroke-linecap="round"/>`;
  const paint=()=>face.innerHTML=`<svg viewBox="0 0 100 100" width="150"><circle cx="50" cy="50" r="47" fill="#141030" stroke="#cbb26a" stroke-width="3"/>${[...Array(12)].map((_,i)=>`<circle cx="${50+Math.sin(i*Math.PI/6)*40}" cy="${50-Math.cos(i*Math.PI/6)*40}" r="${i%3?1.2:2.4}" fill="#fff"/>`).join('')}${hand((h%12+m/60)*Math.PI/6,24,4)}${hand(m*Math.PI/30,36,2.5)}</svg><b>${h}:${String(m).padStart(2,'0')}</b>`;
  row.append(btn('Hora +1',()=>{h=h%12+1;paint()}),btn('Minutos +5',()=>{m=(m+5)%60;paint()}),btn('Comprobar',()=>{if(h===p.a[0]&&m===p.a[1])win();else{miss(1);say('El búho niega con la cabeza.')}},''));paint()},
 jugs(z,p,say,win){let a,b;el('p','',z,'La tetera quiere exactamente 4 tazas de agua. Solo tienes una jarra de 3 y otra de 5.');const view=el('p','river',z),row=el('div','row',z);
  const paint=()=>view.innerHTML=`Jarra de 3: <b>${a}</b> · Jarra de 5: <b>${b}</b>`,act=f=>()=>{f();paint();if(b===4)win()};
  [['Llenar la de 3',()=>a=3],['Llenar la de 5',()=>b=5],['Vaciar la de 3',()=>a=0],['Vaciar la de 5',()=>b=0],['De 3 a 5',()=>{const n=Math.min(a,5-b);a-=n;b+=n}],['De 5 a 3',()=>{const n=Math.min(b,3-a);b-=n;a+=n}]].forEach(([t,f])=>row.append(btn(t,act(f))));a=b=0;paint()},
 coins(z,p,say,win){let got=[];el('p','',z,`El cuervo pide exactamente ${p.total} en exactamente ${p.num} monedas.`);const view=el('p','river',z),row=el('div','row',z);
  const paint=()=>view.innerHTML=`${got.join(' + ')||'Sin monedas'}<br><b>${got.reduce((s,n)=>s+n,0)}</b> en ${got.length} monedas`;
  [1,2,5,10,20,50].forEach(c=>row.append(btn(c,()=>{if(got.length>=p.num)return say('Ya hay demasiadas monedas. Quita alguna.');got.push(c);paint();if(got.length===p.num&&got.reduce((s,n)=>s+n,0)===p.total)win()})));row.append(btn('Quitar última',()=>{got.pop();paint()}));paint()},
 order(z,p,say,win,miss){let n=0;el('p','',z,p.q);const view=el('p','river',z),row=el('div','row',z);const start=()=>{n=0;view.textContent='…';row.innerHTML='';
   shuffle([...p.words]).forEach(w=>{const b=btn(w,()=>{if(w!==p.words[n]){miss(1);return say('Esa no va ahí.')}n++;b.disabled=true;say('');view.textContent=p.words.slice(0,n).join(' ');if(n===p.words.length)win()});row.append(b)})};start()},
 hanoi(z,p,say,win){let t,from=-1;el('p','',z,'Forja en orden: lleva las tres herraduras a la barra derecha. Nunca pongas una grande sobre una pequeña. Toca una barra y luego otra.');
  const bs=cells(z,3,3,j=>{if(from<0){if(t[j].length)from=j}else{const a=t[from].at(-1),b=t[j].at(-1);if(j!==from){if(b&&b<a)say('No cabe encima de una más pequeña.');else{t[j].push(t[from].pop());say('')}}from=-1}paint();if(t[2].length===3)win()}),
  paint=()=>bs.forEach((b,j)=>{b.innerHTML=`<span class="peg">${t[j].map(n=>`<i style="width:${n*30}%"></i>`).join('')}</span>`;b.classList.toggle('on',j===from)});
  const reset=()=>{t=[[3,2,1],[],[]];from=-1;paint()};z.append(btn('Empezar de nuevo',reset));reset()},
 magic(z,p,say,win,miss){const fix={0:8,4:5,8:2};let v,sel=1;el('p','',z,'El ent pide un cuadrado mágico: coloca los números del 1 al 9 para que cada fila, columna y diagonal sume 15.');
  const bs=cells(z,3,9,j=>{if(j in fix)return;v[j]=v[j]?0:sel&&!v.includes(sel)?sel:0;paint();if(v.every(Boolean)){const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];if(L.every(l=>l.reduce((s,k)=>s+v[k],0)===15))win();else{miss(1);say('No suma 15 en todas partes. Toca una casilla para vaciarla.')}}}),row=el('div','row',z);
  const paint=()=>{bs.forEach((b,j)=>{b.textContent=v[j]||'';b.classList.toggle('on',j in fix)});row.innerHTML='';[1,3,4,6,7,9].forEach(n=>{const b=btn(n,()=>{sel=n;paint()},n===sel?'':'s');b.disabled=v.includes(n);row.append(b)})};
  v=[...Array(9)].map((_,j)=>fix[j]||0);paint()},
 balance(z,p,say,win,miss){let cand,left,pan,accuse;el('p','',z,'Una de las 9 monedas pesa menos. Tienes 2 pesadas. Toca una moneda para ponerla a la izquierda (I) o a la derecha (D).');const info=el('p','river',z);
  const bs=cells(z,3,9,j=>{if(accuse){if(cand.length===1&&cand[0]===j)return win();miss(1);say('No puedes estar seguro, y el kraken lo sabe. Otra vez.');return reset()}pan[j]=(pan[j]+1)%3;paint()});
  const paint=()=>{bs.forEach((b,j)=>{b.textContent=j+1+(pan[j]?' '+'ID'[pan[j]-1]:'');b.classList.toggle('on',!!pan[j])})};
  const row=el('div','row',z);row.append(btn('Pesar',()=>{const L=pan.map((v,j)=>v===1?j:-1).filter(j=>j>=0),D=pan.map((v,j)=>v===2?j:-1).filter(j=>j>=0);if(!left)return say('Ya no quedan pesadas.');if(!L.length||L.length!==D.length)return say('Pon las mismas monedas en cada lado.');left--;
    // la balanza responde siempre con el caso que menos ayuda: así no vale la suerte
    const g=[['Sube la izquierda: la falsa está en la izquierda.',cand.filter(c=>L.includes(c))],['Sube la derecha: la falsa está en la derecha.',cand.filter(c=>D.includes(c))],['Quedan equilibradas.',cand.filter(c=>!L.includes(c)&&!D.includes(c))]].sort((a,b)=>b[1].length-a[1].length)[0];
    cand=g[1];info.textContent=`${g[0]} Pesadas: ${left}.`;pan.fill(0);paint()},''),btn('Señalar la falsa',()=>{accuse=true;say('Toca la moneda falsa.')}));
  const reset=()=>{cand=[0,1,2,3,4,5,6,7,8];left=2;pan=Array(9).fill(0);accuse=false;info.textContent='Pesadas: 2.';paint()};reset()},
 code(z,p,say,win,miss){const S_=['●','▲','■','★','◆','☾'].slice(0,p.sym),C=['#ff6f6f','#6fd86f','#6fb6ff','#ffd34d','#d58bff','#ffffff'];let key,guess,left;
  el('p','',z,`El dragón esconde ${p.pos} lunas en orden (pueden repetirse). ✔ = bien colocada, ○ = está en otro sitio.`);const log=el('div','codelog',z),cur=el('p','river',z),row=el('div','row',z);
  const sym=i=>`<span style="color:${C[i]}">${S_[i]}</span>`,paint=()=>cur.innerHTML=[...Array(p.pos)].map((_,i)=>guess[i]===undefined?'·':sym(guess[i])).join(' ')+` <small>(${left} intentos)</small>`;
  const reset=()=>{key=[...Array(p.pos)].map(()=>rnd(p.sym));guess=[];left=p.tries;log.innerHTML='';paint()};
  S_.forEach((s,i)=>row.append(btn(sym(i),()=>{guess.push(i);if(guess.length<p.pos)return paint();const hit=guess.filter((g,j)=>g===key[j]).length,all=S_.reduce((t,_,v)=>t+Math.min(guess.filter(g=>g===v).length,key.filter(g=>g===v).length),0);
    if(hit===p.pos)return win();el('div','',log,guess.map(sym).join(' ')+` &nbsp; ✔${hit} ○${all-hit}`);guess=[];if(!--left){miss(1);say('El dragón cambia su secreto.');return reset()}paint()})));
  row.append(btn('Borrar',()=>{guess.pop();paint()}));reset();z.code=()=>key},
 euler(z,p,say,win){let at,used;el('p','',z,'Dibuja la constelación del oso: pasa por todas las líneas una sola vez, sin levantar el dedo (toca estrella tras estrella).');const d=el('div','stars',z);
  const paint=()=>{d.innerHTML=`<svg viewBox="0 0 100 100" width="250">${EULER.e.map(([a,b],k)=>`<line x1="${EULER.p[a][0]}" y1="${EULER.p[a][1]}" x2="${EULER.p[b][0]}" y2="${EULER.p[b][1]}" stroke="${used.has(k)?'#ffd34d':'#6a63a8'}" stroke-width="${used.has(k)?2.6:1.4}"/>`).join('')}${EULER.p.map(([x,y],i)=>`<g data-n="${i}"><circle cx="${x}" cy="${y}" r="10" fill="transparent"/><circle cx="${x}" cy="${y}" r="${i===at?6:4}" fill="${i===at?'#ffd34d':'#fff'}"/></g>`).join('')}</svg>`;
   d.querySelectorAll('[data-n]').forEach(g=>g.onclick=()=>tap(+g.dataset.n))};
  const tap=i=>{if(at<0){at=i;return paint()}const k=EULER.e.findIndex(([a,b])=>(a===at&&b===i)||(b===at&&a===i));if(k<0||used.has(k))return say(k<0?'No hay línea entre esas estrellas.':'Esa línea ya está dibujada.');used.add(k);at=i;say('');paint();if(used.size===EULER.e.length)win()};
  const reset=()=>{at=-1;used=new Set();paint()};z.append(btn('Empezar de nuevo',reset));reset()},
 queens(z,p,say,win){const n=p.n,fix=p.fix[1]+p.fix[0]*n;let v;el('p','',z,`Planta ${n} robles: ninguno puede compartir fila, columna ni diagonal. Uno ya está plantado.`);
  const bad=j=>v.some(k=>k!==j&&(k%n===j%n||(k/n|0)===(j/n|0)||Math.abs(k%n-j%n)===Math.abs((k/n|0)-(j/n|0))));
  const bs=cells(z,n,n*n,j=>{if(j===fix)return;const k=v.indexOf(j);k>=0?v.splice(k,1):v.push(j);paint();if(v.length===n&&!v.some(bad))win()}),
  paint=()=>bs.forEach((b,j)=>{const on=v.includes(j);b.textContent=on?'♣':'';b.classList.toggle('on',on&&!bad(j));b.classList.toggle('wrong',on&&bad(j))});v=[fix];paint()}
};
{const base=runPuzzle;runPuzzle=function(z,p,say,win,miss){if(!PUZZLES[p.t])return base(z,p,say,win,miss);z.innerHTML='';let fails=0;
 PUZZLES[p.t](z,p,say,()=>win(fails),()=>{fails++;miss&&miss(fails);if(fails>=2&&p.h)setTimeout(()=>say('Pista: '+p.h),1200)})}}
// ---------- Abrir una carta del mapa ----------
// o = {card, shiny, wild?, chest?, trail?, starter?, done?}
const cardPuzzle=(i,holder)=>{if(!S.own[i]&&!S.go.count?.[i]){if(!holder)return PUZ[i];
  // la mitad de las cartas nuevas traen su enigma propio y la otra mitad un reto del mazo
  return holder.p||(holder.p=Math.random()<.5?PUZ[i]:repeatPuzzle(CARDS[i][1]))}
 let p=holder?.p;for(let k=0;k<20&&(!p||p.t===PUZ[i].t&&p.t!=='text'&&p.t!=='pick'||p.q&&p.q===PUZ[i].q);k++)p=repeatPuzzle(CARDS[i][1]);if(holder)holder.p=p;return p};
function openCard(o){const i=o.card,rar=CARDS[i][1],known=S.go.seen[i]===2||S.own[i],p=cardPuzzle(i,o.wild||o.chest||(o.trail&&S.go.trail));let hinted=false,done=false;
 show(`<h2 style="color:${R[rar][1]}">${known?CARDS[i][0]:o.starter?CARDS[i][0]:'Carta sellada'}</h2><p class="rar">${R[rar][0]} · ${EN[ELEM[i]][1]} ${EN[ELEM[i]][0]}${o.shiny?' · '+ico('spark')+' brillante':''}${S.own[i]?' · repetida: reto nuevo':''}</p><div id="pz"></div><p class="msg" id="msg"></p><div class="row">${p.h?`<button class="s" id="lupa"></button>`:''}<button class="s" id="later">${o.starter?'Elegir otra':o.duty||'Dejarla para luego'}</button></div>`);
 const say=t=>{const m=$('msg');if(m)m.textContent=t},lupa=()=>{const b=$('lupa');if(b){b.textContent=hinted?'Pista usada':`Lupa (${S.go.lupas})`;b.disabled=hinted||!S.go.lupas}};lupa();
 if($('lupa'))$('lupa').onclick=()=>{if(hinted||!S.go.lupas)return;hinted=true;S.go.lupas--;save();say('Pista: '+p.h+(p.t==='text'?` Empieza por «${p.a[0][0].toUpperCase()}».`:''));lupa();draw()};
 $('later').onclick=()=>{hide();o.starter&&o.cancel()};sfx(rar==='e'||rar==='l'?'boom':'tap');
 runPuzzle($('pz'),p,say,fails=>{if(done)return;done=true;hide();o.done?o.done(fails===0&&!hinted):winCard(o,fails===0&&!hinted)},()=>{S.go.combo=0;if(p.t==='pick'){const bs=[...$('pz').querySelectorAll('button')];bs.forEach(b=>b.disabled=true);timers.push(setTimeout(()=>bs.forEach(b=>b.disabled=false),4000))}})}
function winCard(o,perfect){const i=o.card,rar=CARDS[i][1],[es,dust]=GAIN[rar],c=o.chest;
 const shiny=o.shiny||(perfect&&!!c&&Math.random()<.2),xp=Math.round(XP[rar]*(perfect?1.5:1)*(shiny?2:1)),more=(c?100:0)+(c?.pack||0);
 const extra=cardBonus({rar,perfect,trail:o.trail}),res=addCreature(i,shiny,{ess:es+extra.ess,dust:dust+more+extra.dust,xp:xp+extra.xp});
 S.go.seen[i]=2;S.go.stats.caught++;S.go.stats.solved++;if(o.trail)endTrail();if(o.wild)removeWild(o.wild);
 if(c){S.chests.splice(S.chests.indexOf(c),1);if(!c.rift&&!c.pack)spawn()}
 advance('catch',1);if(perfect)advance('clean',1);onCatch(i,perfect);checkMedals();save();draw();burst();sfx('win');
 show(`<h2>${shiny?'¡Carta brillante! '+ico('spark'):res.fresh?'¡Carta nueva!':'¡Carta conseguida!'}</h2><div class="big reveal">${cardSVG(i,false,S.shiny?.[i])}</div><p class="msg">+${xp+extra.xp+(res.fresh?100:0)} XP · +${es+extra.ess} esencias · +${dust+more+extra.dust} polvo${perfect?' · ¡A la primera!':''}</p>${extra.lines.map(l=>`<p class="bonus">${l}</p>`).join('')}<div class="row"><button onclick="hide()">Guardar</button></div>`)}
// Premios que se guardan como carta pendiente (grietas, sobres, encargos): no se pierden si los dejas
function pendingCard(id,extra){const c=Object.assign({id,x:S.x+6,y:S.y+4},extra);S.chests.push(c);save();draw();return c}
const openPending=c=>openCard({card:c.id,shiny:c.shiny,chest:c});
// ---------- Dibujo de una carta sellada (mapa y radar) ----------
const backCache={};
function cardBack(rar,shiny){const k=rar+(shiny?'s':'');if(backCache[k])return backCache[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),col=R[rar][1];
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 g.shadowColor=shiny?'#8affee':col;g.shadowBlur=shiny?34:14;const gr=g.createLinearGradient(50,20,206,236);gr.addColorStop(0,'#1c1c24');gr.addColorStop(.5,'#101015');gr.addColorStop(1,'#09090c');g.fillStyle=gr;rr(56,22,144,212,14);g.fill();g.shadowBlur=0;
 g.strokeStyle=col;g.lineWidth=3;g.stroke();g.lineWidth=1.5;rr(68,34,120,188,9);g.stroke();
 g.save();g.translate(128,128);g.strokeStyle='#cbb26a99';for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.beginPath();g.moveTo(0,34);g.lineTo(0,i%2?50:62);g.stroke()}g.beginPath();g.arc(0,0,34,0,7);g.stroke();
 const gem=g.createRadialGradient(-8,-10,2,0,0,28);gem.addColorStop(0,'#fff');gem.addColorStop(.35,col);gem.addColorStop(1,'#09090c');g.fillStyle=gem;g.beginPath();g.moveTo(0,-28);g.lineTo(20,0);g.lineTo(0,28);g.lineTo(-20,0);g.closePath();g.fill();g.restore();
 return backCache[k]=c}
const backURL=(rar,shiny)=>{const c=cardBack(rar,shiny);return c.url||(c.url=c.toDataURL())};
const backTex={};
wildMesh=function(w){const rar=CARDS[w.id][1],k=rar+(w.shiny?'s':''),g=new THREE.Group();shadow(3.2,g);g.ring=flatRing(4.6,5.4,R[rar][1],.9,g);
 const t=backTex[k]||(backTex[k]=new THREE.CanvasTexture(cardBack(rar,w.shiny)));g.pic=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,fog:false,alphaTest:.05,depthTest:false}));g.pic.scale.set(12,12,1);g.pic.renderOrder=2;g.pic.position.y=6.5;g.add(g.pic);g.born=performance.now();return g};
