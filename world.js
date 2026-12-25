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
function chest(color){const g=new THREE.Group(),gold=mat('#c9a45c'),wood=mat('#5a3a22');g.body=new THREE.Group();g.add(g.body);shadow(4.5,g);
 mesh(box(6,3,4),wood,0,1.5,0,g.body);const lid=mesh(cyl(2,2,6,10),mat(color),0,3,0,g.body);lid.rotation.z=Math.PI/2;
 [-2.2,2.2].forEach(x=>mesh(box(.5,3.2,4.2),gold,x,1.6,0,g.body));mesh(box(1.1,1.4,.4),gold,0,2.6,2.1,g.body);
 g.beam=mesh(new THREE.CylinderGeometry(1,2.6,26,12,1,true),basic(color,{transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}),0,13,0,g);
 g.ring=mesh(new THREE.TorusGeometry(5,.3,6,32),basic(color),0,.5,0,g);g.ring.rotation.x=Math.PI/2;
 g.gem=mesh(new THREE.OctahedronGeometry(1.2),basic(color),0,9,0,g);return g}
// Santuarios: cinco construcciones distintas, con una runa que gira encima.
function shrine(type){const g=new THREE.Group();shadow(5,g);const stone=mat('#b7ad9a'),dark=mat('#6b6356');g.glow=[];
 const lit=(geo,x,y,z)=>{const m=mesh(geo,basic('#5ff2ff'),x,y,z,g);g.glow.push(m);return m};
 mesh(cyl(4.6,5,.8,8),dark,0,.4,0,g);
 if(type===0){mesh(cyl(3.4,3.8,1.6,12),stone,0,1.6,0,g);lit(cyl(3,3,.2,12),0,2.5,0);mesh(cyl(.5,.8,4),stone,0,4,0,g);lit(ball(1,1),0,6.6,0)}// fuente
 if(type===1){const m=mesh(cyl(1.1,1.9,10,5),stone,0,5.8,0,g);m.rotation.y=.4;[3.5,5.5,7.5].forEach(y=>lit(box(.9,.5,3.2),0,y,0));mesh(cone(1.3,2,5),dark,0,11.8,0,g)}// menhir
 if(type===2){[-3,3].forEach(x=>mesh(box(1.1,8,1.1),dark,x,4.8,0,g));mesh(box(8.6,1,1.6),stone,0,9.2,0,g);mesh(box(6.6,.6,1.2),stone,0,7.8,0,g);lit(new THREE.OctahedronGeometry(1.2),0,5.8,0)}// arco farol
 if(type===3){mesh(box(5,1,5),stone,0,1.2,0,g);[[0,5,0,1.6],[-1.8,3.2,1,.9],[1.7,3.6,-1,1]].forEach(([x,h,z,r])=>lit(new THREE.OctahedronGeometry(r),x,h,z).scale.y=2)}// altar de cristal
 if(type===4){mesh(cyl(1,1.6,6,8),mat('#cdbb9a'),0,3.6,0,g);const c=mesh(new THREE.SphereGeometry(4.2,12,8,0,7,0,1.6),mat('#7e342c'),0,6,0,g);c.scale.y=.75;[[0,9.1,0],[2.5,8,1.6],[-2.6,7.8,-1.2],[-1,8.4,2.8]].forEach(p=>lit(ball(.55,1),...p))}// seta antigua
 g.rune=mesh(new THREE.TorusGeometry(2.4,.45,6,4),basic('#5ff2ff'),0,15,0,g);
 g.halo=flatRing(5.6,6.6,'#5ff2ff',.8,g,.9);return g}
function shrineState(g,state){const col={ready:'#5ff2ff',used:'#c08bff',far:'#5fb8ff',rift:'#ff4f7b'}[state];if(g.state===state)return;g.state=state;g.glow.concat(g.rune,g.halo).forEach(m=>m.material.color.set(col))}
// Grieta: portal de incursión con el jefe flotando.
function rift(card){const g=new THREE.Group();shadow(7,g);g.rings=[0,1,2].map(i=>{const m=mesh(new THREE.TorusGeometry(7-i*1.4,.6,6,28),basic(['#ff4f7b','#b44dff','#ffd34d'][i],{transparent:true,opacity:.85}),0,13,0,g);return m});
 g.beam=mesh(new THREE.CylinderGeometry(3,6,50,16,1,true),basic('#ff4f7b',{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}),0,25,0,g);
 g.boss=sprite(card,13);g.boss.position.y=13;g.add(g.boss);return g}
// Recortes de las ilustraciones (para el mapa, el equipo y el combate). Se piden solo cuando hacen falta.
const artCache={};
function creatureImg(i,shiny){const k=i+(shiny?'s':'');if(artCache[k])return artCache[k];const img=new Image();img.src=cutSrc(i,shiny);return artCache[k]=img}
const texCache={};
function creatureTex(i,shiny){const k=i+(shiny?'s':'');if(texCache[k])return texCache[k];const c=document.createElement('canvas');c.width=c.height=256;const t=texCache[k]=new THREE.CanvasTexture(c);
 const img=creatureImg(i,shiny),draw=()=>{const g=c.getContext('2d');if(shiny)g.filter=SHINY_FILTER;g.drawImage(img,0,0,256,256);t.needsUpdate=true};
 if(img.complete&&img.naturalWidth)draw();else{img.addEventListener('load',draw);img.addEventListener('error',()=>{delete texCache[k];delete artCache[k]})}return t}
function sprite(i,size,shiny){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:creatureTex(i,shiny),transparent:true,fog:false,alphaTest:.05}));s.scale.set(size,size,1);return s}
function wildMesh(w){const g=new THREE.Group(),col=R[CARDS[w.id][1]][1];shadow(4,g);g.ring=flatRing(4.6,5.4,col,.9,g);g.pic=sprite(w.id,12,w.shiny);g.pic.material.depthTest=false;g.pic.renderOrder=2;g.pic.position.y=6.5;g.add(g.pic);g.born=performance.now();return g}
// Árboles de fantasía para las zonas verdes. Las piezas se comparten y se dibujan en grupo para que el móvil vaya fluido.
let TREE=null;
const leaf=c=>new THREE.MeshLambertMaterial({color:c});
function crown(r,c){const g=new THREE.IcosahedronGeometry(r,2),p=g.attributes.position,v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.multiplyScalar(.8+hash(Math.round(v.x*3)+Math.round(v.z*7),Math.round(v.y*3))*.42);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return[g,leaf(c)]}
function treeParts(){return TREE||(TREE={trunk:[cyl(.35,.65,4,8),leaf('#4a3626')],oak:crown(2.7,'#3f5a30'),oak2:crown(1.9,'#536f38'),pine:[cone(2.4,6,11),leaf('#2c472f')],pine2:[cone(1.7,4.4,11),leaf('#385639')],cypress:[new THREE.SphereGeometry(1.35,12,12).scale(1,3.2,1),leaf('#2b4230')]})}
const treeShape=h=>[['trunk',2],...(h<.35?[['pine',5.4],['pine2',7.6]]:h<.5?[['cypress',6]]:[['oak',5.4],['oak2',7.4]])],treeScale=h=>.75+((h*7)%1)*.55;
function tree(h){const g=new THREE.Group(),P=treeParts();for(const[n,y]of treeShape(h))mesh(P[n][0],P[n][1],0,y,0,g);g.scale.setScalar(treeScale(h));return g}
function forest(list,s){const P=treeParts(),by={},m=new THREE.Matrix4(),q=new THREE.Quaternion(),g=new THREE.Group();
 for(const[u,v,h]of list){const k=treeScale(h);q.setFromAxisAngle(new THREE.Vector3(0,1,0),h*40);for(const[n,y]of treeShape(h))(by[n]=by[n]||[]).push(m.compose(new THREE.Vector3((u-.5)*s,y*k,(v-.5)*s),q,new THREE.Vector3(k,k,k)).clone())}
 for(const n in by){const i=new THREE.InstancedMesh(P[n][0],P[n][1],by[n].length);by[n].forEach((x,j)=>i.setMatrixAt(j,x));i.userData.shared=true;i.frustumCulled=false;g.add(i)}return g}
function decor(kind){const g=new THREE.Group();shadow(3.6,g);
 if(kind<.78){g.add(tree(kind/.78))}
 else{const stone=mat('#7d776c');mesh(ball(2.4,1),stone,0,1.2,0,g).scale.y=.65;mesh(ball(1.3,1),stone,2.2,.7,.8,g)}return g}
const hourNow=()=>new Date().getHours();
const isNight=()=>hourNow()>=21||hourNow()<6;
function moment(){const h=hourNow();return h>=9&&h<18?'day':h>=18&&h<21||h>=6&&h<9?'dusk':'night'}
// cielo (arriba, horizonte), tinte del suelo, luz del cielo, del suelo y del sol
const SKY={day:['#5d89b5','#c5d2d8','#ffffff','#dce8f4','#6b5f4a',.78,'#fff0d4',.62],dusk:['#232746','#d8905f','#e8bfa4','#b9a6c4','#4a3a30',.66,'#ffae66',.8],night:['#03040a','#1b2238','#7480a8','#7f93c4','#14161f',.62,'#a9bdf0',.28]};
function skyColors(){return SKY[moment()]}
function skyTexture(){const[a,b]=skyColors(),c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,a);gr.addColorStop(.4,b);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,256,512);
 if(isNight()){for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.2+hash(i,4)*.6})`;g.fillRect(hash(i,1)*256,hash(i,2)*180,1.2,1.2)}}
 // nubes finas y difuminadas
 for(let i=0;i<14;i++){const x=hash(i,5)*256,y=30+hash(i,6)*140,rx=30+hash(i,8)*60,cl=g.createRadialGradient(0,0,0,0,0,rx);cl.addColorStop(0,moment()==='dusk'?'rgba(255,200,170,.28)':isNight()?'rgba(120,135,180,.10)':'rgba(255,255,255,.30)');cl.addColorStop(1,'rgba(255,255,255,0)');g.save();g.translate(x,y);g.scale(1,.13);g.fillStyle=cl;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()}
 return new THREE.CanvasTexture(c)}
// Fachadas y tejados dibujados una sola vez y compartidos por todos los edificios.
const FACADE=[['#b9a283','#4b3b2c'],['#8f5f4c','#e0d3bd'],['#c9c2b2','#5b564e'],['#a59a8b','#3f3a33']],ROOF=['#8a4a35','#4d525a','#8d877c'];
let CITY=null;
// Ventana en los edificios: lo que tape al personaje se vuelve transparente (el GPS suele caer dentro de una casa).
const HERO={value:new THREE.Vector3()},EYE={value:new THREE.Vector3()};
function seeThrough(m){m.onBeforeCompile=sh=>{sh.uniforms.uHero=HERO;sh.uniforms.uEye=EYE;
 sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.0)).xyz;');
 sh.fragmentShader='uniform vec3 uHero,uEye;varying vec3 vW;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 vec3 ray=uHero-uEye;float t=dot(vW-uEye,ray)/dot(ray,ray);
 if(t>0.0&&t<1.08){float d=length(vW-uEye-ray*t);if(d<13.0&&(d<9.0||mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.0)<1.0)&&mod(floor(gl_FragCoord.x)+2.0*floor(gl_FragCoord.y),5.0)>0.5)discard;}`)};return m}
const tile=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
function cityMats(){if(CITY)return CITY;const night=moment()!=='day',warm=moment()==='night'?1:.55;
 const walls=FACADE.map(([base,frame],v)=>{const lit=[];
  const map=tile(256,256,g=>{g.fillStyle=base;g.fillRect(0,0,256,256);
   for(let i=0;i<1400;i++){g.fillStyle=hash(i,v)<.5?'#0000000e':'#ffffff0c';g.fillRect(hash(i,1)*256,hash(i,2)*256,3,2)}
   if(v===1){g.fillStyle='#00000030';for(let y=0;y<256;y+=8){g.fillRect(0,y,256,1);for(let x=(y/8%2)*9;x<256;x+=18)g.fillRect(x,y,1,8)}}
   if(v===3){g.fillStyle='#00000028';for(let y=0;y<256;y+=16){g.fillRect(0,y,256,1);for(let x=(y/16%2)*16;x<256;x+=32)g.fillRect(x,y,1,16)}}
   for(let row=0;row<2;row++){const y=row*128;g.fillStyle='#00000040';g.fillRect(0,y,256,5);g.fillStyle='#ffffff30';g.fillRect(0,y+5,256,3);
    for(let col=0;col<4;col++){const x=col*64+19,Y=y+34,gl=g.createLinearGradient(x,Y,x+26,Y+62);gl.addColorStop(0,'#6d8494');gl.addColorStop(.45,'#26333f');gl.addColorStop(1,'#141c24');
     g.fillStyle=frame;g.fillRect(x-4,Y-4,34,70);g.fillStyle=gl;g.fillRect(x,Y,26,62);g.fillStyle=frame;g.fillRect(x+12,Y,2,62);g.fillRect(x,Y+20,26,2);g.fillStyle='#00000055';g.fillRect(x-6,Y+66,38,5);
     if(hash(col+v*5,row+3)<.42)lit.push([x,Y])}}});
  const m=new THREE.MeshLambertMaterial({map});
  if(night){m.emissiveMap=tile(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);g.fillStyle='#ffca78';for(const[x,y]of lit){g.fillRect(x,y,12,20);g.fillRect(x+14,y,12,20);g.fillRect(x,y+22,12,40);g.fillRect(x+14,y+22,12,40)}});m.emissive=new THREE.Color(warm,warm,warm)}
  return seeThrough(m)});
 const roofs=ROOF.map((base,v)=>seeThrough(new THREE.MeshLambertMaterial({map:tile(128,128,g=>{g.fillStyle=base;g.fillRect(0,0,128,128);
   if(v<2){for(let y=0;y<128;y+=16){g.fillStyle='#00000045';g.fillRect(0,y,128,3);g.fillStyle='#ffffff1c';g.fillRect(0,y+3,128,3);for(let x=(y/16%2)*5;x<128;x+=v?16:10){g.fillStyle='#00000030';g.fillRect(x,y,v?1:2,16);g.fillStyle=`rgba(0,0,0,${hash(x,y)*.22})`;g.fillRect(x,y+3,v?15:9,13)}}}
   else{for(let i=0;i<900;i++){g.fillStyle=hash(i,9)<.5?'#00000022':'#ffffff1c';g.fillRect(hash(i,1)*128,hash(i,2)*128,2,2)}}})})));
 const glow=tile(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,226,170,1)');r.addColorStop(.18,'rgba(255,190,100,.7)');r.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
 const lamp=new THREE.PointsMaterial({map:glow,size:9,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:moment()==='night'?.95:.6});
 return CITY={walls,roofs,lamp,post:[cyl(.14,.2,5,5),leaf('#26262c')]}}
// Levanta las manzanas: paredes rectas con ventanas y tejado a dos niveles (o azotea).
function cityBlocks(list,s,seed){const C=cityMats(),bags=new Map(),bag=m=>{let b=bags.get(m);if(!b)bags.set(m,b={p:[],n:[],u:[]});return b};
 const tri=(m,a,b,c)=>{const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=c[0]-a[0],y2=c[1]-a[1],z2=c[2]-a[2];let nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;const l=Math.hypot(nx,ny,nz)||1;const B=bag(m);
  for(const q of[a,b,c]){B.p.push(q[0],q[1],q[2]);B.n.push(nx/l,ny/l,nz/l);B.u.push(q[3],q[4])}};
 const up=(m,a,b,c)=>(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])>0?tri(m,a,b,c):tri(m,a,c,b);
 const loc=r=>r.map(([u,v])=>new THREE.Vector2((u-.5)*s,(v-.5)*s));
 for(const bl of list){const out=loc(bl.ring),holes=bl.holes.map(loc),k=bl.seed,floors=k<.45?2:k<.85?3:4,h=floors*2.5,wall=C.walls[(seed+(k*97|0)%2)%C.walls.length];
  let perim=0,area=0;out.forEach((a,i)=>{const b=out[(i+1)%out.length];perim+=a.distanceTo(b);area+=(a.x*b.y-b.x*a.y)/2});
  for(const ring of[out,...holes]){let run=0;for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length],len=a.distanceTo(b),u0=run/10,u1=(run+len)/10;run+=len;
    const A=[a.x,0,a.y,u0,0],B=[b.x,0,b.y,u1,0],Cc=[b.x,h,b.y,u1,floors/2],D=[a.x,h,a.y,u0,floors/2];tri(wall,A,Cc,B);tri(wall,A,D,Cc)}}
  const flat=holes.length||area>2600||(k*31)%1<.28,roof=C.roofs[flat?2:(k*53)%1<.72?0:1],R3=(p,y)=>[p.x,y,p.y,p.x/7,p.y/7];
  let top=out,hy=h;
  if(!flat){const d=Math.min(3.2,area/perim*.8),n=out.length,inner=out.map((p,i)=>{const a=out[(i+n-1)%n],b=out[(i+1)%n],e1=p.clone().sub(a).normalize(),e2=b.clone().sub(p).normalize(),n1=new THREE.Vector2(-e1.y,e1.x),n2=new THREE.Vector2(-e2.y,e2.x),m=n1.add(n2),q=Math.max(.5,m.lengthSq()/2);return p.clone().addScaledVector(m.normalize(),Math.min(d*1.8,d/Math.sqrt(q)))});
   let ia=0;inner.forEach((a,i)=>{const b=inner[(i+1)%n];ia+=(a.x*b.y-b.x*a.y)/2});
   if(ia>area*.12&&ia<area){const rise=d*.8;for(let i=0;i<n;i++){const j=(i+1)%n,A=R3(out[i],h),B=R3(out[j],h),Cc=R3(inner[j],h+rise),D=R3(inner[i],h+rise);up(roof,A,B,Cc);up(roof,A,Cc,D)}top=inner;hy=h+rise}}
  const all=top.concat(...holes);for(const f of THREE.ShapeUtils.triangulateShape(top.slice(),holes.map(x=>x.slice())))up(roof,R3(all[f[0]],hy),R3(all[f[1]],hy),R3(all[f[2]],hy))}
 return[...bags].map(([m,b])=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));const o=new THREE.Mesh(g,m);o.userData.shared=true;return o})}
function streetLamps(list,s){const C=cityMats(),g=new THREE.Group(),m=new THREE.Matrix4();if(!list.length)return g;
 const posts=new THREE.InstancedMesh(C.post[0],C.post[1],list.length),p=[];list.forEach(([u,v],i)=>{const x=(u-.5)*s,z=(v-.5)*s;posts.setMatrixAt(i,m.makeTranslation(x,2.5,z));p.push(x,5.3,z)});
 posts.userData.shared=true;posts.frustumCulled=false;g.add(posts);
 if(moment()!=='day'){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const pts=new THREE.Points(geo,C.lamp);pts.userData.shared=true;g.add(pts)}
 return g}
function initWorld(){const cv=document.getElementById('cv');let r;
 try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){document.getElementById('nogl').hidden=false;return}
 r.setPixelRatio(Math.min(devicePixelRatio,1.6));const scene=new THREE.Scene(),[,horizon,tint,hemi,soil,hi,sunC,sunI]=skyColors(),cam=new THREE.PerspectiveCamera(52,1,1,1400);scene.background=skyTexture();scene.fog=new THREE.Fog(horizon,260,560);
 scene.add(new THREE.HemisphereLight(hemi,soil,hi));const sun=new THREE.DirectionalLight(sunC,sunI);sun.position.set(moment()==='dusk'?150:60,moment()==='dusk'?60:120,40);scene.add(sun);
 const ground=mesh(new THREE.PlaneGeometry(2400,2400),basic(new THREE.Color('#84796a').multiply(new THREE.Color(tint))),0,-.4,0,scene);ground.rotation.x=-Math.PI/2;
 const tiles=new THREE.Group(),trees=new THREE.Group(),player=wizard(av());player.scale.setScalar(1.25);scene.add(tiles,trees,player);
 const reach=flatRing(REACH-1,REACH,'#ffffff',.55,scene,.6),pulse=flatRing(.9,1,'#ffffff',.5,scene,.7);
 const n=160,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=hash(i,1)*300-150;pos[i*3+1]=3+hash(i,2)*30;pos[i*3+2]=hash(i,3)*300-150}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));const flies=new THREE.Points(pg,new THREE.PointsMaterial({color:'#ffe58a',size:.8,transparent:true,opacity:.85}));flies.visible=moment()!=='day';scene.add(flies);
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
 for(const[k,m]of G.cache){const[x,y]=k.split(',').map(Number);if(Math.abs(x-cx)>3||Math.abs(y-cy)>3){if(m){W.tiles.remove(m);m.traverse(o=>{if(o.material&&!o.userData.shared){o.material.map?.dispose();o.material.dispose()}if(o.geometry&&!o.isInstancedMesh)o.geometry.dispose()})}G.cache.delete(k)}}
  const list=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)list.push([cx+i,cy+j,i*i+j*j]);list.sort((a,b)=>a[2]-b[2]);
 for(const[tx,ty]of list){const k=tx+','+ty;if(G.cache.has(k))continue;G.cache.set(k,null);const img=new Image();img.crossOrigin='anonymous';
  img.onload=()=>{if(G.cache.has(k))W.queue.push({k,img,tx,ty})};img.onerror=()=>G.cache.delete(k);img.src=`https://tile.openstreetmap.org/${G.Z}/${tx}/${ty}.png`}}
function buildTile({k,img,tx,ty}){const G=W.geo;if(!G.cache.has(k))return;let t;try{t=MapStyle.paint(img)}catch(e){G.cache.delete(k);return}
 const g=new THREE.Group(),s=G.size,tex=new THREE.CanvasTexture(t.ground);tex.anisotropy=W.r.capabilities.getMaxAnisotropy();
 mesh(new THREE.PlaneGeometry(s,s),basic(W.tint,{map:tex}),0,0,0,g).rotation.x=-Math.PI/2;
 if(t.blocks.length)g.add(...cityBlocks(t.blocks,s,Math.abs(tx*3+ty)%4));
 if(t.trees.length)g.add(forest(t.trees,s));
 g.add(streetLamps(t.lamps,s));
 g.position.set(G.o.x+(tx+.5-G.fx)*s,0,G.o.y+(ty+.5-G.fy)*s);W.tiles.add(g);G.cache.set(k,g);
 if(!W.streets){W.streets=true;document.getElementById('osm').hidden=false;syncWorld()}}
// 30 imágenes por segundo bastan para el mapa y gastan mucha menos batería
function frame(ms){if(!W||busyScreen()||ms-W.last*1000<30)return;const t=ms/1000,p=W.player,dt=Math.min(.1,t-W.last);W.last=t;
 if(W.queue.length)buildTile(W.queue.shift());
 let dx=S.x-W.px,dz=S.y-W.pz;const gap=Math.hypot(dx,dz),k=gap>80?1:Math.min(1,dt*Math.max(2.5,gap/6)/(gap||1)),step=gap*k,X=W.px+dx*k,Z=W.pz+dz*k;
 if(step>.05){p.rotation.y=Math.atan2(dx,dz);W.moved=t}const walking=t-W.moved<.3;W.px=X;W.pz=Z;
 p.position.set(X,walking?Math.abs(Math.sin(t*7))*.22:0,Z);p.legs.forEach((l,i)=>l.rotation.x=walking?Math.sin(t*7+i*Math.PI)*.55:0);if(p.arms)p.arms[0].rotation.x=walking?Math.sin(t*7+Math.PI)*.45:Math.sin(t*1.6)*.03;
 HERO.value.set(X,7,Z);W.reach.position.set(X,.6,Z);W.pulse.position.set(X,.7,Z);const q=(t*.45)%1;W.pulse.scale.setScalar(4+q*(REACH-4));W.pulse.material.opacity=.6*(1-q);
 W.flies.position.set(X,Math.sin(t)*2,Z);W.flies.rotation.y=t*.03;
 if(W.buddy){const a=p.rotation.y+2.4,bx=X+Math.sin(a)*9,bz=Z+Math.cos(a)*9;W.buddy.position.lerp(new THREE.Vector3(bx,0,bz),Math.min(1,dt*3));W.buddy.pic.position.y=4+Math.abs(Math.sin(t*(walking?8:2)))*(walking?1.4:.6)}
 for(const[c,o]of W.chests){const close=dist(c)<=REACH;o.scale.setScalar(Math.min(1,o.scale.x+.05));o.gem.rotation.y=t*2;o.gem.position.y=9+Math.sin(t*3+c.x)*1.2;o.body.position.y=close?Math.abs(Math.sin(t*7))*1.5:0;o.ring.scale.setScalar(1+(t%1.5)/3);o.beam.material.opacity=.22+Math.sin(t*2+c.y)*.08}
 for(const[w,o]of W.wild){const age=Math.min(1,(ms-o.born)/600),ph=t*2.4+w.uid;const s=12*age*(1+.04*Math.sin(ph*2));o.pic.scale.set(s,s,1);o.pic.position.y=6.5+Math.abs(Math.sin(ph))*1.6+(1-age)*14;o.ring.scale.setScalar(dist(w)<=REACH?1+.15*Math.sin(t*6):.85)}
 for(const[,o]of W.shrines){const s=o.spot;if(s.rift){o.rings.forEach((r,i)=>{r.rotation.y=t*(i+1)*.7;r.rotation.x=Math.sin(t+i)*.4});o.boss.position.y=13+Math.sin(t*2)*1.5;o.beam.material.opacity=.18+Math.sin(t*3)*.07}
   else{const used=!shrineReady(s),far=dist(s)>REACH;shrineState(o,used?'used':far?'far':'ready');o.rune.rotation.y=t*(used?.5:2);o.rune.position.y=15+Math.sin(t*2+s.x)*.8;o.halo.scale.setScalar(!far&&!used?1+.1*Math.sin(t*5):1)}}
 const d=W.zoom,pitch=.38+(d-55)/175*.62;W.cam.position.set(X+Math.sin(W.yaw)*d*Math.cos(pitch),d*Math.sin(pitch),Z+Math.cos(W.yaw)*d*Math.cos(pitch));W.cam.lookAt(X-Math.sin(W.yaw)*d*.16,3,Z-Math.cos(W.yaw)*d*.16);EYE.value.copy(W.cam.position);
 W.r.render(W.scene,W.cam)}
