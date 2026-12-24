// La carta: marco según la rareza, ventana con escenario propio, ilustración y ficha.
const FRAME={
 c:{a:'#dfe7f2',b:'#7d8aa6',c:'#48536e',panel:'#222a44',txt:'#e8eefb',gem:'#c3d0e6'},
 r:{a:'#c8f0ff',b:'#3a9ae8',c:'#14539c',panel:'#0e2a52',txt:'#e2f4ff',gem:'#6fd8ff'},
 e:{a:'#f0d0ff',b:'#a04ee8',c:'#4c1886',panel:'#291050',txt:'#f6e8ff',gem:'#e07cff'},
 l:{a:'#fff6c0',b:'#f0a81c',c:'#8a4c04',panel:'#3c2206',txt:'#fff4d4',gem:'#ff6a5a'}};
const elemName=i=>({B:'leaf',F:'flame',M:'drop'})[ELEM[i]];
function wrapText(t,n){const lines=[''];for(const w of t.split(' ')){const l=lines.at(-1);if(l&&(l+' '+w).length>n)lines.push(w);else lines[lines.length-1]=l?l+' '+w:w}return lines}
function cardSVG(i,locked,shiny){const k=CARDS[i],rar=k[1],F=FRAME[rar],id='c'+(uid++),stars={c:1,r:2,e:3,l:4}[rar],foil=shiny&&!locked;
 const lines=locked?['Aún sin descubrir']:wrapText(k[2],31),name=locked?'???':k[0];
 const gem=(x,y,r)=>`<path d="M${x} ${y-r}L${x+r} ${y}L${x} ${y+r}L${x-r} ${y}Z" fill="${F.gem}" stroke="${F.c}" stroke-width="1.5"/><path d="M${x} ${y-r}L${x-r} ${y}H${x}Z" fill="#fff" opacity=".55"/>`;
 const star=(x,y,r)=>`<path d="M${[...Array(10)].map((_,n)=>{const a=n*Math.PI/5-Math.PI/2,q=n%2?r*.45:r;return(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}).join('L')}Z" fill="#ffd34d" stroke="#6a3a00" stroke-width="1"/>`;
 // adornos de las esquinas: cuanto más rara, más trabajados
 const corner=rar==='c'?`<circle cx="10" cy="10" r="3" fill="${F.a}" stroke="${F.c}"/>`
  :rar==='r'?gem(11,11,7)
  :rar==='e'?`<path d="M3 34Q3 3 34 3Q22 8 17 17Q8 22 3 34Z" fill="url(#${id}m)" stroke="${F.c}" stroke-width="1.2"/>${gem(12,12,6)}`
  :`<path d="M2 46Q6 30 3 18Q3 3 18 3Q30 6 46 2Q36 10 24 11Q14 13 12 22Q11 36 2 46Z" fill="url(#${id}m)" stroke="${F.c}" stroke-width="1.2"/><path d="M13 30q9-2 8-10q-1-5-6-4M30 13q-2 9-10 8" fill="none" stroke="${F.a}" stroke-width="1.6"/>${gem(13,13,6.5)}`;
 const corners=['','translate(200 0) scale(-1 1)','translate(0 300) scale(1 -1)','translate(200 300) scale(-1 -1)'].map(t=>`<g${t?` transform="${t}"`:''}>${corner}</g>`).join('');
 const crest=rar==='l'?`<path d="M74 7L80 1L88 7L100 0L112 7L120 1L126 7Z" fill="url(#${id}m)" stroke="${F.c}"/>`:rar==='e'?gem(100,6,6):'';
 const art=locked
  ?`<rect x="12" y="36" width="176" height="176" fill="#181433"/><g transform="translate(12 36) scale(.88)">${sceneArt(i).replace(/^/,'<g opacity=".25">')}</g></g><g transform="translate(24 47) scale(.76)" style="filter:brightness(0);opacity:.7">${creatureArt(i)}</g>`
  :`<g transform="translate(12 36) scale(.88)">${sceneArt(i)}</g><ellipse cx="100" cy="197" rx="52" ry="7" fill="#0a0420" opacity=".35"/><g class="hero"><g transform="translate(22 45) scale(.78)">${creatureArt(i,shiny)}</g></g>`;
 const holo=foil?`<g clip-path="url(#${id}c)"><rect class="holo" x="-220" y="30" width="220" height="190" fill="url(#${id}s)"/></g>`+[[30,60,7],[170,78,5],[154,190,8],[40,170,5],[100,48,4]].map(([x,y,r],n)=>`<path class="spark" style="animation-delay:${n*.45}s" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="#fff"/>`).join(''):'';
 return`<svg xmlns="http://www.w3.org/2000/svg" class="tcg ${rar}${foil?' shiny':''}" viewBox="0 0 200 300" role="img" aria-label="${locked?'Carta sin descubrir':k[0]}">
<defs><linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${F.a}"/><stop offset=".3" stop-color="${F.b}"/><stop offset=".5" stop-color="${F.a}"/><stop offset=".72" stop-color="${F.c}"/><stop offset="1" stop-color="${F.b}"/></linearGradient>
<linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${F.panel}"/><stop offset="1" stop-color="${mix(F.panel,'#000000',.45)}"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#ff7ad8" stop-opacity=".34"/><stop offset=".48" stop-color="#ffe66d" stop-opacity=".34"/><stop offset=".64" stop-color="#6affd0" stop-opacity=".36"/><stop offset=".8" stop-color="#7aa8ff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="${id}c"><rect x="12" y="36" width="176" height="176" rx="6"/></clipPath></defs>
<rect x="1" y="1" width="198" height="298" rx="15" fill="${foil?`url(#${id}s)`:F.c}"/><rect x="1" y="1" width="198" height="298" rx="15" fill="url(#${id}m)" opacity="${foil?.55:1}"/>
<rect x="7" y="7" width="186" height="286" rx="10" fill="url(#${id}p)" stroke="${F.c}" stroke-width="1.5"/>
<g clip-path="url(#${id}c)">${art}</g>${holo}
<rect x="12" y="36" width="176" height="176" rx="6" fill="none" stroke="url(#${id}m)" stroke-width="3.5"/><rect x="14.5" y="38.5" width="171" height="171" rx="4" fill="none" stroke="#0a0420" stroke-opacity=".45"/>
<path d="M20 11H180L188 21L180 32H20L12 21Z" fill="${mix(F.panel,'#000000',.2)}" stroke="url(#${id}m)" stroke-width="1.8"/>
<text class="cname" x="${locked?100:109}" y="25.8" text-anchor="middle" font-size="${name.length>22?8.8:name.length>18?9.8:name.length>16?11:12.4}" fill="#fff">${name}</text>
${locked?'':`<svg x="17" y="12" width="18" height="18" viewBox="0 0 48 48">${ICON[elemName(i)].replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`}
${gem(20,212,5)}${gem(180,212,5)}<rect x="${100-stars*9-5}" y="205" width="${stars*18+10}" height="16" rx="8" fill="${F.panel}" stroke="url(#${id}m)" stroke-width="1.5"/>${[...Array(stars)].map((_,n)=>star(100+(n-(stars-1)/2)*17,213,6.6)).join('')}
<rect x="14" y="226" width="172" height="50" rx="7" fill="#fff" opacity=".07"/>
<text class="cdesc" x="100" y="${lines.length>2?239:lines.length>1?247:254}" text-anchor="middle" font-size="10.4" fill="${F.txt}">${lines.map((t,n)=>`<tspan x="100" dy="${n?13:0}">${t}</tspan>`).join('')}</text>
<text class="cfoot" x="100" y="287.500" text-anchor="middle" font-size="7.8" letter-spacing="1.5" fill="${F.a}">${R[rar][0].toUpperCase()}${foil?' BRILLANTE':''} · ${i+1}/${CARDS.length}</text>
${crest}${corners}</svg>`}
