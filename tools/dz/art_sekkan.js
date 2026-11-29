// ===== 摂関政治のしくみ（外戚）の絵。世界 900×1200：上＝内裏（0-370） 中＝摂関家の邸（400-790） 下＝摂関家の門と陣定（820-1200）
// 天皇の袍は黄櫨染（こうろぜん）、冠の纓は立てる（立纓）。きさきは十二単で座る。皇子は童の姿。

function figEmperor(par,x,y,s,dir){ // 座った天皇（黄櫨染の袍・立纓の冠）
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});
  const lg='gKorozen';if(!document.getElementById(lg)){const d=par.ownerSVGElement?par.ownerSVGElement.querySelector('defs'):document.querySelector('#world defs');const l=el('linearGradient',{id:lg,x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#c39a45'},l);el('stop',{offset:1,'stop-color':'#8f6a24'},l);}
  el('path',{d:'M-40,0 C-58,-2 -86,4 -98,12 L-30,14 Z',fill:'#ece3cf',stroke:'#b8a880','stroke-width':.6},G);
  el('path',{d:'M-34,2 C-44,-20 -36,-56 -16,-64 Q0,-70 16,-62 C30,-52 40,-24 44,2 Z',fill:'url(#gKorozen)'},G);
  el('path',{d:'M-30,2 Q6,-10 44,2',fill:'none',stroke:'#6f521a','stroke-width':1.2,opacity:.8},G);
  for(let i=0;i<5;i++)el('circle',{cx:-18+i*10,cy:-30+(i%2)*10,r:2.2,fill:'none',stroke:'#e2c47a','stroke-width':.8,opacity:.7},G); // 文様
  el('path',{d:'M6,-40 C16,-36 26,-30 34,-22 L28,-14 C20,-22 12,-28 2,-30Z',fill:'#8f6a24'},G);
  el('path',{d:'M30,-26 L36,-48',stroke:'#efe6cf','stroke-width':3.4,'stroke-linecap':'round'},G);
  face(G,2,-74,10,1);
  el('path',{d:'M-8,-80 Q-6,-94 6,-94 Q14,-92 12,-80Z',fill:'#141312'},G);
  el('path',{d:'M-2,-92 C-4,-104 -2,-114 2,-122',fill:'none',stroke:'#141312','stroke-width':3.2,'stroke-linecap':'round'},G); // 立纓
  return G;
}
function figKisaki(par,x,y,s,dir,opt){ // 座ったきさき（十二単・長い黒髪）
  opt=opt||{};const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});
  const cols=opt.cols||['#6a1f3e','#a8395e','#d77894','#f0b9c6','#f8e6ea','#7fa66c'];
  cols.forEach((c,i)=>{const o=i*3;el('path',{d:`M${-46+o},2 C${-50+o},-24 ${-30+o*.5},-56 ${-8},-62 Q6,-64 18,-56 C34,-40 ${44-o*.6},-16 ${48-o},2Z`,fill:c,stroke:'#4a1222','stroke-width':.35},G);});
  el('path',{d:'M-8,-62 Q6,-64 18,-56 L14,-40 Q4,-46 -6,-44Z',fill:cols[0]},G);
  el('path',{d:'M-10,-74 C-20,-60 -26,-30 -40,2 L-30,2 C-18,-26 -12,-52 -4,-68Z',fill:'#141312'},G); // 垂髪
  face(G,2,-72,9.4,1);
  el('path',{d:'M-8,-76 Q2,-86 13,-78 Q10,-82 2,-84 Q-6,-83 -8,-76Z',fill:'#141312'},G);
  el('path',{d:'M8,-46 l20,-10 l6,9Z',fill:'#e7c66a',stroke:'#8d7340','stroke-width':.6},G); // 檜扇
  return G;
}
function figBoy(par,x,y,s,dir){ // 皇子（童の姿：振分髪、あこめ）
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});
  el('path',{d:'M-22,2 C-26,-14 -18,-32 -6,-36 Q4,-38 12,-32 C22,-22 24,-8 24,2Z',fill:'#c24a4a',stroke:'#6a1f1f','stroke-width':.5},G);
  el('path',{d:'M-22,2 Q0,-6 24,2',fill:'none',stroke:'#efe2cf','stroke-width':2},G);
  face(G,1,-44,8.2,1);
  el('path',{d:'M-8,-48 Q1,-56 10,-48 L10,-40 Q12,-34 8,-32 M-8,-48 L-8,-40 Q-10,-34 -6,-32',fill:'#141312',stroke:'#141312','stroke-width':2},G);
  return G;
}
// 吹抜屋台の部屋（床・畳・柱・巻き上げた御簾・高欄）
function roomYatai(par,o,U,V,opt){
  opt=opt||{};const R=obl(o,U,V);const G=g(par);
  const fl=[R(0,0),R(1,0),R(1,1),R(0,1)];
  el('path',{d:P([[fl[0][0]-10,fl[0][1]+22],[fl[1][0]+10,fl[1][1]+22],fl[1],fl[0]]),fill:'#7c5838'},G);
  el('path',{d:P(fl),fill:'url(#pFloor)',stroke:'#4f3622','stroke-width':1.4},G);
  (opt.tatami||[]).forEach(([u0,v0,u1,v1,beri])=>{const t=[R(u0,v0),R(u1,v0),R(u1,v1),R(u0,v1)];el('path',{d:P(t),fill:'url(#pTatami)'},G);
    if(beri==='ungen')['#c0392b','#e2b13c','#2e7d5b','#2f5a8a','#7a3e8e'].forEach((c,i)=>el('path',{d:P(t),fill:'none',stroke:c,'stroke-width':6-i*1.1},G));
    else{el('path',{d:P(t),fill:'none',stroke:'#f1ece0','stroke-width':4},G);el('path',{d:P(t),fill:'none',stroke:'#2a2a2a','stroke-width':1.3,'stroke-dasharray':'3 3'},G);}});
  if(opt.byobu){const a=R(opt.byobu[0],.95),b=R(opt.byobu[1],.95);const n=6,dx=(b[0]-a[0])/n;
    for(let i=0;i<n;i++){const x=a[0]+i*dx,y=a[1],z=(i%2)?-6:0;el('path',{d:P([[x,y+z],[x+dx,y-(i%2?0:6)],[x+dx,y-(i%2?0:6)-56],[x,y+z-56]]),fill:i%2?'#e9dcb6':'#f1e6c6',stroke:'#7a5a3a','stroke-width':1.1},G);
      el('path',{d:`M${x+4},${y+z-16} q${dx*.3},-12 ${dx*.6},-4 t${dx*.3},-6`,fill:'none',stroke:'#7fa77a','stroke-width':2,opacity:.8},G);}}
  if(opt.kicho){const k=R(...opt.kicho);el('path',{d:`M${k[0]-30},${k[1]-64} L${k[0]+30},${k[1]-64} M${k[0]},${k[1]} v-68`,stroke:'#2a1d12','stroke-width':3},G);
    for(let i=0;i<4;i++){const x=k[0]-28+i*14;el('path',{d:`M${x},${k[1]-62} l0,56 q7,4 14,0 l0,-56Z`,fill:i%2?'#f0e2d2':'#e8cfc0',stroke:'#a57b6a','stroke-width':.6},G);}}
  [[0,0],[1,0],[0,1],[1,1]].forEach(([u,v])=>{const p=R(u,v);el('rect',{x:p[0]-3.5,y:p[1]-(v?110:118),width:7,height:v?110:118,fill:'#4f3622'},G);});
  const a=R(0,0),b=R(1,0);
  el('rect',{x:a[0],y:a[1]-124,width:b[0]-a[0],height:8,rx:4,fill:'#cbb37a',stroke:'#8d7340'},G);
  el('rect',{x:a[0],y:a[1]-129,width:b[0]-a[0],height:6,fill:opt.mokou||'#4a2d5a'},G);
  el('path',{d:`M${a[0]-10},${a[1]+22} L${b[0]+10},${b[1]+22}`,stroke:'#3d2a1a','stroke-width':3},G);
  for(let i=0;i<=14;i++){const p=R(i/14,0);el('path',{d:`M${p[0]},${p[1]+22} v-12`,stroke:'#3d2a1a','stroke-width':1.5},G);}
  el('path',{d:`M${a[0]-10},${a[1]+10} L${b[0]+10},${b[1]+10}`,stroke:'#3d2a1a','stroke-width':2.2},G);
  G._R=R;return G;
}
// 摂関家の門（四脚門）と築地
function drawGate(par,x,y){
  const G=g(par);
  el('rect',{x:x-160,y:y-26,width:110,height:26,fill:'#f1ead6',stroke:'#9b8a66','stroke-width':.7},G);el('rect',{x:x-163,y:y-32,width:116,height:7,fill:'#59626d'},G);
  el('rect',{x:x+50,y:y-26,width:110,height:26,fill:'#f1ead6',stroke:'#9b8a66','stroke-width':.7},G);el('rect',{x:x+47,y:y-32,width:116,height:7,fill:'#59626d'},G);
  [x-40,x-14,x+14,x+40].forEach(px=>el('rect',{x:px-2.5,y:y-58,width:5,height:58,fill:'#5a3e28'},G));
  el('path',{d:`M${x-62},${y-56} L${x+62},${y-56} L${x+46},${y-80} L${x-46},${y-80}Z`,fill:'#6d5a45',stroke:'#3a2a1c','stroke-width':1},G);
  el('path',{d:`M${x-46},${y-80} L${x+46},${y-80}`,stroke:'#3a2a1c','stroke-width':3},G);
  el('path',{d:`M${x-12},${y} L${x-12},${y-50} L${x+12},${y-50} L${x+12},${y}`,fill:'#3d2a1a',opacity:.35},G);
  return G;
}
// 小さな貴族（系図・年表の上で「退けられる」人）
function tinyNoble(par,col){const G=g(par);el('ellipse',{cx:0,cy:1,rx:7,ry:2,fill:'#000',opacity:.2},G);
  el('path',{d:'M-7,0 C-8,-8 -6,-15 -4,-17 L4,-17 C6,-15 8,-8 7,0Z',fill:col||'#2a2826'},G);el('circle',{cx:0,cy:-20,r:3.6,fill:'#f6ead9',stroke:'#b9a58a','stroke-width':.4},G);
  el('path',{d:'M-3,-23 Q0,-28 3,-23Z',fill:'#141312'},G);return G;}
// 話す印（小さな吹き出し）
function speakMark(par){const G=g(par,{opacity:0});el('ellipse',{cx:0,cy:0,rx:15,ry:10,fill:'#fffdf6',stroke:'#2a241e','stroke-width':1.6},G);
  el('path',{d:'M-4,9 L-8,16 L2,9',fill:'#fffdf6',stroke:'#2a241e','stroke-width':1.4},G);[-6,0,6].forEach(x=>el('circle',{cx:x,cy:0,r:1.8,fill:'#2a241e'},G));return G;}
