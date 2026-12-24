// Iconos propios de Umbralia (SVG, sin emojis): mismo trazo, mismos colores.
const icoSVG=(b,cls='ico')=>`<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${b}</svg>`;
const INK='#1b1140',ip=(d,f,w=2.4,s=INK)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,
 ic=(x,y,r,f,w=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="${w}"/>`,
 il=(d,s,w=3)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ICON={
 bestiary:icoSVG(ip('M5 10q11-5 19 2q8-7 19-2v29q-11-4-19 2q-8-6-19-2z','#ff9a5c')+ip('M9 12q8-3 15 2v24q-7-4-15-3zM39 12q-8-3-15 2v24q7-4 15-3z','#fff4dc',1.6)+ic(16.5,23,4.5,'#7ad66b',1.8)+il('M29 19l7-1M29 25l7-1M29 31l5-.6','#c9772f',2.4)),
 bag:icoSVG(il('M17 15q0-10 7-10t7 10','#8a5a34',4)+ip('M11 17q13-7 26 0q5 10 3 23q-16 8-32 0q-2-13 3-23z','#c98a4c')+ip('M11 17q13 14 26 0q-13-7-26 0z','#e3a868')+ic(24,27,4.5,'#ffd34d')+il('M13 36h5M30 36h5','#8a5a34',2.5)),
 eggs:icoSVG(ip('M24 4C13 4 8 22 8 29a16 15 0 0 0 32 0c0-7-5-25-16-25z','#fff0cc')+ip('M8.5 27l6-6 8 7 8-7 9 7-1 6q-7-2-8-6l-8 7-8-7-5 3z','#4fd6b0',1.8)+ic(19,13.5,3,'#ff8fb8',1.4)+ic(30,39,2.4,'#ff8fb8',1.2)),
 quests:icoSVG(ip('M10 9h28v34H10z','#fdf3da')+ip('M17 5h14v9H17z','#9aa8c4')+il('M15 22l3 3 5-6M15 33l3 3 5-6','#2faa62',3.6)+il('M28 23h5M28 34h5','#8a7ab8',3)),
 medals:icoSVG(ip('M10 4h11l7 17-9 3zM38 4H27l-7 17 9 3z','#ff5d7a',2)+ic(24,31,13,'#ffcf4a')+ip('M24 23l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.8-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8z','#fff2b0',1.6)),
 hero:icoSVG(ip('M9 45q2-14 15-14t15 14z','#7c5cff')+ic(24,25,9.5,'#f6cfa6')+ip('M7 22q17-7 34 0q-4 3-10 1L27 4q-7 4-10 19q-6 2-10-1z','#8b6cff')+ic(27,12,2.6,'#ffd34d',1.2)+`<circle cx="21" cy="26" r="1.8" fill="${INK}"/><circle cx="28" cy="26" r="1.8" fill="${INK}"/>`),
 house:icoSVG(ip('M10 21h28v22H10z','#fbe6c2')+ip('M4 24L24 5l20 19-4 3L24 13 8 27z','#ff6b6b')+ip('M19 43V31q5-5 10 0v12z','#9a6236',2)+ip('M13 28h4v6h-4zM31 28h4v6h-4z','#5fd0ff',1.6)),
 help:icoSVG(ic(24,24,19,'#4cc4ee')+il('M17.5 19q.5-8 7-8t6.5 7q0 4-4.500 6.500q-2.500 2-2.500 4.500','#fff',5)+`<circle cx="24" cy="37" r="3.2" fill="#fff"/>`),
 near:icoSVG(ip('M24 44Q9 28 9 19a15 15 0 0 1 30 0q0 9-15 25z','#ff6f91')+ic(24,19,8,'#fff')+ic(24,19,3.5,'#8b6cff',1.4)),
 compass:icoSVG(ic(24,24,20,'#fdf3da')+ip('M24 7l7 17H17z','#ff5d7a',1.8)+ip('M24 41l-7-17h14z','#8a7ab8',1.8)+ic(24,24,3,'#fff',1.6)),
 honey:icoSVG(ip('M12 18h24q5 5 4 13q0 12-9 12H17q-9 0-9-12q-1-8 4-13z','#ffb224')+ip('M11 11h26v8H11z','#9a6236')+ip('M11 20q3 13 8 3q4 10 8 0q4 8 10-3z','#ffe27a',1.4)+il('M14 30q0 7 4 8','#fff3c0',2.6)),
 incense:icoSVG(il('M24 30q-9-6 0-12t0-13M32 29q7-6 0-11','#a8f0ff',3.2)+ip('M9 33h30q-2 11-15 11T9 33z','#9b4fe0')+`<ellipse cx="24" cy="33" rx="15" ry="4" fill="#ffd34d" stroke="${INK}" stroke-width="2"/>`),
 dust:icoSVG(ip('M22 5q2 14 15 17q-13 3-15 17q-2-14-15-17q13-3 15-17z','#8ff0ff')+ip('M38 29q1 6 7 7q-6 1-7 7q-1-6-7-7q6-1 7-7z','#ffd34d',1.6)+ip('M10 34q.6 4 4.600 5q-4 1-4.600 5q-.6-4-4.600-5q4-1 4.600-5z','#ff9ad0',1.4)),
 streak:icoSVG(ip('M25 3q2 10 9 15q8 6 6 15q-2 11-16 11T8 33q-1-8 7-14q0 6 4 7q-3-13 6-23z','#ff7a2a')+ip('M24 23q9 8 7 14q-2 5-7 5t-7-5q-1-6 7-14z','#ffd34d',1.4)),
 leaf:icoSVG(ip('M8 40Q2 12 42 6q3 34-28 33z','#62d66c')+il('M8 42Q18 26 32 16M19 28l-1-9M26 22l9 1','#1f7a3a',2.8)),
 flame:icoSVG(ip('M24 3q3 9 10 15q9 9 5 18q-4 9-15 9T9 36q-4-9 5-19q0 7 5 8q-4-12 5-22z','#ff6b3d')+ip('M24 24q10 10 6 16q-2 3-6 3t-6-3q-4-6 6-16z','#ffd34d',1.4)),
 drop:icoSVG(ip('M24 3q16 20 16 28a16 14 0 0 1-32 0q0-8 16-28z','#46bfff')+il('M15 31q0 8 8 9','#dff6ff',3.4)),
 star:icoSVG(ip('M24 4l6 13 14 2-10 10 2.500 14L24 36l-12.500 7L14 29 4 19l14-2z','#ffd34d')),
 spark:icoSVG(ip('M24 3q3 18 21 21q-18 3-21 21q-3-18-21-21q18-3 21-21z','#fff6b8')),
 check:icoSVG(ic(24,24,20,'#3fd07a')+il('M14 25l7 7 14-15','#fff',5.5)),
 todo:icoSVG(`<circle cx="24" cy="24" r="17" fill="none" stroke="#9d93c8" stroke-width="4" stroke-dasharray="6 5"/>`),
 lock:icoSVG(il('M16 22v-7a8 8 0 0 1 16 0v7','#c9c2ee',5)+ip('M10 21h28v22H10z','#ffcf4a')+ic(24,31,3.5,INK,0)),
 camera:icoSVG(ip('M5 14h10l4-6h10l4 6h10v27H5z','#c9c2ee')+ic(24,27,9,'#46bfff')+ic(24,27,3.5,'#e8fbff',0)),
 sound:icoSVG(ip('M7 18h9l11-9v30l-11-9H7z','#ffcf4a')+il('M33 18q5 6 0 12M38 12q10 12 0 24','#8ff0ff',3.6)),
 mute:icoSVG(ip('M7 18h9l11-9v30l-11-9H7z','#9d93c8')+il('M33 18l11 12M44 18L33 30','#ff5d7a',4)),
 map:icoSVG(ip('M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5z','#9be0a0')+il('M17 7v30M31 12v30','#4f9a68',2.4)+il('M9 30q10-12 18-4t12-10','#fff2a0',3)),
 chest:icoSVG(ip('M7 20q0-12 17-12t17 12v4H7z','#b98aff')+ip('M7 23h34v18H7z','#a86a3a')+il('M14 10v30M34 10v30','#ffcf4a',3.4)+ip('M19 19h10v12H19z','#ffcf4a',2)),
 swords:icoSVG(ip('M7 7l9 1 22 24-6 6L9 16zM41 7l-9 1-22 24 6 6 23-22z','#e4ecff',2)+il('M8 34l8 8M40 34l-8 8M11 39l-5 5M37 39l5 5','#ffcf4a',4.500)),
 paw:icoSVG(ic(12,20,5.500,'#ff9ac0')+ic(21,11,5.500,'#ff9ac0')+ic(32,12,5.500,'#ff9ac0')+ic(39,23,5.500,'#ff9ac0')+ip('M25 22q14 6 13 17q-2 7-13 2q-11 5-13-2q-1-11 13-17z','#ff9ac0')),
 orb:icoSVG(ic(24,24,18,'#6fd8ff')+ic(18,17,6,'#e8fbff',0)+il('M12 30q10 10 24 0','#1c5a9a',3)),
 sun:icoSVG(il('M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4','#ffcf4a',4)+ic(24,24,11,'#ffe27a')),
 adventure:icoSVG(ip('M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5z','#ffe6a8')+il('M17 7v30M31 12v30','#c99a52',2)+il('M10 33q4-12 13-10t11-9','#e0455a',3)+il('M33 8l8 8M41 8l-8 8','#e0455a',4)),
 sets:icoSVG(ip('M12 6h24v12a12 12 0 0 1-24 0z','#ffd34d')+il('M12 10H5q0 12 10 12M36 10h7q0 12-10 12','#ffcf4a',4)+ip('M20 29h8v8h-8zM14 37h20v6H14z','#c9861a',2)),
 timer:icoSVG(ic(24,27,17,'#fdf3da')+il('M24 27V17M24 27l7 4M19 4h10M24 4v6','#4a2fc0',4)),
 shrine:icoSVG(ip('M9 40h30v5H9zM13 17h5v23h-5zM30 17h5v23h-5z','#c9c4e8',2)+ip('M7 11h34v7H7z','#8a7ab8',2)+ip('M24 21l6 8-6 8-6-8z','#5ff2ff',1.8)),
 sword:icoSVG(ip('M40 5l-3 12-18 18-7-7L30 10z','#e4ecff')+il('M9 25l15 15M14 34l-8 9','#ffcf4a',5))};
ICON.close=icoSVG(il('M13 13l22 22M35 13L13 35','currentColor',6.5),'ico x-ico');
const ico=(n,extra='')=>ICON[n].replace('class="ico"',`class="ico ${extra}"`);
// Los elementos se muestran con su icono.
for(const k in EN)EN[k][1]=ico(EN[k][1],'el');
