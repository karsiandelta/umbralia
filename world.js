// Mundo 3D. Coordenadas: x = este, z = sur, en metros (las mismas que el juego).
let W=null;
const REACH=40;// metros a los que se puede tocar algo
const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,...o});
function mesh(geo,m,x=0,y=0,z=0,parent){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);parent&&parent.add(o);return o}
const cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n),box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),ball=(r,d=0)=>new THREE.IcosahedronGeometry(r,d),cone=(r,h,n=7)=>new THREE.ConeGeometry(r,h,n);
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
function shadow(r,parent){const s=mesh(new THREE.CircleGeometry(r,20),basic('#000',{transparent:true,opacity:.25,depthWrite:false}),0,.15,0,parent);s.rotation.x=-Math.PI/2;return s}
function flatRing(a,b,color,op,parent,y=.4){const m=mesh(new THREE.RingGeometry(a,b,40),basic(color,{transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false}),0,y,0,parent);m.rotation.x=-Math.PI/2;return m}
function chest(color){const g=new THREE.Group(),gold=mat('#ffd34d'),wood=mat('#8a5a30');g.body=new THREE.Group();g.add(g.body);shadow(4.5,g);
 mesh(box(6,3,4),wood,0,1.5,0,g.body);const lid=mesh(cyl(2,2,6,10),mat(color),0,3,0,g.body);lid.rotation.z=Math.PI/2;
 [-2.2,2.2].forEach(x=>mesh(box(.5,3.2,4.2),gold,x,1.6,0,g.body));mesh(box(1.1,1.4,.4),gold,0,2.6,2.1,g.body);
 g.beam=mesh(new THREE.CylinderGeometry(1,2.6,26,12,1,true),basic(color,{transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}),0,13,0,g);
 g.ring=mesh(new THREE.TorusGeometry(5,.3,6,32),basic(color),0,.5,0,g);g.ring.rotation.x=Math.PI/2;
 g.gem=mesh(new THREE.OctahedronGeometry(1.2),basic(color),0,9,0,g);return g}
// Santuarios: cinco construcciones distintas, con una runa que gira encima.
function shrine(type){const g=new THREE.Group();shadow(5,g);const stone=mat('#c9c4e8'),dark=mat('#6d679c');g.glow=[];
 const lit=(geo,x,y,z)=>{const m=mesh(geo,basic('#5ff2ff'),x,y,z,g);g.glow.push(m);return m};
 mesh(cyl(4.6,5,.8,8),dark,0,.4,0,g);
 if(type===0){mesh(cyl(3.4,3.8,1.6,12),stone,0,1.6,0,g);lit(cyl(3,3,.2,12),0,2.5,0);mesh(cyl(.5,.8,4),stone,0,4,0,g);lit(ball(1,1),0,6.6,0)}// fuente
 if(type===1){const m=mesh(cyl(1.1,1.9,10,5),stone,0,5.8,0,g);m.rotation.y=.4;[3.5,5.5,7.5].forEach(y=>lit(box(.9,.5,3.2),0,y,0));mesh(cone(1.3,2,5),dark,0,11.8,0,g)}// menhir
 if(type===2){[-3,3].forEach(x=>mesh(box(1.1,8,1.1),dark,x,4.8,0,g));mesh(box(8.6,1,1.6),stone,0,9.2,0,g);mesh(box(6.6,.6,1.2),stone,0,7.8,0,g);lit(new THREE.OctahedronGeometry(1.2),0,5.8,0)}// arco farol
 if(type===3){mesh(box(5,1,5),stone,0,1.2,0,g);[[0,5,0,1.6],[-1.8,3.2,1,.9],[1.7,3.6,-1,1]].forEach(([x,h,z,r])=>lit(new THREE.OctahedronGeometry(r),x,h,z).scale.y=2)}// altar de cristal
 if(type===4){mesh(cyl(1,1.6,6,8),mat('#f7e3c3'),0,3.6,0,g);const c=mesh(new THREE.SphereGeometry(4.2,12,8,0,7,0,1.6),mat('#d9467a'),0,6,0,g);c.scale.y=.75;[[0,9.1,0],[2.5,8,1.6],[-2.6,7.8,-1.2],[-1,8.4,2.8]].forEach(p=>lit(ball(.55,1),...p))}// seta antigua
 g.rune=mesh(new THREE.TorusGeometry(2.4,.45,6,4),basic('#5ff2ff'),0,15,0,g);
 g.halo=flatRing(5.6,6.6,'#5ff2ff',.8,g,.9);return g}
function shrineState(g,state){const col={ready:'#5ff2ff',used:'#c08bff',far:'#5fb8ff',rift:'#ff4f7b'}[state];if(g.state===state)return;g.state=state;g.glow.concat(g.rune,g.halo).forEach(m=>m.material.color.set(col))}
// Grieta: portal de incursión con el jefe flotando.
function rift(card){const g=new THREE.Group();shadow(7,g);g.rings=[0,1,2].map(i=>{const m=mesh(new THREE.TorusGeometry(7-i*1.4,.6,6,28),basic(['#ff4f7b','#b44dff','#ffd34d'][i],{transparent:true,opacity:.85}),0,13,0,g);return m});
 g.beam=mesh(new THREE.CylinderGeometry(3,6,50,16,1,true),basic('#ff4f7b',{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}),0,25,0,g);
 g.boss=sprite(card,13);g.boss.position.y=13;g.add(g.boss);return g}
// Dibujos de criaturas convertidos en imagen (para el mapa, la captura y el combate).
const artCache={};
function creatureImg(i,shiny){const k=i+(shiny?'s':'');if(artCache[k])return artCache[k];const img=new Image();
 const glow=shiny?'<circle cx="50" cy="50" r="52" fill="#8affee" opacity=".25"/><path d="M8 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM88 62l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>':'';
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-8 -10 116 116"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="d"/><feFlood flood-color="#120a22"/><feComposite in2="d" operator="in" result="e"/><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".75" specularExponent="18" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="s2"/><feMerge><feMergeNode in="e"/><feMergeNode in="SourceGraphic"/><feMergeNode in="s2"/></feMerge></filter></defs>${glow}<g filter="url(#f)">${CARDS[i][3]}</g></svg>`);
 return artCache[k]=img}
const texCache={};
function creatureTex(i,shiny){const k=i+(shiny?'s':'');if(texCache[k])return texCache[k];const c=document.createElement('canvas');c.width=c.height=256;const t=texCache[k]=new THREE.CanvasTexture(c);
 const img=creatureImg(i,shiny),draw=()=>{c.getContext('2d').drawImage(img,0,0,256,256);t.needsUpdate=true};img.complete&&img.naturalWidth?draw():img.addEventListener('load',draw);return t}
function sprite(i,size,shiny){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:creatureTex(i,shiny),transparent:true,fog:false,alphaTest:.05}));s.scale.set(size,size,1);return s}
function wildMesh(w){const g=new THREE.Group(),col=R[CARDS[w.id][1]][1];shadow(4,g);g.ring=flatRing(4.6,5.4,col,.9,g);g.pic=sprite(w.id,12,w.shiny);g.pic.material.depthTest=false;g.pic.renderOrder=2;g.pic.position.y=6.5;g.add(g.pic);g.born=performance.now();return g}
// Árboles de fantasía para las zonas verdes. Las piezas se comparten y se dibujan en grupo para que el móvil vaya fluido.
let TREE=null;
function treeParts(){return TREE||(TREE={trunk:[cyl(.5,.8,3,6),mat('#7a5232')],c1:[cone(3,6,7),mat('#2f8f5b')],c2:[cone(2.1,4.2,7),mat('#48b86a')],ball:[ball(2.8,0),mat('#48b86a')],bloom:[ball(2.8,0),mat('#e88fc0')]})}
const treeShape=h=>[['trunk',1.5],...(h<.55?[['c1',5],['c2',7.4]]:[[h<.93?'ball':'bloom',5]])],treeScale=h=>.65+((h*7)%1)*.45;
function tree(h){const g=new THREE.Group(),P=treeParts();for(const[n,y]of treeShape(h))mesh(P[n][0],P[n][1],0,y,0,g);g.scale.setScalar(treeScale(h));return g}
function forest(list,s){const P=treeParts(),by={},m=new THREE.Matrix4(),q=new THREE.Quaternion(),g=new THREE.Group();
 for(const[u,v,h]of list){const k=treeScale(h);for(const[n,y]of treeShape(h))(by[n]=by[n]||[]).push(m.compose(new THREE.Vector3((u-.5)*s,y*k,(v-.5)*s),q,new THREE.Vector3(k,k,k)).clone())}
 for(const n in by){const i=new THREE.InstancedMesh(P[n][0],P[n][1],by[n].length);by[n].forEach((x,j)=>i.setMatrixAt(j,x));i.userData.shared=true;i.frustumCulled=false;g.add(i)}return g}
function decor(kind){const g=new THREE.Group();shadow(3.6,g);
 if(kind<.6){g.add(tree(kind))}
 else if(kind<.72){mesh(cyl(.9,1.2,4),mat('#f7e3c3'),0,2,0,g);const c=mesh(ball(3.6,1),mat('#e0455a'),0,4.6,0,g);c.scale.y=.55}
 else if(kind<.84){[[0,7,0],[1.8,4,.5],[-1.6,3.5,-.4]].forEach(([x,h,z])=>mesh(cone(1.3,h,5),mat('#6ff0ff',{emissive:'#1b7c99'}),x,h/2,z,g))}
 else{mesh(ball(2.6),mat('#8b8fa8'),0,1.4,0,g).scale.y=.7}return g}
const hourNow=()=>new Date().getHours();
const isNight=()=>hourNow()>=21||hourNow()<6;
function skyColors(){const h=hourNow();return h>=8&&h<18?['#3d8fe8','#bfe6ff','#ffffff']:h>=18&&h<21||h>=6&&h<8?['#4a3a9c','#ffa37a','#ffd9c4']:['#05041a','#2b2370','#7d86d8']}
function skyTexture(){const[a,b]=skyColors(),c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,a);gr.addColorStop(.4,b);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,256,512);
 if(isNight())for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.3+hash(i,4)*.7})`;g.fillRect(hash(i,1)*256,hash(i,2)*190,1.5,1.5)}else for(let i=0;i<7;i++){const x=hash(i,5)*256,y=20+hash(i,6)*120;g.fillStyle='#ffffff55';for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+j*13,y+(j%2)*4,15,8,0,0,7);g.fill()}}
 return new THREE.CanvasTexture(c)}
function initWorld(){const cv=document.getElementById('cv');let r;
 try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){document.getElementById('nogl').hidden=false;return}
 r.setPixelRatio(Math.min(devicePixelRatio,1.6));const scene=new THREE.Scene(),[,horizon,tint]=skyColors();scene.background=skyTexture();scene.fog=new THREE.Fog(horizon,260,560);
 const cam=new THREE.PerspectiveCamera(52,1,1,1400);scene.add(new THREE.HemisphereLight('#dfe6ff','#3a5a40',.95));const sun=new THREE.DirectionalLight('#ffe2b0',.6);sun.position.set(60,120,40);scene.add(sun);
 const ground=mesh(new THREE.PlaneGeometry(2400,2400),basic(new THREE.Color('#7ecb94').multiply(new THREE.Color(tint))),0,-.4,0,scene);ground.rotation.x=-Math.PI/2;
 const tiles=new THREE.Group(),trees=new THREE.Group(),player=wizard(av());player.scale.setScalar(1.25);scene.add(tiles,trees,player);
 const reach=flatRing(REACH-1,REACH,'#ffffff',.55,scene,.6),pulse=flatRing(.9,1,'#ffffff',.5,scene,.7);
 const n=160,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=hash(i,1)*300-150;pos[i*3+1]=3+hash(i,2)*30;pos[i*3+2]=hash(i,3)*300-150}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));const flies=new THREE.Points(pg,new THREE.PointsMaterial({color:isNight()?'#fff27a':'#ffffff',size:1.2}));scene.add(flies);
 W={r,scene,cam,player,reach,pulse,flies,trees,tiles,tint:new THREE.Color(tint),chests:new Map(),wild:new Map(),shrines:new Map(),buddy:null,buddyId:null,cell:'',yaw:0,zoom:105,moved:0,px:S.x,pz:S.y,last:0,streets:false,queue:[],ray:new THREE.Raycaster()};
 controls(cv);addEventListener('resize',resize);resize();syncWorld();r.setAnimationLoop(frame)}
// Un dedo gira la cámara alrededor del personaje, dos dedos acercan o alejan, un toque elige.
function controls(cv){const P=new Map();let drag=false,start=null,pinch=0;
 const spread=()=>{const[a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)},zoom=z=>W.zoom=Math.max(55,Math.min(230,z));
 cv.onpointerdown=e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);if(P.size===1){start={x:e.clientX,y:e.clientY};drag=false}else{drag=true;pinch=spread()}};
 cv.onpointermove=e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(P.size===2){const d=spread();if(pinch)zoom(W.zoom*pinch/(d||1));pinch=d;return}
  if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>9)drag=true;if(!drag)return;
  W.yaw-=dx*.008*(e.clientY>cv.clientHeight*.62?-1:1)+dy*.005*(e.clientX<cv.clientWidth/2?-1:1)};
 const up=e=>{if(!P.delete(e.pointerId))return;if(P.size===0&&!drag&&e.type==='pointerup')tap(e)};cv.onpointerup=up;cv.onpointercancel=up;
 cv.onwheel=e=>{e.preventDefault();zoom(W.zoom*(e.deltaY>0?1.1:.9))}}
function tap(e){const cv=W.r.domElement,b=cv.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top,v=new THREE.Vector3();let best=null,bd=1e9;
 const test=(kind,ref,o,y,rad)=>{v.set(o.position.x,y,o.position.z).project(W.cam);if(v.z>1)return;const d=Math.hypot((v.x+1)/2*b.width-mx,(1-v.y)/2*b.height-my);if(d<rad&&d<bd){bd=d;best={kind,ref}}};
 for(const[w,o]of W.wild)test('wild',w,o,6,48);for(const[c,o]of W.chests)test('chest',c,o,4,46);for(const[,o]of W.shrines)test(o.spot.rift?'rift':'shrine',o.spot,o,o.spot.rift?12:7,52);
 if(best)return onTapThing(best.kind,best.ref);
 W.ray.setFromCamera({x:mx/b.width*2-1,y:-my/b.height*2+1},W.cam);const p=W.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());if(p)onTapGround(p.x,p.z)}
function resize(){if(!W)return;const v=document.getElementById('view');if(!v.clientWidth)return;W.r.setSize(v.clientWidth,v.clientHeight,false);W.cam.aspect=v.clientWidth/v.clientHeight;W.cam.updateProjectionMatrix()}
function updateHero(){if(!W)return;W.scene.remove(W.player);W.player=wizard(av());W.player.scale.setScalar(1.25);W.scene.add(W.player)}
function drop(o){W.scene.remove(o);o.traverse(x=>{x.geometry?.dispose();x.material?.dispose()})}
function syncMap(map,items,make,place){for(const[k,o]of map)if(!items.includes(k)){drop(o);map.delete(k)}
 for(const k of items)if(!map.has(k)){const o=make(k);place(o,k);W.scene.add(o);map.set(k,o)}}
function syncWorld(){if(!W)return;updateTiles();
 syncMap(W.chests,S.chests,c=>{const o=chest(R[CARDS[c.id][1]][1]);o.scale.setScalar(.01);return o},(o,c)=>o.position.set(c.x,0,c.y));
 syncMap(W.wild,S.go.wild,wildMesh,(o,w)=>o.position.set(w.x,0,w.y));
 // santuarios y grietas (se identifican por su clave de celda)
 const spots=visibleSpots(),want=new Map(spots.map(s=>[s.key+(s.rift?'R':''),s]));
 for(const[k,o]of W.shrines)if(!want.has(k)){drop(o);W.shrines.delete(k)}
 for(const[k,s]of want){let o=W.shrines.get(k);if(!o){o=s.rift?rift(s.rift.card):shrine(s.type);W.scene.add(o);W.shrines.set(k,o)}o.spot=s;o.position.set(s.x,0,s.y)}
 const b=S.go.buddy;if(W.buddyId!==b){if(W.buddy)W.scene.remove(W.buddy);W.buddy=null;W.buddyId=b;if(b!=null){W.buddy=new THREE.Group();shadow(2.4,W.buddy);W.buddy.pic=sprite(b,7,S.shiny?.[b]);W.buddy.add(W.buddy.pic);W.scene.add(W.buddy)}}
 // decoración cuando no hay mapa de calles
 const cell=Math.round(S.x/40)+','+Math.round(S.y/40)+W.streets;if(cell!==W.cell){W.cell=cell;W.trees.clear();const cx=Math.round(S.x/40),cz=Math.round(S.y/40);
  if(!W.streets)for(let i=cx-6;i<=cx+6;i++)for(let j=cz-6;j<=cz+6;j++){if(hash(i,j)>.45)continue;const d=decor(hash(j,i));d.position.set(i*40+hash(i+7,j)*30-15,0,j*40+hash(i,j+7)*30-15);W.trees.add(d)}}}
// Calles reales de OpenStreetMap, repintadas al estilo del juego. Pocas peticiones: zoom 17 y 5×5 teselas.
function streets(o){if(!W)return;const Z=17,N=2**Z,la=o.la*Math.PI/180;
 W.geo={o,Z,fx:(o.lo+180)/360*N,fy:(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*N,size:40075016*Math.cos(la)/N,cache:new Map(),at:''};
 updateTiles()}
function updateTiles(){const G=W.geo;if(!G)return;const cx=Math.floor(G.fx+(S.x-G.o.x)/G.size),cy=Math.floor(G.fy+(S.y-G.o.y)/G.size);if(G.at===cx+','+cy)return;G.at=cx+','+cy;
 for(const[k,m]of G.cache){const[x,y]=k.split(',').map(Number);if(Math.abs(x-cx)>3||Math.abs(y-cy)>3){if(m){W.tiles.remove(m);m.traverse(o=>{if(o.material&&!o.userData.shared){o.material.map?.dispose();o.material.dispose();o.geometry?.dispose()}})}G.cache.delete(k)}}
 for(const[k,m]of G.cache)if(m)detailTile(k,m,cx,cy);
 const list=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)list.push([cx+i,cy+j,i*i+j*j]);list.sort((a,b)=>a[2]-b[2]);
 for(const[tx,ty]of list){const k=tx+','+ty;if(G.cache.has(k))continue;G.cache.set(k,null);const img=new Image();img.crossOrigin='anonymous';
  img.onload=()=>{if(G.cache.has(k))W.queue.push({k,img,tx,ty})};img.onerror=()=>G.cache.delete(k);img.src=`https://tile.openstreetmap.org/${G.Z}/${tx}/${ty}.png`}}
// Las paredes solo se dibujan cerca: lejos basta con el tejado.
function detailTile(k,g,cx,cy){const[x,y]=k.split(',').map(Number),close=Math.abs(x-cx)<=1&&Math.abs(y-cy)<=1;for(const w of g.userData.walls||[])w.visible=close}
function buildTile({k,img,tx,ty}){const G=W.geo;if(!G.cache.has(k))return;let t;try{t=MapStyle.paint(img)}catch(e){G.cache.delete(k);return}
 const g=new THREE.Group(),s=G.size,plane=new THREE.PlaneGeometry(s,s),aniso=W.r.capabilities.getMaxAnisotropy();
 const tex=c=>{const x=new THREE.CanvasTexture(c);x.anisotropy=aniso;return x},lay=(m,y)=>{const p=mesh(plane,m,0,y,0,g);p.rotation.x=-Math.PI/2;return p};
 lay(basic(W.tint,{map:tex(t.ground)}),0);
 if(t.buildings>40){const st=tex(t.side),rt=tex(t.roof),side=basic(new THREE.Color('#7b64bd').multiply(W.tint),{map:st,alphaTest:.5}),H=3.6;
  g.userData.walls=[];for(let i=1;i<=8;i++){lay(side,i*H/9);g.userData.walls.push(g.children.at(-1))}lay(basic(W.tint,{map:rt,alphaTest:.5}),H)}
 if(t.trees.length)g.add(forest(t.trees,s));
 g.position.set(G.o.x+(tx+.5-G.fx)*s,0,G.o.y+(ty+.5-G.fy)*s);W.tiles.add(g);G.cache.set(k,g);detailTile(k,g,...G.at.split(',').map(Number));
 if(!W.streets){W.streets=true;document.getElementById('osm').hidden=false;syncWorld()}}
// 30 imágenes por segundo bastan para el mapa y gastan mucha menos batería
function frame(ms){if(!W||busyScreen()||ms-W.last*1000<30)return;const t=ms/1000,p=W.player,dt=Math.min(.1,t-W.last);W.last=t;
 if(W.queue.length)buildTile(W.queue.shift());
 let dx=S.x-W.px,dz=S.y-W.pz;const gap=Math.hypot(dx,dz),k=gap>80?1:Math.min(1,dt*Math.max(2.5,gap/6)/(gap||1)),step=gap*k,X=W.px+dx*k,Z=W.pz+dz*k;
 if(step>.05){p.rotation.y=Math.atan2(dx,dz);W.moved=t}const walking=t-W.moved<.3;W.px=X;W.pz=Z;
 p.position.set(X,walking?Math.abs(Math.sin(t*9))*.9:Math.sin(t*2)*.25,Z);p.legs.forEach((l,i)=>l.rotation.x=walking?Math.sin(t*9+i*Math.PI)*.6:0);
 W.reach.position.set(X,.6,Z);W.pulse.position.set(X,.7,Z);const q=(t*.45)%1;W.pulse.scale.setScalar(4+q*(REACH-4));W.pulse.material.opacity=.6*(1-q);
 W.flies.position.set(X,Math.sin(t)*2,Z);W.flies.rotation.y=t*.03;
 if(W.buddy){const a=p.rotation.y+2.4,bx=X+Math.sin(a)*9,bz=Z+Math.cos(a)*9;W.buddy.position.lerp(new THREE.Vector3(bx,0,bz),Math.min(1,dt*3));W.buddy.pic.position.y=4+Math.abs(Math.sin(t*(walking?8:2)))*(walking?1.4:.6)}
 for(const[c,o]of W.chests){const close=dist(c)<=REACH;o.scale.setScalar(Math.min(1,o.scale.x+.05));o.gem.rotation.y=t*2;o.gem.position.y=9+Math.sin(t*3+c.x)*1.2;o.body.position.y=close?Math.abs(Math.sin(t*7))*1.5:0;o.ring.scale.setScalar(1+(t%1.5)/3);o.beam.material.opacity=.22+Math.sin(t*2+c.y)*.08}
 for(const[w,o]of W.wild){const age=Math.min(1,(ms-o.born)/600),ph=t*2.4+w.uid;const s=12*age*(1+.04*Math.sin(ph*2));o.pic.scale.set(s,s,1);o.pic.position.y=6.5+Math.abs(Math.sin(ph))*1.6+(1-age)*14;o.ring.scale.setScalar(dist(w)<=REACH?1+.15*Math.sin(t*6):.85)}
 for(const[,o]of W.shrines){const s=o.spot;if(s.rift){o.rings.forEach((r,i)=>{r.rotation.y=t*(i+1)*.7;r.rotation.x=Math.sin(t+i)*.4});o.boss.position.y=13+Math.sin(t*2)*1.5;o.beam.material.opacity=.18+Math.sin(t*3)*.07}
   else{const used=!shrineReady(s),far=dist(s)>REACH;shrineState(o,used?'used':far?'far':'ready');o.rune.rotation.y=t*(used?.5:2);o.rune.position.y=15+Math.sin(t*2+s.x)*.8;o.halo.scale.setScalar(!far&&!used?1+.1*Math.sin(t*5):1)}}
 const d=W.zoom,pitch=.38+(d-55)/175*.62;W.cam.position.set(X+Math.sin(W.yaw)*d*Math.cos(pitch),d*Math.sin(pitch),Z+Math.cos(W.yaw)*d*Math.cos(pitch));W.cam.lookAt(X-Math.sin(W.yaw)*d*.16,3,Z-Math.cos(W.yaw)*d*.16);
 W.r.render(W.scene,W.cam)}
