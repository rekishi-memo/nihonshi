// ===== 律令の税と農民（8〜9世紀）の絵。世界 900×1200：上＝平城京（0-290） 中＝郡家・国府・豪族（330-640） 下＝村と条里の田（680-1200）
const RC={hemp:'#c9b48c',hemp2:'#b09a6e',ochre:'#a98a5a',indigo:'#3f557e',rose:'#b5737a',plum:'#7d5a78',moss:'#7e8a52',soil:'#cdbf96'};

// --- 8世紀の庶民：男（髻を結い、筒袖の上衣にひざ丈の袴）。opt.carry='bundle'|'bow'|'hoe'|'whip'
function figCommoner(par,s,dir,opt){
  opt=opt||{};const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,15);
  const col=opt.col||RC.hemp,col2=opt.col2||RC.hemp2;
  const legs=g(inner,{class:'legs'});
  el('path',{d:'M-4,0 L-4,-17',stroke:'#d9b996','stroke-width':3.4,'stroke-linecap':'round'},legs);
  el('path',{d:'M5,0 L4,-17',stroke:'#d9b996','stroke-width':3.4,'stroke-linecap':'round'},legs);
  el('path',{d:'M-8,0.5h7M2,0.5h7',stroke:'#6b5434','stroke-width':2},legs); // 草鞋
  el('path',{d:'M-10,-16 L-11,-30 L12,-30 L11,-16Z',fill:col2},inner); // 袴
  el('path',{d:'M-12,-30 C-14,-40 -13,-48 -10,-54 Q0,-58 10,-54 C13,-48 14,-40 12,-30Z',fill:col,stroke:'#7a6440','stroke-width':.6},inner); // 上衣
  el('path',{d:'M-6,-54 L0,-44 L6,-54',fill:'none',stroke:'#7a6440','stroke-width':1},inner);
  el('path',{d:'M-12,-33 L12,-33',stroke:'#6d5434','stroke-width':1.6},inner); // 帯
  const arm=g(inner,{class:'arm'});
  el('path',{d:'M7,-50 L16,-38',stroke:col,'stroke-width':5.5,'stroke-linecap':'round'},arm);
  el('circle',{cx:17,cy:-36,r:2.2,fill:'#e7cfb3'},arm);
  if(opt.carry==='hoe'){el('path',{d:'M12,-46 L22,-6',stroke:'#7a5734','stroke-width':1.8},arm);el('path',{d:'M19,-10 L28,-4 L25,2 L16,-4Z',fill:'#5b5f66'},arm);}
  if(opt.carry==='whip'){el('path',{d:'M17,-36 Q30,-50 36,-66',fill:'none',stroke:'#5a3f2a','stroke-width':1.8},arm);}
  if(opt.carry==='bow'){el('path',{d:'M-14,-66 Q-26,-38 -14,-8',fill:'none',stroke:'#5a3f2a','stroke-width':2.2},inner);el('path',{d:'M-14,-66 L-14,-8',stroke:'#d8cfb8','stroke-width':.6},inner);
    el('rect',{x:8,y:-56,width:6,height:22,rx:2,fill:'#6b4a31',transform:'rotate(14 11 -45)'},inner);[0,1,2].forEach(i=>el('path',{d:`M${10+i*1.5},-58 l${1+i},-7`,stroke:'#e9e0c8','stroke-width':1},inner));}
  if(opt.carry==='bundle'){const b=g(inner);el('rect',{x:-19,y:-62,width:13,height:30,rx:3,fill:'#efe6cf',stroke:'#9b8558','stroke-width':.8},b);
    el('path',{d:'M-19,-54h13M-19,-44h13',stroke:'#7a6440','stroke-width':1.2},b);el('path',{d:'M-8,-58 L6,-50',stroke:'#6d5434','stroke-width':1.4},b);G._bundle=b;}
  face(inner,0,-63,7,1);
  el('path',{d:'M-6,-67 Q0,-73 7,-67 L7,-64 Q0,-69 -6,-64Z',fill:'#1e1c1b'},inner);
  el('ellipse',{cx:0,cy:-73,rx:3.2,ry:3,fill:'#1e1c1b'},inner); // 髻
  if(opt.old){el('path',{d:'M3,-58 q2,6 -1,10',fill:'none',stroke:'#e9e6e0','stroke-width':2.4},inner);el('path',{d:'M-20,0 L-16,-48',stroke:'#6b4a31','stroke-width':2},inner);}
  G._inner=inner;G._arm=arm;G._legs=legs;return G;
}
// --- 女（髪をうしろで束ね、上衣に長い裳）
function figWoman(par,s,dir,opt){
  opt=opt||{};const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,15);
  el('path',{d:'M-13,0 C-12,-12 -10,-22 -9,-30 L10,-30 C11,-22 13,-12 14,0Z',fill:opt.col2||RC.rose,stroke:'#6e4a4e','stroke-width':.6},inner); // 裳
  for(let i=-8;i<=9;i+=4.5)el('path',{d:`M${i},-28 L${i*1.25},0`,stroke:'#8d5a60','stroke-width':.7,opacity:.7},inner);
  el('path',{d:'M-11,-30 C-13,-40 -12,-48 -9,-53 Q0,-57 9,-53 C12,-48 13,-40 11,-30Z',fill:opt.col||'#d8c9a6',stroke:'#7a6440','stroke-width':.6},inner);
  el('path',{d:'M-6,-53 L0,-44 L6,-53',fill:'none',stroke:'#7a6440','stroke-width':1},inner);
  el('path',{d:'M-11,-31 L11,-31',stroke:'#7d5a78','stroke-width':2},inner);
  el('path',{d:'M7,-49 L13,-36',stroke:opt.col||'#d8c9a6','stroke-width':5,'stroke-linecap':'round'},inner);
  el('path',{d:'M-6,-58 C-12,-58 -12,-44 -8,-36',fill:'none',stroke:'#1e1c1b','stroke-width':3.4,'stroke-linecap':'round'},inner); // 束ねた髪
  face(inner,0,-61,6.6,1);
  el('path',{d:'M-6,-64 Q0,-71 7,-65 L7,-62 Q0,-67 -6,-61Z',fill:'#1e1c1b'},inner);
  if(opt.old){el('path',{d:'M-6,-64 Q0,-71 7,-65 L7,-62 Q0,-67 -6,-61Z',fill:'#cfcac2'},inner);}
  G._inner=inner;return G;
}
function figChild(par,s,dir){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,9);
  el('path',{d:'M-3,0 L-3,-10 M3,0 L3,-10',stroke:'#d9b996','stroke-width':2.6,'stroke-linecap':'round'},inner);
  el('path',{d:'M-8,-10 C-9,-20 -8,-26 -6,-30 Q0,-33 6,-30 C8,-26 9,-20 8,-10Z',fill:'#d3c19a',stroke:'#7a6440','stroke-width':.5},inner);
  face(inner,0,-37,5.6,1);el('path',{d:'M-5,-40 Q0,-45 6,-40',fill:'none',stroke:'#1e1c1b','stroke-width':2.6},inner);
  el('circle',{cx:-5,cy:-41,r:2,fill:'#1e1c1b'},inner);el('circle',{cx:5,cy:-41,r:2,fill:'#1e1c1b'},inner); // みずら風
  G._inner=inner;return G;
}

// --- 平城京：朱雀門と築地、造営現場
function drawCity(par){
  const G=g(par,{id:'city'});
  el('rect',{x:-40,y:-40,width:980,height:340,fill:C.washi},G);el('rect',{x:-40,y:-40,width:980,height:340,fill:'url(#pPaper)'},G);
  el('path',{d:'M-40,150 C80,110 200,120 300,140 C420,100 560,110 640,138 C760,104 860,118 940,140 L940,180 L-40,180Z',fill:'url(#gHillFar)',opacity:.8},G);
  el('rect',{x:-40,y:176,width:980,height:124,fill:'#d8cba4'},G);
  // 朱雀大路
  el('path',{d:'M410,300 L430,236 L470,236 L490,300Z',fill:'#e6dcc0'},G);
  // 築地塀
  const wall=(x1,x2,y)=>{el('rect',{x:x1,y:y-16,width:x2-x1,height:16,fill:'#f1ead6',stroke:'#9b8a66','stroke-width':.7},G);el('rect',{x:x1-3,y:y-21,width:x2-x1+6,height:6,fill:'#59626d'},G);};
  wall(-20,370,236);wall(530,920,236);
  // 朱雀門（二重の門）
  const cx=450,by=236;
  el('rect',{x:cx-86,y:by-6,width:172,height:8,fill:'#cfc4a6'},G);
  for(let i=0;i<=5;i++)el('rect',{x:cx-78+i*31.2-2,y:by-40,width:4,height:36,fill:C.shu},G);
  el('rect',{x:cx-80,y:by-44,width:160,height:6,fill:'#e9e0c8'},G);
  el('path',{d:`M${cx-100},${by-42} L${cx+100},${by-42} L${cx+84},${by-60} L${cx-84},${by-60}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},G);
  el('rect',{x:cx-66,y:by-86,width:132,height:26,fill:'#f1ead6',stroke:'#8d7c5c','stroke-width':.6},G);
  for(let i=0;i<=4;i++)el('rect',{x:cx-62+i*31-1.6,y:by-86,width:3.2,height:26,fill:C.shu},G);
  el('path',{d:`M${cx-92},${by-84} L${cx+92},${by-84} L${cx+70},${by-108} L${cx-70},${by-108}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},G);
  el('path',{d:`M${cx-70},${by-108} L${cx+70},${by-108}`,stroke:'#2f343b','stroke-width':3.4},G);
  el('path',{d:`M${cx-70},${by-108} l-8,-6 M${cx+70},${by-108} l8,-6`,stroke:'#c9a35a','stroke-width':2.4},G); // 鴟尾
  // 奥の宮の屋根
  el('path',{d:'M380,120 L520,120 L500,104 L400,104Z',fill:'#6a717c',opacity:.55},G);
  // 造営現場（右上）
  const S=g(G,{id:'site'});
  el('rect',{x:640,y:200,width:220,height:30,fill:'#c8b88f'},S);
  [660,700,740,780,820].forEach(x=>el('rect',{x:x-2,y:110,width:4,height:116,fill:'#8a6a45'},S));
  [130,160,190].forEach(y=>el('path',{d:`M652,${y} L828,${y}`,stroke:'#8a6a45','stroke-width':2.4},S));
  [[660,110,700,160],[700,160,740,110],[740,110,780,160],[780,160,820,110]].forEach(([a,b,c,d])=>el('path',{d:`M${a},${b} L${c},${d}`,stroke:'#9a7a52','stroke-width':1.6},S));
  for(let i=0;i<4;i++)el('rect',{x:850,y:212-i*7,width:60,height:6,rx:3,fill:'#b18a5a',stroke:'#7a5a32','stroke-width':.6},S); // 材木
  return G;
}

// --- 中段：郡家の正倉、国府、水路の工事、豪族の屋敷
function shoso(par,x,y,s){ // 高床倉庫（校倉）
  const G=g(par,{transform:`translate(${x},${y}) scale(${s})`});
  for(let i=0;i<4;i++)el('rect',{x:-26+i*16,y:-14,width:4,height:14,fill:'#5a3f2a'},G);
  el('path',{d:'M-32,-14 L32,-14 L40,-22 L-24,-22Z',fill:'#6b4a31'},G);
  el('rect',{x:-28,y:-50,width:52,height:30,fill:'#8a6545'},G);
  for(let i=0;i<6;i++)el('path',{d:`M-28,${-48+i*5} h52`,stroke:'#5a3f2a','stroke-width':1.2},G);
  el('path',{d:'M24,-20 L34,-28 L34,-56 L24,-50Z',fill:'#7a5838'},G);
  el('path',{d:'M-36,-48 L28,-48 L42,-62 L-22,-62Z',fill:'#7b6346',stroke:'#4a3a24','stroke-width':1},G);
  el('path',{d:'M-22,-62 L42,-62',stroke:'#4a3a24','stroke-width':3},G);
  return G;
}
function drawMiddle(par){
  const G=g(par,{id:'middle'});
  el('rect',{x:-40,y:300,width:980,height:360,fill:C.washi},G);el('rect',{x:-40,y:300,width:980,height:360,fill:'url(#pPaper)'},G);
  el('path',{d:'M-40,400 C60,360 180,372 260,392 C380,350 520,356 600,388 C720,352 840,360 940,384 L940,430 L-40,430Z',fill:'url(#gHill)',stroke:'#4f7a52','stroke-width':1.2},G);
  el('rect',{x:-40,y:428,width:980,height:232,fill:RC.soil},G);el('rect',{x:-40,y:428,width:980,height:232,fill:'url(#pPaper)',opacity:.5},G);
  // 郡家（左）：囲いと正倉
  el('path',{d:'M40,600 L300,600 L330,560 L70,560Z',fill:'#d8cba4',stroke:'#a89668','stroke-width':.8},G);
  [[110,592,1],[190,592,1],[270,592,1]].forEach(a=>shoso(G,...a));
  // 国府（右）
  const kx=600,ky=520;
  el('path',{d:`M${kx-20},${ky+10} L${kx+190},${ky+10} L${kx+214},${ky-24} L${kx+4},${ky-24}Z`,fill:'#d8cba4',stroke:'#a89668','stroke-width':.8},G);
  el('rect',{x:kx+30,y:ky-42,width:120,height:30,fill:'#f3ecd9',stroke:'#8d7c5c','stroke-width':.6},G);
  for(let i=0;i<=6;i++)el('rect',{x:kx+30+i*20-1.6,y:ky-42,width:3.2,height:30,fill:C.shu},G);
  el('path',{d:`M${kx+18},${ky-40} L${kx+162},${ky-40} L${kx+186},${ky-70} L${kx+42},${ky-70}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},G);
  el('path',{d:`M${kx+42},${ky-70} L${kx+186},${ky-70}`,stroke:'#2f343b','stroke-width':3},G);
  // 水路の工事（国府の下）
  W.canal=el('path',{d:'M560,600 C640,590 720,610 800,596 C840,590 880,600 940,598',fill:'none',stroke:'#7a6440','stroke-width':14,'stroke-linecap':'round'},G);
  W.canalWater=el('path',{d:'M560,600 C640,590 720,610 800,596 C840,590 880,600 940,598',fill:'none',stroke:'#7da0bf','stroke-width':8,'stroke-linecap':'round','stroke-dasharray':'400 400','stroke-dashoffset':400},G);
  // 豪族の屋敷（右上、柵で囲う）
  el('path',{d:'M760,452 L900,452 L912,436 L772,436Z',fill:'#d1c49e'},G);
  for(let x=764;x<=904;x+=8)el('path',{d:`M${x},452 v-14`,stroke:'#6b4a31','stroke-width':1.6},G);
  house(G,834,446,1.6);
  pine(G,40,430,.8);pine(G,520,432,.7);tree(G,350,440,.8);
  return G;
}
// --- 道（村→郡家の前→国府の前→朱雀門）
const ROAD=[[230,1010],[300,880],[360,720],[420,600],[440,470],[450,330],[450,240]];
function drawRoad(par){
  const d='M'+ROAD.map(p=>p.join(',')).join(' L');
  el('path',{d,fill:'none',stroke:'#e6dbbe','stroke-width':16,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.95},par);
  el('path',{d,fill:'none',stroke:'#cdbf9a','stroke-width':1,'stroke-dasharray':'2 7'},par);
}
// --- 下段：村と条里の田
const JO=[470,1180],JU=[400,0],JV=[150,-420];const J=obl(JO,JU,JV); // 条里の区画（右下）
function drawVillageFields(par){
  const G=g(par,{id:'vfields'});
  el('rect',{x:-40,y:640,width:980,height:600,fill:'url(#gSky)'},G);
  el('path',{d:'M-40,760 C60,712 160,722 240,744 C340,706 460,712 540,742 C640,706 780,712 940,744 L940,790 L-40,790Z',fill:'url(#gHill)',stroke:'#4f7a52','stroke-width':1.2},G);
  RNG=21;for(let i=0;i<50;i++){el('circle',{cx:-30+rnd()*960,cy:732+rnd()*44,r:1.2+rnd()*1.2,fill:'#2f5a3c',opacity:.7},G);}
  el('rect',{x:-40,y:780,width:980,height:460,fill:RC.soil},G);el('rect',{x:-40,y:780,width:980,height:460,fill:'url(#pPaper)',opacity:.6},G);
  // 条里：6×6 の坪
  const cells=[];const n=6;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const m=.02,a=J(i/n+m,j/n+m),b=J((i+1)/n-m,j/n+m),c=J((i+1)/n-m,(j+1)/n-m),d=J(i/n+m,(j+1)/n-m);
    const cg=g(G);const rice=el('path',{d:P([a,b,c,d]),fill:'url(#gRice)'},cg);
    const wild=el('path',{d:P([a,b,c,d]),fill:'#b6a777',opacity:0},cg);
    const grass=g(cg,{opacity:0});RNG=31+i*7+j*11;for(let k=0;k<5;k++){const p=J(i/n+rnd()/n,j/n+rnd()/n);el('path',{d:`M${p[0]},${p[1]} l-3,-7 M${p[0]},${p[1]} l1,-9 M${p[0]},${p[1]} l4,-6`,stroke:'#7d7a3c','stroke-width':1.2,'stroke-linecap':'round'},grass);}
    el('path',{d:P([a,b,c,d]),fill:'none',stroke:'#e0d3a6','stroke-width':2},cg);
    cells.push({rice,wild,grass,i,j});
  }
  el('path',{d:P([J(0,0),J(1,0),J(1,1),J(0,1)]),fill:'none',stroke:'#8a7a50','stroke-width':1.6},G);
  // 村（掘立柱の家）
  [[70,930,1.05],[150,912,.95],[60,1010,1.1],[150,1000,.9]].forEach(([x,y,s])=>house(G,x,y,s));
  pine(G,250,930,.8);tree(G,20,960,.8);tree(G,880,800,.8);
  return {G,cells};
}

// --- 戸籍（たて書きの帳簿）。entries: [[続柄, 名, 年, 区分], ...]。右から左へ並べる
function koseki(par,x,y,w,h,title,entries,opt){
  opt=opt||{};const G=g(par);
  el('rect',{x:x+3,y:y+4,width:w,height:h,rx:3,fill:'#000',opacity:.18},G);
  el('rect',{x,y,width:w,height:h,rx:3,fill:'#f4ecd6',stroke:'#a58d5c','stroke-width':1},G);
  el('rect',{x,y,width:w,height:h,fill:'url(#pPaper)'},G);
  el('rect',{x:x+w-14,y:y-4,width:10,height:h+8,rx:4,fill:'#6b4a31'},G); // 軸
  const fs=opt.fs||12,colw=opt.colw||(fs*1.9);
  const tt=g(G);[...title].forEach((ch,i)=>{const t=el('text',{x:x+w-28,y:y+18+i*fs*1.12,'text-anchor':'middle','font-size':fs,fill:'#3a2a1c','font-weight':700,class:'mincho'},tt);t.textContent=ch;});
  const rows=[];
  entries.forEach((e,k)=>{const cx=x+w-28-colw*(k+1)-(opt.gap||8);if(cx<x+8)return;
    const col=g(G);let yy=y+16;const parts={};
    e.forEach((seg,si)=>{const sg=g(col);[...seg].forEach(ch=>{const t=el('text',{x:cx,y:yy+fs*.9,'text-anchor':'middle','font-size':fs,fill:'#2a241e',class:'mincho'},sg);t.textContent=ch;yy+=fs*1.08;});yy+=fs*.6;parts[si]=sg;});
    rows.push({col,parts,cx,y0:y+12,y1:yy});});
  G._rows=rows;return G;
}
// 負担のブロック（人の頭の上に積む）
const BURDEN=[['租','#d8b552'],['調','#5a73a8'],['庸','#8a6fb0'],['雑徭','#9a6b45'],['兵役','#b8402f']];
