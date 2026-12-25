// Pestañas «Yo» (avatar) y «Casa»: comparten una vista 3D.
const ITEMS=[['Alfombra',0],['Planta',1],['Lámpara',3],['Mesa',5],['Cama',7],['Estantería',9],['Caldero',12],['Trono',16]];
let H=null,view='';
const av=()=>Object.assign({},AV_DEF,S.av);
function furniture(n){const g=new THREE.Group(),m=(geo,c,x,y,z)=>mesh(geo,mat(c),x,y,z,g);
 if(n==='Alfombra'){m(cyl(6,6,.15,32),'#a0345a',0,.08,3);m(cyl(4,4,.2,32),'#ffd34d',0,.1,3)}
 if(n==='Planta'){m(cyl(1.1,.8,2),'#b5653a',-10,1,-5);m(ball(2),'#2f8f5b',-10,3.4,-5);m(ball(1.3),'#3cae5c',-9.3,5,-4.6)}
 if(n==='Lámpara'){m(cyl(.2,.2,7),'#8a6240',10,3.5,-5);mesh(cone(1.6,2),new THREE.MeshBasicMaterial({color:'#ffe66d'}),10,7.6,-5,g)}
 if(n==='Mesa'){m(cyl(2.6,2.6,.4,16),'#8a5a30',8,3,4);m(cyl(.4,.7,3),'#6b4a2e',8,1.5,4);m(ball(.8),'#7ff7ff',8,4,4)}
 if(n==='Cama'){m(box(5,1.4,8),'#6b4a2e',-10,.7,4);m(box(4.6,.7,7.4),'#4fb8e8',-10,1.7,4);m(box(3.6,.7,1.6),'#fff',-10,2.3,1.3)}
 if(n==='Estantería'){m(box(1,9,5),'#6b4a2e',12.5,4.5,1);['#e0455a','#3fa9ff','#ffd34d','#3cae5c'].forEach((c,i)=>{m(box(.6,1.6,.7),c,12,6.6,-.3+i*.9);m(box(.6,1.3,.7),c,12,3.4,2.4-i*.9)})}
 if(n==='Caldero'){m(new THREE.SphereGeometry(2,16,12,0,7,1,2.2),'#222233',6,1.8,-3);m(cyl(1.6,1.6,.2,16),'#7dff6b',6,2.7,-3);m(ball(.5),'#7dff6b',5.5,3.6,-3)}
 if(n==='Trono'){m(box(4,1,3),'#c4913a',-5,1.8,-5);m(box(4,7,.8),'#c4913a',-5,3.5,-6.5);m(box(3,4,.4),'#8a35c9',-5,4.4,-6);[-1.6,1.6].forEach(x=>m(ball(.6),'#ffd34d',-5+x,7.4,-6.5))}
 return g}
function cardTexture(i){const shiny=S.shiny?.[i],rar=CARDS[i][1],col={c:'#a7abb3',r:'#8fb4d9',e:'#b9a0dc',l:'#e6c781'}[rar],c=document.createElement('canvas');c.width=256;c.height=384;const t=new THREE.CanvasTexture(c),img=new Image();
 const paint=()=>{const g=c.getContext('2d');g.fillStyle='#09090c';g.fillRect(0,0,256,384);
  if(img.naturalWidth){g.save();if(shiny)g.filter=SHINY_FILTER;g.drawImage(img,0,0,256,320);g.restore()}
  const v=g.createLinearGradient(0,210,0,310);v.addColorStop(0,'#09090c00');v.addColorStop(1,'#09090c');g.fillStyle=v;g.fillRect(0,210,256,174);
  g.strokeStyle=col;g.lineWidth=4;g.strokeRect(2,2,252,380);g.globalAlpha=.45;g.lineWidth=2;g.strokeRect(9,9,238,366);g.globalAlpha=1;
  g.textAlign='center';g.fillStyle='#ece6da';let size=26;do g.font=`900 ${size--}px Cinzel,Georgia,serif`;while(g.measureText(CARDS[i][0]).width>228&&size>12);g.fillText(CARDS[i][0],128,336);
  const n={c:1,r:2,e:3,l:4}[rar];g.fillStyle=col;for(let k=0;k<n;k++){const x=128+(k-(n-1)/2)*20;g.beginPath();g.moveTo(x,349);g.lineTo(x+6,356);g.lineTo(x,363);g.lineTo(x-6,356);g.fill()}
  t.needsUpdate=true};
 img.onload=paint;img.src=artSrc(i);paint();return t}
function initStage(){if(H)return true;const cv=document.getElementById('stage');let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return false}
 r.setPixelRatio(Math.min(devicePixelRatio,2));const scene=new THREE.Scene();scene.background=new THREE.Color('#2a2160');
 scene.add(new THREE.HemisphereLight('#fff6e8','#4a3a60',1));const cam=new THREE.PerspectiveCamera(45,1,.5,300),root=new THREE.Group();scene.add(root);
 H={r,scene,cam,root,yaw:0,hero:null};let lx=null;cv.onpointerdown=e=>{lx=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>lx=null;
 cv.onpointermove=e=>{if(lx===null)return;H.yaw+=(e.clientX-lx)*.01;lx=e.clientX};
 r.setAnimationLoop(ms=>{if(!view)return;const v=cv.parentNode;if(cv.width!==Math.floor(v.clientWidth*r.getPixelRatio())){r.setSize(v.clientWidth,v.clientHeight,false);cam.aspect=v.clientWidth/v.clientHeight;cam.updateProjectionMatrix()}
  if(view==='yo'){H.hero.rotation.y=H.yaw+Math.sin(ms/1400)*.25;cam.position.set(0,9,26);cam.lookAt(0,6.3,0)}
  else{const a=Math.max(-.7,Math.min(.7,H.yaw)),d=cam.aspect<1?46:34;cam.position.set(Math.sin(a)*d,17,Math.cos(a)*d);cam.lookAt(0,5,-2)}
  r.render(scene,cam)});return true}
function buildStage(){if(!initStage())return;H.root.clear();H.hero=wizard(av());H.root.add(H.hero);
 if(view==='casa'){const R_=H.root,w=(geo,c,x,y,z)=>mesh(geo,mat(c),x,y,z,R_);
  w(box(28,.6,18),'#8a6240',0,-.3,0);w(box(28,16,.6),'#4b3b8f',0,8,-9);w(box(.6,16,18),'#3d2f78',-14,8,0);w(box(.6,16,18),'#3d2f78',14,8,0);
  w(box(14,11,.8),'#5a3a22',0,8,-8.6);const owned=CARDS.map((k,i)=>i).filter(i=>S.own[i]).sort((a,b)=>'lerc'.indexOf(CARDS[a][1])-'lerc'.indexOf(CARDS[b][1])).slice(0,8);
  for(let n=0;n<8;n++){const x=-4.8+(n%4)*3.2,y=10.6-(n/4|0)*4.8;mesh(new THREE.PlaneGeometry(2.8,4.2),owned[n]!==undefined?new THREE.MeshBasicMaterial({map:cardTexture(owned[n])}):mat('#1d1840'),x,y,-8.1,R_)}
  const cards=Object.keys(S.own).length;for(const[n,need]of ITEMS)if(cards>=need&&!(S.off||{})[n])R_.add(furniture(n));H.hero.position.set(0,0,2)}}
function panel(){const p=document.getElementById('panel'),a=av();
 if(view==='yo'){const prev=window.self!==window.top;p.innerHTML=`<label class="file">${ICON.camera} Usar mi foto<input type="file" id="photo" accept="image/*"></label><p class="msg" id="avmsg">${prev?'En esta vista previa la foto no funciona: hazlo en la versión de GitHub.':'Foto de frente, con buena luz. No sale de tu móvil.'}</p>
  <div class="opts"><label>Peinado<select id="style">${['corto','largo','moño','rapado'].map(s=>`<option ${a.style===s?'selected':''}>${s}</option>`).join('')}</select></label>
  <label>Pelo<input type="color" id="hair" value="${a.hair}"></label><label>Piel<input type="color" id="skin" value="${a.skin}"></label><label>Túnica<input type="color" id="robe" value="${a.robe}"></label>
  <label>Gorro<input type="checkbox" id="hat" ${a.hat?'checked':''}></label><label>Gafas<input type="checkbox" id="glasses" ${a.glasses?'checked':''}></label></div>
  ${a.face?'<button class="s" id="noface">Borrar mi cara</button>':''}`;
  const set=o=>{S.av=Object.assign(av(),o);save();buildStage();updateHero()};
  for(const id of['style','hair','skin','robe'])document.getElementById(id).onchange=e=>set({[id]:e.target.value});
  for(const id of['hat','glasses'])document.getElementById(id).onchange=e=>set({[id]:e.target.checked});
  const nf=document.getElementById('noface');if(nf)nf.onclick=()=>{set({face:null});panel()};
  document.getElementById('photo').onchange=async e=>{const f=e.target.files[0];if(!f)return;const m=document.getElementById('avmsg');m.textContent='Creando tu personaje… (la primera vez tarda más)';
   try{set(await faceFromFile(f));panel();document.getElementById('avmsg').textContent='¡Listo! Arrastra para girarlo y ajusta pelo y ropa.'}
   catch(err){m.textContent=err.message==='sin cara'?'No encuentro una cara. Prueba con otra foto de frente.':'No se ha podido crear el personaje. Revisa la conexión y vuelve a intentarlo.'}}}
 else{const n=Object.keys(S.own).length;p.innerHTML='<p>Tu vitrina enseña tus 8 mejores cartas. Consigue más para desbloquear muebles.</p><div class="row">'+ITEMS.map(([name,need])=>`<button class="${(S.off||{})[name]?'s':''}" ${n<need?'disabled':''} data-i="${name}">${name}${n<need?' '+ico('lock')+' '+need:''}</button>`).join('')+'</div>';
  p.querySelectorAll('button').forEach(b=>b.onclick=()=>{S.off=S.off||{};S.off[b.dataset.i]=!S.off[b.dataset.i];save();buildStage();panel()})}}
function openStage(v){view=v;if(!v)return;if(H)H.yaw=0;buildStage();panel()}
