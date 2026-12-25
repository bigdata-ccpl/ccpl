// Cartoon art for the CCPL site. Everything here is original line art drawn in SVG.
// Every manager wears a helmet, like the player on the league logo, so the joke is in the props and nobody's looks are guessed at.
{
const K='#17110a',G='#c9a05a',GH='#edd295',GS='#94703a',W='#f4ead6';
const P=(d,f='none',w=5,s=K,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const C=(x,y,r,f,w=5,s=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const E=(x,y,a,b,f,w=5,s=K)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const R=(x,y,w,h,r,f,sw=5,s=K)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const T=(x,y,z,t,f=K,a='middle',o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-family="Bitter,Georgia,serif" font-weight="800" ${o}>${t}</text>`;
const turn=(a,x,y,s)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
// An arm or any other thick line with an outline.
const limb=(d,f,w=26)=>P(d,'none',w+10)+P(d,'none',w,f);
const fist=(x,y,f=W)=>C(x,y,17,f)+P(`M${x-7},${y-5}v9M${x+1},${y-7}v10`,'none',3);
const body=(c,sh)=>P('M34 246V214Q38 178 84 170H156Q202 178 206 214V246Z',c)+P('M88 171Q120 196 152 171','none',5)+(sh||'');
// eyes: open, half (unimpressed), shut (asleep), mad, wide. look moves the pupils.
function eyes(k,lx=0,ly=0){
  if(k==='shut')return P('M88 112q12 10 24 0M128 112q12 10 24 0','none',5,W);
  const big=k==='wide'?2:0,e=x=>E(x,108,14+big,17+big,'#fffaf0',0)+C(x+lx,110+ly,k==='wide'?5:7,K,0);
  let s=e(101)+e(139);
  if(k==='half')s+=P('M84 88H156V105H84Z','#241a10',0);
  if(k==='mad')s+=P('M82 84L120 106L158 84Z','#241a10',0);
  return s}
function helmet(h,hh,hs,mask,ey){
  return P('M56 108C56 50 86 22 120 22S184 50 184 108C184 134 178 150 166 164Q120 182 74 164C62 150 56 134 56 108Z',h)
   +P('M166 60C178 84 181 118 170 152','none',9,hs)+P('M72 76C78 54 92 42 104 38','none',8,hh)
   +P('M112 25H128L126 78H114Z',mask,0)
   +P('M78 92Q82 82 94 81Q120 76 146 81Q158 82 162 92L164 130Q158 158 120 162Q82 158 76 130Z','#241a10')+ey
   +P('M72 134Q120 148 168 134M80 154Q120 168 160 154M104 142V162M136 142V162','none',11)+P('M72 134Q120 148 168 134M80 154Q120 168 160 154M104 142V162M136 142V162','none',5,mask)}
// bg, jersey, helmet color, then what goes behind, on and in front of the player.
const MEN={
 Kendal:{bg:'#5c6b3a',j:'#a8442c',hc:'#a8442c',ey:['open',0,0],
  back:()=>['','translate(240 0) scale(-1 1)'].map(t=>`<g transform="${t}">${P('M72 172Q48 172 36 180Q22 172 24 146L0 146Q-14 190 0 208Q14 222 44 212L72 214Z','S')+P('M26 190Q34 178 44 186','none',4)+fist(12,136)}</g>`).join(''),
  on:()=>P('M36 214l10 7 5-11 9 7 6-12M204 214l-10 7-5-11-9 7-6-12','none',5)+T(120,236,34,'17',W)},
 Cameron:{dx:22,bg:'#3f5f70',j:'#d9ab4c',hc:'#8c1d2f',ey:['half',-5,3],
  back:()=>R(-34,28,86,128,4,'#fbf6ea')+T(9,74,44,'B')+T(9,102,28,'A D')+T(9,123,19,'L U C')+T(9,139,13,'K 2 0 2 0')+P('M-14 146H32','none',3,'#8c1d2f'),
  on:()=>P('M92 172L120 214L148 172','#fbf6ea')+P('M92 172L78 196L98 202L118 246M148 172L162 196L142 202L122 246','none',5)+P('M116 190h8l5 34-9 12-9-12Z','#8c1d2f',4)+P('M160 216h22','none',4)},
 Miles:{bg:'#4b3a5e',j:'#26212b',hc:'#6d5a86',ey:['mad',4,0],
  back:()=>P('M22 246C24 190 40 156 74 150H166C200 156 216 190 218 246Z','#8c1f2c')+P('M54 168L70 140L96 172M186 168L170 140L144 172','#8c1f2c'),
  front:()=>P('M120 141C112 130 96 132 90 141C84 150 70 148 70 137C64 152 74 164 90 162C104 161 114 154 120 148C126 154 136 161 150 162C166 164 176 152 170 137C170 148 156 150 150 141C144 132 128 130 120 141Z','#17110a',3,'#d8c9a8')
   +P('M82 30L86 -14H154L158 30Z','#26212b')+P('M83 20L82 32H158L157 20Z','#8c1f2c',0)+E(120,34,62,10,'#26212b')
   +turn(-8,190,206,R(160,182,62,50,3,'#fbf6ea')+T(191,202,13,'TRADE')+P('M169 211h44M169 220h26','none',3))+fist(166,222)},
 Jake:{bg:'#3b5a56',j:'#b5402f',hc:'#d8c9a8',ey:['open',-6,-2],
  back:()=>limb('M186 214Q222 200 198 142','#b5402f',28),
  front:()=>turn(14,190,118,R(178,82,24,66,6,'#2c2a2e')+R(182,90,16,34,2,'#8fc1b5',0))+fist(200,136)
   +P('M96 214H20','none',18)+P('M92 214H20','none',8,'#4b4a4c')+E(118,214,46,20,'#2c2a2e')+E(118,210,36,13,'#4b4a4c',0)
   +P('M92 208q7-8 14 0t14 0 14 0 10-3','none',10,'#a8442c')+P('M92 208q7-8 14 0t14 0 14 0 10-3','none',3,'#f0c9a0')+fist(48,216)
   +P('M104 190q-7-8 0-15M126 188q-7-8 0-15','none',4,W)},
 Corbin:{bg:'#6b5133',j:'#54674a',hc:'#54674a',ey:['open',7,0],
  front:()=>P('M66 44C70 6 92 -6 120 2C148 -6 170 6 174 44Z','#7d6243')+P('M67 34L65 48H175L173 34Z','#33261a',0)+E(120,50,76,12,'#7d6243')
   +turn(12,156,26,R(130,2,56,28,2,'#fbf6ea',4)+T(158,21,15,'PRESS','#8c1f2c'))
   +turn(-6,84,216,R(52,188,58,60,4,'#fbf6ea')+P('M52 200H110','none',4)+P('M62 212h36M62 222h38M62 232h24','none',3,'#8b7a5e'))+fist(48,226)
   +turn(38,150,206,R(144,174,12,50,2,'#e0a63a',4)+P('M144 224l6 14 6-14Z','#f0d9b0',4))+fist(156,206)},
 Cody:{bg:'#2f5a4a',j:'#2b4a6b',hc:'#2b4a6b',ey:['wide',4,4],
  on:()=>T(74,206,15,'0110',W)+T(74,224,15,'1001',W),
  front:()=>turn(5,172,196,R(122,164,98,76,5,'#8d6c43')+R(130,174,82,60,2,'#fbf6ea',3)+R(156,158,30,13,4,'#b9b3a6',4)+P('M138 222L152 208L164 200L178 186L190 184L198 226','none',5,'#b5402f')+P('M191 219l7 9 7-10','none',4,'#b5402f'))+fist(122,214)},
 Quincy:{bg:'#3e5c46',j:'#6b2436',hc:'#6b2436',ey:['half',5,3],
  back:()=>P('M22 246C26 200 18 150 24 96M212 246C208 206 222 170 214 120','none',5,'#24391f')+R(15,74,18,46,9,'#7a5230')+R(205,96,18,44,9,'#7a5230')+P('M40 246C36 210 44 190 30 160M198 246C204 220 196 200 206 176','none',6,'#7f9a52'),
  front:()=>P('M88 26C84 2 100 -8 120 -8S156 2 152 26Z','#7fa650')+C(100,-8,13,'#7fa650')+C(140,-8,13,'#7fa650')+C(100,-9,5,K,0)+C(140,-9,5,K,0)+P('M102 12Q120 22 138 12','none',4)
   +limb('M66 246L78 214','#26212b',12)+E(84,196,17,21,'#b9b3a6')+P('M69 190H99M69 202H99M84 177V216','none',2.5)+fist(70,232)
   +P('M160 236h34l-4-10h-26ZM177 226c-16-12-9-26-7-34-3-10-2-20 7-20s10 10 7 20c2 8 9 22-7 34Z','#edd295',4)+fist(196,234)},
 Pete:{bg:'#466b45',j:'#efe4c8',hc:'#34608a',ey:['open',4,3],
  back:()=>P('M214 246V60','none',9)+P('M214 246V62','none',4,W)+P('M212 62L170 78L212 96Z','#b5402f')+T(198,85,13,'2',W),
  on:()=>P('M104 176L120 200L136 176','#fff')+P('M120 200V246','none',4),
  front:()=>P('M58 240L28 128','none',12)+P('M58 240L28 128','none',5,'#b9b3a6')+P('M30 132C20 136 4 134 0 122C4 114 20 112 30 116Z','#b9b3a6')+fist(52,212)
   +C(158,216,17,W)+P('M151 211v9M160 209v10','none',3)+C(158,194,10,'none',11)+C(158,194,10,'none',5,'#edd295')+P('M148 180l5-8h10l5 8-10 10Z','#a9dbe6',4)+P('M138 178l-6-4M178 178l6-4M158 164v-7','none',4,W)},
 Ryan:{bg:'#6a4a35',j:'#2e5b33',hc:'#2e5b33',ey:['wide',5,3],
  front:()=>P('M66 62C78 54 88 60 90 68C100 70 98 82 88 82C86 92 74 90 72 82C62 82 58 70 66 62Z','#5a3a22',4)+P('M52 206c8-6 18 0 17 8 8 6 0 15-8 12-9 6-18-3-13-10-5-5 0-11 4-10Z','#5a3a22',4)
   +turn(-10,150,208,P('M124 236h52v14h-52ZM140 218h20l4 18h-28Z','#8d6c43')+P('M126 168H174C174 196 166 214 150 218C134 214 126 196 126 168Z','#edd295')+P('M126 176C108 172 108 198 134 200M174 176C192 172 192 198 166 200','none',5)+P('M150 168l-7 14 10 8-8 14 6 13','none',4)+turn(-14,150,196,R(120,188,60,13,1,'#d5d0c4',3))+P('M142 178l16 16M158 178l-16 16','none',6,'#fbf6ea'))+fist(112,232)+fist(190,226)},
 Phillip:{bg:'#7a6a3c',j:'#3b6f8f',hc:'#3b6f8f',ey:['wide',-5,1],
  back:()=>P('M16 246V20Q120 -26 224 20V246Z','#4c86a8')+P('M34 246V34Q120 0 206 34V246Z','#1f2f38')+P('M34 246V34L4 46V246Z','#6fa5c4')+C(14,150,5,'#b5402f',3)+P('M208 60h14M208 72h14M208 84h14','none',4),
  front:()=>E(172,212,20,20,W)+C(172,212,7,'#8b7a5e',4)+P('M152 212V244Q162 238 172 246V232','#fbf6ea',4)+fist(194,222)+fist(48,218)},
 Braden:{bg:'#38506e',j:'#26212b',hc:'#c9a05a',ey:['open',0,-5],
  front:()=>P('M120 252V226','none',14)+P('M120 252V226','none',6,'#8d6c43')+turn(-3,120,200,R(38,166,164,66,4,'#e4cfa0')+T(120,188,17,'THIS IS THE')+T(142,218,25,'YEAR')+P('M52 200v18M61 200v18M70 200v18M79 200v18M46 214L86 203','none',4,'#8c1d2f'))+fist(38,206)+fist(203,196)},
 'Scott A':{bg:'#3b3f63',j:'#c46a2b',hc:'#c46a2b',ey:['shut',0,0],
  back:()=>P('M20 246V120Q22 100 40 100H200Q218 100 220 120V246Z','#4f8a86')+P('M50 104V246M82 104V246M158 104V246M190 104V246','none',7,'#e9dcc0'),
  front:()=>T(176,58,22,'z',W)+T(194,34,30,'z',W)+T(218,2,38,'Z',W)
   +turn(-8,120,212,E(120,212,56,29,'#8a4b28')+P('M76 194Q84 212 76 230M164 194Q172 212 164 230'.replace('Q172','Q156'),'none',6,W)+P('M98 212H142M104 205v14M113 205v14M122 205v14M131 205v14','none',4.5,W))+fist(64,220)+fist(176,204)},
 'Zach O':{bg:'#5b5148',j:'#3f6470',hc:'#3f6470',ey:['open',7,4],
  front:()=>limb('M44 240L60 190','#b9b3a6',9)+P('M52 186C42 178 44 160 56 156L58 170L68 173L76 163C82 176 74 190 62 190Z','#b9b3a6')+fist(48,226)
   +R(138,226,72,20,3,'#8d6c43')+P('M152 226V204Q152 194 164 194H186L190 176L182 172C172 166 176 150 188 150L198 152C212 156 214 172 204 178L200 226H190V210H164V226Z','#edd295')+P('M186 152C180 138 186 130 196 128M196 152C194 140 200 134 208 134','none',5)+P('M200 178l2 12 6-10','#edd295',4)+C(194,164,3,K,0)+T(174,241,11,'THE GOAT')},
 Kyle:{bg:'#574067',j:'#4d7a3a',hc:'#4d7a3a',ey:['wide',0,6],
  front:()=>P('M84 240H156L148 226H92Z','#8d6c43')+C(120,200,34,'#b7a5dd')+P('M98 190Q104 176 118 174','none',5,'#f2ecff')+P('M138 170l-8 13 9 7-11 12 7 9','none',4)+turn(-24,112,212,R(94,205,38,14,6,'#f0c9a0',3)+R(107,205,12,14,0,'#e0b080',0))+fist(74,214)+fist(166,214)+P('M190 246L204 204','none',12)+P('M190 246L204 204','none',5,'#b98a55')+turn(18,206,196,R(182,184,48,24,5,'#b98a55')+P('M192 184v24M220 184v24','none',4))},
 'Producer Tim':{dx:22,bg:'#7a3f34',j:'#26212b',hc:'#8d8272',ey:['open',-3,-2],
  back:()=>P('M-30 246V142Q-30 130 -20 130H-10V62Q-10 48 4 48T18 62V130H40Q50 132 50 146V246Z','#d9ab4c')+T(4,164,28,'#1')+T(3,186,14,'BRADEN')+T(3,204,14,'FAN'),
  front:()=>P('M54 104C52 40 84 12 120 12S188 40 186 104','none',18)+P('M54 104C52 40 84 12 120 12S188 40 186 104','none',8,'#5a5560')+R(38,86,28,46,12,'#b5402f')+R(174,86,28,46,12,'#b5402f')
   +P('M182 246V204','none',14)+P('M182 246V204','none',6,'#b9b3a6')+R(164,160,36,50,18,'#5a5560')+P('M166 176H198M166 190H198M182 162V208','none',3)+fist(182,230)},
};
let N=0;
function bust(m,o={}){const a=MEN[m]||{bg:'#4a4234',j:'#6b5c3e',hc:'#8d8272',ey:['open',0,0]};
  const col=o.color?[a.hc,'#ffffff55','#0000003a',W]:[G,GH,GS,W],skin=s=>(s||'').replace(/"S"/g,`"${G}"`),ey=o.ey||a.ey;
  return (o.bare?'':skin(a.back?.()))+body(a.j,skin(a.on?.()))+(a.on?'':T(120,232,30,o.num??''))+helmet(...col,eyes(...ey))+(o.bare?'':skin(a.front?.()))}
function avatar(m,o={}){const a=MEN[m]||{bg:'#4a4234'},id='av'+(++N);
  return `<svg class="av" viewBox="0 0 240 240" role="img" aria-label="Cartoon of ${m}"><clipPath id="${id}"><rect width="240" height="240" rx="28"/></clipPath><g clip-path="url(#${id})"><rect width="240" height="240" fill="${a.bg}"/><circle cx="120" cy="120" r="104" fill="#ffffff14"/><g transform="translate(${17+(a.dx||0)} 26) scale(.86)">${bust(m,o)}</g></g></svg>`}
// Start/sit crimes: the manager in a police lineup, holding the two scores.
function crimeArt(m,sat,started,o={}){const id='cr'+(++N),h=[20,60,100,140,180].map((y,i)=>`<path d="M0 ${y}H320" stroke="#8b7a5e" stroke-width="2"/>`+T(8,y-4,12,`${7-i}'`,'#6b5c3e','start')+T(312,y-4,12,`${7-i}'`,'#6b5c3e','end')).join('');
  return `<svg viewBox="0 0 320 250" role="img" aria-label="Cartoon of ${m} in a police lineup"><clipPath id="${id}"><rect width="320" height="250" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="320" height="250" fill="#d8c9a8"/>${h}<g transform="translate(52 24) scale(.9)">${bust(m,{...o,ey:['wide',0,2],bare:1})}</g>
  ${R(58,176,204,66,4,'#26212b')}${T(116,200,12,'SAT','#d8c9a8')}${T(116,230,27,sat,'#7fdba6')}${T(206,200,12,'STARTED','#d8c9a8')}${T(206,230,27,started,'#ff9a7d')}<path d="M160 186V232" stroke="#6b5c3e" stroke-width="2"/>${fist(56,210)}${fist(264,210)}</g></svg>`}
function dudArt(pts,avg){const id='du'+(++N);
  return `<svg viewBox="0 0 320 250" role="img" aria-label="Cartoon of a firework that fizzled"><clipPath id="${id}"><rect width="320" height="250" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="320" height="250" fill="#2b3450"/>${[[30,40],[70,90],[250,30],[290,84],[120,28]].map(([x,y])=>C(x,y,2.5,W,0)).join('')}
  ${P('M-10 206Q160 186 330 206V260H-10Z','#46603a')}
  ${turn(24,150,150,P('M166 150V236','none',12)+P('M166 150V236','none',5,'#b98a55')+R(124,84,54,104,4,'#b5402f')+P('M124 108H178M124 164H178','none',4)+R(126,110,50,52,0,'#fbf6ea',0)+P('M116 86L151 38L186 86Z','#edd295')+T(151,142,21,'DUD','#8c1d2f'))}
  ${P('M112 196q-16 8-24-2t-20 2','none',5,W)}${C(56,186,10,'#8f8a80',4)}${C(42,168,14,'#a8a398',4)}${C(58,146,18,'#c4bfb3',4)}
  ${R(206,126,104,96,4,'#26212b')}${T(258,146,12,'AVERAGE','#d8c9a8')}${T(258,170,24,avg,'#7fdba6')}${P('M218 178H298','none',2,'#6b5c3e')}${T(258,194,12,'GOT','#d8c9a8')}${T(258,216,24,pts,'#ff9a7d')}</g></svg>`}
window.ART={avatar,crimeArt,dudArt,has:m=>!!MEN[m]};
}
