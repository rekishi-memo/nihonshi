// ===== 延久の荘園整理令と荘園公領制の絵。世界 900×1200
//  上＝都（内裏・記録所）0-360　中＝国衙・田所・税所 400-720　下＝一つの国の土地（公領と荘園のます目）760-1170
const EK={kouryo:'#e4cf98',kouryo2:'#cdb57a',shoen:'#a9c48e',shoen2:'#7f9f66',
  own:{ten:'#d9a520',sek:'#6a3e8e',ji:'#b0302a'},gun:'#c9dcee',go:'#f3d08a',ho:'#e9c0c6',bushi:'#f4f1ea'};

// 建てていく建物（床・柱・屋根を別々に持つ）。o・U・V は吹抜屋台と同じ斜めの座標
function buildHall(par,o,U,V,opt){
  opt=opt||{};const R=obl(o,U,V);const G=g(par);
  const fl=[R(0,0),R(1,0),R(1,1),R(0,1)];
  const base=g(G);
  el('path',{d:P([[fl[0][0]-8,fl[0][1]+16],[fl[1][0]+8,fl[1][1]+16],fl[1],fl[0]]),fill:'#8a6545'},base);
  el('path',{d:P(fl),fill:'url(#pFloor)',stroke:'#4f3622','stroke-width':1.2},base);
  const t=[R(.15,.2),R(.85,.2),R(.85,.8),R(.15,.8)];el('path',{d:P(t),fill:'url(#pTatami)',stroke:'#f1ece0','stroke-width':3},base);
  // 文机
  const d=R(.52,.3);const desk=g(base);
  el('path',{d:P([[d[0]-34,d[1]],[d[0]+34,d[1]],[d[0]+44,d[1]-14],[d[0]-24,d[1]-14]]),fill:'#3a2a1c'},desk);
  el('path',{d:`M${d[0]-30},${d[1]}v9M${d[0]+30},${d[1]}v9`,stroke:'#2a1d12','stroke-width':2},desk);
  const pillars=[[0,0],[.5,0],[1,0],[0,1],[1,1]].map(([u,v])=>{const p=R(u,v),h=v?112:120;const pg=g(G);el('rect',{x:p[0]-3.5,y:p[1]-h,width:7,height:h,fill:opt.pillar||'#4f3622'},pg);pg._base=p;return pg;});
  const a=R(0,0),b=R(1,0),c=R(1,1),e=R(0,1);
  const roof=g(G);
  el('path',{d:P([[a[0]-22,a[1]-112],[b[0]+22,b[1]-112],[c[0]+12,c[1]-124],[e[0]-12,e[1]-124]]),fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1.2,opacity:.92},roof);
  el('path',{d:P([[a[0]-22,a[1]-112],[b[0]+22,b[1]-112],[b[0]+22,b[1]-104],[a[0]-22,a[1]-104]]),fill:'#3d4650'},roof);
  el('path',{d:`M${(e[0]+c[0])/2-60},${e[1]-150} L${(e[0]+c[0])/2+60},${e[1]-150} L${c[0]+12},${c[1]-124} L${e[0]-12},${e[1]-124}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},roof);
  el('path',{d:`M${(e[0]+c[0])/2-60},${e[1]-150} L${(e[0]+c[0])/2+60},${e[1]-150}`,stroke:'#2f343b','stroke-width':3.4},roof);
  G._R=R;G._base=base;G._pillars=pillars;G._roof=roof;G._desk=d;return G;
}
// 小さな役所（田所・税所）：柱が立ち、屋根がのる
function smallOffice(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s||1})`});
  const base=g(G);el('path',{d:'M-34,0 L34,0 L46,-14 L-22,-14Z',fill:'#d8cba4',stroke:'#a89668','stroke-width':.7},base);
  const walls=g(G);el('rect',{x:-28,y:-34,width:52,height:30,fill:'#f3ecd9',stroke:'#8d7c5c','stroke-width':.6},walls);
  for(let i=0;i<=4;i++)el('rect',{x:-28+i*13-1.4,y:-34,width:2.8,height:30,fill:C.shu},walls);
  el('path',{d:'M24,-4 L36,-16 L36,-44 L24,-34Z',fill:'#e2d8bf',stroke:'#8d7c5c','stroke-width':.6},walls);
  const roof=g(G);el('path',{d:'M-36,-32 L30,-32 L46,-50 L-20,-50Z',fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},roof);
  el('path',{d:'M-20,-50 L46,-50',stroke:'#2f343b','stroke-width':2.6},roof);
  G._walls=walls;G._roof=roof;return G;
}
// 一つの国の土地：nc×nr のます目。公領（砂色）と荘園（緑）を、上に重ねた面の濃さで切りかえる
function drawBoard(par,o,U,V,nc,nr){
  const R=obl(o,U,V);const G=g(par);const cells=[];
  el('path',{d:P([R(-.03,-.05),R(1.03,-.05),R(1.03,1.04),R(-.03,1.04)]),fill:'#cdbf96',stroke:'#9a8a60','stroke-width':1.2},G);
  el('path',{d:P([R(-.03,-.05),R(1.03,-.05),R(1.03,1.04),R(-.03,1.04)]),fill:'url(#pPaper)',opacity:.6},G);
  for(let j=nr-1;j>=0;j--)for(let i=0;i<nc;i++){
    const m=.035,poly=[R(i/nc+m,j/nr+m),R((i+1)/nc-m,j/nr+m),R((i+1)/nc-m,(j+1)/nr-m),R(i/nc+m,(j+1)/nr-m)];
    const cg=g(G);
    const k=el('path',{d:P(poly),fill:EK.kouryo},cg);
    const tint=el('path',{d:P(poly),fill:EK.gun,opacity:0},cg);
    const s=el('path',{d:P(poly),fill:EK.shoen,opacity:0},cg);
    for(let q=1;q<5;q++){const a=R(i/nc+m+(1/nc-2*m)*q/5,j/nr+m),b=R(i/nc+m+(1/nc-2*m)*q/5,(j+1)/nr-m);el('path',{d:`M${a[0]},${a[1]}L${b[0]},${b[1]}`,stroke:'#8a7a50','stroke-width':.8,'stroke-dasharray':'2 3',opacity:.6},cg);}
    const edge=el('path',{d:P(poly),fill:'none',stroke:'#e9dcb6','stroke-width':2},cg);
    // 名の仕切り（あとで見せる）
    const myo=g(cg,{opacity:0});[1/3,2/3].forEach(f=>{const a=R(i/nc+m+(1/nc-2*m)*f,j/nr+m),b=R(i/nc+m+(1/nc-2*m)*f,(j+1)/nr-m);el('path',{d:`M${a[0]},${a[1]}L${b[0]},${b[1]}`,stroke:'#5a3a10','stroke-width':2.2},myo);});
    const ctr=R((i+.5)/nc,(j+.5)/nr);
    cells.push({i,j,G:cg,k,s,tint,edge,myo,ctr,poly});
  }
  G._cells=cells;G._R=R;return G;
}
// 持ち主の旗（竿と、色のついた旗）
function ownerFlag(par,col){
  const G=g(par);el('ellipse',{cx:0,cy:1,rx:6,ry:2,fill:'#3a2c18',opacity:.3},G);
  el('path',{d:'M0,0 L0,-42',stroke:'#4a3420','stroke-width':2},G);
  const fl=el('path',{d:'M0,-42 L22,-37 L0,-30Z',fill:col,stroke:'#2a1d12','stroke-width':.6},G);G._fl=fl;return G;
}
// 武士の旗（白い旗）
function bushiFlag(par){
  const G=g(par);el('path',{d:'M0,0 L0,-52',stroke:'#3a2a1c','stroke-width':2.2},G);
  el('rect',{x:0,y:-52,width:14,height:28,fill:EK.bushi,stroke:'#7a6a4a','stroke-width':.8},G);
  el('path',{d:'M0,-48 h14 M0,-30 h14',stroke:'#2a2826','stroke-width':1.4},G);return G;
}
// 判（赤い四角に文字）
function hanko(par,txt,size){
  const G=g(par,{opacity:0});const s=size||40,w=Math.max(s,txt.length*s*.42+s*.4);
  el('rect',{x:-w/2,y:-s*.55,width:w,height:s*1.1,rx:4,fill:'rgba(251,246,232,.85)',stroke:'#c0432c','stroke-width':3.4},G);
  const t=el('text',{x:0,y:s*.18,'text-anchor':'middle','font-size':s*.42,'font-weight':800,fill:'#c0432c',class:'mincho'},G);t.textContent=txt;return G;
}
// 小さな札（ます目の上の「新」「書類なし」など）
function badge(par,txt,col){
  const G=g(par,{opacity:0});const w=txt.length*12+14;
  el('rect',{x:-w/2,y:-11,width:w,height:22,rx:11,fill:col||'#5a3a10'},G);
  const t=el('text',{x:0,y:4.5,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#fff',class:'mincho'},G);t.textContent=txt;return G;
}
// 審査の印（虫めがね＋「審査」）
function shinsaMark(par){
  const G=g(par,{opacity:0});
  el('rect',{x:-36,y:-15,width:72,height:30,rx:15,fill:'#2f4a7a'},G);
  el('circle',{cx:-20,cy:-1,r:7,fill:'none',stroke:'#fff','stroke-width':2.4},G);el('path',{d:'M-15,4 L-10,10',stroke:'#fff','stroke-width':2.8,'stroke-linecap':'round'},G);
  const t=el('text',{x:8,y:5.5,'text-anchor':'middle','font-size':15,'font-weight':800,fill:'#fff',class:'mincho'},G);t.textContent='審査';
  G._x2=el('path',{d:'M-30,-12 L30,12 M30,-12 L-30,12',stroke:'#c0432c','stroke-width':4,'stroke-linecap':'round',opacity:0},G);
  return G;
}
// 枡（米を盛った木の枡）
function masu(par,s){
  const G=g(par);const inner=g(G,{transform:`scale(${s||1})`});
  el('path',{d:'M-22,0 L22,0 L22,-26 L-22,-26Z',fill:'#c49a5c',stroke:'#6b4a31','stroke-width':1.2},inner);
  el('path',{d:'M22,0 L34,-10 L34,-36 L22,-26Z',fill:'#a77d48',stroke:'#6b4a31','stroke-width':1.2},inner);
  el('path',{d:'M-22,-26 L22,-26 L34,-36 L-10,-36Z',fill:'#8a6538',stroke:'#6b4a31','stroke-width':1.2},inner);
  el('path',{d:'M-18,-28 Q6,-48 30,-34 Q6,-30 -18,-28Z',fill:'#f6f1e4',stroke:'#c8bfa8','stroke-width':.8},inner);
  el('path',{d:'M-22,-13 L22,-13',stroke:'#6b4a31','stroke-width':.8,opacity:.6},inner);
  G._inner=inner;return G;
}
// 年貢・公事・夫役の品
function iconCloth(par){const G=g(par);el('rect',{x:-12,y:-7,width:24,height:14,rx:7,fill:'#efe6cf',stroke:'#9b8558','stroke-width':.8},G);el('ellipse',{cx:-11,cy:0,rx:3,ry:7,fill:'#ddd0ae',stroke:'#9b8558','stroke-width':.6},G);return G;}
function iconThread(par){const G=g(par);el('ellipse',{cx:0,cy:0,rx:11,ry:7,fill:'#f2e9d8',stroke:'#9b8558','stroke-width':.8},G);for(let i=-8;i<=8;i+=4)el('path',{d:`M${i},-6 q2,6 0,12`,fill:'none',stroke:'#c8b48a','stroke-width':.7},G);return G;}
function iconCharcoal(par){const G=g(par);el('path',{d:'M-12,4 L12,4 L9,-4 L-9,-4Z',fill:'#8a6545',stroke:'#4a3420','stroke-width':.7},G);[[-6,-6],[0,-8],[6,-6]].forEach(([x,y])=>el('ellipse',{cx:x,cy:y,rx:4.5,ry:3.4,fill:'#2a2826'},G));return G;}
function iconRadish(par){const G=g(par);el('path',{d:'M-3,-6 Q0,10 3,-6Z',fill:'#f6f1e4',stroke:'#b9a58a','stroke-width':.6},G);el('path',{d:'M0,-6 l-5,-8 M0,-6 l0,-10 M0,-6 l5,-8',stroke:'#5f8f4a','stroke-width':2},G);return G;}

// ---- art_sekkan.js から写したもの（天皇・吹抜屋台の部屋）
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
