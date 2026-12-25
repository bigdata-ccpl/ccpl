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
window.ART={avatar,crimeArt,has:m=>!!MEN[m]};
}
