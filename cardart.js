// La carta: ilustración a sangre (art/{i}.webp) sobre negro, con filete según la rareza.
const elemName=i=>({B:'leaf',F:'flame',M:'drop'})[ELEM[i]];
const artSrc=i=>`art/${i}.webp`,cutSrc=(i,shiny)=>`art/s${i}.webp${shiny?'#shiny':''}`;
const SHINY_FILTER='hue-rotate(38deg) saturate(1.3) brightness(1.06)';
const ELEM_MARK={B:'<path d="M12 3C5.500 7 4.500 14 12 21C19.500 14 18.500 7 12 3ZM12 8V21M12 13L8.500 10.500M12 16L15.500 13.500"/>',
 F:'<path d="M12 3C13 8 19 10 18 15.500C17.300 19.200 14.800 21 12 21S6 19 6 15C6 11.500 9 10.500 9 7.500C11 8.500 11.500 10 11.500 12C13.500 10.500 13.500 6.500 12 3Z"/>',
 M:'<path d="M12 3C9 8.500 5.500 11.500 5.500 15A6.500 6 0 0 0 18.500 15C18.500 11.500 15 8.500 12 3ZM8.500 15Q9 18 12 18.500"/>'};
function cardSVG(i,locked,shiny){const k=CARDS[i],rar=k[1],n={c:1,r:2,e:3,l:4}[rar],foil=shiny&&!locked;
 const name=locked?'???':k[0],long=name.length>21?' xl':name.length>16?' lg':'';
 return`<div class="tcg ${rar}${foil?' shiny':''}${locked?' locked':''}" role="img" aria-label="${locked?'Carta sin descubrir':k[0]}"><div class="tc">
<img class="tart" alt="" loading="lazy" decoding="async" src="${locked?cutSrc(i):artSrc(i)}">${foil?'<i class="holo"></i>':''}<i class="veil"></i>
${locked?'':`<svg class="telem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">${ELEM_MARK[ELEM[i]]}</svg>`}
<div class="tinfo"><span class="tgems">${'<b></b>'.repeat(n)}</span><span class="cname${long}">${name}</span><span class="cdesc">${locked?'Aún sin descubrir':k[2]}</span><span class="cfoot"><span>${R[rar][0]}${foil?' · brillante':''}</span><span>${i+1} / ${CARDS.length}</span></span></div></div></div>`}
