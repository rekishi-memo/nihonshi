// ===== 絵（大和絵風）。座標は世界 900×1200。上段=本家(0-300) 中段=領家(300-615) 下段=荘園(615-1200)
const NS='http://www.w3.org/2000/svg';
function el(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function g(par,at){return el('g',at||{},par);}
function P(pts){return pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('')+'Z';}
// 斜めの投影（吹抜屋台・地面）：原点 o、U方向、V方向
function obl(o,U,V){return (u,v)=>[o[0]+U[0]*u+V[0]*v,o[1]+U[1]*u+V[1]*v];}
let RNG=1;function rnd(){RNG=(RNG*16807)%2147483647;return (RNG-1)/2147483646;}
const C={washi:'#efe5cf',ink:'#26221e',gold:'#d9b765',gold2:'#b8913f',shu:'#c0432c',gun:'#2f5a8a',roku:'#5f8f6a',wood:'#6b4a31',wood2:'#8a6545',skin:'#f6ead9',straw:'#cdb070'};

function defs(svg){
  const d=el('defs',{},svg);
  const lg=(id,stops,x2,y2)=>{const l=el('linearGradient',{id,x1:0,y1:0,x2:x2??0,y2:y2??1},d);stops.forEach(([o,c,a])=>el('stop',{offset:o,'stop-color':c,'stop-opacity':a??1},l));return l;};
  lg('gMist',[[0,'#f2dc98'],[.5,'#dcbc68'],[1,'#c49b45']]);
  lg('gHill',[[0,'#7fa77a'],[1,'#a9c493']]);
  lg('gHillFar',[[0,'#8fae9e'],[1,'#c3d2b4']]);
  lg('gRiver',[[0,'#3c6a9a'],[1,'#2a4f7c']],1,0);
  lg('gWater',[[0,'#bcd0d6'],[1,'#93afbd']]);
  lg('gRice',[[0,'#9cbc5e'],[1,'#7d9f45']]);
  lg('gRobeBlack',[[0,'#34312f'],[1,'#151414']]);
  lg('gFloor',[[0,'#b48a5c'],[1,'#9a7046']],1,1);
  lg('gTatami',[[0,'#d8c88e'],[1,'#c4b273']],1,1);
  lg('gBeam',[[0,'#8fc0ec',0],[.35,'#9fcbf2',.55],[1,'#9fcbf2',0]]);
  lg('gBeamH',[[0,'#a8d4fa',0],[.5,'#b9dcfb',.75],[1,'#a8d4fa',0]],1,0);
  lg('gMaskV',[[0,'#fff',0],[.18,'#fff',1],[.8,'#fff',1],[1,'#fff',0]]);
  {const mk=el('mask',{id:'mV',maskContentUnits:'objectBoundingBox'},d);el('rect',{width:1,height:1,fill:'url(#gMaskV)'},mk);}
  lg('gWall',[[0,'#bfe0ff',0],[1,'#8fc6f5',.55]]);
  lg('gDome',[[0,'#a9d2f5',.0],[1,'#7fb4e6',.42]]);
  lg('gSea',[[0,'#24456e'],[1,'#1b3456']]);
  lg('gLand',[[0,'#e8dcc0'],[1,'#d9caa4']]);
  lg('gSky',[[0,'#e9e2cd'],[1,'#f1ead7']]);
  const rg=el('radialGradient',{id:'gVig',cx:.5,cy:.5,r:.75},d);
  el('stop',{offset:.6,'stop-color':'#000','stop-opacity':0},rg);el('stop',{offset:1,'stop-color':'#3a2a10','stop-opacity':.28},rg);
  const rg2=el('radialGradient',{id:'gGlow',cx:.5,cy:.5,r:.5},d);
  el('stop',{offset:0,'stop-color':'#fff6cf','stop-opacity':.95},rg2);el('stop',{offset:1,'stop-color':'#f2d27a','stop-opacity':0},rg2);
  // 金箔の小さな四角
  const pt=el('pattern',{id:'pLeaf',width:22,height:22,patternUnits:'userSpaceOnUse'},d);
  el('rect',{x:2,y:3,width:9,height:9,fill:'#f6e4a6',opacity:.35,transform:'rotate(8 6 7)'},pt);
  el('rect',{x:13,y:13,width:7,height:7,fill:'#a9832f',opacity:.18},pt);
  // 和紙の繊維（あとで canvas のノイズで置きかえ）
  el('pattern',{id:'pPaper',width:256,height:256,patternUnits:'userSpaceOnUse'},d);
  // 御簾の簾
  const ms=el('pattern',{id:'pMisu',width:4,height:30,patternUnits:'userSpaceOnUse'},d);
  el('rect',{width:4,height:30,fill:'#d9c48d'},ms);el('rect',{width:1.1,height:30,fill:'#a88b4e',opacity:.65},ms);
  // 畳の目
  const tt=el('pattern',{id:'pTatami',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'skewX(-36)'},d);
  el('rect',{width:6,height:6,fill:'#d4c287'},tt);el('rect',{width:6,height:1,fill:'#b9a66b',opacity:.6},tt);
  // 板敷
  const fl=el('pattern',{id:'pFloor',width:200,height:16,patternUnits:'userSpaceOnUse',patternTransform:'skewX(-36)'},d);
  el('rect',{width:200,height:16,fill:'#a77d51'},fl);el('rect',{y:15,width:200,height:1.2,fill:'#6e4c2e',opacity:.5},fl);
  // 茅葺き
  const th=el('pattern',{id:'pThatch',width:5,height:7,patternUnits:'userSpaceOnUse'},d);
  el('rect',{width:5,height:7,fill:'#8c7149'},th);el('path',{d:'M0,7L2.5,0',stroke:'#6b5434','stroke-width':.9},th);
  // 瓦
  const kw=el('pattern',{id:'pTile',width:7,height:6,patternUnits:'userSpaceOnUse'},d);
  el('rect',{width:7,height:6,fill:'#5c6570'},kw);el('rect',{width:1.6,height:6,fill:'#434a54'},kw);
  return d;
}

// 和紙のノイズを canvas で作り、pattern に入れる
function paperNoise(svg){
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');const im=x.createImageData(256,256);
  for(let i=0;i<im.data.length;i+=4){const v=200+rnd()*55;im.data[i]=v;im.data[i+1]=v*0.96;im.data[i+2]=v*0.86;im.data[i+3]=rnd()<.5?18:0;}
  x.putImageData(im,0,0);
  x.strokeStyle='rgba(120,95,50,.10)';x.lineWidth=.6;
  for(let i=0;i<90;i++){x.beginPath();const a=rnd()*256,b=rnd()*256;x.moveTo(a,b);x.quadraticCurveTo(a+rnd()*30-15,b+rnd()*30-15,a+rnd()*40-20,b+rnd()*40-20);x.stroke();}
  const pt=svg.querySelector('#pPaper');el('image',{href:cv.toDataURL(),width:256,height:256},pt);
}

// ===== 霞（すやり霞）
function mistD(x,y,w,h,seed){
  const r=h/2,n=Math.max(2,Math.round(w/130));RNG=seed||5;let d=`M${x+r},${y}`;
  for(let i=1;i<=n;i++){const x1=x+r+(w-2*r)*i/n,xc=x+r+(w-2*r)*(i-.5)/n;d+=` Q${xc.toFixed(1)},${(y-h*(.10+rnd()*.12)).toFixed(1)} ${x1.toFixed(1)},${y}`;}
  d+=` A${r},${r} 0 0 1 ${x+w-r},${y+h}`;
  for(let i=n-1;i>=0;i--){const x1=x+r+(w-2*r)*i/n,xc=x+r+(w-2*r)*(i+.5)/n;d+=` Q${xc.toFixed(1)},${(y+h+h*(.06+rnd()*.12)).toFixed(1)} ${x1.toFixed(1)},${y+h}`;}
  return d+` A${r},${r} 0 0 1 ${x+r},${y}Z`;
}
function mist(par,x,y,w,h){
  const G=g(par),sd=Math.round(x*7+y*3+w)%997+1,d=mistD(x,y,w,h,sd);
  el('path',{d:mistD(x+3,y+4,w,h,sd),fill:'#8a6a2a',opacity:.16},G);
  el('path',{d,fill:'url(#gMist)'},G);
  el('path',{d,fill:'url(#pLeaf)'},G);
  el('path',{d:mistD(x+h*.4,y+h*.14,w-h*.8,h*.3,sd+1),fill:'#fff6d2',opacity:.38},G);
  el('path',{d,fill:'none',stroke:'#a9822f','stroke-width':1,opacity:.5},G);
  return G;
}
// ===== 顔（引目鉤鼻）
function face(par,x,y,r,dir){ // dir 1=右向き
  const G=g(par);
  el('ellipse',{cx:x,cy:y,rx:r*.86,ry:r,fill:C.skin,stroke:'#b9a58a','stroke-width':.5},G);
  el('path',{d:`M${x+dir*r*.05},${y-r*.18}l${dir*r*.42},${-r*.02}`,stroke:C.ink,'stroke-width':Math.max(.6,r*.09),'stroke-linecap':'round'},G);
  el('path',{d:`M${x+dir*r*.62},${y-r*.05}q${dir*r*.22},${r*.25} ${-dir*r*.02},${r*.3}`,fill:'none',stroke:'#7a6450','stroke-width':Math.max(.4,r*.06)},G);
  el('ellipse',{cx:x+dir*r*.5,cy:y+r*.52,rx:r*.09,ry:r*.05,fill:'#b0302a'},G);
  return G;
}

// ===== 人物（立ち姿）：原点は足もと。s=大きさ、dir=向き
function shadow(G,w){el('ellipse',{cx:2,cy:0,rx:w,ry:w*.22,fill:'#3a2c18',opacity:.22},G);}
function figMonk(par,x,y,s,dir){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});shadow(G,24);
  el('path',{d:'M-15,-58 C-22,-40 -26,-14 -25,0 L23,0 C22,-16 19,-40 13,-58 Q0,-64 -15,-58Z',fill:'url(#gRobeBlack)'},G);
  el('path',{d:'M-14,-56 L18,-2 L9,0 L-18,-44Z',fill:'#7a5a3a',opacity:.9},G);
  el('path',{d:'M-14,-56 L18,-2',stroke:'#c9a35a','stroke-width':.8,opacity:.7},G);
  el('path',{d:'M8,-50 C18,-46 26,-40 30,-34 L26,-30 C20,-36 12,-40 6,-42Z',fill:'#2a2826'},G); // 指さす袖
  el('circle',{cx:30,cy:-33,r:2.4,fill:C.skin},G);
  el('path',{d:'M-10,0h8M4,0h8',stroke:'#111','stroke-width':2.4},G);
  face(G,1,-68,8.6,1);
  el('path',{d:'M-7,-74 Q1,-80 9,-74',fill:'none',stroke:'#9aa0a6','stroke-width':2.6,opacity:.55},G); // 剃髪
  return G;
}
function figFarmer(par,x,y,s,dir,col){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});shadow(G,16);
  el('path',{d:'M-4,0 L-3,-20 M5,0 L4,-20',stroke:'#d9b996','stroke-width':3.2,'stroke-linecap':'round'},G);
  el('path',{d:'M-12,-46 C-15,-34 -14,-24 -12,-18 L14,-18 C15,-26 14,-36 10,-46 Q0,-50 -12,-46Z',fill:col||'#a98a5a'},G);
  el('path',{d:'M-12,-30 L13,-30',stroke:'#6d5434','stroke-width':1.6},G);
  const arm=g(G,{class:'arm'});
  el('path',{d:'M6,-42 L18,-34',stroke:col||'#a98a5a','stroke-width':5,'stroke-linecap':'round'},arm);
  el('path',{d:'M14,-48 L24,-8',stroke:'#7a5734','stroke-width':1.8},arm);
  el('path',{d:'M21,-12 L30,-6 L27,0 L18,-6Z',fill:'#5b5f66'},arm);
  face(G,0,-54,6.4,1);
  el('path',{d:'M-6,-58 Q-4,-70 4,-68 Q7,-62 6,-58Z',fill:'#1e1c1b'},G); // 萎烏帽子
  return G;
}
function figEnvoy(par,x,y,s,dir,carry){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});shadow(G,15);
  el('path',{d:'M-9,0 L-7,-22 L8,-22 L10,0Z',fill:'#6b6e74'},G);
  el('path',{d:'M-12,-0.5h7M5,-0.5h7',stroke:'#111','stroke-width':2.2},G);
  el('path',{d:'M-13,-50 C-17,-38 -16,-26 -13,-20 L14,-20 C16,-28 15,-40 11,-50 Q0,-54 -13,-50Z',fill:'#8a3b2a'},G);
  el('circle',{cx:-4,cy:-40,r:1.3,fill:'#f3e6d0'},G);el('circle',{cx:5,cy:-32,r:1.3,fill:'#f3e6d0'},G);
  if(carry){bale(G,-2,-56,.9);el('path',{d:'M-8,-46 L-6,-58',stroke:'#8a3b2a','stroke-width':5,'stroke-linecap':'round'},G);}
  else{el('path',{d:'M8,-44 L20,-38',stroke:'#8a3b2a','stroke-width':5,'stroke-linecap':'round'},G);el('rect',{x:18,y:-44,width:4,height:12,rx:1.5,fill:'#efe2c4',stroke:'#9b8558','stroke-width':.6},G);}
  face(G,0,-58,7,1);
  el('path',{d:'M-6,-62 L-4,-78 Q3,-80 6,-74 L6,-62Z',fill:'#1b1a19'},G); // 立烏帽子
  return G;
}
function figSamurai(par,x,y,s,dir){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});shadow(G,20);
  el('path',{d:'M-16,0 C-14,-10 -12,-18 -11,-24 L12,-24 C13,-18 15,-10 17,0Z',fill:'#283a63'},G);
  el('path',{d:'M-16,-0.5h9M7,-0.5h10',stroke:'#111','stroke-width':2.4},G);
  el('path',{d:'M-15,-58 C-20,-46 -20,-32 -15,-22 L15,-22 C19,-32 19,-46 14,-58 Q0,-63 -15,-58Z',fill:'#2f4675'},G);
  el('path',{d:'M-15,-58 L0,-40 L14,-58',fill:'none',stroke:'#c9b37a','stroke-width':1.2},G);
  el('path',{d:'M-24,-26 Q-4,-34 22,-36',stroke:'#1a1a1a','stroke-width':3,'stroke-linecap':'round',fill:'none'},G); // 太刀
  el('path',{d:'M-2,-31 l4,-1',stroke:C.gold,'stroke-width':3},G);
  el('path',{d:'M10,-50 C18,-44 20,-36 18,-30 L13,-30 C13,-36 10,-42 6,-44Z',fill:'#27395f'},G);
  face(G,0,-68,8.4,1);
  el('path',{d:'M-8,-72 Q-6,-84 6,-82 Q10,-78 2,-76 Q8,-74 8,-70 L-8,-70Z',fill:'#1b1a19'},G); // 折烏帽子
  return G;
}
// 座った貴族（束帯・黒袍）
function figNoble(par,x,y,s,dir){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});
  el('path',{d:'M-40,0 C-58,-2 -86,4 -98,12 L-30,14 Z',fill:'#ece3cf',stroke:'#b8a880','stroke-width':.6},G); // 下襲の裾
  el('path',{d:'M-34,2 C-44,-20 -36,-56 -16,-64 Q0,-70 16,-62 C30,-52 40,-24 44,2 Z',fill:'url(#gRobeBlack)'},G);
  el('path',{d:'M-30,2 Q6,-10 44,2',fill:'none',stroke:'#4a4440','stroke-width':1.2,opacity:.8},G);
  el('path',{d:'M-14,-60 Q0,-48 14,-60',fill:'none',stroke:'#7a7068','stroke-width':1},G);
  el('path',{d:'M6,-40 C16,-36 26,-30 34,-22 L28,-14 C20,-22 12,-28 2,-30Z',fill:'#1d1b1a'},G);
  el('path',{d:'M30,-26 L36,-48',stroke:'#efe6cf','stroke-width':3.4,'stroke-linecap':'round'},G); // 笏
  el('path',{d:'M-4,-62 h10',stroke:'#e9e0c8','stroke-width':2.4},G);
  face(G,2,-74,10,1);
  el('path',{d:'M-8,-80 Q-6,-94 6,-94 Q14,-92 12,-80Z',fill:'#141312'},G); // 冠
  el('path',{d:'M-6,-90 C-22,-92 -34,-80 -40,-64',fill:'none',stroke:'#141312','stroke-width':3.4,'stroke-linecap':'round'},G); // 纓
  return G;
}
function figLayMonk(par,x,y,s,dir){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});
  el('path',{d:'M-34,2 C-44,-20 -36,-54 -16,-62 Q0,-68 16,-60 C30,-50 38,-24 40,2 Z',fill:'#4a4845'},G);
  el('path',{d:'M-16,-58 L28,0 L12,2 L-28,-40Z',fill:'#9a7b45',opacity:.9},G);
  el('path',{d:'M6,-40 C16,-34 24,-28 30,-20 L24,-14 C18,-20 10,-26 2,-30Z',fill:'#3c3a38'},G);
  for(let i=0;i<9;i++)el('circle',{cx:26+Math.cos(i*.7)*5,cy:-20+i*1.6,r:1.4,fill:'#5b3a22'},G); // 数珠
  face(G,2,-72,10,1);
  el('path',{d:'M-7,-80 Q2,-87 11,-80',fill:'none',stroke:'#9aa0a6','stroke-width':3,opacity:.55},G);
  return G;
}

// ===== 米俵
function bale(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s||1})`});
  el('rect',{x:-11,y:-6.5,width:22,height:13,rx:6,fill:C.straw,stroke:'#8d6f3d','stroke-width':.8},G);
  el('path',{d:'M-5,-6.5v13M5,-6.5v13',stroke:'#7a5a2e','stroke-width':1.4},G);
  el('ellipse',{cx:-10.5,cy:0,rx:2.6,ry:6.3,fill:'#b99a5b',stroke:'#8d6f3d','stroke-width':.6},G);
  return G;
}
// ===== 巻物（寄進状・官符）
function scroll(par,x,y,s,seal){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s||1})`});
  el('rect',{x:-18,y:-9,width:36,height:18,rx:2,fill:'#f6efdd',stroke:'#a58d5c','stroke-width':.8},G);
  for(let i=0;i<4;i++)el('path',{d:`M${-12+i*7},-5v10`,stroke:'#3a332b','stroke-width':.9,opacity:.55},G);
  el('rect',{x:-21,y:-10,width:5,height:20,rx:2,fill:'#6b4a31'},G);
  if(seal){el('rect',{x:4,y:-6,width:11,height:11,fill:C.shu,opacity:.9},G);}
  return G;
}

// ===== 木（松）
function pine(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s})`});
  el('path',{d:'M0,0 C-2,-14 4,-26 0,-40 C-4,-52 6,-60 10,-70',fill:'none',stroke:'#5a3f2a','stroke-width':4.5,'stroke-linecap':'round'},G);
  [[-12,-42,20,7],[14,-56,22,7],[-2,-72,18,6],[16,-34,16,6]].forEach(([cx,cy,rx,ry])=>{
    el('ellipse',{cx,cy,rx,ry,fill:'#2f5a3c'},G);el('ellipse',{cx,cy:cy-2,rx:rx*.86,ry:ry*.55,fill:'#3f7350'},G);
    for(let i=-rx+4;i<rx-3;i+=4)el('path',{d:`M${cx+i},${cy-ry+1}l1.2,-2.5`,stroke:'#1f3d29','stroke-width':.8},G);});
  return G;
}
function tree(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s})`});
  el('path',{d:'M0,0 L0,-18',stroke:'#5a3f2a','stroke-width':3},G);
  el('circle',{cx:0,cy:-28,r:13,fill:'#4d7a4a'},G);el('circle',{cx:-7,cy:-22,r:9,fill:'#5c8a55'},G);el('circle',{cx:7,cy:-24,r:9,fill:'#3f6b40'},G);
  for(let i=0;i<6;i++)el('circle',{cx:-9+i*3.6,cy:-34+((i*7)%5),r:1.1,fill:'#2b4a2c'},G);
  return G;
}
// ===== 茅葺きの家（斜めから）
function house(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s})`});
  el('path',{d:'M-20,0 L20,0 L30,-10 L-10,-10Z',fill:'#7a6448'},G); // 地面の影
  el('path',{d:'M-18,0 L-18,-16 L18,-16 L18,0Z',fill:'#c9b48c',stroke:'#8b7350','stroke-width':.6},G);
  el('path',{d:'M18,0 L28,-8 L28,-24 L18,-16Z',fill:'#b39d74',stroke:'#8b7350','stroke-width':.6},G);
  el('rect',{x:-6,y:-12,width:8,height:12,fill:'#4b3a2a'},G);
  el('path',{d:'M-23,-14 L-6,-34 L12,-36 L32,-22 L22,-12Z',fill:'url(#pThatch)',stroke:'#5d4a30','stroke-width':.8},G);
  el('path',{d:'M-6,-34 L12,-36',stroke:'#4a3a24','stroke-width':2.4},G);
  return G;
}

// ===== 背景：下段（肥後の荘園）
const EO=[230,1160],EU=[460,0],EV=[200,-320]; const E=obl(EO,EU,EV); // 荘園の範囲（牓示の四すみ）
function drawLand(par){
  const G=g(par,{id:'land'});
  el('rect',{x:-40,y:600,width:980,height:640,fill:'url(#gSky)'},G);
  // 遠い山
  el('path',{d:'M-40,760 C40,690 110,700 170,730 C230,670 320,660 390,712 C450,672 540,650 610,700 C680,660 780,664 940,720 L940,800 L-40,800Z',fill:'url(#gHillFar)',opacity:.9},G);
  // 近い丘（土坡）
  el('path',{d:'M-40,800 C60,742 150,760 230,790 C330,744 430,752 520,790 C620,748 760,744 940,790 L940,840 L-40,840Z',fill:'url(#gHill)',stroke:'#4f7a52','stroke-width':1.4},G);
  RNG=7;for(let i=0;i<70;i++){const x=-30+rnd()*960,y=770+rnd()*50;el('circle',{cx:x,cy:y,r:1.3+rnd()*1.3,fill:'#2f5a3c',opacity:.75},G);} // 点苔
  // 平野
  el('path',{d:'M-40,820 L940,820 L940,1240 L-40,1240Z',fill:'#cdbf96'},G);
  el('path',{d:'M-40,820 L940,820 L940,1240 L-40,1240Z',fill:'url(#pPaper)',opacity:.6},G);
  // 川（左から右下へ）
  el('path',{d:'M-40,880 C40,880 90,900 120,940 C150,990 120,1040 170,1100 C200,1140 260,1170 300,1240 L230,1240 C200,1180 140,1150 120,1100 C80,1040 110,990 90,955 C70,925 30,915 -40,915Z',fill:'url(#gRiver)'},G);
  RNG=3;for(let i=0;i<16;i++){const t=i/15,x=40+t*170+Math.sin(t*6)*18,y=900+t*300;el('path',{d:`M${x},${y} q6,-6 12,0 q-4,-2 -6,2`,fill:'none',stroke:'#e8f0f6','stroke-width':1.3,opacity:.8},G);}
  // 道
  el('path',{d:'M220,870 C200,900 230,960 260,1000 L300,1000',fill:'none',stroke:'#e2d6b0','stroke-width':7,opacity:.8},G);
  return G;
}
// 田（5×4）：状態 0=荒れ地 1=水 2=稲
function drawPaddies(par){
  const G=g(par,{id:'paddies'}),cells=[];const nu=5,nv=4;
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
    const m=.03,a=E(i/nu+m,j/nv+m*1.3),b=E((i+1)/nu-m,j/nv+m*1.3),c=E((i+1)/nu-m,(j+1)/nv-m*1.3),d=E(i/nu+m,(j+1)/nv-m*1.3);
    const cg=g(G);
    const wild=el('path',{d:P([a,b,c,d]),fill:'#b6a777'},cg);
    const water=el('path',{d:P([a,b,c,d]),fill:'url(#gWater)',opacity:0},cg);
    const rice=g(cg,{opacity:0});el('path',{d:P([a,b,c,d]),fill:'url(#gRice)'},rice);
    for(let k=1;k<6;k++){const p=E(i/nu+m+(1/nu-2*m)*k/6,j/nv+m*1.3),q=E(i/nu+m+(1/nu-2*m)*k/6,(j+1)/nv-m*1.3);el('path',{d:`M${p[0]},${p[1]}L${q[0]},${q[1]}`,stroke:'#6b8e3a','stroke-width':1.2,'stroke-dasharray':'2 2.2'},rice);}
    const ripe=g(cg,{opacity:0});el('path',{d:P([a,b,c,d]),fill:'#d8b552'},ripe);
    for(let k=1;k<6;k++){const p=E(i/nu+m+(1/nu-2*m)*k/6,j/nv+m*1.3),q=E(i/nu+m+(1/nu-2*m)*k/6,(j+1)/nv-m*1.3);el('path',{d:`M${p[0]},${p[1]}L${q[0]},${q[1]}`,stroke:'#a8862e','stroke-width':1.3,'stroke-dasharray':'2 2.2'},ripe);}
    const stub=g(cg,{opacity:0});el('path',{d:P([a,b,c,d]),fill:'#b9a26c'},stub);
    for(let k=1;k<6;k++){const p=E(i/nu+m+(1/nu-2*m)*k/6,j/nv+m*1.3),q=E(i/nu+m+(1/nu-2*m)*k/6,(j+1)/nv-m*1.3);el('path',{d:`M${p[0]},${p[1]}L${q[0]},${q[1]}`,stroke:'#8f7a46','stroke-width':1,'stroke-dasharray':'1 4'},stub);}
    const shine=el('path',{d:`M${a[0]+8},${a[1]-4}L${b[0]-10},${b[1]-4}`,stroke:'#f4f8fa','stroke-width':1.5,opacity:0},cg);
    el('path',{d:P([a,b,c,d]),fill:'none',stroke:'#e0d3a6','stroke-width':2.6},cg); // 畦
    // 荒れ地の草
    const grass=g(cg);RNG=11+i*7+j*13;for(let k=0;k<7;k++){const u=i/nu+rnd()/nu,v=j/nv+rnd()/nv,p=E(u,v);el('path',{d:`M${p[0]},${p[1]} l-3,-7 M${p[0]},${p[1]} l1,-9 M${p[0]},${p[1]} l4,-6`,stroke:rnd()<.5?'#7d7a3c':'#8f7a44','stroke-width':1.3,'stroke-linecap':'round'},grass);}
    const ctr=E((i+.5)/nu,(j+.5)/nv);
    cells.push({i,j,wild,water,rice,ripe,stub,shine,grass,ctr,order:(nv-1-j)*nu+i});
  }
  cells.sort((p,q)=>(p.j-q.j)*10+(Math.abs(p.i-2)-Math.abs(q.i-2))); // 手前の真ん中から奥へ
  return {G,cells};
}
function drawBoundary(par){
  const G=g(par,{id:'bound'});const pts=[E(0,0),E(1,0),E(1,1),E(0,1)];
  const line=el('path',{d:P(pts),fill:'none',stroke:'#7a2f22','stroke-width':1.6,'stroke-dasharray':'7 6'},G);
  const posts=pts.map(p=>{const q=g(G);el('ellipse',{cx:p[0],cy:p[1]+1,rx:6,ry:2.4,fill:'#5d4a30',opacity:.5},q);el('rect',{x:p[0]-2.4,y:p[1]-22,width:4.8,height:22,fill:'#6b4a31'},q);el('rect',{x:p[0]-3.4,y:p[1]-24,width:6.8,height:5,fill:'#2a211a'},q);return q;});
  return {G,line,posts,len:2*(460+Math.hypot(200,320))};
}
function drawKokuga(par){ // 国衙（左上）
  const G=g(par,{id:'kokuga'});const o=[28,900];
  el('path',{d:`M${o[0]},${o[1]} L${o[0]+170},${o[1]} L${o[0]+230},${o[1]-80} L${o[0]+60},${o[1]-80}Z`,fill:'#d8cba4',stroke:'#a89668','stroke-width':.8},G); // 敷地
  // 築地塀
  const wall=(a,b)=>{el('path',{d:`M${a[0]},${a[1]} L${b[0]},${b[1]} L${b[0]},${b[1]-12} L${a[0]},${a[1]-12}Z`,fill:'#f1ead6',stroke:'#9b8a66','stroke-width':.7},G);el('path',{d:`M${a[0]-2},${a[1]-12} L${b[0]+2},${b[1]-12} L${b[0]},${b[1]-16} L${a[0]},${a[1]-16}Z`,fill:'#59626d'},G);};
  wall([o[0]+60,o[1]-80],[o[0]+230,o[1]-80]);wall([o[0],o[1]],[o[0]+60,o[1]-80]);
  // 正殿
  const h=[o[0]+70,o[1]-30];
  el('path',{d:`M${h[0]},${h[1]} L${h[0]+90},${h[1]} L${h[0]+90},${h[1]-26} L${h[0]},${h[1]-26}Z`,fill:'#f3ecd9',stroke:'#8d7c5c','stroke-width':.6},G);
  for(let i=0;i<=5;i++)el('rect',{x:h[0]+i*18-1.6,y:h[1]-26,width:3.2,height:26,fill:C.shu},G);
  el('path',{d:`M${h[0]+90},${h[1]} L${h[0]+112},${h[1]-28} L${h[0]+112},${h[1]-50} L${h[0]+90},${h[1]-26}Z`,fill:'#e2d8bf',stroke:'#8d7c5c','stroke-width':.6},G);
  el('path',{d:`M${h[0]-12},${h[1]-24} L${h[0]+102},${h[1]-24} L${h[0]+128},${h[1]-56} L${h[0]+14},${h[1]-56}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':1},G);
  el('path',{d:`M${h[0]+14},${h[1]-56} L${h[0]+128},${h[1]-56}`,stroke:'#2f343b','stroke-width':3.4},G);
  // 門
  const m=[o[0]+150,o[1]+2];
  el('rect',{x:m[0],y:m[1]-22,width:3,height:22,fill:C.shu},G);el('rect',{x:m[0]+22,y:m[1]-22,width:3,height:22,fill:C.shu},G);
  el('path',{d:`M${m[0]-6},${m[1]-20} L${m[0]+31},${m[1]-20} L${m[0]+38},${m[1]-30} L${m[0]+1},${m[1]-30}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':.8},G);
  return G;
}
function drawVillage(par){
  const G=g(par,{id:'village'});
  [[620,858,1],[668,850,.9],[708,866,1.05],[760,852,.92],[572,870,.85]].forEach(([x,y,s])=>house(G,x,y,s));
  G._smoke=[[628,822],[716,830]].map(([x,y])=>el('path',{d:`M${x},${y} c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-26`,fill:'none',stroke:'#f4f1ea','stroke-width':5,'stroke-linecap':'round',opacity:.5},G));
  pine(G,540,860,.8);tree(G,800,862,.9);tree(G,820,880,.7);pine(G,860,840,.9);tree(G,30,1010,1);pine(G,880,1200,1.1);
  return G;
}

// ===== 中段：領家の部屋（吹抜屋台）
const MO=[220,585],MU=[470,0],MV=[150,-200];const M=obl(MO,MU,MV);
function drawRyoke(par){
  const G=g(par,{id:'ryoke'});
  el('rect',{x:-40,y:290,width:980,height:340,fill:C.washi},G);el('rect',{x:-40,y:290,width:980,height:340,fill:'url(#pPaper)'},G);
  // 庭の池と松
  el('path',{d:'M40,560 C70,520 150,520 170,548 C190,580 120,600 70,594 C40,590 30,575 40,560Z',fill:'#5f86ad',stroke:'#3d6185','stroke-width':1},G);
  for(let i=0;i<4;i++)el('path',{d:`M${70+i*22},${552+(i%2)*14} q5,-5 10,0`,fill:'none',stroke:'#e8f0f6','stroke-width':1.2},G);
  pine(G,150,520,.9);pine(G,800,560,.85);
  // 床（板敷）と縁
  const fl=[M(0,0),M(1,0),M(1,1),M(0,1)];
  el('path',{d:P([[fl[0][0]-8,fl[0][1]+10],[fl[1][0]+8,fl[1][1]+10],fl[1],fl[0]]),fill:'#5a3e28'},G);
  el('path',{d:P(fl),fill:'url(#pFloor)',stroke:'#4f3622','stroke-width':1.4},G);
  // 畳（高麗縁）
  const t=[M(.28,.18),M(.78,.18),M(.78,.7),M(.28,.7)];
  el('path',{d:P(t),fill:'url(#pTatami)',stroke:'#f1ece0','stroke-width':5},G);
  el('path',{d:P(t),fill:'none',stroke:'#2a2a2a','stroke-width':1.6,'stroke-dasharray':'3 3'},G);
  // 屏風（奥）
  const sb=[M(.18,.94),M(.86,.94)];const n=6,dx=(sb[1][0]-sb[0][0])/n;
  for(let i=0;i<n;i++){const x=sb[0][0]+i*dx,y=sb[0][1],z=(i%2)?-6:0;
    el('path',{d:P([[x,y+z],[x+dx,y-(i%2?0:6)],[x+dx,y-(i%2?0:6)-62],[x,y+z-62]]),fill:i%2?'#e9dcb6':'#f1e6c6',stroke:'#7a5a3a','stroke-width':1.2},G);
    el('path',{d:`M${x+4},${y+z-18} q${dx*.3},-14 ${dx*.6},-4 t${dx*.3},-6`,fill:'none',stroke:'#7fa77a','stroke-width':2.2,opacity:.8},G);}
  // 柱（前の2本・奥の2本）
  [[0,0],[1,0],[0,1],[1,1]].forEach(([u,v])=>{const p=M(u,v);el('rect',{x:p[0]-3.5,y:p[1]-(v?110:120),width:7,height:v?110:120,fill:'#4f3622'},G);});
  // 巻き上げた御簾（前の上）
  const a=M(0,0),b=M(1,0);el('rect',{x:a[0],y:a[1]-126,width:b[0]-a[0],height:9,rx:4,fill:'#cbb37a',stroke:'#8d7340'},G);
  el('rect',{x:a[0],y:a[1]-131,width:b[0]-a[0],height:6,fill:'#4a2d5a'},G);
  // 高欄
  el('path',{d:`M${a[0]-8},${a[1]+2} L${b[0]+8},${b[1]+2}`,stroke:'#3d2a1a','stroke-width':3},G);
  for(let i=0;i<=12;i++){const p=M(i/12,0);el('path',{d:`M${p[0]},${p[1]+2} v-14`,stroke:'#3d2a1a','stroke-width':1.6},G);}
  el('path',{d:`M${a[0]-8},${a[1]-12} L${b[0]+8},${b[1]-12}`,stroke:'#3d2a1a','stroke-width':2.4},G);
  // 文机
  const d=M(.16,.34);el('path',{d:P([[d[0],d[1]],[d[0]+40,d[1]],[d[0]+52,d[1]-16],[d[0]+12,d[1]-16]]),fill:'#3a2a1c'},G);
  el('path',{d:`M${d[0]+3},${d[1]}v10M${d[0]+37},${d[1]}v10`,stroke:'#2a1d12','stroke-width':2},G);
  return G;
}
// ===== 上段：本家の御所（御簾ごし）
const TO=[180,236],TU=[540,0],TV=[150,-190];const T=obl(TO,TU,TV);
function drawHonke(par){
  const G=g(par,{id:'honke'});
  el('rect',{x:-40,y:-40,width:980,height:350,fill:C.washi},G);el('rect',{x:-40,y:-40,width:980,height:350,fill:'url(#pPaper)'},G);
  // 床
  const fl=[T(0,0),T(1,0),T(1,1),T(0,1)];
  el('path',{d:P([[fl[0][0]-10,fl[0][1]+30],[fl[1][0]+10,fl[1][1]+30],fl[1],fl[0]]),fill:'#7c5838'},G);el('path',{d:P([[fl[0][0]-10,fl[0][1]+30],[fl[1][0]+10,fl[1][1]+30],[fl[1][0]+10,fl[1][1]+36],[fl[0][0]-10,fl[0][1]+36]]),fill:'#4a3220'},G);
  el('path',{d:P(fl),fill:'url(#pFloor)',stroke:'#4f3622','stroke-width':1.4},G);
  // 畳（繧繝縁）
  const t=[T(.3,.35),T(.72,.35),T(.72,.85),T(.3,.85)];
  el('path',{d:P(t),fill:'url(#pTatami)'},G);
  ['#c0392b','#e2b13c','#2e7d5b','#2f5a8a','#7a3e8e'].forEach((c,i)=>el('path',{d:P(t),fill:'none',stroke:c,'stroke-width':7-i*1.3},G));
  // 几帳
  const k=T(.42,.78);
  el('path',{d:`M${k[0]-34},${k[1]-70} L${k[0]+34},${k[1]-70}`,stroke:'#2a1d12','stroke-width':3},G);
  el('path',{d:`M${k[0]},${k[1]} v-74`,stroke:'#2a1d12','stroke-width':3},G);
  for(let i=0;i<5;i++){const x=k[0]-32+i*13;el('path',{d:`M${x},${k[1]-68} l0,60 q6,4 12,0 l0,-60Z`,fill:i%2?'#f0e2d2':'#e8cfc0',stroke:'#a57b6a','stroke-width':.6},G);
    el('path',{d:`M${x+6},${k[1]-60} l0,48`,stroke:'#b0423a','stroke-width':1.2},G);}
  // 柱
  [[0,0],[1,0],[0,1],[1,1]].forEach(([u,v])=>{const p=T(u,v);el('rect',{x:p[0]-3.5,y:p[1]-(v?120:118),width:7,height:v?120:118,fill:'#4f3622'},G);});
  // 御簾（前）
  const a=T(0,0),b=T(1,0),top=a[1]-118,bot=a[1]-6;
  el('rect',{x:a[0]+4,y:top,width:b[0]-a[0]-8,height:bot-top,fill:'url(#pMisu)',opacity:.97},G);
  for(let y=top+22;y<bot;y+=26)el('path',{d:`M${a[0]+4},${y}H${b[0]-4}`,stroke:'#7a5a32','stroke-width':.8,opacity:.6},G);
  el('rect',{x:a[0]+4,y:top-2,width:b[0]-a[0]-8,height:14,fill:'#4a2d5a'},G); // 帽額
  for(let x=a[0]+18;x<b[0]-10;x+=34)el('circle',{cx:x,cy:top+5,r:3.6,fill:'none',stroke:'#d8c38a','stroke-width':1},G);
  [[.25],[.5],[.75]].forEach(([u])=>{const x=a[0]+(b[0]-a[0])*u;el('path',{d:`M${x},${top+12} v34`,stroke:'#b23a3a','stroke-width':2},G);el('path',{d:`M${x-4},${top+46} l4,10 l4,-10`,fill:'#b23a3a'},G);});
  // 出衣（襲の色目：紅梅）。御簾の下から、袖と裾が床にこぼれる
  const ox=a[0]+(b[0]-a[0])*.55,oy=bot;
  const layers=[['#5e1630'],['#8e2848'],['#b8476a'],['#d97b93'],['#efb3c1'],['#f8e6ea'],['#86ad74']];
  layers.forEach(([c],i)=>{const o=i*5;
    el('path',{d:`M${ox-150+o*1.2},${oy} C${ox-140+o},${oy+16-i*.6} ${ox-60},${oy+24-i*1.4} ${ox+10},${oy+20-i*1.2} C${ox+70},${oy+16-i} ${ox+120-o},${oy+12-i} ${ox+140-o*1.4},${oy} Z`,fill:c,stroke:'#4a1222','stroke-width':.35},G);});
  // 袖口（左の袖）
  [['#5e1630',0],['#b8476a',4],['#efb3c1',8],['#f8e6ea',12]].forEach(([c,o])=>el('path',{d:`M${ox-60+o},${oy} q-6,14 6,18 l22,-2 q6,-8 2,-16Z`,fill:c,stroke:'#4a1222','stroke-width':.35},G));
  el('path',{d:`M${ox+96},${oy+2} l26,-12 l8,12 Z`,fill:'#e7c66a',stroke:'#8d7340','stroke-width':.6},G); // 扇の先
  el('path',{d:`M${ox+100},${oy} l18,-8 M${ox+104},${oy+1} l16,-6`,stroke:'#b3923e','stroke-width':.6},G);
  // 高欄
  el('path',{d:`M${a[0]-10},${a[1]+30} L${b[0]+10},${b[1]+30}`,stroke:'#3d2a1a','stroke-width':3},G);
  for(let i=0;i<=14;i++){const p=T(i/14,0);el('path',{d:`M${p[0]},${p[1]+30} v-12`,stroke:'#3d2a1a','stroke-width':1.6},G);}
  el('path',{d:`M${a[0]-10},${a[1]+18} L${b[0]+10},${b[1]+18}`,stroke:'#3d2a1a','stroke-width':2.4},G);
  return G;
}

// ===== 札（色紙形）
function tag(par,x,y,role,name,opt){
  opt=opt||{};const G=g(par,{class:'tag'});
  const fs=opt.fs||17,w=opt.w||Math.max(role.length*fs*1.02,(name||'').length*fs*.76)+28,h=name?fs*2.55:fs*1.7;
  el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:3,fill:'#fbf6e8',stroke:C.gold2,'stroke-width':1.4},G);
  el('rect',{x:x-w/2+3,y:y-h/2+3,width:w-6,height:h-6,rx:2,fill:'none',stroke:C.gold,'stroke-width':.7},G);
  const r=el('text',{x,y:name?y-fs*.22:y+fs*.36,'text-anchor':'middle','font-size':fs,'font-weight':700,fill:opt.col||'#1d2a4a',class:'mincho'},G);r.textContent=role;
  let n=null;if(name){n=el('text',{x,y:y+fs*.92,'text-anchor':'middle','font-size':fs*.74,fill:'#4a4038',class:'mincho'},G);n.textContent=name;}
  G._w=w;G._h=h;G._role=r;G._name=n;G._x=x;G._y=y;return G;
}
// 史料の短冊（たて書き）
function tanzaku(par,x,y,txt){
  const G=g(par,{class:'tanzaku'});G._x=x;G._y=y;const fs=17,h=txt.length*fs*1.08+26;
  el('rect',{x:x-17,y:y,width:34,height:h,rx:2,fill:'#f4ecd6',stroke:'#a58d5c','stroke-width':1},G);
  el('rect',{x:x-17,y:y,width:34,height:h,fill:'url(#pLeaf)',opacity:.6},G);
  [...txt].forEach((ch,i)=>{const t=el('text',{x,y:y+16+fs+i*fs*1.08-4,'text-anchor':'middle','font-size':fs,fill:'#2a241e',class:'mincho'},G);t.textContent=ch;});
  return G;
}

function keizu(par,x,y,from,to,lab,dotted,w){
  const G=g(par,{class:'keizu'});G._x=x;G._y=y;const fs=19,h=74;w=w||300;
  el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:4,fill:'#fbf6e8',stroke:C.gold2,'stroke-width':1.4},G);
  el('rect',{x:x-w/2+3,y:y-h/2+3,width:w-6,height:h-6,rx:3,fill:'none',stroke:C.gold,'stroke-width':.7},G);
  const tA=el('text',{x:x-w/2+18,y:y+fs*.38,'font-size':fs,'font-weight':700,fill:'#1d2a4a',class:'mincho'},G);tA.textContent=from;
  const tB=el('text',{x:x+w/2-18,y:y+fs*.38,'text-anchor':'end','font-size':fs,'font-weight':700,fill:'#1d2a4a',class:'mincho'},G);tB.textContent=to;
  const x1=x-w/2+18+from.length*fs+10,x2=x+w/2-18-to.length*fs-10;
  const ln=el('path',{d:`M${x1},${y} L${x2},${y}`,stroke:'#5a4a32','stroke-width':2,'stroke-dasharray':dotted?'3 5':'none',fill:'none'},G);
  if(!dotted)el('circle',{cx:(x1+x2)/2,cy:y,r:4,fill:'#fbf6e8',stroke:'#5a4a32','stroke-width':1.6},G);
  el('path',{d:`M${x2-8},${y-6} L${x2},${y} L${x2-8},${y+6}`,stroke:'#5a4a32','stroke-width':2,fill:'none'},G);
  const tl=el('text',{x:(x1+x2)/2,y:y-12,'text-anchor':'middle','font-size':fs*.78,fill:'#8a5a10','font-weight':700,class:'mincho'},G);tl.textContent=lab;
  const tt=el('text',{x:(x1+x2)/2,y:y+24,'text-anchor':'middle','font-size':fs*.62,fill:'#6a5a44',class:'mincho'},G);tt.textContent='時がたつ';
  G._ln=ln;G._len=x2-x1;return G;
}

// 受領（国司の最上席の守）。五位の緋色の袍・冠・笏で立つ
function figZuryo(par,x,y,s,dir){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s*dir},${s})`});shadow(G,20);
  el('path',{d:'M-13,0 C-12,-10 -11,-16 -10,-22 L11,-22 C12,-16 13,-10 14,0Z',fill:'#efe8d6',stroke:'#b9ab88','stroke-width':.6},G); // 表袴
  el('path',{d:'M-14,-0.5h9M6,-0.5h9',stroke:'#111','stroke-width':2.4},G);
  el('path',{d:'M-17,-60 C-24,-44 -24,-28 -19,-18 L19,-18 C24,-28 24,-44 16,-60 Q0,-66 -17,-60Z',fill:'#b8402f'},G); // 緋の袍
  el('path',{d:'M-19,-24 Q0,-28 19,-24',stroke:'#7a2a1e','stroke-width':1.4,fill:'none'},G);
  el('path',{d:'M-17,-60 L0,-48 L16,-60',fill:'none',stroke:'#e9dcc0','stroke-width':1.4},G);
  el('path',{d:'M10,-52 C20,-46 24,-38 22,-30 L16,-30 C16,-36 12,-42 6,-46Z',fill:'#a3382a'},G);
  el('path',{d:'M18,-32 L22,-52',stroke:'#efe6cf','stroke-width':3,'stroke-linecap':'round'},G); // 笏
  face(G,0,-70,8.6,1);
  el('path',{d:'M-8,-75 Q-6,-88 6,-88 Q13,-86 11,-75Z',fill:'#141312'},G); // 冠
  el('path',{d:'M-4,-86 C-18,-88 -26,-78 -30,-64',fill:'none',stroke:'#141312','stroke-width':3,'stroke-linecap':'round'},G);
  return G;
}
