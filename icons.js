// Iconos propios de Umbralia: trazo fino y sobrio; toman el color del texto que los rodea.
const icoSVG=(b,cls='ico')=>`<svg class="${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const _p=d=>`<path d="${d}"/>`,_c=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`,_d=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`,_s=d=>`<path d="${d}" fill="currentColor" fill-opacity=".16"/>`;
const ICON={
 bestiary:icoSVG(_s('M8 10q9-4 16 2q7-6 16-2v28q-9-3-16 2q-7-5-16-2z')+_p('M24 12v28')),
 bag:icoSVG(_s('M12 18q12-6 24 0q4 10 3 21q-15 6-30 0q-1-11 3-21z')+_p('M17 16q0-9 7-9t7 9M12 24q12 8 24 0')+_c(24,30,2.500)),
 eggs:icoSVG(_s('M8 14h32v24H8z')+_p('M8 15l16 13 16-13')+_c(24,28,4)),
 quests:icoSVG(_s('M12 8h24v34H12z')+_p('M18 17l3 3 5-6M18 30l3 3 5-6M31 19h1M31 32h1')),
 medals:icoSVG(_p('M14 6l7 14M34 6l-7 14')+_s('M24 19a12 12 0 1 0 .1 0z')+_p('M24 25l2 4.500 5 .6-3.600 3.300 1 4.900-4.400-2.500-4.400 2.500 1-4.900-3.600-3.300 5-.6z')),
 hero:icoSVG(_s('M9 43q2-14 15-14t15 14z')+_c(24,18,9)),
 house:icoSVG(_p('M6 23L24 7l18 16')+_s('M11 21v21h26V21')+_p('M20 42V30h8v12')),
 help:icoSVG(_c(24,24,18)+_p('M18.500 19q.5-6.500 6-6.500t5.500 5.500q0 3.500-3.500 5.500q-2.500 1.500-2.500 5')+_d(24,35,2)),
 near:icoSVG(_s('M24 43Q10 28 10 19a14 14 0 0 1 28 0q0 9-14 24z')+_c(24,19,5)),
 compass:icoSVG(_c(24,24,19)+'<path d="M24 9l5 15H19z" fill="#d9775c" stroke="none"/><path d="M24 39l-5-15h10z" fill="currentColor" stroke="none"/>'),
 honey:icoSVG(_s('M13 17h22q4 5 3 14q-1 11-9 11H19q-8 0-9-11q-1-9 3-14z')+_p('M13 11h22v6H13zM17 27q0 7 4 9')),
 incense:icoSVG(_p('M24 29q-8-6 0-11t0-12M32 27q5-5 0-9')+_s('M10 33h28q-3 10-14 10T10 33z')),
 dust:icoSVG(_s('M21 6q2 13 14 16q-12 3-14 16q-2-13-14-16q12-3 14-16z')+_p('M37 30v12M31 36h12')),
 streak:icoSVG(_s('M25 5q2 9 9 14t5 14q-3 10-15 10S9 36 10 30q0-7 7-13q0 5 4 7q-2-11 4-19z')),
 leaf:icoSVG(_s('M9 39Q5 13 40 8q3 31-27 31z')+_p('M9 42Q19 27 32 17')),
 flame:icoSVG(_s('M24 5q2 9 9 15q8 8 5 16q-4 8-14 8t-13-8q-3-8 5-17q0 6 5 8q-3-11 3-22z')),
 drop:icoSVG(_s('M24 5q14 18 14 26a14 13 0 0 1-28 0q0-8 14-26z')),
 star:icoSVG(_s('M24 6l5 12.500 13 1-10 8.500 3 13L24 34l-11 7 3-13-10-8.500 13-1z')),
 spark:icoSVG(_s('M24 5q3 16 19 19q-16 3-19 19q-3-16-19-19q16-3 19-19z')),
 check:icoSVG(_c(24,24,18)+_p('M15 25l6 6 12-13')),
 todo:icoSVG('<circle cx="24" cy="24" r="17" stroke-dasharray="5 6" opacity=".7"/>'),
 lock:icoSVG(_p('M16 22v-7a8 8 0 0 1 16 0v7')+_s('M11 22h26v20H11z')+_d(24,31,2.500)),
 camera:icoSVG(_s('M6 15h10l3-5h10l3 5h10v25H6z')+_c(24,27,8)),
 sound:icoSVG(_s('M8 18h8l11-9v30l-11-9H8z')+_p('M33 18q5 6 0 12M38 12q9 12 0 24')),
 mute:icoSVG(_s('M8 18h8l11-9v30l-11-9H8z')+_p('M33 19l10 10M43 19L33 29')),
 map:icoSVG(_s('M6 11l11-4 14 5 11-4v29l-11 4-14-5-11 4z')+_p('M17 7v29M31 12v29')),
 chest:icoSVG(_s('M8 22q0-12 16-12t16 12v18H8z')+_p('M8 23h32M20 23h8v9h-8z')),
 swords:icoSVG(_p('M9 8l7 1 20 22M39 8l-7 1-20 22M8 30l10 10M40 30L30 40M13 35l-6 6M35 35l6 6')),
 paw:icoSVG(_c(12,21,4)+_c(20,12,4)+_c(30,13,4)+_c(37,23,4)+_s('M24 23q13 6 12 15q-2 6-12 2q-10 4-12-2q-1-9 12-15z')),
 orb:icoSVG(_s('M24 7a17 17 0 1 0 .1 0z')+_p('M15 19q3-6 9-6')),
 sun:icoSVG(_c(24,24,9)+_p('M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4')),
 adventure:icoSVG(_c(24,24,19)+_s('M32 16l-5 11-11 5 5-11z')),
 sets:icoSVG(_s('M9 14h20v28H9z')+_p('M15 9l23 3-3 27')),
 timer:icoSVG(_c(24,27,16)+_p('M24 27V17M24 27l7 4M19 5h10M24 5v6')),
 shrine:icoSVG(_p('M9 42h30M13 40V14M35 40V14M7 12h34')+_s('M24 19l6 9-6 9-6-9z')),
 sword:icoSVG(_s('M40 6l-3 11-18 18-6-6L31 9z')+_p('M9 27l12 12M13 35l-7 7')),
 lupa:icoSVG(_s('M20 7a13 13 0 1 0 .1 0z')+_p('M30 30l11 11'))};
ICON.close=icoSVG(_p('M14 14l20 20M34 14L14 34'),'ico x-ico');
const ico=(n,extra='')=>ICON[n].replace('class="ico"',`class="ico ${extra}"`);
// Los elementos se muestran con su icono.
for(const k in EN)EN[k][1]=ico(EN[k][1],'el '+EN[k][1]);
