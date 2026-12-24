// Mundo 3D. Coordenadas: x = este, z = sur, en metros (las mismas que el juego).
let W=null;
const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,...o});
function mesh(geo,m,x=0,y=0,z=0,parent){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);parent&&parent.add(o);return o}
const cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n),box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),ball=(r,d=0)=>new THREE.IcosahedronGeometry(r,d),cone=(r,h,n=7)=>new THREE.ConeGeometry(r,h,n);
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
function shadow(r,parent){const s=mesh(new THREE.CircleGeometry(r,20),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.25,depthWrite:false}),0,.15,0,parent);s.rotation.x=-Math.PI/2}
function chest(color){const g=new THREE.Group(),gold=mat('#ffd34d'),wood=mat('#8a5a30');g.body=new THREE.Group();g.add(g.body);shadow(4.5,g);
 mesh(box(6,3,4),wood,0,1.5,0,g.body);const lid=mesh(cyl(2,2,6,10),mat(color),0,3,0,g.body);lid.rotation.z=Math.PI/2;
 [-2.2,2.2].forEach(x=>mesh(box(.5,3.2,4.2),gold,x,1.6,0,g.body));mesh(box(1.1,1.4,.4),gold,0,2.6,2.1,g.body);
 g.beam=mesh(new THREE.CylinderGeometry(1.2,3.2,60,12,1,true),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}),0,30,0,g);
 g.ring=mesh(new THREE.TorusGeometry(6,.35,6,32),new THREE.MeshBasicMaterial({color}),0,.4,0,g);g.ring.rotation.x=Math.PI/2;
 g.gem=mesh(new THREE.OctahedronGeometry(1.4),new THREE.MeshBasicMaterial({color}),0,9,0,g);return g}
function decor(kind){const g=new THREE.Group();shadow(3.6,g);
 if(kind<.45){mesh(cyl(.8,1.1,4),mat('#6b4a2e'),0,2,0,g);[[5,7,6],[4,5,9.5]].forEach(([r,h,y])=>mesh(cone(r,h),mat('#2f8f5b'),0,y,0,g))}
 else if(kind<.65){mesh(cyl(.9,1.2,4),mat('#f7e3c3'),0,2,0,g);const c=mesh(ball(3.6,1),mat('#e0455a'),0,4.6,0,g);c.scale.y=.55}
 else if(kind<.82){[[0,7,0],[1.8,4,.5],[-1.6,3.5,-.4]].forEach(([x,h,z])=>mesh(cone(1.3,h,5),mat('#6ff0ff',{emissive:'#1b7c99'}),x,h/2,z,g))}
 else{mesh(ball(2.6),mat('#8b8fa8'),0,1.4,0,g).scale.y=.7}return g}
function initWorld(){const cv=document.getElementById('cv');let r;
 try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){document.getElementById('view').textContent='Tu navegador no puede mostrar el mapa 3D.';return}
 r.setPixelRatio(Math.min(devicePixelRatio,2));const scene=new THREE.Scene();const hr=new Date().getHours(),sky=hr>=8&&hr<18?'#7fb8f0':hr>=18&&hr<21||hr>=6&&hr<8?'#e58a7a':'#1c1646';scene.background=new THREE.Color(sky);scene.fog=new THREE.Fog(sky,190,430);
 const cam=new THREE.PerspectiveCamera(50,1,1,900);scene.add(new THREE.HemisphereLight('#cfd8ff','#35502f',.95));const sun=new THREE.DirectionalLight('#ffe2b0',.7);sun.position.set(60,120,40);scene.add(sun);
 const ground=mesh(new THREE.PlaneGeometry(1400,1400),mat('#3f7d55'),0,-.2,0,scene);ground.rotation.x=-Math.PI/2;
 const tiles=new THREE.Group(),trees=new THREE.Group(),player=wizard(av());scene.add(tiles,trees,player);
 const reach=mesh(new THREE.RingGeometry(23.5,25,48),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5,side:THREE.DoubleSide}),0,.3,0,scene);reach.rotation.x=-Math.PI/2;
 const n=220,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=hash(i,1)*300-150;pos[i*3+1]=3+hash(i,2)*30;pos[i*3+2]=hash(i,3)*300-150}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));const flies=new THREE.Points(pg,new THREE.PointsMaterial({color:'#fff27a',size:1.3}));scene.add(flies);
 W={r,scene,cam,player,reach,flies,trees,tiles,ground,chests:new Map(),cell:'',yaw:0,moved:0,px:S.x,pz:S.y,last:0,streets:false};
 let down=null;cv.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,last:e.clientX,drag:false};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!down)return;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)down.drag=true;if(down.drag)W.yaw-=(e.clientX-down.last)*.008;down.last=e.clientX};
 cv.onpointerup=e=>{if(!down)return;const tap=!down.drag;down=null;if(!tap||!PREVIEW)return;const b=cv.getBoundingClientRect(),ray=new THREE.Raycaster();
  ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:-(e.clientY-b.top)/b.height*2+1},cam);const p=ray.intersectObject(ground)[0];if(p)target={x:p.point.x,y:p.point.z}};
 addEventListener('resize',resize);resize();syncWorld();r.setAnimationLoop(frame)}
function resize(){if(!W)return;const v=document.getElementById('view');if(!v.clientWidth)return;W.r.setSize(v.clientWidth,v.clientHeight,false);W.cam.aspect=v.clientWidth/v.clientHeight;W.cam.updateProjectionMatrix()}
function updateHero(){if(!W)return;W.scene.remove(W.player);W.player=wizard(av());W.scene.add(W.player)}
function syncWorld(){if(!W)return;updateTiles();
 for(const[c,o]of W.chests)if(!S.chests.includes(c)){W.scene.remove(o);W.chests.delete(c)}
 for(const c of S.chests)if(!W.chests.has(c)){const o=chest(R[CARDS[c.id][1]][1]);o.position.set(c.x,0,c.y);o.scale.setScalar(.01);W.scene.add(o);W.chests.set(c,o)}
 const cell=Math.round(S.x/40)+','+Math.round(S.y/40)+W.streets;if(cell!==W.cell){W.cell=cell;W.trees.clear();const cx=Math.round(S.x/40),cz=Math.round(S.y/40);
  for(let i=cx-6;i<=cx+6;i++)for(let j=cz-6;j<=cz+6;j++){if(hash(i,j)>(W.streets?.12:.55))continue;const d=decor(hash(j,i));d.position.set(i*40+hash(i+7,j)*30-15,0,j*40+hash(i,j+7)*30-15);if(W.streets)d.scale.setScalar(.6);W.trees.add(d)}}}
// Calles reales de OpenStreetMap como suelo, cargadas alrededor del jugador. Si no cargan, queda el prado de fantasía.
function streets(o){if(!W)return;const Z=18,N=2**Z,la=o.la*Math.PI/180;
 W.geo={o,Z,fx:(o.lo+180)/360*N,fy:(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*N,size:40075016*Math.cos(la)/N,cache:new Map(),loader:new THREE.TextureLoader(),at:''};
 W.geo.loader.setCrossOrigin('anonymous');updateTiles()}
function updateTiles(){const G=W.geo;if(!G)return;const cx=Math.floor(G.fx+(S.x-G.o.x)/G.size),cy=Math.floor(G.fy+(S.y-G.o.y)/G.size);if(G.at===cx+','+cy)return;G.at=cx+','+cy;
 for(const[k,m]of G.cache){const[x,y]=k.split(',').map(Number);if(Math.abs(x-cx)>4||Math.abs(y-cy)>4){if(m){W.tiles.remove(m);m.material.map.dispose();m.material.dispose();m.geometry.dispose()}G.cache.delete(k)}}
 for(let i=-3;i<=3;i++)for(let j=-3;j<=2;j++){const tx=cx+i,ty=cy+j,k=tx+','+ty;if(G.cache.has(k))continue;G.cache.set(k,null);
  G.loader.load(`https://tile.openstreetmap.org/${G.Z}/${tx}/${ty}.png`,t=>{if(!G.cache.has(k))return t.dispose();t.anisotropy=W.r.capabilities.getMaxAnisotropy();
   const m=mesh(new THREE.PlaneGeometry(G.size,G.size),new THREE.MeshBasicMaterial({map:t,color:'#b9c8ff'}),G.o.x+(tx+.5-G.fx)*G.size,0,G.o.y+(ty+.5-G.fy)*G.size,W.tiles);
   m.rotation.x=-Math.PI/2;G.cache.set(k,m);if(!W.streets){W.streets=true;document.getElementById('osm').hidden=false;syncWorld()}},undefined,()=>G.cache.delete(k))}}
function frame(ms){if(document.getElementById('map').hidden)return;const t=ms/1000,p=W.player,dt=Math.min(.1,t-W.last);W.last=t;
 let dx=S.x-W.px,dz=S.y-W.pz;const gap=Math.hypot(dx,dz),k=gap>80?1:Math.min(1,dt*Math.max(2.5,gap/6)/(gap||1)),step=gap*k,X=W.px+dx*k,Z=W.pz+dz*k;
 if(step>.05){p.rotation.y=Math.atan2(dx,dz);W.moved=t}const walking=t-W.moved<.3;W.px=X;W.pz=Z;
 p.position.set(X,walking?Math.abs(Math.sin(t*9))*.9:Math.sin(t*2)*.25,Z);p.legs.forEach((l,i)=>l.rotation.x=walking?Math.sin(t*9+i*Math.PI)*.6:0);
 W.reach.position.set(X,.3,Z);W.reach.scale.setScalar(1+Math.sin(t*3)*.03);W.flies.position.set(X,Math.sin(t)*2,Z);W.flies.rotation.y=t*.03;
 for(const[c,o]of W.chests){const close=dist(c)<=25;o.scale.setScalar(Math.min(1,o.scale.x+.05));o.gem.rotation.y=t*2;o.gem.position.y=9+Math.sin(t*3+c.x)*1.2;o.body.position.y=close?Math.abs(Math.sin(t*7))*1.5:0;o.ring.scale.setScalar(1+(t%1.5)/3);o.beam.material.opacity=.22+Math.sin(t*2+c.y)*.08}
 const d=95;W.cam.position.set(X+Math.sin(W.yaw)*d,72,Z+Math.cos(W.yaw)*d);W.cam.lookAt(X,4,Z);W.r.render(W.scene,W.cam)}
