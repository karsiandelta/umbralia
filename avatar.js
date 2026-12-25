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
// Cuerpo de proporciones adultas (unas siete cabezas). Sombreado suave, sin contornos de dibujo.
const soft=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c},o));
const tone=(c,k)=>new THREE.Color(c).multiplyScalar(k);
const lathe=(pts,seg=24,from=0,len=Math.PI*2)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg,from,len);
const orb=(r,w=20,h=16)=>new THREE.SphereGeometry(r,w,h);
const OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
// La foto se funde con el color de piel en el borde de la cara para que no parezca una careta.
function faceTexture(a){const f=a.face,c=document.createElement('canvas');c.width=c.height=384;const g=c.getContext('2d'),t=new THREE.CanvasTexture(c),img=new Image();
 g.fillStyle=a.skin;g.fillRect(0,0,384,384);
 img.onload=()=>{g.drawImage(img,0,0,384,384);const path=()=>{g.beginPath();OVAL.forEach((i,n)=>g[n?'lineTo':'moveTo'](f.uv[i*2]*384,(1-f.uv[i*2+1])*384));g.closePath()};
  g.save();g.strokeStyle=a.skin;g.lineJoin='round';for(const[w,al]of[[54,.16],[38,.22],[24,.34],[12,.55],[5,1]]){g.globalAlpha=al;g.lineWidth=w;path();g.stroke()}g.restore();t.needsUpdate=true};
 img.src=f.tex;return t}
function headGroup(a){const h=new THREE.Group(),f=a.face,sm=f?new THREE.MeshBasicMaterial({color:a.skin}):soft(a.skin,{emissive:tone(a.skin,.22)}),hm=soft(a.hair),dark=soft(tone(a.hair,.6));
 const skull=mesh(orb(1,28,22),sm,0,.12,f?-.55:-.15,h);skull.scale.set(1.34,1.6,f?.95:1.28);
 if(f){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(f.pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(f.uv,2));g.setIndex(f.tri);
  mesh(g,new THREE.MeshBasicMaterial({map:faceTexture(a),side:THREE.DoubleSide}),0,0,0,h);
  // lados de la cabeza: une el contorno de la cara con la nuca
  const v=[],q=[],n=OVAL.length;OVAL.forEach(i=>v.push(f.pos[i*3],f.pos[i*3+1],f.pos[i*3+2]-.01));OVAL.forEach(i=>v.push(f.pos[i*3]*1.01,f.pos[i*3+1]*1.01,-.75));
  for(let i=0;i<n;i++){const j=(i+1)%n;q.push(i,j,n+i,j,n+j,n+i)}const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(v,3));e.setIndex(q);mesh(e,new THREE.MeshBasicMaterial({color:a.skin,side:THREE.DoubleSide}),0,0,0,h)}
 else{const jaw=mesh(orb(1),sm,0,-.72,.18,h);jaw.scale.set(.92,.82,.94);
  const lip=soft(tone(a.skin,.72).lerp(new THREE.Color('#8a3b3b'),.35)),white=soft('#e9e2da'),iris=soft('#3a2a20'),brow=soft(tone(a.hair,.7));
  [-1,1].forEach(s=>{const e=mesh(orb(.17,12,10),white,s*.45,.12,1.04,h);e.scale.set(1.25,.62,.6);mesh(orb(.09,10,8),iris,s*.45,.12,1.15,h);
   const lid=mesh(box(.46,.06,.12),brow,s*.45,.25,1.14,h);lid.rotation.z=-s*.04;const b=mesh(box(.56,.12,.14),brow,s*.47,.48,1.14,h);b.rotation.z=-s*.08;
   const ear=mesh(orb(.3,10,8),sm,s*1.3,-.05,-.15,h);ear.scale.set(.45,1,.75)});
  const nose=mesh(new THREE.CylinderGeometry(.07,.2,.72,10),sm,0,-.2,1.14,h);nose.rotation.x=-.28;const tip=mesh(orb(.17,10,8),sm,0,-.52,1.2,h);tip.scale.set(1.25,.85,.9);
  const m1=mesh(orb(.3,14,8),lip,0,-.9,1.03,h);m1.scale.set(1.15,.24,.5)}
 if(a.style!=='rapado'){const cap=mesh(new THREE.SphereGeometry(1,32,18,0,Math.PI*2,0,Math.PI*.5),hm,0,.6,-.42,h);cap.scale.set(1.45,1.34,f?1.3:1.5);cap.rotation.x=-.3;
  const back=mesh(orb(1,24,18),hm,0,.22,f?-.95:-.6,h);back.scale.set(1.42,1.48,f?.8:1.02);
  [-1,1].forEach(s=>{const sd=mesh(orb(.5,12,10),hm,s*1.22,.42,f?-.35:-.15,h);sd.scale.set(.42,1.35,1.05)});
  const fr=mesh(orb(1,20,12),dark,-.25,1.46,f?.12:.3,h);fr.scale.set(1.05,.3,.7);fr.rotation.z=.12}
 else{const st=mesh(new THREE.SphereGeometry(1,28,16,0,Math.PI*2,0,Math.PI*.48),soft(tone(a.hair,.9),{transparent:true,opacity:.55}),0,.14,f?-.55:-.16,h);st.scale.set(1.36,1.63,f?.98:1.31);st.rotation.x=-.35}
 if(a.style==='largo'){const drape=mesh(lathe([[1.15,-3.3],[1.62,-2.2],[1.55,-.6],[1.46,.5],[1.1,1.3]],22,Math.PI*.5,Math.PI),soft(a.hair,{side:THREE.DoubleSide}),0,0,-.5,h);drape.scale.z=.85;
  [-1,1].forEach(s=>{const l=mesh(new THREE.CylinderGeometry(.34,.14,3,10),hm,s*1.34,-1.25,-.35,h);l.rotation.z=s*.1})}
 if(a.style==='moño'){mesh(orb(.7,18,14),hm,0,1.35,-1.55,h);const ring=mesh(new THREE.TorusGeometry(.45,.1,8,18),dark,0,1.15,-1.35,h);ring.rotation.x=.75}
 if(a.glasses){const gm=soft('#20202a');[-.55,.55].forEach(x=>mesh(new THREE.TorusGeometry(.4,.045,8,28),gm,x,.18,1.33,h));mesh(box(.34,.06,.06),gm,0,.26,1.35,h);
  [-1,1].forEach(s=>mesh(box(.06,.06,1.5),gm,s*1.12,.2,.6,h).rotation.y=s*.22)}
 if(a.hat){const hc=soft(tone(a.robe,.52),{side:THREE.DoubleSide}),lc=soft('#3a2718'),gc=soft('#c9a45c'),hg=new THREE.Group();
  mesh(lathe([[1.42,1.45],[1.9,1.36],[2.55,1.1],[2.62,1.16],[2.0,1.52],[1.42,1.66]],36),hc,0,0,0,hg);
  mesh(lathe([[1.5,1.55],[1.36,2.3],[1.0,3.15],[.62,3.8],[.36,4.25],[.06,4.55]],28),hc,0,0,0,hg);
  mesh(new THREE.CylinderGeometry(1.42,1.52,.42,32,1,true),lc,0,1.86,0,hg);mesh(new THREE.OctahedronGeometry(.22),gc,0,1.86,1.5,hg);
  hg.position.set(0,.02,-.35);hg.rotation.x=-.12;h.add(hg)}
 return h}
function wizard(a){const g=new THREE.Group(),robe=soft(a.robe,{side:THREE.DoubleSide}),cloth=soft(tone(a.robe,.42),{side:THREE.DoubleSide}),gold=soft('#c9a45c'),
 pants=soft('#24222b'),tunic=soft('#34303a'),leather=soft('#4a2f1e'),metal=soft('#3b3a42'),skin=a.face?new THREE.MeshBasicMaterial({color:a.skin}):soft(a.skin,{emissive:tone(a.skin,.22)});
 const tube=(r1,r2,h,mm,x,y,z,parent)=>mesh(new THREE.CylinderGeometry(r1,r2,h,16),mm,x,y,z,parent);
 // piernas: cada una es un grupo que gira desde la cadera
 g.legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*.52,5.9,0);g.add(l);
  tube(.5,.36,2.9,pants,0,-1.4,0,l);mesh(orb(.36,14,10),pants,0,-2.85,0,l);tube(.36,.28,2.4,pants,0,-4,0,l);
  tube(.43,.36,1.9,leather,0,-4.6,0,l);tube(.5,.47,.34,leather,0,-3.65,0,l);const foot=mesh(orb(.5,16,12),leather,0,-5.55,.3,l);foot.scale.set(.86,.6,1.6);return l});
 // tronco
 const torso=mesh(lathe([[.01,5.5],[.86,5.7],[.9,6.3],[.74,7.0],[.9,7.9],[1.12,8.7],[1.14,9.2],[.8,9.7],[.36,9.95],[.01,10]],28),tunic,0,0,0,g);torso.scale.z=.66;
 const coat=mesh(lathe([[1.62,2.5],[1.36,3.9],[1.08,5.4],[.97,6.3],[.84,7.0],[.99,7.9],[1.22,8.75],[1.27,9.25],[.9,9.78],[.5,10.02]],36,.42,Math.PI*2-.84),robe,0,0,0,g);coat.scale.z=.74;
 // ribetes del abrigo
 [-1,1].forEach(s=>{const c=new THREE.CatmullRomCurve3([[1.62,2.5],[1.36,3.9],[1.08,5.4],[.97,6.3],[.84,7.0],[.99,7.9],[1.22,8.75],[1.27,9.25],[.9,9.78]].map(([r,y])=>new THREE.Vector3(s*r*Math.sin(.42),y,r*Math.cos(.42)*.74)));
  mesh(new THREE.TubeGeometry(c,40,.055,6),gold,0,0,0,g)});
 const hem=mesh(new THREE.TorusGeometry(1.62,.06,6,48,Math.PI*2-.84),gold,0,2.5,0,g);hem.rotation.set(Math.PI/2,0,Math.PI/2+.42);hem.scale.y=.74;
 const belt=tube(1.02,1.04,.36,leather,0,6.35,0,g);belt.scale.z=.72;mesh(box(.42,.42,.14),gold,0,6.35,.76,g);mesh(box(.2,.2,.16),leather,0,6.35,.78,g);
 const pouch=mesh(orb(.34,14,10),leather,.72,5.95,.55,g);pouch.scale.set(1,1.15,.7);
 const strap=mesh(box(.16,3.5,.08),leather,0,7.95,.79,g);strap.rotation.z=.56;
 // cuello y capa
 const collar=mesh(lathe([[.56,9.7],[.72,10.05],[.86,10.5]],24,.55,Math.PI*2-1.1),cloth,0,0,0,g);collar.scale.z=.85;
 const cape=mesh(lathe([[2.05,2.2],[1.75,4.2],[1.42,6.5],[1.52,8.4],[1.42,9.35],[.8,9.95]],30,Math.PI-1.25,2.5),cloth,0,0,-.08,g);cape.scale.z=.8;
 [-1,1].forEach(s=>mesh(orb(.16,10,8),gold,s*.62,9.62,.66,g));
 tube(.33,.38,.75,skin,0,10.2,0,g);
 // brazos
 g.arms=[-1,1].map(s=>{const arm=new THREE.Group();arm.position.set(s*1.34,9.15,0);g.add(arm);mesh(orb(.44,16,12),robe,-s*.06,0,0,arm);
  const up=tube(.4,.32,2.1,robe,s*.2,-1,0,arm);up.rotation.z=s*.2;const elbow=new THREE.Group();elbow.position.set(s*.4,-2,0);arm.add(elbow);mesh(orb(.33,14,10),robe,0,0,0,elbow);
  const hold=s>0?-1.05:-.12;elbow.rotation.x=hold;tube(.31,.42,1.85,robe,0,-.92,0,elbow);tube(.44,.45,.2,gold,0,-1.82,0,elbow);
  const hand=mesh(orb(.3,14,10),skin,0,-2.22,0,elbow);hand.scale.set(.75,1.15,.9);mesh(orb(.12,8,8),skin,-s*.2,-2.1,.16,elbow);return arm});
 const h=headGroup(a);h.scale.setScalar(a.face?.66:.62);h.position.y=11.25;g.add(h);
 // báculo con farol
 const st=new THREE.Group();st.position.set(2.02,0,1.55);g.add(st);tube(.11,.15,11.2,soft('#5a3e28'),0,5.6,0,st);
 [1.0,6.6,7.5].forEach(y=>tube(.17,.17,.16,gold,0,y,0,st));tube(.42,.12,.3,metal,0,11.3,0,st);
 [0,1,2,3].forEach(i=>{const an=i*Math.PI/2+.785;tube(.035,.035,1.15,metal,Math.cos(an)*.36,11.98,Math.sin(an)*.36,st)});
 tube(.06,.56,.45,metal,0,12.75,0,st);mesh(orb(.1,8,8),gold,0,13.05,0,st);
 mesh(new THREE.OctahedronGeometry(.34),new THREE.MeshBasicMaterial({color:'#ffe6a8'}),0,11.95,0,st).scale.y=1.4;
 mesh(orb(.85,16,12),new THREE.MeshBasicMaterial({color:'#ffc35a',transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending}),0,11.95,0,st);
 return g}
