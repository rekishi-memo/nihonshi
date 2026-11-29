// ===== 蝦夷と城柵の北上（東北の地図）。世界の座標＝地図そのもの（経度137〜142.4・緯度36.4〜41.7、幅900×高さ1137）
// 海は群青、陸は和紙の色。支配がおよんだ範囲（おおよそ）を時期ごとの色で重ねる：7世紀なかば＝薄い朱、8世紀＝山吹、9世紀はじめ＝萌黄
const EM_COL={s7:'#e2a183',s8:'#e6c26a',s9:'#a9c483'};
function drawTohoku(par){
  const G=g(par,{id:'tohoku'});const d=el('defs',{},G);
  const lg=el('linearGradient',{id:'tSea',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#2c5486'},lg);el('stop',{offset:1,'stop-color':'#1d3a62'},lg);
  const wv=el('pattern',{id:'tWave',width:46,height:26,patternUnits:'userSpaceOnUse'},d);
  el('path',{d:'M2,18 q6,-9 12,0 q-3,-3 -6,0 M25,8 q6,-9 12,0 q-3,-3 -6,0',fill:'none',stroke:'#e8f0f6','stroke-width':1.1,opacity:.38},wv);
  el('rect',{x:-600,y:-500,width:2100,height:2200,fill:'url(#tSea)'},G);
  el('rect',{x:-600,y:-500,width:2100,height:2200,fill:'url(#tWave)'},G);
  const cp=el('clipPath',{id:'tLand'},d);el('path',{d:MAPDATA.japan},cp);
  // 地図データは県ごとの形なので、太い線を先に引き、上から塗って県境を消す（海岸線だけ残る）
  el('path',{d:MAPDATA.japan,fill:'none',stroke:'#9a8a60','stroke-width':2.2},G);
  el('path',{d:MAPDATA.japan,fill:'#ecdfbe',stroke:'#ecdfbe','stroke-width':.8},G);
  el('rect',{x:-600,y:-500,width:2100,height:2200,fill:'url(#pPaper)',opacity:.55,'clip-path':'url(#tLand)'},G);
  // 山並み（奥羽山脈・北上高地のおおよそ。点苔）
  RNG=41;const mt=g(G,{'clip-path':'url(#tLand)',opacity:.55});
  [[560,380,620,820],[740,360,780,620],[470,820,560,1020]].forEach(([x1,y1,x2,y2])=>{for(let i=0;i<46;i++){const u=rnd(),x=x1+(x2-x1)*u+(rnd()-.5)*40,y=y1+(y2-y1)*u+(rnd()-.5)*40;el('circle',{cx:x,cy:y,r:1.4+rnd()*1.6,fill:'#5f8f6a'},mt);}});
  // 支配の広がり（時期ごと、陸の上だけ）
  W.front={};
  ['s7','s8','s9'].forEach(k=>{W.front[k]=el('path',{d:MAPDATA.front[k],fill:EM_COL[k],opacity:0,'clip-path':'url(#tLand)'},G);});
  W.frontLine={};
  ['s7','s8','s9'].forEach(k=>{const p=MAPDATA.frontLine[k];W.frontLine[k]=el('path',{d:'M'+p.map(q=>q.join(',')).join(' L'),fill:'none',stroke:EM_COL[k],'stroke-width':3,'stroke-dasharray':'8 6',opacity:0,'clip-path':'url(#tLand)'},G);});
  // 川（おおよそ）
  W.rivers={};
  Object.entries(MAPDATA.rivers).forEach(([n,p])=>{W.rivers[n]=el('path',{d:'M'+p.map(q=>q.join(',')).join(' L'),fill:'none',stroke:'#4f7fb0','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.9},G);});
  return G;
}
// 城柵の印（地図の上）：外郭（築地）と政庁の屋根。斜めから見た小さな絵
function josaku(par,x,y,s){
  const G=g(par,{transform:`translate(${x},${y}) scale(${s||1})`});
  el('ellipse',{cx:1,cy:5,rx:15,ry:4,fill:'#000',opacity:.25},G);
  el('path',{d:'M-14,4 L12,4 L16,-4 L-10,-4Z',fill:'#efe6cf',stroke:'#7a6440','stroke-width':1},G); // 敷地
  el('path',{d:'M-14,4 L12,4 L12,1 L-14,1Z',fill:'#f6efdd',stroke:'#7a6440','stroke-width':.7},G); // 外郭の塀
  el('path',{d:'M-5,0 L5,0 L5,-6 L-5,-6Z',fill:'#f3ecd9',stroke:'#8d7c5c','stroke-width':.5},G);
  el('path',{d:'M-3,-6 v6 M0,-6 v6 M3,-6 v6',stroke:C.shu,'stroke-width':.9},G);
  el('path',{d:'M-8,-5 L8,-5 L5,-11 L-5,-11Z',fill:'#5c6570',stroke:'#2f343b','stroke-width':.6},G);
  return G;
}
// 炎と煙（多賀城の焼き討ち）
function fire(par,x,y){
  const G=g(par,{opacity:0});
  G._smoke=[0,1,2].map(i=>el('ellipse',{cx:x+(i-1)*8,cy:y-30-i*10,rx:12+i*3,ry:8+i*2,fill:'#5a5560',opacity:.5},G));
  G._fl=[0,1,2].map(i=>{const fx=x-10+i*10;const e=el('path',{d:`M${fx},${y} q-6,-12 2,-22 q2,8 6,4 q2,10 -8,18Z`,fill:i===1?'#f6c34a':'#e0583c',opacity:.95},G);e._b=[fx,y];return e;});
  return G;
}
// 軍勢（小さな兵士の列）と矢印
function army(par,col){
  const G=g(par,{opacity:0});
  for(let i=0;i<9;i++){const x=(i%3)*9-9,y=Math.floor(i/3)*8-8;
    el('circle',{cx:x,cy:y-7,r:2.4,fill:'#e7cfb3'},G);el('path',{d:`M${x-3},${y-4} L${x+3},${y-4} L${x+3},${y+3} L${x-3},${y+3}Z`,fill:col},G);
    el('path',{d:`M${x+4},${y-10} L${x+4},${y+3}`,stroke:'#5a3f2a','stroke-width':.9},G);}
  el('path',{d:'M-16,-22 L-16,-38 L-4,-34 L-16,-30',fill:col,stroke:'#3a2a1c','stroke-width':.6},G); // 旗
  return G;
}
// 人物を乗せる台
function plate(par,x,y,r){
  const G=g(par);el('ellipse',{cx:x+2,cy:y+r*.62,rx:r*.9,ry:r*.18,fill:'#000',opacity:.25},G);
  el('ellipse',{cx:x,cy:y+r*.5,rx:r,ry:r*.28,fill:'#d9c48d',stroke:C.gold2,'stroke-width':1.2},G);
  el('ellipse',{cx:x,cy:y+r*.46,rx:r*.94,ry:r*.24,fill:'#efe5cf'},G);
  return G;
}
// 蝦夷の族長（阿弖流為）。服装の細かい所は確かでないので、色と形はおおまかに（ページに「姿はイメージ」と書く）
function figEmishi(par,s,dir){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,18);
  el('path',{d:'M-5,0 L-5,-18 M5,0 L5,-18',stroke:'#c9a684','stroke-width':4,'stroke-linecap':'round'},inner);
  el('path',{d:'M-9,0.5h7M3,0.5h7',stroke:'#3a2a1c','stroke-width':2.4},inner);
  el('path',{d:'M-13,-17 L-14,-58 Q0,-64 14,-58 L13,-17Z',fill:'#6b5a46',stroke:'#3a2a1c','stroke-width':.7},inner); // 上衣
  el('path',{d:'M-14,-40 L14,-40 M-14,-34 L14,-34',stroke:'#c9a35a','stroke-width':1.6,opacity:.9},inner); // 帯の文様
  el('path',{d:'M-13,-58 C-20,-52 -22,-38 -18,-30',fill:'none',stroke:'#8a7a5a','stroke-width':5,'stroke-linecap':'round'},inner); // 毛皮の肩かけ
  el('path',{d:'M10,-54 L22,-44',stroke:'#6b5a46','stroke-width':6,'stroke-linecap':'round'},inner);
  el('path',{d:'M20,-62 Q30,-40 20,-14',fill:'none',stroke:'#5a3f2a','stroke-width':2.2},inner); // 弓
  face(inner,0,-70,8.4,1);
  el('path',{d:'M-8,-74 Q0,-84 9,-74 L9,-70 Q0,-78 -8,-70Z',fill:'#1e1c1b'},inner);
  el('path',{d:'M-7,-72 C-12,-66 -12,-58 -9,-54',fill:'none',stroke:'#1e1c1b','stroke-width':2.6},inner); // 下ろした髪
  el('path',{d:'M-3,-63 q3,7 0,11',fill:'none',stroke:'#2a2826','stroke-width':2.4},inner); // ひげ
  G._inner=inner;return G;
}
// 将軍（坂上田村麻呂）：挂甲（小札をつづった甲）と冑のおおまかな形
function figGeneral(par,s,dir){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,20);
  el('path',{d:'M-6,0 L-6,-18 M6,0 L6,-18',stroke:'#3a3a40','stroke-width':4.4,'stroke-linecap':'round'},inner);
  el('path',{d:'M-10,0.5h7M4,0.5h7',stroke:'#111','stroke-width':2.4},inner);
  el('path',{d:'M-16,-16 L-17,-58 Q0,-64 17,-58 L16,-16Z',fill:'#4a4a55',stroke:'#22222a','stroke-width':.8},inner);
  for(let y=-54;y<-18;y+=5)el('path',{d:`M-16,${y} L16,${y}`,stroke:'#8a8a96','stroke-width':.8},inner);
  for(let x=-14;x<16;x+=5)el('path',{d:`M${x},-56 L${x},-18`,stroke:'#6a6a76','stroke-width':.5},inner);
  el('path',{d:'M-17,-24 L17,-24',stroke:'#b0302a','stroke-width':2.2},inner);
  el('path',{d:'M12,-52 L22,-40',stroke:'#4a4a55','stroke-width':6,'stroke-linecap':'round'},inner);
  el('path',{d:'M22,-40 L30,-74',stroke:'#c9b37a','stroke-width':1.8},inner); // 鉾
  el('path',{d:'M28,-74 l2,-8 l2,8Z',fill:'#cfd4da'},inner);
  face(inner,0,-70,8.4,1);
  el('path',{d:'M-10,-72 Q-8,-86 0,-88 Q8,-86 10,-72Z',fill:'#3a3a44',stroke:'#22222a','stroke-width':.8},inner); // 冑
  el('path',{d:'M-12,-72 L12,-72',stroke:'#22222a','stroke-width':2},inner);
  G._inner=inner;return G;
}
// 立ち姿の貴族（黒の袍・冠・笏）。藤原緒嗣・菅野真道に使う
function figNobleStand(par,s,dir,robe){
  const G=g(par);const inner=g(G,{transform:`scale(${s*dir},${s})`});shadow(inner,20);
  el('path',{d:'M-13,0 C-12,-10 -11,-16 -10,-22 L11,-22 C12,-16 13,-10 14,0Z',fill:'#efe8d6',stroke:'#b9ab88','stroke-width':.6},inner);
  el('path',{d:'M-14,-0.5h9M6,-0.5h9',stroke:'#111','stroke-width':2.4},inner);
  el('path',{d:'M-17,-60 C-24,-44 -24,-28 -19,-18 L19,-18 C24,-28 24,-44 16,-60 Q0,-66 -17,-60Z',fill:robe||'url(#gRobeBlack)'},inner);
  el('path',{d:'M-19,-24 Q0,-28 19,-24',stroke:'#4a4440','stroke-width':1.2,fill:'none'},inner);
  el('path',{d:'M-17,-60 L0,-48 L16,-60',fill:'none',stroke:'#e9dcc0','stroke-width':1.4},inner);
  el('path',{d:'M10,-52 C20,-46 24,-38 22,-30 L16,-30 C16,-36 12,-42 6,-46Z',fill:'#1d1b1a'},inner);
  el('path',{d:'M18,-32 L22,-52',stroke:'#efe6cf','stroke-width':3,'stroke-linecap':'round'},inner);
  face(inner,0,-70,8.6,1);
  el('path',{d:'M-8,-75 Q-6,-88 6,-88 Q13,-86 11,-75Z',fill:'#141312'},inner);
  el('path',{d:'M-4,-86 C-18,-88 -26,-78 -30,-64',fill:'none',stroke:'#141312','stroke-width':3,'stroke-linecap':'round'},inner);
  G._inner=inner;return G;
}
// 城柵の見取り図（大きく）：外郭・政庁・役所・倉庫・兵士の住まい
function josakuBig(par,x,y){
  const G=g(par);el('rect',{x:x-160,y:y-82,width:360,height:180,rx:10,fill:'#000',opacity:.18,transform:'translate(4,5)'},G);el('rect',{x:x-160,y:y-82,width:360,height:180,rx:10,fill:'#f4ecd6',stroke:C.gold2,'stroke-width':1.6},G);el('rect',{x:x-160,y:y-82,width:360,height:180,rx:10,fill:'url(#pPaper)'},G);const o=obl([x-120,y+70],[240,0],[70,-120]);
  el('path',{d:P([o(0,0),o(1,0),o(1,1),o(0,1)]),fill:'#d8cba4',stroke:'#8a7a50','stroke-width':1.2},G);
  // 開発した田（柵戸がひらく）：敷地の外まわり。あとで1枚ずつ出す
  G._fields=[];[[.1,1.04,.24,.14],[.38,1.04,.24,.14],[.66,1.04,.24,.14],[1.02,0,.16,.24]].forEach(([u,v,du,dv])=>{const f=g(G,{opacity:0});const a=o(u,v),b=o(u+du,v),c=o(u+du,v+dv),d=o(u,v+dv);
    el('path',{d:P([a,b,c,d]),fill:'url(#gRice)',stroke:'#e0d3a6','stroke-width':1.2},f);f._c=o(u+du/2,v+dv/2);G._fields.push(f);});
  // 外郭（材木塀）：4辺を別々に（立ち上がる動きのため）
  G._walls=[];
  const wall=(u0,v0,u1,v1,par2)=>{const W2=g(par2);const a=o(u0,v0),b=o(u1,v1);el('path',{d:P([a,b,[b[0],b[1]-10],[a[0],a[1]-10]]),fill:'#8a6545',stroke:'#5a3f2a','stroke-width':.8},W2);
    for(let i=0;i<=12;i++){const p=L2(a,b,i/12);el('path',{d:`M${p[0]},${p[1]} v-12`,stroke:'#5a3f2a','stroke-width':.8},W2);}W2._base=L2(a,b,.5);G._walls.push(W2);return W2;};
  const back=g(G);wall(0,1,1,1,back);wall(0,0,0,1,back);
  // 建物（政庁・倉庫2・兵士の住まい3）：1つずつ出す
  G._bld=[];
  {const B=g(G,{opacity:0});const c=o(.5,.55);el('path',{d:`M${c[0]-26},${c[1]} L${c[0]+26},${c[1]} L${c[0]+26},${c[1]-14} L${c[0]-26},${c[1]-14}Z`,fill:'#f3ecd9',stroke:'#8d7c5c','stroke-width':.6},B);
   for(let i=0;i<=5;i++)el('rect',{x:c[0]-26+i*10.4-1,y:c[1]-14,width:2,height:14,fill:C.shu},B);
   el('path',{d:`M${c[0]-32},${c[1]-13} L${c[0]+32},${c[1]-13} L${c[0]+24},${c[1]-26} L${c[0]-24},${c[1]-26}Z`,fill:'url(#pTile)',stroke:'#2f343b','stroke-width':.8},B);B._base=c;G._bld.push(B);}
  [[.18,.8],[.3,.8]].forEach(([u,v])=>{const B=g(G,{opacity:0});const p=o(u,v);el('path',{d:`M${p[0]-9},${p[1]} L${p[0]+9},${p[1]} L${p[0]+9},${p[1]-10} L${p[0]-9},${p[1]-10}Z`,fill:'#8a6545'},B);
    el('path',{d:`M${p[0]-11},${p[1]-10} L${p[0]+11},${p[1]-10} L${p[0]+7},${p[1]-17} L${p[0]-7},${p[1]-17}Z`,fill:'#7b6346',stroke:'#4a3a24','stroke-width':.6},B);B._base=p;G._bld.push(B);});
  [[.75,.25],[.88,.25],[.75,.12]].forEach(([u,v])=>{const B=g(G,{opacity:0});const p=o(u,v);house(B,...p,.5);B._base=p;G._bld.push(B);});
  const front=g(G);wall(0,0,1,0,front);wall(1,0,1,1,front);
  G._lab=[o(.5,.55),o(.24,.8),o(.82,.2),o(0,.5)];G._o=o;
  return G;
}
// 小さな人（地図・見取り図の上の、列で歩く人）
function tinyPerson(par,col){const G=g(par);el('circle',{cx:0,cy:-9,r:2.6,fill:'#e7cfb3'},G);el('path',{d:'M-3,-6 L3,-6 L3.5,2 L-3.5,2Z',fill:col||'#b39f78'},G);
  el('path',{d:'M-2,2 L-2,6 M2,2 L2,6',stroke:'#7a5a3a','stroke-width':1.2},G);return G;}
// 火花（戦い）
function spark(par){const G=g(par,{opacity:0});for(let i=0;i<8;i++){const a=i*Math.PI/4;el('path',{d:`M${Math.cos(a)*4},${Math.sin(a)*4} L${Math.cos(a)*11},${Math.sin(a)*11}`,stroke:i%2?'#f6c34a':'#e0583c','stroke-width':2.2,'stroke-linecap':'round'},G);}
  el('circle',{cx:0,cy:0,r:3,fill:'#fff3c8'},G);return G;}
