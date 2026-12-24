// Avatar: la cara se detecta en el propio móvil (MediaPipe). La foto no se envía a ningún sitio.
const AV_DEF={hair:'#3a2a20',style:'corto',skin:'#e8b996',robe:'#7c5cff',hat:true,glasses:false,face:null};
let landmarker=null;
async function loadFace(){if(landmarker)return landmarker;const V=await import('./vision/vision_bundle.mjs');
 const files=await V.FilesetResolver.forVisionTasks('./vision');
 const lm=await V.FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'./vision/face_landmarker.task'},runningMode:'IMAGE',numFaces:1});
 const t=V.FaceLandmarker.FACE_LANDMARKS_TESSELATION,tri=[];for(let i=0;i<t.length;i+=3)tri.push(t[i].start,t[i+1].start,t[i+2].start);
 // ojos y boca: la malla deja huecos, se rellenan
 for(const ring of[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466],[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191]])
  for(let i=1;i<ring.length-1;i++)tri.push(ring[0],ring[i],ring[i+1]);
 return landmarker={lm,tri}}
async function faceFromFile(file){const bmp=await createImageBitmap(file),k=Math.min(1,1280/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');
 c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(bmp,0,0,c.width,c.height);
 const{lm,tri}=await loadFace(),res=lm.detect(c).faceLandmarks[0];if(!res)throw new Error('sin cara');
 const P=res.slice(0,468).map(p=>[p.x*c.width,p.y*c.height,p.z*c.width]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),side=Math.max(x1-x0,y1-y0)*1.06,ox=(x0+x1-side)/2,oy=(y0+y1-side)/2;
 const t=document.createElement('canvas');t.width=t.height=384;t.getContext('2d').drawImage(c,ox,oy,side,side,0,0,384,384);
 const sample=(x,y)=>{const d=g.getImageData(Math.max(0,Math.min(c.width-5,x-2)),Math.max(0,Math.min(c.height-5,y-2)),5,5).data;let s=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)s[j]+=d[i+j]/25;return s},
  hex=s=>'#'+s.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),avg=a=>a[0].map((_,j)=>a.reduce((s,v)=>s+v[j],0)/a.length);
 const skin=avg([10,50,280].map(i=>sample(P[i][0],P[i][1]+(i===10?(y1-y0)*.05:0)))),hair=sample(P[10][0],P[10][1]-(y1-y0)*.14);
 const w=Math.hypot(P[454][0]-P[234][0],P[454][1]-P[234][1]),s=2.6/w,cx=(P[234][0]+P[454][0])/2,cy=(P[10][1]+P[152][1])/2,cz=(P[234][2]+P[454][2])/2,r=v=>Math.round(v*1000)/1000;
 return{skin:hex(skin),hair:hex(hair),face:{tex:t.toDataURL('image/jpeg',.85),tri,pos:P.flatMap(p=>[r((p[0]-cx)*s),r((cy-p[1])*s),r((cz-p[2])*s)]),uv:P.flatMap(p=>[r((p[0]-ox)/side),r(1-(p[1]-oy)/side)])}}}
function headGroup(a){const h=new THREE.Group(),sm=new THREE.MeshBasicMaterial({color:a.skin}),hm=mat(a.hair),f=a.face;
 const skull=mesh(new THREE.SphereGeometry(1,20,16),f?sm:mat(a.skin),0,0,f?-.55:-.15,h);skull.scale.set(1.38,1.65,f?.95:1.3);
 if(f){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(f.pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(f.uv,2));g.setIndex(f.tri);
  mesh(g,new THREE.MeshBasicMaterial({map:new THREE.TextureLoader().load(f.tex),side:THREE.DoubleSide}),0,0,0,h);
  // lados de la cabeza: une el contorno de la cara con la nuca para que no parezca una careta
  const oval=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],v=[],q=[],n=oval.length;
  oval.forEach(i=>v.push(f.pos[i*3],f.pos[i*3+1],f.pos[i*3+2]-.01));oval.forEach(i=>v.push(f.pos[i*3]*1.02,f.pos[i*3+1]*1.02,-.75));
  for(let i=0;i<n;i++){const j=(i+1)%n;q.push(i,j,n+i,j,n+j,n+i)}const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(v,3));e.setIndex(q);mesh(e,new THREE.MeshBasicMaterial({color:a.skin,side:THREE.DoubleSide}),0,0,0,h)}
 else[-.45,.45].forEach(x=>mesh(ball(.2,1),new THREE.MeshBasicMaterial({color:'#1b1b2b'}),x,.15,1.12,h));
 if(a.style!=='rapado'){const cap=mesh(new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI*.5),hm,0,.55,-.5,h);cap.scale.set(1.55,1.4,1.35);cap.rotation.x=-.25;
  const back=mesh(new THREE.SphereGeometry(1,16,12),hm,0,.1,-.9,h);back.scale.set(1.45,1.5,.85)}
 if(a.style==='largo'){[-1.35,1.35].forEach(x=>mesh(cyl(.35,.55,3.2),hm,x,-1,-.45,h));mesh(box(2.5,3,.6),hm,0,-1.2,-1.35,h)}
 if(a.style==='moño')mesh(ball(.75,1),hm,0,2,-1,h);
 if(a.glasses){const gm=new THREE.MeshBasicMaterial({color:'#1b1b2b'});[-.55,.55].forEach(x=>mesh(new THREE.TorusGeometry(.38,.06,6,20),gm,x,.22,1.3,h));mesh(box(.35,.07,.07),gm,0,.27,1.32,h)}
 if(a.hat){const hc=new THREE.MeshLambertMaterial({color:a.robe}),gc=new THREE.MeshLambertMaterial({color:'#ffd34d'});
  mesh(cyl(2.25,2.35,.22,24),hc,0,1.55,-.35,h);mesh(cyl(1.3,1.48,.45,20),gc,0,1.88,-.37,h);mesh(cyl(.6,1.32,1.7,20),hc,0,2.9,-.42,h);
  const tip=mesh(cone(.62,1.5,16),hc,.25,4.3,-.5,h);tip.rotation.z=-.4;mesh(new THREE.OctahedronGeometry(.36),new THREE.MeshBasicMaterial({color:'#fff2a0'}),0,1.95,1.12,h)}
 return h}
// Contorno oscuro (una copia algo mayor vista por dentro): hace que el personaje destaque en el mapa.
const outlineMat=new THREE.MeshBasicMaterial({color:'#1b1038',side:THREE.BackSide});
function outline(o,k=1.09){const m=new THREE.Mesh(o.geometry,outlineMat);m.scale.setScalar(k);o.add(m);return o}
function wizard(a){const g=new THREE.Group(),soft=c=>new THREE.MeshLambertMaterial({color:c}),robe=soft(a.robe),gold=soft('#ffd34d'),
 dark=soft(new THREE.Color(a.robe).multiplyScalar(.55)),leather=soft('#6a4028');
 const m=(geo,mm,x,y,z,parent=g)=>outline(mesh(geo,mm,x,y,z,parent));
 g.legs=[-.65,.65].map(x=>{const l=m(box(.75,1.7,.85),soft('#33285e'),x,1.2,0);mesh(box(.95,.65,1.4),leather,0,-.85,.22,l);return l});
 m(cyl(1.05,2.15,3.5,18),robe,0,3.75,0);mesh(cyl(2.17,2.26,.45,18),gold,0,2.1,0,g);mesh(box(.3,3.1,.12),gold,0,3.7,1.62,g).rotation.x=-.3;
 mesh(cyl(1.6,1.72,.45,18),leather,0,3.25,0,g);mesh(box(.6,.55,.2),gold,0,3.25,1.72,g);
 const cape=m(cyl(1.25,2.55,4.1,18),dark,0,3.55,-.55);cape.scale.z=.45;mesh(cyl(1.15,1.35,.5,18),gold,0,5.4,-.05,g);
 [-1,1].forEach(s=>{const arm=m(cyl(.36,.62,2.5,10),robe,s*1.55,4.3,0);arm.rotation.z=s*.55;m(ball(.45,1),soft(a.skin),s*2.25,3.15,0)});
 const h=headGroup(a);h.scale.setScalar(a.face?1.3:1.15);h.position.y=7.7;g.add(h);
 m(cyl(.17,.2,7.2,8),soft('#8a6240'),2.45,3.9,.15);mesh(new THREE.TorusGeometry(.75,.16,8,20),gold,2.45,7.9,.15,g);
 mesh(new THREE.OctahedronGeometry(.55),new THREE.MeshBasicMaterial({color:'#a8fff4'}),2.45,7.9,.15,g);
 mesh(ball(1.15,1),new THREE.MeshBasicMaterial({color:'#5ee6ff',transparent:true,opacity:.28,depthWrite:false}),2.45,7.9,.15,g);
 return g}
