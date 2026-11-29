// ===== 遣唐使の航路（東アジアの地図）。世界の座標は地図そのもの（経度104〜143・緯度22〜50、幅883×高さ784）
// 海は群青に白い波がしら、陸は和紙の色。国の色：唐＝黄土、新羅＝紫、渤海＝緑（教科書 p.41 の地図の色づかいに近づけた）
function drawSeaMap(par){
  const G=g(par,{id:'seamap'});const d=el('defs',{},G);
  const lg=el('linearGradient',{id:'kSea',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#2c5486'},lg);el('stop',{offset:1,'stop-color':'#1d3a62'},lg);
  const wv=el('pattern',{id:'kWave',width:46,height:26,patternUnits:'userSpaceOnUse'},d);
  el('path',{d:'M2,18 q6,-9 12,0 q-3,-3 -6,0 M25,8 q6,-9 12,0 q-3,-3 -6,0',fill:'none',stroke:'#e8f0f6','stroke-width':1.1,opacity:.38},wv);
  el('rect',{x:-600,y:-500,width:2100,height:1900,fill:'url(#kSea)'},G);
  el('rect',{x:-600,y:-500,width:2100,height:1900,fill:'url(#kWave)'},G);
  const cp=el('clipPath',{id:'kLand'},d);el('path',{d:MAPDATA.world+MAPDATA.land+MAPDATA.japan},cp);
  el('path',{d:MAPDATA.world,fill:'#e8dcbc',stroke:'#e8dcbc','stroke-width':.8},G);
  el('path',{d:MAPDATA.land,fill:'#e8dcbc',stroke:'#9a8a60','stroke-width':.7},G);
  // 日本は県ごとの形をつないだデータなので、先に太い線を引き、その上を塗って県境を消す（海岸線だけ残る）
  el('path',{d:MAPDATA.japan,fill:'none',stroke:'#9a8a60','stroke-width':1.4},G);
  el('path',{d:MAPDATA.japan,fill:'#ecdfbe',stroke:'#ecdfbe','stroke-width':.5},G);
  el('rect',{x:-600,y:-500,width:2100,height:1900,fill:'url(#pPaper)',opacity:.55,'clip-path':'url(#kLand)'},G);
  el('path',{d:MAPDATA.lake,fill:'#3a6494'},G);
  // 国の色（陸の上だけ）
  const tint=(pts,col)=>el('path',{d:P(pts),fill:col,opacity:0,'clip-path':'url(#kLand)'},G);
  W.tTang=tint([[-200,250],[455,250],[470,330],[420,380],[470,540],[420,800],[-200,800]],'#c9a040');
  // 対馬海峡で分ける：釜山（x566,y417）は新羅、対馬（x573,y437）と博多は日本
  W.tSilla=tint([[455,330],[560,300],[592,350],[574,410],[562,428],[520,446],[470,452],[440,400]],'#8a64b0');
  W.tBohai=tint([[420,80],[700,40],[760,180],[640,260],[520,290],[440,250]],'#5a9a5a');
  W.tJapan=tint([[598,330],[900,150],[900,700],[560,560],[569,438]],'#d9a24a');
  return G;
}
// 遣唐使船（側面）。網代帆2枚・屋形・朱の高欄
function kShip(par,s,opt){
  opt=opt||{};const G=g(par);const inner=g(G,{transform:`scale(${s})`});
  el('path',{d:'M-30,0 C-26,8 22,8 32,-2 L28,-6 L-28,-6Z',fill:opt.hull||'#5a3e28',stroke:'#2e1f12','stroke-width':.8},inner);
  el('path',{d:'M-28,-6 L28,-6',stroke:'#3a2818','stroke-width':1.4},inner);
  // 屋形
  el('rect',{x:-14,y:-14,width:20,height:8,fill:'#efe6cf',stroke:'#7a5a32','stroke-width':.6},inner);
  el('path',{d:'M-16,-14 L8,-14 L4,-18 L-12,-18Z',fill:'#3d4650'},inner);
  for(let i=0;i<5;i++)el('rect',{x:-13+i*4.4,y:-14,width:1,height:8,fill:C.shu},inner);
  // 帆柱と網代帆
  [[-20,1],[14,1.15]].forEach(([x,k])=>{el('path',{d:`M${x},-6 L${x},${-36*k}`,stroke:'#4a3420','stroke-width':1.3},inner);
    const sail=g(inner);el('rect',{x:x-9*k,y:-34*k,width:18*k,height:22*k,fill:opt.sail||'#d8c08a',stroke:'#8a6a35','stroke-width':.7},sail);
    for(let i=1;i<5;i++)el('path',{d:`M${x-9*k},${-34*k+i*4.4*k} h${18*k}`,stroke:'#9a7a40','stroke-width':.5},sail);
    for(let i=1;i<4;i++)el('path',{d:`M${x-9*k+i*4.5*k},${-34*k} v${22*k}`,stroke:'#9a7a40','stroke-width':.35},sail);});
  if(opt.flag)el('path',{d:'M14,-42 l8,2 l-8,2Z',fill:opt.flag},inner);
  G._inner=inner;return G;
}
// 人物を乗せる台（地図の上に浮かぶ丸い台）
function plate(par,x,y,r){
  const G=g(par);el('ellipse',{cx:x+2,cy:y+r*.62,rx:r*.9,ry:r*.18,fill:'#000',opacity:.25},G);
  el('ellipse',{cx:x,cy:y+r*.5,rx:r,ry:r*.28,fill:'#d9c48d',stroke:C.gold2,'stroke-width':1.2},G);
  el('ellipse',{cx:x,cy:y+r*.46,rx:r*.94,ry:r*.24,fill:'#efe5cf'},G);
  return G;
}
// 立ち姿の貴族（黒の袍・冠・笏）。菅原道真に使う
function figNobleStand(par,s,dir){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,20);
  el('path',{d:'M-13,0 C-12,-10 -11,-16 -10,-22 L11,-22 C12,-16 13,-10 14,0Z',fill:'#efe8d6',stroke:'#b9ab88','stroke-width':.6},inner);
  el('path',{d:'M-14,-0.5h9M6,-0.5h9',stroke:'#111','stroke-width':2.4},inner);
  el('path',{d:'M-17,-60 C-24,-44 -24,-28 -19,-18 L19,-18 C24,-28 24,-44 16,-60 Q0,-66 -17,-60Z',fill:'url(#gRobeBlack)'},inner);
  el('path',{d:'M-19,-24 Q0,-28 19,-24',stroke:'#4a4440','stroke-width':1.2,fill:'none'},inner);
  el('path',{d:'M-17,-60 L0,-48 L16,-60',fill:'none',stroke:'#e9dcc0','stroke-width':1.4},inner);
  el('path',{d:'M10,-52 C20,-46 24,-38 22,-30 L16,-30 C16,-36 12,-42 6,-46Z',fill:'#1d1b1a'},inner);
  el('path',{d:'M18,-32 L22,-52',stroke:'#efe6cf','stroke-width':3,'stroke-linecap':'round'},inner);
  face(inner,0,-70,8.6,1);
  el('path',{d:'M-8,-75 Q-6,-88 6,-88 Q13,-86 11,-75Z',fill:'#141312'},inner);
  el('path',{d:'M-4,-86 C-18,-88 -26,-78 -30,-64',fill:'none',stroke:'#141312','stroke-width':3,'stroke-linecap':'round'},inner);
  el('path',{d:'M-2,-62 q2,5 1,9',fill:'none',stroke:'#2a2826','stroke-width':1.6},inner); // ひげ
  G._inner=inner;return G;
}
// 船乗り（水手）：はちまき、袖をまくる
function figSailor(par,s,dir){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});
  el('path',{d:'M-4,0 L-4,-16 M5,0 L4,-16',stroke:'#d9b996','stroke-width':3.4,'stroke-linecap':'round'},inner);
  el('path',{d:'M-10,-15 L-11,-28 L12,-28 L11,-15Z',fill:'#5f6f8a'},inner);
  el('path',{d:'M-12,-28 C-14,-40 -13,-48 -10,-54 Q0,-58 10,-54 C13,-48 14,-40 12,-28Z',fill:'#c9b58c',stroke:'#7a6440','stroke-width':.6},inner);
  el('path',{d:'M-6,-54 L0,-44 L6,-54',fill:'none',stroke:'#7a6440','stroke-width':1},inner);
  el('path',{d:'M7,-50 L18,-44',stroke:'#d9b996','stroke-width':4,'stroke-linecap':'round'},inner); // まくった腕
  el('path',{d:'M-7,-50 L-17,-40',stroke:'#d9b996','stroke-width':4,'stroke-linecap':'round'},inner);
  face(inner,0,-63,7,1);
  el('path',{d:'M-6,-67 Q0,-73 7,-67 L7,-64 Q0,-69 -6,-64Z',fill:'#1e1c1b'},inner);
  el('path',{d:'M-7,-66 L7,-66',stroke:'#e9e2d0','stroke-width':2.2},inner); // はちまき
  el('ellipse',{cx:0,cy:-73,rx:3.2,ry:3,fill:'#1e1c1b'},inner);
  G._inner=inner;return G;
}
// 嵐の雲と稲妻
function storm(par,x,y){
  const G=g(par,{opacity:0});
  [[0,0,70,26],[-46,10,48,20],[48,8,52,22],[10,-14,46,18]].forEach(([dx,dy,rx,ry])=>el('ellipse',{cx:x+dx,cy:y+dy,rx,ry,fill:'#3c4250',opacity:.88},G));
  [[0,4,64,18],[-40,12,40,14],[44,10,44,15]].forEach(([dx,dy,rx,ry])=>el('ellipse',{cx:x+dx,cy:y+dy,rx,ry,fill:'#555c6c',opacity:.8},G));
  G._bolt=el('path',{d:`M${x+6},${y+22} l-10,24 l10,-2 l-8,26 l20,-34 l-11,2 l9,-16Z`,fill:'#f6e6a0',opacity:0},G);
  G._rain=g(G);for(let i=0;i<14;i++)el('path',{d:`M${x-60+i*9},${y+26} l-6,26`,stroke:'#cfd8e6','stroke-width':1,opacity:.6},G._rain);
  return G;
}
