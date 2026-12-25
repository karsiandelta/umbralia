// Mapa propio: repinta cada tesela de OpenStreetMap con los colores de Umbralia y saca de ella edificios y parques.
// No pide nada más a la red: todo se calcula en el móvil con la imagen que ya se ha descargado.
const MapStyle=(()=>{
 // Colores del mapa estándar de OSM → tipo de terreno
 const K={LAND:0,ROAD:1,MAIN:2,BUILD:3,WATER:4,PARK:5,WOOD:6,PARK2:7,PATH:8,EDGE:9};
 const REF=[[242,239,233,0],[224,223,223,0],[238,238,238,0],[235,219,232,0],[242,218,217,0],[255,255,229,0],[245,220,186,0],[199,199,180,0],[238,240,213,0],
  [255,255,255,1],[247,250,191,2],[252,214,164,2],[249,178,156,2],[232,146,162,2],[221,221,232,1],[237,237,237,1],
  [217,208,201,3],[196,182,171,3],[190,173,173,3],
  [170,211,223,4],
  [200,250,204,7],[205,235,176,5],[174,223,163,5],[170,224,203,5],[222,252,226,7],
  [173,209,158,6],
  [250,128,114,8],[0,146,70,8],
  [187,187,187,255],[153,153,153,255],[170,170,170,255]];
 // Colores realistas y apagados de cada terreno (suelo, calle, avenida, solar, agua, parque, bosque, césped, senda, bordillo)
 const COL={0:[132,124,108],1:[78,78,82],2:[92,86,80],3:[92,84,74],4:[48,88,110],5:[88,112,64],6:[58,84,48],7:[102,120,74],8:[152,134,104],9:[172,164,148]};
 const GRAIN={0:9,1:7,2:7,3:6,4:4,5:16,6:18,7:14,8:13,9:6};
 const lut=new Map();
 function kind(r,g,b){const key=(r>>2)<<12|(g>>2)<<6|b>>2;let v=lut.get(key);if(v!==undefined)return v;
  let best=90;v=255;for(const q of REF){const d=(r-q[0])**2+(g-q[1])**2+(b-q[2])**2;if(d<best){best=d;v=q[3]}}lut.set(key,v);return v}
 const N=256,cnt=new Uint16Array(10);
 function classify(img){const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,N,N);
  const d=g.getImageData(0,0,N,N).data,m=new Uint8Array(N*N);for(let i=0;i<N*N;i++)m[i]=kind(d[i*4],d[i*4+1],d[i*4+2]);
  // Las manchas sueltas pequeñas son restos de letras e iconos, no calles ni casas
  const seen=new Uint8Array(N*N),st=[];for(let s=0;s<N*N;s++){const k=m[s];if(seen[s]||(k!==1&&k!==3))continue;const comp=[];let edge=false;st.push(s);seen[s]=1;
   while(st.length){const i=st.pop(),x=i%N,y=i>>8;comp.push(i);if(x===0||y===0||x===N-1||y===N-1)edge=true;
    for(const j of[x>0?i-1:-1,x<N-1?i+1:-1,i-N,i+N])if(j>=0&&j<N*N&&!seen[j]&&m[j]===k){seen[j]=1;st.push(j)}}
   if(comp.length<90&&!edge)for(const i of comp)m[i]=255}
  // En plazas y calles anchas, los rótulos dejan "islas" verdes: se rellenan si están rodeadas de calle
  const isl=new Uint8Array(N*N),soft=v=>v===0||v===255;for(let s=0;s<N*N;s++){if(isl[s]||!soft(m[s]))continue;const comp=[];let road=0,other=0,edge=false;st.push(s);isl[s]=1;
   while(st.length){const i=st.pop(),x=i%N,y=i>>8;comp.push(i);if(x===0||y===0||x===N-1||y===N-1)edge=true;
    for(const j of[x>0?i-1:-1,x<N-1?i+1:-1,i-N,i+N]){if(j<0||j>=N*N)continue;if(soft(m[j])){if(!isl[j]){isl[j]=1;st.push(j)}}else if(m[j]===1||m[j]===2)road++;else other++}}
   if(comp.length<1400&&!edge&&road>other*4)for(const i of comp)m[i]=1}
  // Letras, iconos y lo que no se reconoce se rellenan con lo que lo rodea
  for(let pass=0;pass<9;pass++){const src=m.slice();let left=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(src[i]!==255)continue;cnt.fill(0);let top=-1,n=0;
     for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=N||Y>=N)continue;const v=src[Y*N+X];if(v!==255&&++cnt[v]>n){n=cnt[v];top=v}}
     if(top>=0)m[i]=top;else left++}if(!left)break}
  for(let i=0;i<N*N;i++)if(m[i]===255)m[i]=0;
  // Tapa los huecos que dejan números e iconos dentro de los edificios
  for(let pass=0;pass<3;pass++){const src=m.slice();for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=y*N+x;if(src[i]!==0&&src[i]!==9)continue;let n=0;for(const j of[i-1,i+1,i-N,i+N,i-N-1,i-N+1,i+N-1,i+N+1,i-2,i+2,i-2*N,i+2*N])if(src[j]===3)n++;if(n>=6){m[i]=3;continue}n=0;for(const j of[i-1,i+1,i-N,i+N,i-N-1,i-N+1,i+N-1,i+N+1,i-2,i+2,i-2*N,i+2*N])if(src[j]===1||src[j]===2)n++;if(n>=7)m[i]=1}}
  return m}
 // Ruido suave y repetible para dar textura al suelo
 const rnd=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const noise=(x,y)=>{const X=x|0,Y=y|0,fx=x-X,fy=y-Y,a=rnd(X,Y),b=rnd(X+1,Y),c=rnd(X,Y+1),d=rnd(X+1,Y+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy};
 // Suelo a doble resolución: cada píxel elige el terreno con más peso entre sus vecinos, así los bordes salen limpios.
 function paintGround(m){const M=N*2,c=document.createElement('canvas');c.width=c.height=M;const g=c.getContext('2d'),img=g.createImageData(M,M),d=img.data,cls=new Uint8Array(M*M),w=new Float32Array(10);
  for(let y=0;y<M;y++){const v=Math.max(0,Math.min(N-1.001,(y+.5)/2-.5)),Y=v|0,fy=v-Y;for(let x=0;x<M;x++){const u=Math.max(0,Math.min(N-1.001,(x+.5)/2-.5)),X=u|0,fx=u-X,i=Y*N+X,a=m[i],b=m[i+1],e=m[i+N],f=m[i+N+1];
     let k=a;if(a!==b||a!==e||a!==f){w[a]=w[b]=w[e]=w[f]=0;w[a]+=(1-fx)*(1-fy);w[b]+=fx*(1-fy);w[e]+=(1-fx)*fy;w[f]+=fx*fy;for(const q of[b,e,f])if(w[q]>w[k])k=q}cls[y*M+x]=k}}
  const road=k=>k===1||k===2;
  for(let y=0;y<M;y++)for(let x=0;x<M;x++){const i=y*M+x,o=i*4,k=cls[i];let t=k;
   const near=r=>[x>=r?cls[i-r]:k,x<M-r?cls[i+r]:k,y>=r?cls[i-r*M]:k,y<M-r?cls[i+r*M]:k];
   if(road(k)&&near(4).some(q=>!road(q)))t=9;
   let col=COL[t],n=(rnd(x,y)-.5)*GRAIN[t]+(noise(x/23,y/23)-.5)*GRAIN[t]*2.2;
   if(t===4){n+=noise(x/30,y/5)*16-8;if(near(5).some(q=>q!==4))n+=24}
   if(t===0){if(x%14===0||y%14===0)n-=7}
   if(t===9&&(x+y)%9===0)n-=12;
   d[o]=col[0]+n;d[o+1]=col[1]+n;d[o+2]=col[2]+n;d[o+3]=255}
  g.putImageData(img,0,0);return c}
 // Contorno de los edificios: se recorre la mancha a media resolución y se endereza en paredes rectas.
 const H=128;
 const SEG={1:[['L','B']],2:[['B','R']],3:[['L','R']],4:[['R','T']],5:[['L','T'],['R','B']],6:[['B','T']],7:[['L','T']],8:[['T','L']],9:[['T','B']],10:[['T','R'],['B','L']],11:[['T','R']],12:[['R','L']],13:[['R','B']],14:[['B','L']]};
 function outlines(m){const at=(x,y)=>x<0||y<0||x>=H||y>=H?0:((m[y*2*N+x*2]===3)+(m[y*2*N+x*2+1]===3)+(m[(y*2+1)*N+x*2]===3)+(m[(y*2+1)*N+x*2+1]===3))>=2?1:0;
  const next=new Map(),key=p=>p[0]+','+p[1];
  for(let y=-1;y<H;y++)for(let x=-1;x<H;x++){const s=SEG[at(x,y)*8+at(x+1,y)*4+at(x+1,y+1)*2+at(x,y+1)];if(!s)continue;const P={T:[x+.5,y],R:[x+1,y+.5],B:[x+.5,y+1],L:[x,y+.5]};for(const[a,b]of s)next.set(key(P[a]),[P[a],P[b]])}
  const rings=[];for(const[start]of next){let k=start;const r=[];while(next.has(k)){const[a,b]=next.get(k);next.delete(k);r.push(a);k=key(b)}if(r.length>5)rings.push(r)}return rings}
 function simplify(r,tol){const far=(a,b,from,to)=>{let best=0,at=-1;const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;for(let i=from+1;i<to;i++){const p=r[i%r.length],d=Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/l;if(d>best){best=d;at=i}}return best>tol?at:-1};
  let h=0,bd=0;r.forEach((p,i)=>{const d=Math.hypot(p[0]-r[0][0],p[1]-r[0][1]);if(d>bd){bd=d;h=i}});
  const cut=(a,b)=>{const i=far(r[a%r.length],r[b%r.length],a,b);return i<0?[r[a%r.length]]:cut(a,i).concat(cut(i,b))};return cut(0,h).concat(cut(h,r.length))}
 const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
 const inside=(p,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
 function blocks(m){const outer=[],holes=[];for(const raw of outlines(m)){const r=simplify(raw,1.1);if(r.length<3)continue;const a=area(r);if(a>9)outer.push({r,a,holes:[],seed:rnd(r[0][0],r[0][1])});else if(a<-9)holes.push(r)}
  for(const h of holes){let best=null;for(const o of outer)if(inside(h[0],o.r)&&(!best||o.a<best.a))best=o;if(best)best.holes.push(h)}
  const uv=r=>r.map(p=>[(p[0]*2+1)/N,(p[1]*2+1)/N]);return outer.map(o=>({ring:uv(o.r),holes:o.holes.map(uv),seed:o.seed}))}
 function paint(img){const m=classify(img);
  // puntos donde plantar árboles (en zonas verdes)
  const trees=[];for(let y=8;y<N-8;y+=15)for(let x=8;x<N-8;x+=15){const h=Math.abs(Math.sin(x*12.9+y*78.2)*43758.5)%1,X=x+(h*11|0)-5,Y=y+((h*977)%11|0)-5,k=m[Y*N+X];
   if((k===6&&h<.9)||(k===5&&h<.55)||(k===7&&h<.3))if(m[Y*N+X-4]===k&&m[Y*N+X+4]===k)trees.push([X/N,Y/N,h])}
  // farolas junto al borde de las calles
  const lamps=[],road=k=>k===1||k===2;for(let y=6;y<N-6;y+=13)for(let x=6;x<N-6;x+=13){const i=y*N+x;if(!road(m[i])&&(road(m[i+4])||road(m[i-4])||road(m[i+4*N])||road(m[i-4*N])))lamps.push([x/N,y/N])}
  return{ground:paintGround(m),blocks:blocks(m),trees,lamps}}
 return{paint}})();
