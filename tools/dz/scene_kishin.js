// ===== 台本と動き（v4）。場面は名前で呼ぶ。声は区切り（parts）ごとに作り、その時刻（cue）に動きを合わせる。
// kind: n=語り（冥鳴ひまり） l=人物のセリフ s=声なし（寄る・引く）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:6.2,txt:'寄進地系荘園は、どうやってできたのか。肥後国の鹿子木荘で見てみよう。',
  parts:['きしんちけいしょうえんは、どうやってできたのか。','ひごのくにの、かのこぎのしょうで見てみよう。']},
 {id:'dev1',ch:1,kind:'n',min:4.6,txt:'10世紀後半、国から臨時雑役などを免除されて、土地をひらく人が出てきた。',
  parts:['じゅっせいき後半、','国から、りんじぞうやくなどを免除されて、','土地をひらく人が出てきた。']},
 {id:'jIn',ch:1,kind:'s',d:1.25},
 {id:'jLine',ch:1,kind:'l',who:'jumyo',min:2.6,txt:'（寿妙）この荒れ地を田んぼにして、自分の土地にしたいなあ。',
  bubble:'この荒れ地を田んぼにして、／自分の土地にしたいなあ。',parts:['この荒れ地を、田んぼにして、','自分の土地にしたいなあ。']},
 {id:'jOut',ch:1,kind:'s',d:0.95},
 {id:'dev2',ch:1,kind:'n',min:4.8,txt:'こうして寿妙は、鹿子木荘をひらいた開発領主となった。',
  parts:['こうして、じゅみょうは、','かのこぎのしょうをひらいた、','かいはつりょうしゅとなった。']},
 {id:'kIn',ch:2,kind:'s',d:1.25},
 {id:'kLine',ch:2,kind:'l',who:'zuryo',min:2.6,txt:'（受領）都に決まった額を送れば、残りは自分のもの。取れるだけ、取り立てたいなあ。',
  bubble:'都に決まった額を送れば、／残りは自分のもの。／取れるだけ取り立てたいなあ。',parts:['みやこに決まった額を送れば、残りは自分のもの。','取れるだけ、取り立てたいなあ。']},
 {id:'kOut',ch:2,kind:'s',d:0.95},
 {id:'k2',ch:2,kind:'n',min:5.6,txt:'受領の使いが、官物や臨時雑役を取り立てに来るようになった。',
  parts:['ずりょうの使いが、','かんもつや、りんじぞうやくを、','取り立てに来るようになった。']},
 {id:'t0',ch:3,kind:'n',min:5.0,txt:'時がたって、寿妙の孫、中原高方の代になった。',
  parts:['ときがたって、','じゅみょうの孫、','なかはらのたかかたの代になった。']},
 {id:'tIn',ch:3,kind:'s',d:1.25},
 {id:'tLine',ch:3,kind:'l',who:'takakata',min:2.6,txt:'（中原高方）国衙の取り立てが、きつい……。九州を束ねる大宰府のお方の名前を借りれば、国衙も手を出せないはず。',
  bubble:'国衙の取り立てが、きつい……。／九州を束ねる大宰府のお方の／名前を借りれば、／国衙も手を出せないはず。',parts:['こくがの取り立てが、きつい……。','九州を束ねる、だざいふのおかたの、名前を借りれば、','こくがも、手を出せないはず。']},
 {id:'tOut',ch:3,kind:'s',d:1.1},
 {id:'t1',ch:3,kind:'n',min:6.4,txt:'高方は、大宰府の次官・大宰大弐だった藤原実政を領家とし、年貢400石を納めることにした。',
  parts:['たかかたは、','だざいふの次官、だざいのだいにだった、ふじわらのさねまさを、りょうけとし、','年貢よんひゃっこくを、納めることにした。']},
 {id:'t2',ch:3,kind:'n',min:5.2,txt:'高方は預所という荘官となって、現地を仕切り続けた。実政の権威が、荘園を守るようになった。',
  parts:['たかかたは、あずかりどころという、しょうかんとなって、','現地を仕切り続けた。','さねまさの権威が、荘園を守るようになった。']},
 {id:'g0',ch:4,kind:'n',min:5.0,txt:'さらに時がたって、領家は実政の子孫、願西の代になった。',
  parts:['さらに、ときがたって、','りょうけは、さねまさの子孫、','がんさいの代になった。']},
 {id:'g1',ch:4,kind:'n',min:7.6,txt:'ところが国衙は、税の免除を認めず、取り立てに来た。史料はこれを「国衙の乱妨」と書く。願西には、それを防ぐ力がなかった。',
  parts:['ところが、こくがは、税の免除を認めず、取り立てに来た。','史料は、これを、こくがの、らんぼうと書く。','がんさいには、それを防ぐ力がなかった。']},
 {id:'gIn',ch:4,kind:'s',d:1.25},
 {id:'gLine',ch:4,kind:'l',who:'gansai',min:2.6,txt:'（願西）わたしの名では、国衙は引き下がらない……。取り分の半分を差し上げてでも、国司が逆らえないお方に頼もう。',
  bubble:'わたしの名では、／国衙は引き下がらない……。／取り分の半分を差し上げてでも、／国司が逆らえないお方に頼もう。',parts:['わたしの名では、こくがは引き下がらない……。','取り分の半分を、差し上げてでも、','国司が逆らえないおかたに、頼もう。']},
 {id:'gOut',ch:4,kind:'s',d:0.95},
 {id:'gR',ch:4,kind:'n',min:6.4,txt:'このころ、国司の人事をにぎっていたのは院だった。院の一族の荘園に手を出せば、国司は自分の地位があぶない。',
  parts:['このころ、国司の人事を、にぎっていたのは、院だった。','院の一族の荘園に、手を出せば、','国司は、自分の地位があぶない。']},
 {id:'g2',ch:4,kind:'n',min:6.4,txt:'そこで願西は、領家の取り分のうち200石を、鳥羽天皇の皇女、高陽院内親王に寄進した。',
  parts:['そこで、がんさいは、','りょうけの取り分のうち、にひゃっこくを、','とばてんのうの、こうじょ、かやのいんないしんのうに、寄進した。']},
 {id:'g3',ch:4,kind:'n',min:4.4,txt:'これが、本家の始まりとなった。',parts:['これが、ほんけの始まりとなった。']},
 {id:'s1',ch:5,kind:'n',min:4.8,txt:'名義は上へ重なり、守る力は上から下りてくる。',parts:['名義は、上へ重なり、','守る力は、上から下りてくる。']},
 {id:'s2',ch:5,kind:'n',min:5.0,txt:'でも、土地は肥後から一歩も動かない。現地を仕切るのは、荘官になった開発領主のままだ。',
  parts:['でも、土地は、ひごから一歩も動かない。','現地を仕切るのは、しょうかんになった、かいはつりょうしゅのままだ。']},
 {id:'s3',ch:5,kind:'n',min:4.6,txt:'領家と本家のうち、実際に支配する方を、本所という。',parts:['りょうけと、ほんけのうち、','実際に支配する方を、','ほんじょという。']},
 {id:'s4',ch:5,kind:'n',min:5.6,txt:'こうして上の権威を借りて、政府から税の免除、不輸を認めてもらったんだ。',
  parts:['こうして、上の権威を借りて、','政府から、税の免除、','ふゆを、認めてもらったんだ。']},
];
const CHAPTERS=['問い','開発','取り立て','1回目の寄進','2回目の寄進','しくみ'];
const VOICE_CAST={narr:{id:14,name:'冥鳴ひまり'},jumyo:{id:53,name:'麒ヶ島宗麟'},zuryo:{id:21,name:'剣崎雌雄'},takakata:{id:13,name:'青山龍星'},gansai:{id:41,name:'玄野武宏'}};
// 音声の長さと区切りの時刻（tts で作る）。ないときは仮の長さ
BEATS.forEach((b,i)=>{const a=(typeof AUD!=='undefined')&&AUD.beats[b.id];b.d=a?a.d:(b.d||b.min||4);b.cues=a?a.cues:(b.parts||[]).map((_,k)=>k*1.6+.15);});
const BS=[];{let a=0;for(const b of BEATS){BS.push(a);a+=b.d;}BS.push(a);}
const TOTAL=BS[BS.length-1];
const BI={};BEATS.forEach((b,i)=>BI[b.id]=i);

const clamp=x=>x<0?0:x>1?1:x;
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
const eOut=x=>{x=clamp(x);return 1-Math.pow(1-x,3);};
const eIn=x=>{x=clamp(x);return x*x*x;};
const pop=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);}; // ポン（少し大きくなって戻る）
const lerp=(a,b,u)=>a+(b-a)*u;
const L2=(p,q,u)=>[lerp(p[0],q[0],u),lerp(p[1],q[1],u)];
function along(pts,u){u=clamp(u);let tot=0;const ls=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ls.push(l);tot+=l;}
  let d=u*tot;for(let i=0;i<ls.length;i++){if(d<=ls[i]||i===ls.length-1)return L2(pts[i],pts[i+1],ls[i]?d/ls[i]:0);d-=ls[i];}return pts[pts.length-1];}
function bez(p0,p1,p2,u){const a=L2(p0,p1,u),b=L2(p1,p2,u);return L2(a,b,u);}
let NOW=0;
const B=id=>BS[BI[id]], D=id=>BEATS[BI[id]].d, CU=(id,k)=>B(id)+(BEATS[BI[id]].cues[k]||0);
const pr=(id,a,b)=>clamp((NOW-B(id)-a)/(b-a));             // 場面の始まりから a〜b 秒
const pe=(id,a,b)=>ease(pr(id,a,b));
const pc=(id,k,a,b)=>clamp((NOW-CU(id,k)-a)/(b-a));         // 声の区切り k から a〜b 秒
const pce=(id,k,a,b)=>ease(pc(id,k,a,b));
const pz=(id,a,b)=>clamp((NOW-(B(id)+D(id))-a)/(b-a));      // 場面の終わりから（a,b は負）
const after=(id,a)=>NOW>=B(id)+(a||0);
const set=(e,k,v)=>{if(e._c===undefined)e._c={};if(e._c[k]!==v){e._c[k]=v;e.setAttribute(k,v);}};
const op=(e,v)=>set(e,'opacity',(+v).toFixed(3));
const tr=(e,x,y,s,r)=>set(e,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`+(s!=null?` scale(${s.toFixed(3)})`:'')+(r?` rotate(${r.toFixed(1)})`:''));

// ===== 組み立て
const W={};
function build(){
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);
  W.svg=svg;
  W.honke=drawHonke(svg);W.ryoke=drawRyoke(svg);
  const Bg=g(svg);drawLand(Bg);W.pd=drawPaddies(Bg);W.kokuga=drawKokuga(Bg);W.vill=drawVillage(Bg);W.bd=drawBoundary(Bg);
  W.pile=g(Bg);[[400,1146],[424,1146],[448,1146],[472,1146],[412,1134],[436,1134],[460,1134]].forEach(([x,y])=>bale(W.pile,x,y,.95));
  W.dome=g(svg,{opacity:0});
  const ep=[E(0,0),E(1,0),E(1,1),E(0,1)];
  el('path',{d:P(ep),fill:'url(#gDome)'},W.dome);
  W.domeEdge=el('path',{d:P(ep),fill:'none',stroke:'#9fd0ff','stroke-width':3,opacity:.8},W.dome);
  W.walls=g(W.dome);[[E(0,1),E(1,1)],[E(0,0),E(0,1)],[E(1,0),E(1,1)],[E(0,0),E(1,0)]].forEach(([p,q])=>el('path',{d:P([p,q,[q[0],q[1]-54],[p[0],p[1]-54]]),fill:'url(#gWall)'},W.walls));
  W.beam1=el('path',{d:'M430,540 L560,540 L700,1010 L330,1010Z',fill:'url(#gBeamH)',mask:'url(#mV)',opacity:0},svg);
  W.beam2=el('path',{d:'M450,236 L600,236 L720,1010 L320,1010Z',fill:'url(#gBeamH)',mask:'url(#mV)',opacity:0},svg);
  W.farmers=[[300,1068,1,1,'#a98a5a',0],[510,1000,.92,-1,'#9b7b4e',1.7],[735,955,.84,1,'#b0905e',3.1],[380,950,.86,1,'#a3845a',.8]].map(([x,y,s,d,c,ph])=>{const f=figFarmer(svg,0,0,1,d,c);return {f,x,y,s,d,ph,arm:f.querySelector('.arm')};});
  W.jumyo=figMonk(svg,0,0,1,-1);
  W.takakata=figSamurai(svg,0,0,1,-1);
  W.zuryo=figZuryo(svg,0,0,1,1);
  W.envoys=[0,1,2].map(i=>({a:figEnvoy(svg,0,0,1,1,false),b:figEnvoy(svg,0,0,1,1,true),i}));
  W.sanemasa=figNoble(svg,0,0,1,-1);W.gansai=figLayMonk(svg,0,0,1,-1);
  W.flyBales=[0,1,2,3].map(()=>bale(svg,0,0,1));
  W.scroll1=scroll(svg,0,0,1);W.scroll2=scroll(svg,0,0,1);W.kanpu=scroll(svg,0,0,1,true);W.ghost=scroll(svg,0,0,1);
  W.mists=g(svg);
  [[-60,282,560,46],[420,298,560,40],[-80,598,600,44],[380,612,620,40]].forEach(a=>mist(W.mists,...a));
  W.veilTop=g(svg);el('rect',{x:-40,y:-40,width:980,height:330,fill:C.washi},W.veilTop);el('rect',{x:-40,y:-40,width:980,height:330,fill:'url(#pPaper)'},W.veilTop);
  [[-30,70,640,60],[260,180,700,64]].forEach(a=>mist(W.veilTop,...a));
  W.veilMid=g(svg);el('rect',{x:-40,y:300,width:980,height:315,fill:C.washi},W.veilMid);el('rect',{x:-40,y:300,width:980,height:315,fill:'url(#pPaper)'},W.veilMid);
  [[-40,370,620,60],[300,470,660,62]].forEach(a=>mist(W.veilMid,...a));
  const O=g(svg);W.O=O;
  W.tKokuga=tag(O,195,790,'国衙',null,{col:'#8a2b1c',fs:20});
  W.tZuryo=tag(O,96,1012,'受領','国司のいちばん上',{fs:17});
  W.tJumyo=tag(O,560,1134,'開発領主','寿妙',{fs:19});
  W.tTaka1=tag(O,615,1160,'寿妙の孫','中原高方',{fs:19});
  W.tTaka2=tag(O,665,1160,'荘官（預所）','中原高方',{fs:19});
  W.tSane=tag(O,730,432,'領家','藤原実政',{fs:19});
  W.tGan=tag(O,760,432,'領家','願西（実政の子孫）',{fs:19});
  W.tHonke=tag(O,690,62,'本家','高陽院内親王（鳥羽天皇の皇女）',{fs:19});
  W.r400=tag(O,300,618,'年貢 400石',null,{fs:17});
  W.r200=tag(O,330,300,'うち 200石',null,{fs:17});
  W.tz1=tanzaku(O,150,318,'権威を借らむがために');
  W.tz2=tanzaku(O,64,22,'これ則ち本家の始めなり');
  W.tz3=tanzaku(O,860,640,'願西微力の間国衙の乱妨を防がず');
  W.tIn=tag(O,450,110,'院（上皇）','国司の人事をにぎる',{fs:19});
  W.inArrow=el('path',{d:'M410,150 C330,360 220,560 168,770',fill:'none',stroke:'#8a2b1c','stroke-width':5,'stroke-dasharray':'12 9','stroke-linecap':'round'},O);
  W.inHead=el('path',{d:'M150,752 L168,780 L182,748',fill:'none',stroke:'#8a2b1c','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},O);
  W.kei1=keizu(O,392,690,'寿妙','中原高方','孫',false,270);
  W.kei2=keizu(O,240,352,'藤原実政','願西','子孫（末流）',true,300);
  W.fHonke=tag(O,780,62,'本家',null,{fs:22});
  W.fRyoke=tag(O,760,432,'領家',null,{fs:22});
  W.fBottom=tag(O,665,1160,'開発領主 → 荘官',null,{fs:20});
  const arrow=(x,y1,y2,col,lab)=>{const G=g(O);const ln=el('path',{d:`M${x},${y1} L${x},${y2}`,stroke:col,'stroke-width':6,'stroke-linecap':'round',fill:'none'},G);
    const dir=y2<y1?-1:1;el('path',{d:`M${x-11},${y2-dir*14} L${x},${y2} L${x+11},${y2-dir*14}`,stroke:col,'stroke-width':6,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},G);
    const t=el('text',{x:x+(x<450?22:-22),y:(dir<0?y2+70:y1+70),'text-anchor':x<450?'start':'end','font-size':34,'font-weight':700,fill:col,class:'mincho',stroke:'#fbf6e8','stroke-width':5,'paint-order':'stroke'},G);t.textContent=lab;
    G._ln=ln;G._len=Math.abs(y2-y1);ln.setAttribute('stroke-dasharray',G._len+' '+G._len);return G;};
  W.aUp1=arrow(36,1040,660,'#b8913f','寄進');W.aUp2=arrow(36,560,330,'#b8913f','寄進');
  W.aDn1=arrow(866,330,560,'#2f6fb0','保護');W.aDn2=arrow(866,660,1040,'#2f6fb0','保護');
  W.ringH=el('rect',{x:780-82,y:62-26,width:164,height:52,rx:26,fill:'none',stroke:'#c9a24c','stroke-width':4,'stroke-dasharray':'8 7'},O);
  W.ringR=el('rect',{x:760-82,y:432-26,width:164,height:52,rx:26,fill:'none',stroke:'#c9a24c','stroke-width':4,'stroke-dasharray':'8 7'},O);
  W.ringT=el('ellipse',{cx:640,cy:1070,rx:46,ry:62,fill:'none',stroke:'#f3d27a','stroke-width':5,opacity:0},O);
  W.tHonjo=tag(O,800,236,'本所',null,{fs:22,col:'#8a5a10'});
  W.brH=el('path',{d:'M800,200 C800,150 800,130 790,110',fill:'none',stroke:'#c9a24c','stroke-width':3},O);
  W.brR=el('path',{d:'M800,272 C804,330 796,372 786,400',fill:'none',stroke:'#c9a24c','stroke-width':3},O);
  W.tGov=tag(O,170,62,'政府','太政官・民部省',{fs:19});
  W.govLine=el('path',{d:'M300,62 L690,62',stroke:'#7a6a4a','stroke-width':2,'stroke-dasharray':'6 6',fill:'none'},O);
  W.seal=g(O);const sc=E(.5,.5);
  el('rect',{x:sc[0]-62,y:sc[1]-62,width:124,height:124,rx:6,fill:'none',stroke:'#c0432c','stroke-width':9},W.seal);
  const st=el('text',{x:sc[0],y:sc[1]+20,'text-anchor':'middle','font-size':58,'font-weight':800,fill:'#c0432c',class:'mincho'},W.seal);st.textContent='不輸';
  W.sealC=sc;
  W.estGlow=el('path',{d:P(ep),fill:'none',stroke:'#f3d27a','stroke-width':7,opacity:0},O);
  W.scaled=[W.tKokuga,W.tZuryo,W.tJumyo,W.tTaka1,W.tTaka2,W.tHonke,W.r400,W.r200,W.fHonke,W.fRyoke,W.fBottom,W.tHonjo,W.tGov].map(e=>[e,e._x,e._y,1]);
  W.scaled.push([W.tSane,730,432,.7],[W.tGan,760,432,.7],[W.kei1,392,690,1],[W.kei2,240,352,.6],[W.tz1,W.tz1._x,W.tz1._y,.5],[W.tz3,W.tz3._x,W.tz3._y,.4],[W.tIn,450,110,1],[W.tz2,W.tz2._x,W.tz2._y,.45],[W.ringH,780,62,1],[W.ringR,760,432,1]);
  // ===== 語りの動詞を見せる動き（2026-11-24）
  W.mv={};
  W.mv.menjo=scroll(svg,0,0,1,true);                                // 国から届く免除の文書
  W.mv.ring=el('ellipse',{cx:560,cy:1040,rx:10,ry:14,fill:'none',stroke:'#f3d27a','stroke-width':4,opacity:0},svg); // 開発領主になった瞬間の光
  W.mv.ring2=el('ellipse',{cx:640,cy:1070,rx:10,ry:14,fill:'none',stroke:'#f3d27a','stroke-width':4,opacity:0},svg); // 荘官になった瞬間の光
  W.mv.post=g(svg,{opacity:0});{const q=g(W.mv.post);el('ellipse',{cx:0,cy:1,rx:6,ry:2.4,fill:'#5d4a30',opacity:.5},W.mv.post);el('rect',{x:-2.4,y:-22,width:4.8,height:22,fill:'#6b4a31'},q);el('rect',{x:-3.4,y:-24,width:6.8,height:5,fill:'#2a211a'},q);W.mv.postQ=q;}
  set(W.mv.post,'transform','translate(330,1000)');               // 境の杭（左の辺のまん中）
  W.mv.pileB=[...W.pile.children];                                  // 収穫の俵（持ち去られると減る）
  buildMap();buildFx();
}

function buildMap(){
  const m=document.getElementById('map');const d=el('defs',{},m);
  const lg=el('linearGradient',{id:'mSea',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#24456e'},lg);el('stop',{offset:1,'stop-color':'#172f4f'},lg);
  el('rect',{x:-400,y:-400,width:1700,height:1600,fill:'url(#mSea)'},m);
  const wv=el('pattern',{id:'mWave',width:40,height:20,patternUnits:'userSpaceOnUse'},d);
  el('path',{d:'M0,14 q10,-10 20,0 t20,0',fill:'none',stroke:'#4f78a6','stroke-width':1.2,opacity:.6},wv);
  el('rect',{x:-400,y:-400,width:1700,height:1600,fill:'url(#mWave)'},m);
  el('path',{d:MAPDATA.land,fill:'#e6dbbd',stroke:'#e6dbbd','stroke-width':.8},m);
  W.mHigo=el('path',{d:MAPDATA.higo,fill:'#d9b765',stroke:'#a9822f','stroke-width':1.2,opacity:0},m);
  W.mDot=el('circle',{cx:258.5,cy:414,r:6,fill:'#c0432c',stroke:'#fff','stroke-width':2},m);
  W.mPulse=el('circle',{cx:258.5,cy:414,r:6,fill:'none',stroke:'#c0432c','stroke-width':3},m);
  W.mKyo=g(m);el('circle',{cx:680.5,cy:199,r:5,fill:'#2a241e'},W.mKyo);const kt=el('text',{x:680.5,y:182,'text-anchor':'middle','font-size':26,fill:'#fbf6e8',class:'mincho'},W.mKyo);kt.textContent='京';
  W.mLab=g(m);
  const t1=el('text',{x:185,y:470,'text-anchor':'middle','font-size':30,'font-weight':700,fill:'#fbf6e8',class:'mincho'},W.mLab);t1.textContent='肥後国';
  const t2=el('text',{x:185,y:500,'text-anchor':'middle','font-size':18,fill:'#d9cfb6',class:'mincho'},W.mLab);t2.textContent='（いまの熊本県）';
  W.mTag=tag(m,330,372,'鹿子木荘',null,{fs:22});
  W.mapSvg=m;
}

// ===== 画面の上に重ねるもの（吹き出し・田の色の見本・季節の輪）。座標は 300×400
const FX_SEASON=[['春','#a9c3cd','田植え'],['夏','#8fb35b','稲が育つ'],['秋','#d8b552','実る'],['冬','#b9a26c','稲刈りのあと']];
function buildFx(){
  const f=document.getElementById('fx');W.fx=f;
  W.bub={};
  BEATS.filter(b=>b.kind==='l').forEach(b=>{
    const G=g(f,{opacity:0});const lines=b.bubble.split('／');const fs=14.5,lh=21,w=258,h=lines.length*lh+34,x0=150-w/2,y0=34;
    const shp=g(G);
    const circ=[];const n=9;for(let i=0;i<n;i++){circ.push([x0+16+(w-32)*i/(n-1),y0+6]);circ.push([x0+16+(w-32)*i/(n-1),y0+h-6]);}
    const m=Math.max(2,Math.round(h/34));for(let i=0;i<=m;i++){circ.push([x0+8,y0+8+(h-16)*i/m]);circ.push([x0+w-8,y0+8+(h-16)*i/m]);}
    circ.forEach(([cx,cy])=>el('circle',{cx,cy,r:15,fill:'#fffdf6',stroke:'#2a241e','stroke-width':2.2},shp));
    el('rect',{x:x0+4,y:y0+4,width:w-8,height:h-8,rx:12,fill:'#fffdf6',stroke:'#2a241e','stroke-width':2.2},shp);
    circ.forEach(([cx,cy])=>el('circle',{cx,cy,r:13.6,fill:'#fffdf6'},shp));
    el('rect',{x:x0+5,y:y0+5,width:w-10,height:h-10,rx:11,fill:'#fffdf6'},shp);
    lines.forEach((ln,i)=>{const t=el('text',{x:150,y:y0+24+lh*i+fs*.4,'text-anchor':'middle','font-size':fs,'font-weight':600,fill:'#2a241e',class:'mincho'},G);t.textContent=ln;});
    // 話している人の名前（吹き出しの左上の札）。だれのことばかを必ず見せる
    {const nm=(b.txt.match(/^（([^）]+)）/)||[])[1];if(nm){const nw=nm.length*13+22;el('rect',{x:x0+14,y:y0-11,width:nw,height:22,rx:11,fill:'#2a241e'},G);
      const nt=el('text',{x:x0+14+nw/2,y:y0+4.5,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#EFD9A0',class:'mincho'},G);nt.textContent=nm;}}
    const dots=[0,1,2].map(i=>el('circle',{cx:0,cy:0,r:[4,6.5,9][i],fill:'#fffdf6',stroke:'#2a241e','stroke-width':2,opacity:0},f));
    W.bub[b.who]={G,dots,bottom:y0+h+4,h};
  });
  W.legend=g(f,{opacity:0});
  {const items=[['荒れ地','#b6a777'],['水を張った田','#a9c3cd'],['稲','#8fb35b']];let x=10;
   el('rect',{x:6,y:6,width:288,height:28,rx:14,fill:'rgba(251,246,232,.94)',stroke:'#b8913f','stroke-width':1},W.legend);
   items.forEach(([lab,c],i)=>{el('rect',{x:x+8,y:13,width:16,height:14,rx:3,fill:c,stroke:'#7a6a4a','stroke-width':.6},W.legend);
     const t=el('text',{x:x+28,y:24.5,'font-size':11.5,fill:'#2a241e','font-weight':600,class:'mincho'},W.legend);t.textContent=lab;
     const w=28+lab.length*11.8;if(i<2){const a=el('text',{x:x+w+2,y:24.5,'font-size':11,fill:'#8a6a30'},W.legend);a.textContent='→';}x+=w+16;});}
  W.ring=g(f,{opacity:0});const cx=248,cy=54,r=30;
  el('rect',{x:cx-50,y:cy+r+10,width:100,height:34,rx:8,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1},W.ring);
  el('circle',{cx,cy,r:r+12,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1.2},W.ring);
  FX_SEASON.forEach(([lab,c],i)=>{const a0=(-90+i*90-45)*Math.PI/180,a1=(-90+i*90+45)*Math.PI/180;
    el('path',{d:`M${cx+Math.cos(a0)*r},${cy+Math.sin(a0)*r} A${r},${r} 0 0 1 ${cx+Math.cos(a1)*r},${cy+Math.sin(a1)*r} L${cx+Math.cos(a1)*(r-12)},${cy+Math.sin(a1)*(r-12)} A${r-12},${r-12} 0 0 0 ${cx+Math.cos(a0)*(r-12)},${cy+Math.sin(a0)*(r-12)}Z`,fill:c,stroke:'#fbf6e8','stroke-width':1.5},W.ring);
    const am=(-90+i*90)*Math.PI/180;const t=el('text',{x:cx+Math.cos(am)*(r-6),y:cy+Math.sin(am)*(r-6)+3.5,'text-anchor':'middle','font-size':9.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.ring);t.textContent=lab;});
  W.needle=el('path',{d:`M${cx},${cy} L${cx},${cy-r-6}`,stroke:'#8a2b1c','stroke-width':3,'stroke-linecap':'round'},W.ring);
  el('circle',{cx,cy,r:4,fill:'#8a2b1c'},W.ring);
  const t1=el('text',{x:cx,y:cy+r+24,'text-anchor':'middle','font-size':11.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.ring);t1.textContent='年月がたつ';
  W.ringLab=el('text',{x:cx,y:cy+r+38,'text-anchor':'middle','font-size':9.5,fill:'#5a4a32',class:'mincho'},W.ring);
}

// ===== カメラ：[始まり, 終わり, 行き先]。前から順に重ねる
const CAM0=[195,600,450,600];
// 顔が画面の6割の高さに来るように（上に吹き出しの場所をあける）
const CLOSE={jumyo:[477,860,165,220],zuryo:[121,706,165,220],takakata:[557,896,165,220],gansai:[404,304,165,220]};
function camList(){return [
 [B('dev1'),B('dev1')+D('dev1'),[215,618,435,580]],
 [B('jIn'),B('jIn')+.75,CLOSE.jumyo],[B('jOut')+.05,B('jOut')+.8,[235,600,450,600]],
 [B('kIn'),B('kIn')+.8,CLOSE.zuryo],[B('kOut')+.05,B('kOut')+.8,[0,560,480,640]],
 [B('t0'),B('t0')+1.3,[250,600,450,600]],
 [B('tIn'),B('tIn')+.75,CLOSE.takakata],[B('tOut')+.05,B('tOut')+1.0,[120,300,675,900]],
 [B('g0'),B('g0')+1.5,[0,0,900,1200]],
 [B('gIn'),B('gIn')+.8,CLOSE.gansai],[B('gOut')+.05,B('gOut')+.8,[0,0,900,1200]],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=CAM0;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}return c;}
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400];

// 季節の重み（φ：0春 1夏 2秋 3冬、くり返す）。季節の大部分は1色、境目の0.25で次の色へ
function seasonW(ph){ph=((ph%4)+4)%4;const w=[0,0,0,0];const i=Math.floor(ph),f=ph-i;
  if(f<.75){w[i]=1;}else{const u=(f-.75)/.25;w[i]=1-u;w[(i+1)%4]=u;}return w;}

// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  const k=Math.min(1.8,Math.pow(c[2]/435,.8));
  op(W.O,1-clamp((330-c[2])/120));
  W.scaled.forEach(([e,x,y,f])=>{const kk=1+(k-1)*f;set(e,'transform',`translate(${x},${y}) scale(${kk.toFixed(3)}) translate(${-x},${-y})`);});
  W.vill._smoke.forEach((p,i)=>{const u=((t*.25+i*.5)%1);set(p,'transform',`translate(0,${(-u*14).toFixed(1)})`);op(p,.45*Math.sin(u*Math.PI));});
  // 地図
  const qd=D('q'),mz=pe('q',qd-2.2,qd-.6);const mw=[110,-83,620,827],mt=[208,347,100,133];
  set(W.mapSvg,'viewBox',mw.map((v,kk)=>lerp(v,mt[kk],mz).toFixed(1)).join(' '));
  W.mapSvg.style.opacity=(1-pe('q',qd-.9,qd-.1)).toFixed(3);W.mapSvg.style.display=t>B('q')+qd?'none':'';
  op(W.mHigo,pce('q',1,0,1.0)*.9);
  const pu=((t-B('q'))%1.4)/1.4;set(W.mPulse,'r',(6+pu*22).toFixed(1));op(W.mPulse,NOW>=CU('q',1)?(1-pu)*(1-mz):0);
  op(W.mLab,pce('q',1,.2,1.0)*(1-pe('q',qd-2.4,qd-1.8)));op(W.mTag,pce('q',1,.6,1.4)*(1-pe('q',qd-2.4,qd-1.8)));op(W.mKyo,pe('q',.6,1.4)*(1-pe('q',qd-2.4,qd-1.8)));
  [...W.mists.children].forEach((m,kk)=>tr(m,Math.sin(t*.25+kk)*10,0));
  const vm=pe('tOut',.1,1.2);op(W.veilMid,1-vm);tr(W.veilMid,vm*-60,0);
  const vt=pce('g2',0,0,1.6);op(W.veilTop,1-vt);tr(W.veilTop,vt*60,0);
  // ===== 田
  const cs=W.pd.cells;
  let ringOn=0,ph=null;
  for(const id of ['t0','g0']){const u=clamp((t-B(id)-1.6)/(D(id)-1.9));const vis=pe(id,1.5,1.9)*(1-pz(id,-.3,.2));if(vis>0){ringOn=Math.max(ringOn,vis);ph=1.375+4*u;}} // 夏の真ん中から1周
  cs.forEach((cl,kk)=>{
    const w=clamp((t-(CU('dev1',2)+kk*.11))/.7);
    const r=clamp((t-(B('dev2')+.3+kk*.1))/.7);
    let water=w*(1-r),rice=r,ripe=0,stub=0;
    if(ph!==null&&ringOn>0){const sw=seasonW(ph-kk*.004);water=sw[0];rice=sw[1];ripe=sw[2];stub=sw[3];}
    op(cl.grass,1-w);op(cl.wild,1-w);op(cl.water,water);op(cl.shine,water*(.5+.5*Math.sin(t*2+kk)));op(cl.rice,rice);op(cl.ripe,ripe);op(cl.stub,stub);
  });
  op(W.pile,pe('dev2',D('dev2')-1.2,D('dev2')-.4));
  op(W.bd.line,pce('dev2',1,0,1.2));
  W.bd.posts.forEach((p,kk)=>{const u=pce('dev2',1,kk*.2,kk*.2+.5);op(p,u);tr(p,0,(1-u)*-30);});
  op(W.legend,pce('dev1',1,0,.5)*(1-pe('dev2',D('dev2')-.5,D('dev2')))*(1-pe('jIn',0,.3)*(1-pe('jOut',.3,.8))));
  op(W.ring,ringOn);if(ph!==null){set(W.needle,'transform',`rotate(${(((ph-1)*90)%360).toFixed(1)} 248 54)`);const si=Math.floor(((ph%4)+4)%4);W.ringLab.textContent=FX_SEASON[si][0]+'：'+FX_SEASON[si][2];}
  // 農民
  W.farmers.forEach((f,kk)=>{const u=pce('dev1',0,.2+kk*.25,1+kk*.25);op(f.f,u);
    set(f.f,'transform',`translate(${f.x},${f.y}) scale(${f.s*f.d},${f.s})`);
    const ang=-28+30*Math.max(0,Math.sin(t*3.2+f.ph));set(f.arm,'transform',`rotate(${ang.toFixed(1)} 6 -42)`);});
  // 寿妙 → 高方
  const jIn=pce('dev1',0,0,.8),jOut=pce('t0',2,0,1.0);
  op(W.jumyo,jIn*(1-jOut));set(W.jumyo,'transform',`translate(560,1070) scale(-1.12,1.12)`);
  op(W.takakata,pce('t0',2,.3,1.3));set(W.takakata,'transform',`translate(640,1108) scale(-1.12,1.12)`);
  op(W.tJumyo,pce('dev2',2,0,.6)*(1-jOut));
  op(W.tTaka1,pce('t0',2,.6,1.2)*(1-pce('t2',0,0,.4)));op(W.tTaka2,pce('t2',0,.3,.8)*(1-pe('s1',0,.6)));
  op(W.kei1,pce('t0',1,0,.5)*(1-pe('tOut',0,.5)));
  // 受領
  op(W.zuryo,pe('kIn',0,.5)*(1-pe('t0',0,.8)));set(W.zuryo,'transform','translate(204,922) scale(1.12,1.12)');
  op(W.tZuryo,pe('kOut',.4,.9)*(1-pce('k2',2,.4,1.0)));
  op(W.tKokuga,pe('kIn',.2,.8)*(1-pe('s1',0,.6)));
  // 使者
  const gate=[178,905],edge=[305,1040],pileP=[425,1126];
  const runs=[[CU('k2',0),CU('k2',0)+2.3,'in'],[CU('k2',0)+2.5,CU('k2',0)+5.0,'out'],[B('g1')+.2,B('g1')+2.5,'in'],[B('g1')+2.7,B('g1')+5.2,'out'],[B('g3')+.6,B('g3')+2.8,'bounce']];
  W.envoys.forEach((e,kk)=>{
    let pos=null,carry=false,vis=0,face=1;
    for(const [a0,b0,kind] of runs){const a=a0+kk*.3,b=b0+kk*.3;if(t>=a&&t<=b+.01){const u=clamp((t-a)/(b-a));
      vis=1;const off=[kk*-16,kk*10];
      if(kind==='in'){pos=along([gate,edge,pileP],ease(u));face=1;}
      else if(kind==='out'){pos=along([pileP,edge,gate],ease(u));face=-1;carry=kk<2;}
      else{const out=[edge[0]-10,edge[1]-10];if(u<.5){pos=L2(gate,out,ease(u*2));face=1;}else{pos=L2(out,gate,ease((u-.5)*2));face=-1;}}
      pos=[pos[0]+off[0],pos[1]+off[1]];}}
    const bob=pos?Math.abs(Math.sin(t*7+kk))*2.2:0;
    if(pos){set(e.a,'transform',`translate(${pos[0].toFixed(1)},${(pos[1]-bob).toFixed(1)}) scale(${face},1)`);set(e.b,'transform',`translate(${pos[0].toFixed(1)},${(pos[1]-bob).toFixed(1)}) scale(${face},1)`);}
    op(e.a,vis&&!carry?1:0);op(e.b,vis&&carry?1:0);
  });
  // 領家：実政 → 願西
  set(W.sanemasa,'transform','translate(490,528) scale(-1.25,1.25)');set(W.gansai,'transform','translate(490,528) scale(-1.25,1.25)');
  const gIn=pce('g0',2,0,1.0);op(W.sanemasa,1-gIn);op(W.gansai,gIn);
  op(W.tSane,pce('t1',1,.9,1.5)*(1-gIn));op(W.tGan,pce('g0',2,.4,1.0)*(1-pe('s1',0,.6)));
  op(W.kei2,pce('g0',1,0,.5)*(1-pce('g1',1,0,.5)));
  // 1回目の寄進：寄進状（「藤原実政を」で飛ぶ）→ 年貢400石（「年貢」で上がる）
  const s1=pc('t1',1,0,1.5);op(W.scroll1,s1>0&&s1<1?1:(s1>=1&&!after('g0',0)?1:0));
  {const p=bez([612,1060],[380,780],[346,512],ease(s1));tr(W.scroll1,p[0],p[1],1.1+Math.sin(s1*Math.PI)*.5,(1-s1)*-20);}
  op(W.tz1,pce('t1',1,.2,.8)*(1-pce('t2',0,0,.6)));
  W.flyBales.forEach((b,kk)=>{const u=pc('t1',2,kk*.22,1.4+kk*.22);
    let p=bez([425+kk*10,1130],[300,820],[350+kk*24,552],ease(u));
    if(kk>=2){const v=pc('g2',1,(kk-2)*.3,1.4+(kk-2)*.3);if(v>0)p=bez([350+kk*24,552],[600,400],[470+(kk-2)*26,250],ease(v));}
    tr(b,p[0],p[1],.95);op(b,u>0?1:0);});
  op(W.r400,pc('t1',2,2.3,2.8)*(1-pce('g2',1,0,.4)));
  op(W.r200,pce('g2',1,1.2,1.7)*(1-pe('s1',0,.6)));
  // 保護
  const b1=pce('t2',2,0,1.2);
  let dome=b1*.55;
  if(after('g1',0)){const fl=.5+.5*Math.sin(t*11);dome=lerp(.55,.12+.18*fl,pe('g1',0,.8));}
  const b2=pe('g3',.2,1.2);if(b2>0)dome=lerp(dome,1,b2);
  op(W.dome,dome);op(W.beam1,b1*.85*(after('g1',0)?.35+.2*Math.sin(t*11):1)*(1-pe('s1',0,1)*.6));op(W.beam2,b2*.95*(1-pe('s1',0,1)*.6));
  set(W.domeEdge,'stroke-width',(2+b2*3).toFixed(1));
  op(W.tz3,pce('g1',1,0,.6)*(1-pe('gIn',0,.4)));
  {const u=pce('gR',0,.3,1.5);op(W.tIn,pce('gR',0,0,.6)*(1-pce('g2',0,0,.6)));op(W.inArrow,u>0?1-pce('g2',0,0,.6):0);set(W.inArrow,'stroke-dashoffset',((1-u)*900).toFixed(0));set(W.inArrow,'stroke-dasharray',u<1?'900 900':'12 9');op(W.inHead,pc('gR',0,1.4,1.6)*(1-pce('g2',0,0,.6)));}
  // 2回目の寄進：寄進状（「高陽院内親王に」で飛ぶ）
  const s2=pc('g2',2,0,1.6);op(W.scroll2,s2>0&&s2<1?1:0);
  {const p=bez([470,488],[540,360],[560,236],ease(s2));tr(W.scroll2,p[0],p[1],1.1+Math.sin(s2*Math.PI)*.5);}
  op(W.tHonke,pce('g2',2,1.2,1.8)*(1-pe('s1',0,.6)));
  op(W.tz2,pe('g3',0,.6)*(1-pe('s1',0,.6)));
  // しくみ
  op(W.fHonke,pe('s1',.2,.8));op(W.fRyoke,pe('s1',.2,.8));op(W.fBottom,pe('s1',.2,.8));
  [[W.aUp1,0,0],[W.aUp2,0,.5],[W.aDn1,1,0],[W.aDn2,1,.5]].forEach(([a,kk,s])=>{const u=pce('s1',kk,s,s+1.0);op(a,u>0?1:0);set(a._ln,'stroke-dashoffset',((1-u)*a._len).toFixed(1));});
  const g9=pc('s2',0,0,D('s2')-.2);op(W.estGlow,g9>0&&g9<1?(.35+.45*Math.sin(t*4)**2):0);
  const gh=pc('s2',0,.2,2.4);{const p=bez([560,1000],[560,700],[640,410],ease(gh));tr(W.ghost,p[0],p[1],1.2);op(W.ghost,gh>0&&gh<1?(1-gh)*.9:0);}
  const rt=pc('s2',1,0,D('s2'));op(W.ringT,rt>0&&rt<1?(.5+.5*Math.sin(t*5)):0);
  const h=pc('s3',1,0,30);const alt=Math.floor((t-CU('s3',1))/1.0)%2;
  op(W.ringH,h>0?(alt?1:.25):0);op(W.ringR,h>0?(alt?.25:1):0);
  op(W.tHonjo,pce('s3',2,0,.6));op(W.brH,pce('s3',2,0,.6));op(W.brR,pce('s3',2,0,.6));
  op(W.tGov,pce('s4',0,.2,.8));op(W.govLine,pce('s4',0,.5,1.1));
  const kp=pc('s4',1,0,1.6);{const p=bez([170,150],[120,600],W.sealC,ease(kp));tr(W.kanpu,p[0],p[1],1.3);op(W.kanpu,kp>0&&kp<1?1:0);}
  const sl=pc('s4',2,0,.5);op(W.seal,sl);{const s=1.6-.6*eOut(sl);set(W.seal,'transform',`translate(${W.sealC[0]},${W.sealC[1]}) scale(${s.toFixed(3)}) rotate(-6) translate(${-W.sealC[0]},${-W.sealC[1]})`);}
  // ===== 語りの動詞を見せる動き
  {const M=W.mv;
   // 「国から臨時雑役などを免除されて」：国衙から文書が飛んで寿妙の所へ
   const u=pc('dev1',1,0,1.0);{const p=bez([178,905],[380,840],[560,1040],ease(u));tr(M.menjo,p[0],p[1],1.1+Math.sin(u*Math.PI)*.4,(1-u)*-18);}
   op(M.menjo,u>0?(1-pc('dev1',1,1.0,1.5)):0);
   // 「土地をひらく人が出てきた」：寿妙と農民が村から歩いてくる
   const jw=pce('dev1',2,0,.9);op(W.jumyo,Math.min(+W.jumyo.getAttribute('opacity'),jw));
   if(t<B('t0')+1)set(W.jumyo,'transform',`translate(${(560+(1-jw)*140).toFixed(1)},${(1070-(1-jw)*40).toFixed(1)}) scale(-1.12,1.12)`);
   W.farmers.forEach((f,kk)=>{const e=pce('dev1',2,.15+kk*.15,1.0+kk*.15);op(f.f,e);set(f.f,'transform',`translate(${(f.x+(1-e)*160).toFixed(1)},${(f.y-(1-e)*60).toFixed(1)}) scale(${f.s*f.d},${f.s})`);});
   // 「開発領主となった」：寿妙のまわりに光の輪
   {const r=pc('dev2',2,0,.9);set(M.ring,'rx',(10+r*40).toFixed(1));set(M.ring,'ry',(14+r*56).toFixed(1));op(M.ring,r>0&&r<1?1-r:0);}
   // 「取り立てに来る」：使いが運び出すと、収穫の俵が減る（k2 と g1 の2回）
   M.pileB.forEach((b,i)=>{let gone=0;if(i<2&&t>=CU('k2',0)+2.6&&t<B('t0'))gone=1;if(i>=2&&i<4&&t>=B('g1')+2.8&&t<B('g2'))gone=1;op(b,gone?0:1);});
   // 「高方の代になった」：寿妙が去り、高方が歩いてくる
   if(t>=B('t0')){const a=pce('t0',2,0,1.0);set(W.jumyo,'transform',`translate(${(560+a*90).toFixed(1)},1070) scale(-1.12,1.12)`);
     const b=pce('t0',2,.3,1.3);set(W.takakata,'transform',`translate(${(640-(1-b)*120).toFixed(1)},1108) scale(-1.12,1.12)`);}
   // 「藤原実政を領家とし」：高方が頭を下げる／「荘官となって」：光の輪／「現地を仕切り続けた」：田を見回る
   if(t>=B('t1')){const bw=Math.sin(Math.PI*pc('t1',1,0,1.4))*14;const pace=Math.sin(Math.PI*2*pc('t2',1,0,2.6))*34;
     set(W.takakata,'transform',`translate(${(640+pace).toFixed(1)},1108) scale(-1.12,1.12) rotate(${(-bw).toFixed(1)})`);}
   {const r=pc('t2',0,.2,1.1);set(M.ring2,'rx',(10+r*40).toFixed(1));set(M.ring2,'ry',(14+r*56).toFixed(1));op(M.ring2,r>0&&r<1?1-r:0);}
   // 「願西の代になった」：実政が下がり、願西が進み出る
   {const a=pce('g0',2,0,1.0);set(W.sanemasa,'transform',`translate(${(490-a*60).toFixed(1)},528) scale(-1.25,1.25)`);
    const dr=pce('g1',2,0,.8);set(W.gansai,'transform',`translate(${(490+(1-a)*60).toFixed(1)},${(528+dr*4).toFixed(1)}) scale(-1.25,${(1.25*(1-.05*dr)).toFixed(3)}) rotate(${(dr*7).toFixed(1)})`);}
   // 「国衙は…取り立てに来た（乱妨）」：使いが境の杭を倒して入りこむ。本家ができると杭が立ち直る
   op(M.post,pce('dev2',1,.6,1.2));{const fall=clamp((t-(B('g1')+1.0))/.35)*(1-pce('g3',0,.2,.8));set(M.postQ,'transform',`rotate(${(-80*fall).toFixed(1)})`);}
   // 史料の短冊は、1字ずつ書かれていく
   [[W.tz1,'t1',1],[W.tz3,'g1',1],[W.tz2,'g3',0]].forEach(([z,id,k])=>{const tx=[...z.querySelectorAll('text')];const u2=pc(id,k,.2,1.8);tx.forEach((e,i)=>op(e,u2*tx.length>i?1:0));});
   // 「国司は、自分の地位があぶない」：受領が国衙の前で震える
   if(t>=B('gR')){op(W.zuryo,pce('gR',1,0,.5)*(1-pe('g2',0,.5)));const sh=pc('gR',2,0,1.6)>0&&pc('gR',2,0,1.6)<1?Math.sin(t*40)*2.5:0;set(W.zuryo,'transform',`translate(${(204+sh).toFixed(1)},922) scale(1.12,1.12)`);}
  }
  // ===== 吹き出し（ポワーン×3 → セリフ → しゅーん）
  const heads={jumyo:[560,996],zuryo:[204,840],takakata:[640,1032],gansai:[484,438]};
  for(const [who,inId,outId] of [['jumyo','jIn','jOut'],['zuryo','kIn','kOut'],['takakata','tIn','tOut'],['gansai','gIn','gOut']]){
    const bb=W.bub[who];const hp=scr(c,...heads[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
}

// ===== 確かめ（4問）。まちがい選択肢は、受験生がやりがちな取りちがえにする。選んだら、なぜちがうかを出す。順番は毎回まぜる
const QS=[
 {type:'ladder',t:'教科書の図と同じように、上の段から順に入れよう。',ans:['本家','領家','荘官（もとの開発領主）'],
  opts:[['本家','本家は、領家がさらに重ねて寄進した相手。いちばん上。'],['領家','領家は、開発領主から最初に寄進を受けた貴族・寺社。本家の下。'],['荘官（もとの開発領主）','開発領主は荘官（預所・下司など）になって、いちばん下で現地を仕切る。'],
        ['本所','本所は段の名前ではない。本家と領家のうち、実際に支配する方を本所という（どちらがなるかは荘園による）。'],['国司','国司は荘園の外にいる。国衙を動かして、荘園に手を出してくる側。']],
  fb:'名義は下から上へ（寄進）、守る力は上から下へ（保護）。土地と現地の支配は、いちばん下に残ったまま。'},
 {t:'史料の「これ則ち本家の始めなり」。鹿子木荘の本家になったのは誰？',a:0,
  opts:[['高陽院内親王',''],['鳥羽上皇','寄進先は鳥羽天皇の皇女・高陽院内親王。院そのものではない（院の一族だから国司が手を出しにくかった）。'],
        ['藤原実政','実政は、中原高方から最初の寄進を受けた領家。'],['願西（藤原隆通）','願西は実政の子孫で、領家。本家に寄進した側。']],
  fb:'領家の願西が、領家の取り分400石のうち200石を、鳥羽天皇の皇女・高陽院内親王に寄進した。'},
 {t:'願西が、取り分の半分を手放してまで、高陽院内親王に寄進したのはなぜ？',a:0,
  opts:[['国司の人事をにぎる院の一族の荘園には、国司が手を出しにくいから',''],
        ['本家に寄進すれば、荘園は年貢も官物も納めなくてよくなるから','免除（不輸）されるのは、国に納める官物・臨時雑役。年貢は本家・領家に納め続ける（だから願西は200石を本家に回した）。'],
        ['延久の荘園整理令で、皇族の荘園だけが停止をまぬがれていたから','延久の荘園整理令（1069年・後三条天皇）は、書類のそろわない荘園などを停止した。皇族だけを除いたのではなく、摂関家の荘園も例外ではなかった。'],
        ['内親王を本家にすれば、願西自身が肥後の国司に任じられるから','願西が得たのは国司の地位ではなく、残り200石の取り分を守ること。国司は荘園と争う相手。']],
  fb:'院政の時代、国司（受領）の人事は院がにぎっていた。院の皇女の荘園に手を出せば、国司は自分の地位があぶない。半分を手放しても、残りの半分を守れる。'},
 {t:'開発領主が、土地を貴族や大寺社に寄進したねらいは？',a:0,
  opts:[['国衙の干渉を逃れ、上の権威で官物・臨時雑役の免除（不輸）を認めてもらうこと',''],
        ['土地を貴族に売り、その代金で開発の費用をまかなうこと','寄進は売ることではない。名義を上に預けて年貢を納め、そのかわりに保護を受ける。現地の支配は手元に残る。'],
        ['荘官の職を手放して、年貢の負担から自由になること','逆。開発領主は預所・下司などの荘官になって現地を仕切り続け、年貢を上に納めた。'],
        ['記録荘園券契所に証拠書類を出し、荘園整理令で停止されないようにすること','記録荘園券契所は、延久の荘園整理令（1069年）で荘園を審査して停止する側の役所。寄進のねらいとは別の話。']],
  fb:'教科書 p.71 の問い「寄進地系荘園はどのようにしてできたのだろうか」への答え：国からの干渉を免れるため、権威ある貴族・寺社に寄進し、政府から不輸を認めてもらった（官省符荘）。開発領主は荘官になった。'},
];

const VIDEO={ref:'古代⑤ 授業06 ・ 動く図（試作）',title:'寄進地系荘園は、どうやってできたのか',
 note:'位置・人数・建物の形はおおよそ（絵巻の描き方を借りた想像図）。人名・年貢の量・寄進の順は、教科書 p.71〜72 の本文と史料（鹿子木荘）による。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:麒ヶ島宗麟（寿妙）／VOICEVOX:剣崎雌雄（受領）／VOICEVOX:青山龍星（中原高方）／VOICEVOX:玄野武宏（願西）。人物のセリフは、教科書の流れから考えた想像のことば。',
 nq:4};
