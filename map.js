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
 const DAY={0:[146,207,152],1:[242,234,208],2:[248,218,150],3:[168,188,160],4:[92,186,232],5:[112,194,118],6:[78,168,104],7:[124,204,132],8:[208,228,186],9:[120,172,140]};
 // Tejados suaves: cada manzana coge uno de estos tonos
 const ROOFS=[[226,200,176],[206,196,224],[190,210,206],[232,214,184]];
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
 const canvas=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
 function paint(img){const m=classify(img),ground=canvas(),roof=canvas(),side=canvas(),g=ground.getContext('2d'),rg=roof.getContext('2d'),sg=side.getContext('2d');
  // cada edificio (mancha suelta) coge un tono de tejado
  const tone=new Uint8Array(N*N),st=[];for(let s=0;s<N*N;s++){if(m[s]!==3||tone[s])continue;const t=1+((s*7)^(s>>8))%ROOFS.length;tone[s]=t;st.push(s);
   while(st.length){const i=st.pop(),x=i%N;for(const j of[x>0?i-1:-1,x<N-1?i+1:-1,i-N,i+N])if(j>=0&&j<N*N&&m[j]===3&&!tone[j]){tone[j]=t;st.push(j)}}}
  const G=g.createImageData(N,N),R=rg.createImageData(N,N),S=sg.createImageData(N,N);let buildings=0;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,o=i*4;let k=m[i],c=DAY[k==3?0:k];
   const n=((x*7+y*13)^(x*y))%11-5;// grano suave
   // borde de calles, agua y parques
   const diff=x>1&&y>1&&x<N-2&&y<N-2?[i-2,i+2,i-2*N,i+2*N].find(j=>m[j]!==k):undefined;
   if((k===1||k===2)&&diff!==undefined&&m[diff]!==1&&m[diff]!==2)c=DAY[9];
   else if(k===4&&diff!==undefined&&m[diff]!==4)c=[190,240,255];
   const flat=k===1||k===2;G.data[o]=c[0]+(flat?0:n);G.data[o+1]=c[1]+(flat?0:n);G.data[o+2]=c[2]+(flat?0:n);G.data[o+3]=255;
   if(k===3){buildings++;const border=x<1||y<1||x>N-2||y>N-2||m[i-1]!==3||m[i+1]!==3||m[i-N]!==3||m[i+N]!==3;
    const base=ROOFS[tone[i]-1],rc=border?base.map(v=>Math.min(255,v+22)):base;R.data.set([rc[0]+n,rc[1]+n,rc[2]+n,255],o);S.data.set([255,255,255,255],o)}}
  g.putImageData(G,0,0);rg.putImageData(R,0,0);sg.putImageData(S,0,0);
  // puntos donde plantar árboles (en zonas verdes)
  const trees=[];for(let y=10;y<N-10;y+=21)for(let x=10;x<N-10;x+=21){const h=Math.abs(Math.sin(x*12.9+y*78.2)*43758.5)%1,X=x+(h*13|0)-6,Y=y+((h*977)%13|0)-6,k=m[Y*N+X];
   if((k===6&&h<.9)||(k===5&&h<.55)||(k===7&&h<.3))if(m[Y*N+X-5]===k&&m[Y*N+X+5]===k)trees.push([X/N,Y/N,h])}
  return{ground,roof,side,trees,buildings}}
 return{paint}})();
