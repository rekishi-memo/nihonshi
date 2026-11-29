// ===== 遣唐使の航路は、なぜ南へ変わったのか（教科書 p.34・38・41・42・52・64）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:5.4,txt:'遣唐使の航路は、なぜ南へ変わったのか。',parts:['けんとうしの航路は、','なぜ、南へ変わったのか。']},
 {id:'a1',ch:1,kind:'n',min:7.0,txt:'630年の犬上御田鍬から、遣唐使は唐へ送られた。8世紀には、ほぼ20年に1度、多い時は約500人が4隻の船に乗って海を渡った。',
  parts:['ろっぴゃくさんじゅうねんの、いぬかみのみたすきから、遣唐使は、唐へ送られた。','はちせいきには、ほぼ、にじゅうねんに一度、','多い時は、約ごひゃくにんが、よんせきの船に乗って、海を渡った。']},
 {id:'a2',ch:1,kind:'n',min:4.4,txt:'日本は冊封は受けなかったが、唐に臣従する朝貢の使いだった。',parts:['日本は、さくほうは受けなかったが、','唐に、しんじゅうする、ちょうこうの使いだった。']},
 {id:'n1',ch:2,kind:'n',min:6.0,txt:'初めの航路は北路。博多から朝鮮半島の西の沿岸を伝って、山東半島に渡った。',parts:['初めの航路は、ほくろ。','はかたから、朝鮮半島の、西の沿岸を伝って、','さんとう半島に渡った。']},
 {id:'s1',ch:2,kind:'n',min:5.0,txt:'ところが朝鮮半島では、新羅が676年に唐の勢力を追い出し、半島を統一した。',parts:['ところが、朝鮮半島では、','しらぎが、ろっぴゃくななじゅうろくねんに、唐の勢力を追い出し、半島を統一した。']},
 {id:'s2',ch:2,kind:'n',min:7.0,txt:'新羅は初め日本に従うかたちをとったが、やがて対等の外交を主張した。日本は新羅を従う国として扱おうとし、緊張が生じた。',
  parts:['しらぎは初め、日本に従うかたちをとったが、','やがて、対等の外交を主張した。','日本は、しらぎを、従う国として扱おうとし、','緊張が生じた。']},
 {id:'cIn',ch:2,kind:'s',d:1.25},
 {id:'cLine',ch:2,kind:'l',who:'yakunin',min:2.6,txt:'（朝廷の役人）新羅は、もう日本に従うとは言わぬ……。その沿岸を伝って行くのは、あぶない。',
  bubble:'新羅は、もう日本に／従うとは言わぬ……。／その沿岸を伝って行くのは、／あぶない。',parts:['しらぎは、もう、日本に従うとは言わぬ……。','その沿岸を伝って行くのは、','あぶない。']},
 {id:'cOut',ch:2,kind:'s',d:0.95},
 {id:'c2',ch:3,kind:'n',min:6.4,txt:'こうして8世紀以降、遣唐使は、五島列島から東シナ海を横切る南路をとるようになった。',parts:['こうして、はちせいき以降、遣唐使は、','ごとう列島から、東シナ海を横切る、','なんろを、とるようになった。']},
 {id:'d1',ch:3,kind:'n',min:5.0,txt:'南路は、陸づたいの北路とちがい、島かげのない外洋を、まっすぐ渡る道だった。',parts:['なんろは、陸づたいの、ほくろとちがい、','島かげのない外洋を、まっすぐ渡る道だった。']},
 {id:'dIn',ch:3,kind:'s',d:1.25},
 {id:'dLine',ch:3,kind:'l',who:'sendo',min:2.6,txt:'（船乗り）陸が見えない……。嵐に遭えば、どこへ流されるかわからない。',
  bubble:'陸が見えない……。／嵐に遭えば、／どこへ流されるかわからない。',parts:['陸が見えない……。','嵐に遭えば、','どこへ流されるか、わからない。']},
 {id:'dOut',ch:3,kind:'s',d:0.95},
 {id:'d2',ch:3,kind:'n',min:7.0,txt:'遭難は多かった。阿倍仲麻呂は帰国の船が遭難して、唐にとどまった。唐の僧鑑真も、日本への渡航にたびたび失敗した。',
  parts:['遭難は、多かった。','あべのなかまろは、帰国の船が遭難して、唐にとどまった。','唐の僧、がんじんも、日本への渡航に、たびたび失敗した。']},
 {id:'e1',ch:4,kind:'n',min:7.6,txt:'一方、北の渤海は、唐や新羅と対抗していたため、727年に日本へ使節を送り、友好的に通交した。使節は日本海を渡って、能登や越前に着いた。',
  parts:['一方、北のぼっかいは、唐や、しらぎと対抗していたため、','ななひゃくにじゅうななねん、日本へ使節を送り、','友好的に通交した。','使節は日本海を渡って、のとや、えちぜんに着いた。']},
 {id:'f1',ch:5,kind:'n',min:6.0,txt:'9世紀になると、新羅や唐の商人がさかんに来航し、書籍や陶磁器が手に入るようになった。',parts:['くせいきになると、','しらぎや、唐の商人が、さかんに来航し、','書籍や、とうじきが、手に入るようになった。']},
 {id:'fIn',ch:5,kind:'s',d:1.25},
 {id:'fLine',ch:5,kind:'l',who:'michizane',min:2.6,txt:'（菅原道真）唐はすでに衰えている。多くの危険をおかしてまで、使いを送る必要はあるまい。',
  bubble:'唐はすでに衰えている。／多くの危険をおかしてまで、／使いを送る必要はあるまい。',parts:['唐は、すでに衰えている。','多くの危険をおかしてまで、','使いを送る必要は、あるまい。']},
 {id:'fOut',ch:5,kind:'s',d:0.95},
 {id:'f2',ch:5,kind:'n',min:6.4,txt:'894年、遣唐大使に任じられた菅原道真の提案で、遣唐使は派遣されないままとなった。907年、唐は滅んだ。',
  parts:['はっぴゃくきゅうじゅうよねん、けんとうたいしに任じられた、すがわらのみちざねの提案で、','遣唐使は、派遣されないままとなった。','きゅうひゃくななねん、唐は滅んだ。']},
];
const CHAPTERS=['問い','遣唐使','北路と新羅','南路の危険','渤海','停止'];
const VOICE_CAST={narr:[14,1.45],yakunin:[21,1.2],sendo:[33,1.2],michizane:[84,1.1]};
BEATS.forEach((b,i)=>{const a=(typeof AUD!=='undefined')&&AUD.beats[b.id];b.d=a?a.d:(b.d||b.min||4);b.cues=a?a.cues:(b.parts||[]).map((_,k)=>k*1.6+.15);});
const BS=[];{let a=0;for(const b of BEATS){BS.push(a);a+=b.d;}BS.push(a);}
const TOTAL=BS[BS.length-1];
const BI={};BEATS.forEach((b,i)=>BI[b.id]=i);

const clamp=x=>x<0?0:x>1?1:x;
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
const eOut=x=>{x=clamp(x);return 1-Math.pow(1-x,3);};
const eIn=x=>{x=clamp(x);return x*x*x;};
const pop=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const lerp=(a,b,u)=>a+(b-a)*u;
const L2=(p,q,u)=>[lerp(p[0],q[0],u),lerp(p[1],q[1],u)];
function along(pts,u){u=clamp(u);let tot=0;const ls=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ls.push(l);tot+=l;}
  let d=u*tot;for(let i=0;i<ls.length;i++){if(d<=ls[i]||i===ls.length-1)return L2(pts[i],pts[i+1],ls[i]?d/ls[i]:0);d-=ls[i];}return pts[pts.length-1];}
function plen(pts){let t=0;for(let i=1;i<pts.length;i++)t+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return t;}
let NOW=0;
const B=id=>BS[BI[id]], D=id=>BEATS[BI[id]].d, CU=(id,k)=>B(id)+(BEATS[BI[id]].cues[k]||0);
const pr=(id,a,b)=>clamp((NOW-B(id)-a)/(b-a));
const pe=(id,a,b)=>ease(pr(id,a,b));
const pc=(id,k,a,b)=>clamp((NOW-CU(id,k)-a)/(b-a));
const pce=(id,k,a,b)=>ease(pc(id,k,a,b));
const after=(id,a)=>NOW>=B(id)+(a||0);
const set=(e,k,v)=>{if(e._c===undefined)e._c={};if(e._c[k]!==v){e._c[k]=v;e.setAttribute(k,v);}};
const op=(e,v)=>set(e,'opacity',(+v).toFixed(3));
const tr=(e,x,y,s,r)=>set(e,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`+(s!=null?` scale(${s.toFixed(3)})`:'')+(r?` rotate(${r.toFixed(1)})`:''));

// ===== 地名と道すじ（地図の座標）
function bez(p0,p1,p2,u){const a=L2(p0,p1,u),b=L2(p1,p2,u);return L2(a,b,u);}
const GP=MAPDATA.pts;
const R_NORTH=[GP['博多'],[575,442],[540,452],[502,452],[470,424],[462,372],[440,334],[400,338],GP['登州']];
const R_SOUTH=[GP['博多'],GP['値嘉島'],[505,506],[445,508],[392,500],GP['揚州']];
const L_NORTH=[GP['登州'],[300,380],GP['洛陽'],GP['長安']];
const L_SOUTH=[GP['揚州'],[280,460],GP['洛陽'],GP['長安']];
const R_BOHAI1=[[598,214],[640,262],[700,318],GP['能登']];
const R_BOHAI2=[[598,214],[650,290],[700,360],GP['越前']];
const R_MER1=[GP['明州'],[470,540],[540,500],GP['博多']];
const R_MER2=[[548,420],[575,442],GP['博多']];
const STORM=[478,505];
const W={};
function build(){
  document.getElementById('map').style.display='none';
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);W.svg=svg;
  drawSeaMap(svg);
  // ===== 語りの動詞を見せる動き（2026-11-24）：地図の色（半島から唐の勢力が押し出され、新羅が広がる）
  W.mv={};
  W.mv.pen=g(svg,{'clip-path':'url(#kLand)'});
  const PEN=[[455,330],[560,300],[592,350],[574,410],[562,428],[520,446],[470,452],[440,400]];
  W.mv.tangPen=el('path',{d:P(PEN),fill:'#c9a040',opacity:0},W.mv.pen);
  W.mv.sillaGrow=el('path',{d:P(PEN),fill:'#8a64b0',opacity:0},W.mv.pen);
  const rl=(pts,col,wd,dash)=>{const d='M'+pts.map(p=>p.join(',')).join(' L');const e=el('path',{d,fill:'none',stroke:col,'stroke-width':wd,'stroke-linecap':'round','stroke-linejoin':'round'},svg);e._len=plen(pts);e._dash=dash;return e;};
  W.lN=rl(L_NORTH,'#7a6a4a',2.2,'5 5');W.lS=rl(L_SOUTH,'#7a6a4a',2.2,'5 5');
  W.rN=rl(R_NORTH,'#e8c25a',4.2);W.rS=rl(R_SOUTH,'#e0583c',4.2);
  W.rB1=rl(R_BOHAI1,'#8fc8ff',3,'2 6');W.rB2=rl(R_BOHAI2,'#8fc8ff',3,'2 6');
  W.xN=el('path',{d:'M492,404 l24,24 M516,404 l-24,24',stroke:'#b0302a','stroke-width':5,'stroke-linecap':'round',opacity:0},svg);
  // 都の点
  W.dots=g(svg);[['長安',1],['洛陽',0],['登州',0],['揚州',0],['明州',0],['博多',0],['平城京',1],['平安京',1],['金城',1],['上京竜泉府',1],['能登',0],['越前',0],['値嘉島',0]].forEach(([n,cap])=>{const p=GP[n];el('circle',{cx:p[0],cy:p[1],r:cap?4:3,fill:cap?'#b0302a':'#2a241e',stroke:'#fbf6e8','stroke-width':1.2},W.dots);});
  // 嵐
  W.storm=storm(svg,STORM[0],STORM[1]-54);
  // 船団
  W.fleet=[0,1,2,3].map(i=>kShip(svg,.62,{flag:i===0?'#b0302a':null}));
  W.bohai=[0,1].map(()=>kShip(svg,.5,{sail:'#b9d3a6',hull:'#4a3a2a'}));
  W.mer=[0,1].map(i=>kShip(svg,.45,{sail:i?'#c8b6d8':'#e0cba0',hull:'#5a4a38'}));
  W.bigShip=kShip(svg,1.3,{flag:'#b0302a'});W.sailor=figSailor(svg,1,1);
  W.wreck=[0,1].map(()=>{const G=g(svg,{opacity:0});const s=kShip(G,.55,{});set(s,'transform','rotate(38)');return G;});
  // 人物の台
  W.plY=g(svg,{opacity:0});plate(W.plY,820,470,30);W.yakunin=figZuryo(W.plY,0,0,1,-1);set(W.yakunin,'transform','translate(820,484) scale(-.42,.42)');
  el('path',{d:`M${GP['平城京'][0]+4},${GP['平城京'][1]+3} L800,478`,stroke:'#efd9a0','stroke-width':1.2,'stroke-dasharray':'3 3'},W.plY);
  W.plM=g(svg,{opacity:0});plate(W.plM,820,370,30);W.michizane=figNobleStand(W.plM,.42,-1);set(W.michizane,'transform','translate(820,384)');
  el('path',{d:`M${GP['平安京'][0]+4},${GP['平安京'][1]-2} L800,380`,stroke:'#efd9a0','stroke-width':1.2,'stroke-dasharray':'3 3'},W.plM);
  // 札
  const O=g(svg);W.O=O;
  const nameTag=(x,y,t,col,fs,sea)=>{const e=el('text',{x,y,'text-anchor':'middle','font-size':fs||26,'font-weight':700,fill:col||'#5a4a32',class:'mincho',opacity:.9,stroke:sea?'#1d3a62':'#f4ecd6','stroke-width':sea?3:4,'paint-order':'stroke'},O);e.textContent=t;e._x=x;e._y=y;return e;};
  W.nTang=nameTag(250,330,'唐');W.nSilla=nameTag(545,360,'新羅','#5a3a78',20);W.nBohai=nameTag(500,150,'渤海','#2f6a3a',22);W.nJapan=nameTag(760,330,'日本','#7a4a1a',22);
  W.nSea1=nameTag(430,640,'東シナ海','#e6eef6',16,1);W.nSea2=nameTag(735,215,'日本海','#e6eef6',16,1);
  W.tChoan=tag(O,112,404,'長安','唐の都',{fs:16});
  W.tHakata=tag(O,640,500,'博多',null,{fs:14});
  W.tFleet=tag(O,690,560,'約500人・4隻','ほぼ20年に1度（8世紀）',{fs:15});
  W.tChoko=tag(O,300,520,'朝貢の使い','冊封は受けない',{fs:16});
  W.tN=tag(O,396,415,'北路','沿岸づたい',{fs:16,col:'#8a6a10'});
  W.tS=tag(O,470,575,'南路','東シナ海を横切る',{fs:16,col:'#a0301c'});
  W.tChika=tag(O,560,522,'値嘉島','五島列島',{fs:13});
  W.tSilla1=tag(O,520,282,'新羅の統一','676年 唐の勢力を追い出す',{fs:15,col:'#5a3a78'});
  W.tSilla2=tag(O,640,345,'新羅：対等を主張',null,{fs:13,col:'#5a3a78'});
  W.tJp2=tag(O,690,505,'日本：従う国として扱う',null,{fs:13,col:'#7a4a1a'});
  W.tAbe=tag(O,560,580,'阿倍仲麻呂','帰国の船が遭難、唐にとどまる',{fs:14});
  W.tGan=tag(O,398,448,'鑑真','渡航にたびたび失敗',{fs:14});
  W.tBohai=tag(O,650,140,'渤海の使い','727年から・友好',{fs:15,col:'#2f6a3a'});
  W.tNoto=tag(O,800,345,'能登',null,{fs:13});W.tEchi=tag(O,780,402,'越前',null,{fs:13});
  W.tMer=tag(O,470,430,'新羅・唐の商人','書籍・陶磁器',{fs:14});
  W.tStop=tag(O,650,625,'894年','遣唐使の派遣が止まる',{fs:16,col:'#a0301c'});
  W.t907=tag(O,250,530,'907年','唐が滅ぶ',{fs:16});
  // 緊張（新羅と日本のあいだ）
  W.spark=el('path',{d:'M590,398 l14,8 l-6,6 l16,6 l-6,6 l18,4 l-4,4 l20,2',fill:'none',stroke:'#e0583c','stroke-width':3,opacity:0},O);
  W.scaled=[W.tChoan,W.tHakata,W.tFleet,W.tChoko,W.tN,W.tS,W.tChika,W.tSilla1,W.tSilla2,W.tJp2,W.tAbe,W.tGan,W.tBohai,W.tNoto,W.tEchi,W.tMer,W.tStop,W.t907].map(e=>[e,e._x,e._y,1]);
  W.names=[W.nTang,W.nSilla,W.nBohai,W.nJapan,W.nSea1,W.nSea2];
  // ===== 語りの動詞を見せる動き（船・人・印）
  W.mv.ship630=kShip(svg,.62,{flag:'#b0302a'});                       // 630年 最初の遣唐使
  W.mv.rep=[0,1,2].map(()=>kShip(svg,.5,{}));                         // 20年に1度、くり返し出る
  W.mv.ppl=[...Array(8)].map(()=>el('circle',{r:2.6,fill:'#f4ecd6',stroke:'#3a2a1c','stroke-width':.8,opacity:0},svg)); // 乗りこむ人
  W.mv.seal=g(svg,{opacity:0});{el('rect',{x:-9,y:-9,width:18,height:18,rx:2,fill:'#d4a640',stroke:'#7a5a1a','stroke-width':1.2},W.mv.seal);const tx=el('text',{x:0,y:5,'text-anchor':'middle','font-size':12,'font-weight':800,fill:'#7a2a1c',class:'mincho'},W.mv.seal);tx.textContent='印';}
  W.mv.sealX=el('path',{d:'M-11,-11 l22,22 M11,-11 l-22,22',stroke:'#b0302a','stroke-width':4,'stroke-linecap':'round',opacity:0},svg);
  const gift=()=>{const G=g(svg,{opacity:0});el('rect',{x:-9,y:-7,width:18,height:14,rx:2,fill:'#b0302a',stroke:'#5a1a10','stroke-width':1},G);el('path',{d:'M-9,0 h18 M0,-7 v14',stroke:'#e8c25a','stroke-width':2},G);return G;};
  W.mv.gift=gift();W.mv.gift2=gift();                                 // 朝貢の品／渤海との通交の品
  W.mv.push=el('path',{d:'M590,445 L500,365',stroke:'#8a64b0','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'130 130','stroke-dashoffset':130,opacity:0},svg);
  W.mv.pushH=el('path',{d:'M498,378 L500,365 L513,367',fill:'none',stroke:'#8a64b0','stroke-width':5,'stroke-linecap':'round',opacity:0},svg);
  W.mv.sillaShip=kShip(svg,.45,{sail:'#c8b6d8',hull:'#4a3a2a'});     // 新羅の使い（初めは日本へ）
  const flag=(x,y,col)=>{const G=g(svg,{opacity:0});el('path',{d:'M0,0 V-46',stroke:'#4a3420','stroke-width':2},G);const f=el('path',{d:'M0,-46 l24,5 l-24,7Z',fill:col},G);G._f=f;set(G,'transform',`translate(${x},${y})`);return G;};
  W.mv.fS=flag(530,436,'#8a64b0');W.mv.fJ=flag(752,452,'#d9a24a');   // 新羅の旗・日本の旗（上下＝立場）
  W.mv.press=el('path',{d:'M530,352 v22 M522,366 l8,9 l8,-9',fill:'none',stroke:'#7a4a1a','stroke-width':3.5,'stroke-linecap':'round',opacity:0},svg);
  W.mv.sink=kShip(svg,.62,{});W.mv.splash=el('ellipse',{cx:478,cy:510,rx:6,ry:2,fill:'none',stroke:'#e8f0f6','stroke-width':2,opacity:0},svg);
  W.mv.prA=el('path',{d:'M515,262 L552,214 M541,218 L552,214 L551,226',fill:'none',stroke:'#c9a040','stroke-width':4,'stroke-linecap':'round',opacity:0},svg);  // 唐から
  W.mv.prB=el('path',{d:'M592,330 L585,262 M578,272 L585,262 L592,271',fill:'none',stroke:'#8a64b0','stroke-width':4,'stroke-linecap':'round',opacity:0},svg); // 新羅から
  W.mv.goods=[0,1].map(i=>{const G=g(svg,{opacity:0});if(i){el('path',{d:'M-5,6 C-9,0 -7,-6 -3,-8 L3,-8 C7,-6 9,0 5,6Z',fill:'#5b8fa8',stroke:'#2a4a5a','stroke-width':1},G);}else{el('rect',{x:-8,y:-6,width:16,height:12,fill:'#e9dcb6',stroke:'#6b4a31','stroke-width':1},G);el('path',{d:'M0,-6 v12',stroke:'#6b4a31','stroke-width':1},G);}return G;}); // 書籍・陶磁器
  W.mv.stopShip=kShip(svg,.62,{flag:'#b0302a'});W.mv.stopX=el('path',{d:'M552,456 l40,40 M592,456 l-40,40',stroke:'#b0302a','stroke-width':7,'stroke-linecap':'round',opacity:0},svg);
  W.mv.glow=el('circle',{cx:GP['長安'][0],cy:GP['長安'][1],r:16,fill:'#f3d27a',opacity:0},svg);
  buildFx();
}
// ===== 重ねるもの（吹き出し・道の見本）
function buildFx(){
  const f=document.getElementById('fx');W.fx=f;
  W.bub={};
  BEATS.filter(b=>b.kind==='l').forEach(b=>{
    const G=g(f,{opacity:0});const lines=b.bubble.split('／');const fs=14,lh=20.5,w=262,h=lines.length*lh+32,x0=150-w/2,y0=30;
    const shp=g(G);const circ=[];const n=9;for(let i=0;i<n;i++){circ.push([x0+16+(w-32)*i/(n-1),y0+6]);circ.push([x0+16+(w-32)*i/(n-1),y0+h-6]);}
    const m=Math.max(2,Math.round(h/34));for(let i=0;i<=m;i++){circ.push([x0+8,y0+8+(h-16)*i/m]);circ.push([x0+w-8,y0+8+(h-16)*i/m]);}
    circ.forEach(([cx,cy])=>el('circle',{cx,cy,r:15,fill:'#fffdf6',stroke:'#2a241e','stroke-width':2.2},shp));
    el('rect',{x:x0+4,y:y0+4,width:w-8,height:h-8,rx:12,fill:'#fffdf6',stroke:'#2a241e','stroke-width':2.2},shp);
    circ.forEach(([cx,cy])=>el('circle',{cx,cy,r:13.6,fill:'#fffdf6'},shp));
    el('rect',{x:x0+5,y:y0+5,width:w-10,height:h-10,rx:11,fill:'#fffdf6'},shp);
    lines.forEach((ln,i)=>{const t=el('text',{x:150,y:y0+23+lh*i+fs*.4,'text-anchor':'middle','font-size':fs,'font-weight':600,fill:'#2a241e',class:'mincho'},G);t.textContent=ln;});
    // 話している人の名前（吹き出しの左上の札）。だれのことばかを必ず見せる
    {const nm=(b.txt.match(/^（([^）]+)）/)||[])[1];if(nm){const nw=nm.length*13+22;el('rect',{x:x0+14,y:y0-11,width:nw,height:22,rx:11,fill:'#2a241e'},G);
      const nt=el('text',{x:x0+14+nw/2,y:y0+4.5,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#EFD9A0',class:'mincho'},G);nt.textContent=nm;}}
    const dots=[0,1,2].map(i=>el('circle',{cx:0,cy:0,r:[4,6.5,9][i],fill:'#fffdf6',stroke:'#2a241e','stroke-width':2,opacity:0},f));
    W.bub[b.who]={G,dots,bottom:y0+h+4,h};
  });
  // 道の見本（線の色の意味）
  W.legend=g(f,{opacity:0});
  el('rect',{x:8,y:330,width:150,height:62,rx:10,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1},W.legend);
  [['#e8c25a','北路（初め）',''],['#e0583c','南路（8世紀以降）',''],['#8fc8ff','渤海の使い','2 4']].forEach(([c,t,dash],i)=>{const y=346+i*17;
    el('path',{d:`M18,${y} h24`,stroke:c,'stroke-width':3.4,'stroke-dasharray':dash||'none','stroke-linecap':'round'},W.legend);
    const tx=el('text',{x:48,y:y+4,'font-size':11,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legend);tx.textContent=t;});
}

// ===== カメラ
const OV=[40,100,760,1013];
const CLOSE={yakunin:[775,383,90,120],sendo:[441,412,90,120],michizane:[775,283,90,120]};
const HEADS={yakunin:[820,455],sendo:[486,484],michizane:[820,355]};
function camList(){return [
 [B('a1'),B('a1')+1.4,[470,300,330,440]],
 [B('a2'),B('a2')+1.2,[120,250,600,800]],
 [B('n1'),B('n1')+1.4,[350,260,320,427]],
 [B('s1'),B('s1')+1.2,[430,250,270,360]],
 [B('s2'),B('s2')+1.2,[470,290,360,480]],
 [B('cIn'),B('cIn')+.75,CLOSE.yakunin],[B('cOut')+.05,B('cOut')+.8,[430,300,420,560]],
 [B('c2'),B('c2')+1.2,[330,330,330,440]],
 [B('d1'),CU('d1',1)+.6,[410,400,180,240]],
 [B('dIn'),B('dIn')+.75,CLOSE.sendo],[B('dOut')+.05,B('dOut')+.8,[330,330,330,440]],
 [B('e1'),B('e1')+1.4,[520,110,300,400]],
 [B('f1'),B('f1')+1.4,[380,330,330,440]],
 [B('fIn'),B('fIn')+.8,CLOSE.michizane],[B('fOut')+.05,B('fOut')+.8,OV],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=OV;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}return c;}
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400];
function drawLine(e,u){if(e._dash){set(e,'stroke-dasharray',e._dash);op(e,u>0?Math.min(1,u*3):0);set(e,'clip-path','');return;}
  set(e,'stroke-dasharray',`${e._len} ${e._len}`);set(e,'stroke-dashoffset',((1-u)*e._len).toFixed(1));}
function shipAt(s,pts,u,sc,rock){const p=along(pts,u),q=along(pts,Math.min(1,u+.02));const dir=q[0]<p[0]?-1:1;
  set(s,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${dir},1) rotate(${(rock||0).toFixed(1)})`);}

// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  const k=Math.min(1.8,Math.pow(c[2]/435,.8));
  op(W.O,1-clamp((240-c[2])/90));
  W.scaled.forEach(([e,x,y,f])=>{const kk=Math.max(.55,1+(k-1)*f);set(e,'transform',`translate(${x},${y}) scale(${kk.toFixed(3)}) translate(${-x},${-y})`);});
  W.names.forEach(e=>set(e,'transform',`translate(${e._x},${e._y}) scale(${Math.max(.55,k).toFixed(3)}) translate(${-e._x},${-e._y})`));
  const wide=clamp((c[2]-420)/120);W.names.forEach(e=>{if(e!==W.nTang)op(e,.9*wide);});
  // 国の色
  op(W.tTang,.16+.1*pe('a2',0,.6)*(1-pe('n1',0,.6))-.12*pce('f2',2,0,1));
  op(W.tSilla,.5*pce('s1',1,0,1.0)*(1-pe('d1',0,.8))+.25*pe('f1',0,.6));
  op(W.tBohai,.5*pce('e1',0,0,1.0)*(1-pe('f1',0,.8)));
  op(W.tJapan,.12);
  // 道すじ
  const early=t<B('a1')+.5;
  drawLine(W.rN,early?pe('q',.3,1.6):pce('n1',1,0,3.6));
  op(W.rN,.45*pe('q',.3,1.0)*(1-pe('a1',0,.5))+pce('n1',0,0,.3)*(1-pce('c2',0,0,1.2)*.75)*(1-pce('f2',1,0,1)));
  drawLine(W.lN,pce('n1',2,.8,2.4));op(W.lN,pce('n1',2,.8,1.2)*(1-pce('c2',0,0,1.2)*.8)*(1-pce('f2',1,0,1)));
  drawLine(W.rS,early?pe('q',.8,2.2):pce('c2',1,0,3.2));
  op(W.rS,(pe('q',.8,1.4)*(1-pe('a1',0,.5))*.45+pce('c2',0,0,.3))*(1-pce('f2',1,0,1)));
  drawLine(W.lS,pce('c2',2,1.0,2.6));op(W.lS,pce('c2',2,1.0,1.4)*(1-pe('e1',0,.6)));
  op(W.xN,pce('c2',0,.2,.6)*(1-pe('d1',0,.5)));
  drawLine(W.rB1,pce('e1',3,0,2));drawLine(W.rB2,pce('e1',3,.3,2.3));
  op(W.rB1,pce('e1',3,0,.6)*(1-pe('f1',0,.6)));op(W.rB2,pce('e1',3,.3,.9)*(1-pe('f1',0,.6)));
  op(W.dots,1);
  // 船団：博多に集まる → 北路 → （戻る）→ 南路 → 嵐
  W.fleet.forEach((s,i)=>{let vis=0;
    const gather=pce('a1',2,i*.2,i*.2+.8);
    if(t>=CU('a1',2)&&t<CU('n1',1)){vis=gather;const p=[GP['博多'][0]+12+i*14,GP['博多'][1]+18+(i%2)*8];set(s,'transform',`translate(${p[0]},${p[1]}) rotate(${(Math.sin(t*2+i)*2).toFixed(1)})`);}
    else if(t>=CU('n1',1)&&t<B('s1')+.6){vis=1-pe('s1',0,.6);shipAt(s,R_NORTH,pc('n1',1,i*.35,3.8+i*.35),.62,Math.sin(t*2+i)*2);}
    else if(t>=CU('c2',1)&&t<B('dIn')){vis=1;const u=pc('c2',1,i*.3,3.6+i*.3)*.5;shipAt(s,R_SOUTH,u,.62,Math.sin(t*2.6+i)*(2+6*pe('d1',0,1)));}
    op(s,vis);});
  // 嵐と大きな船（寄る場面）
  const stormOn=pce('d1',1,0,.8)*(1-pe('d2',0,.8));op(W.storm,stormOn);
  op(W.storm._bolt,stormOn*(Math.sin(t*9)>.82?1:0));set(W.storm._rain,'transform',`translate(${((t*30)%9).toFixed(1)},0)`);
  const big=pe('d1',.6,1.4)*(1-pe('d2',0,.6));op(W.bigShip,big);op(W.sailor,big);
  {const rock=Math.sin(t*2.4)*6*stormOn;set(W.bigShip,'transform',`translate(${STORM[0]},${STORM[1]+10}) rotate(${rock.toFixed(1)})`);
   set(W.sailor,'transform',`translate(${STORM[0]},${STORM[1]+10}) rotate(${rock.toFixed(1)}) translate(6,-8) scale(.36,.36)`);}
  W.fleet.forEach(s=>{if(big>0&&t>=B('d1')&&t<B('d2'))op(s,(1-big)*+s.getAttribute('opacity'));});
  W.wreck.forEach((w,i)=>{const p=[[505,535],[436,522]][i];set(w,'transform',`translate(${p[0]},${p[1]})`);op(w,pce('d2',i+1,0,.6)*(1-pe('e1',0,.6)));});
  // 渤海の船
  W.bohai.forEach((s,i)=>{const u=pc('e1',3,i*.4,2.4+i*.4);shipAt(s,i?R_BOHAI2:R_BOHAI1,u,.5,Math.sin(t*2+i)*2);op(s,u>0&&u<1?1:(u>=1&&!after('f1',.6)?1:0));});
  // 商人の船
  W.mer.forEach((s,i)=>{const u=pc('f1',1,i*.5,3.0+i*.5);shipAt(s,i?R_MER2:R_MER1,u,.45,Math.sin(t*2+i)*2);op(s,(u>0?1:0)*(1-pe('fIn',0,.4))*(1-pe('f2',0,.1)));});
  // 人物の台
  op(W.plY,pe('cIn',0,.4)*(1-pe('c2',0,.5)));op(W.plM,pe('fIn',0,.4)*(1-pce('f2',1,0,.6)));
  // 札
  op(W.tChoan,pe('q',.6,1.2)*(1-pe('a1',0,.5))+pce('f2',2,0,.5)*0);
  op(W.tHakata,pce('a1',2,0,.5)*(1-pe('a2',0,.4)));
  op(W.tFleet,pce('a1',2,.6,1.1)*(1-pe('a2',0,.4)));
  op(W.tChoko,pce('a2',1,0,.5)*(1-pe('n1',0,.5)));
  op(W.tN,pce('n1',0,.2,.7)*(1-pe('s1',0,.5))+pe('q',1.0,1.4)*(1-pe('a1',0,.4))*0);
  op(W.tS,pce('c2',2,0,.5)*(1-pe('d1',0,.5)));
  op(W.tChika,pce('c2',1,0,.5)*(1-pe('d1',0,.5)));
  op(W.tSilla1,pce('s1',1,.4,.9)*(1-pe('s2',0,.5)));
  op(W.tSilla2,pce('s2',1,0,.5)*(1-pe('cIn',0,.3)));op(W.tJp2,pce('s2',2,0,.5)*(1-pe('cIn',0,.3)));
  op(W.spark,pce('s2',3,0,.3)*(1-pe('cIn',0,.3))*(.5+.5*Math.sin(t*14)));
  op(W.tAbe,pce('d2',1,0,.5)*(1-pe('e1',0,.5)));op(W.tGan,pce('d2',2,0,.5)*(1-pe('e1',0,.5)));
  op(W.tBohai,pce('e1',0,.4,.9)*(1-pe('f1',0,.5)));op(W.tNoto,pce('e1',3,1.2,1.6)*(1-pe('f1',0,.5)));op(W.tEchi,pce('e1',3,1.5,1.9)*(1-pe('f1',0,.5)));
  op(W.tMer,pce('f1',1,.6,1.1)*(1-pe('fIn',0,.4)));
  op(W.tStop,pce('f2',1,0,.5));op(W.t907,pce('f2',2,0,.5));
  op(W.nTang,(1-.6*pce('f2',2,0,1))*wide);
  op(W.legend,pce('c2',1,0,.5)*(1-pe('d1',0,.4))+pce('e1',3,0,.5)*(1-pe('f1',0,.4)));
  // ===== 語りの動詞を見せる動き
  {const M=W.mv;
   // 「犬上御田鍬から、遣唐使は唐へ送られた」：最初の船が博多を出る
   {const u=pc('a1',0,.3,3.4);shipAt(M.ship630,R_NORTH,u*.45,.62,Math.sin(t*2)*2);op(M.ship630,u>0&&u<1?Math.min(1,(1-u)*4):0);}
   // 「ほぼ20年に1度」：船がくり返し出ていく
   M.rep.forEach((s2,i)=>{const u=pc('a1',1,i*.6,i*.6+1.4);shipAt(s2,R_SOUTH,u*.12,.5,0);op(s2,u>0&&u<1?Math.sin(u*Math.PI):0);});
   // 「約500人が、4隻の船に乗って」：人が船に乗りこむ
   M.ppl.forEach((d,i)=>{const u=pc('a1',2,i*.12,i*.12+.9);const fi=i%4;const to=[GP['博多'][0]+12+fi*14,GP['博多'][1]+10+(fi%2)*8];const fr=[GP['博多'][0]+30+i*3,GP['博多'][1]-22];
     const p=L2(fr,to,ease(u));set(d,'cx',p[0].toFixed(1));set(d,'cy',p[1].toFixed(1));op(d,u>0&&u<1?1:0);});
   // 「冊封は受けなかった」：唐の印が届かずに止まる／「朝貢の使い」：日本から唐へ貢ぎ物
   {const u=pc('a2',0,.2,1.4);const p=L2([GP['長安'][0]+10,GP['長安'][1]],[360,450],eOut(u));tr(M.seal,p[0],p[1],1.4);op(M.seal,u>0?(1-pc('a2',1,0,.4)):0);
    tr(M.sealX,360,450,1.2);op(M.sealX,pc('a2',0,1.3,1.5)*(1-pc('a2',1,0,.4)));
    const v=pc('a2',1,0,2.0);const q=bez([GP['博多'][0],GP['博多'][1]],[380,330],[GP['長安'][0]+30,GP['長安'][1]],ease(v));tr(M.gift,q[0],q[1],1.3);op(M.gift,v>0&&v<1?1:0);}
   // 「新羅が唐の勢力を追い出し、半島を統一した」：唐の色が北西へ押し出され、新羅の色が南東から広がる
   {const g1=pc('s1',1,0,1.8),on=pe('s1',0,.5);
    op(M.tangPen,.5*on*(1-g1));set(M.tangPen,'transform',`translate(${(-80*ease(g1)).toFixed(1)},${(-60*ease(g1)).toFixed(1)})`);
    const sg=.15+.85*ease(g1);op(M.sillaGrow,g1>0&&g1<1?.5:0);set(M.sillaGrow,'transform',`translate(588,448) scale(${sg.toFixed(3)}) translate(-588,-448)`);
    if(g1<1&&t<B('s2'))op(W.tSilla,0);
    op(M.push,g1>0&&g1<1?1:0);set(M.push,'stroke-dashoffset',(130*(1-ease(Math.min(1,g1*1.4)))).toFixed(0));op(M.pushH,g1>.6&&g1<1?1:0);}
   // 新羅と日本：初めは従うかたち（使いの船・低い旗）→ 対等を主張（旗が上がる）→ 日本は従わせようとする（押さえつける）
   {const on=pe('s2',0,.4)*(1-pe('cIn',0,.3));op(M.fS,on);op(M.fJ,on);
    const up=pce('s2',1,0,.8);const dn=pce('s2',2,.3,1.0)*(.35+.65*(1-pce('s2',3,0,.8)*0));
    set(M.fS._f,'transform',`translate(0,${(24*(1-up)+10*dn+Math.sin(t*30)*1.5*(pc('s2',3,0,1)>0&&pc('s2',3,0,1)<1?1:0)).toFixed(1)})`);
    op(M.press,pce('s2',2,.1,.5)*(1-pe('cIn',0,.3)));set(M.press,'transform',`translate(0,${(6*Math.sin(t*8)).toFixed(1)})`);
    const u=pc('s2',0,0,2.4);shipAt(M.sillaShip,[GP['金城'],[600,430],GP['博多']],u,.45,Math.sin(t*2)*2);op(M.sillaShip,u>0&&u<1?1:0);}
   // 「遭難は、多かった」：船が傾いて沈む
   {const u=pc('d2',0,0,1.4);set(M.sink,'transform',`translate(${478},${(505+u*14).toFixed(1)}) rotate(${(60*ease(u)).toFixed(1)})`);op(M.sink,u>0&&u<1?1-u*u:0);
    const r=pc('d2',0,.8,1.8);set(M.splash,'rx',(6+r*26).toFixed(1));set(M.splash,'ry',(2+r*7).toFixed(1));op(M.splash,r>0&&r<1?1-r:0);}
   // 阿倍仲麻呂：帰国の船が嵐で流され、唐へもどる／鑑真：何度も出ては引き返す
   if(t>=B('d2')&&t<B('e1')+.6){const u=pc('d2',1,0,2.6);const p=along([[397,563],[470,548],[455,580],[410,588]],ease(u));const ang=38*clamp((u-.3)/.3);
     set(W.wreck[0],'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);set(W.wreck[0].firstChild,'transform',`rotate(${ang.toFixed(1)})`);
     const v=pc('d2',2,0,3.4);const x=349+75*Math.abs(Math.sin(Math.PI*2*v));set(W.wreck[1],'transform',`translate(${x.toFixed(1)},508) scale(${Math.cos(Math.PI*2*v)<0?-1:1},1)`);set(W.wreck[1].firstChild,'transform',`rotate(${(Math.sin(t*3)*6).toFixed(1)})`);}
   // 渤海：「唐や新羅と対抗」押し寄せる矢印／「使節を送り」から船が出る／「友好的に通交」品が行き来する
   {op(M.prA,pce('e1',0,.2,.6)*(1-pce('e1',1,0,.4)));op(M.prB,pce('e1',0,.5,.9)*(1-pce('e1',1,0,.4)));
    W.bohai.forEach((s2,i)=>{const u=pc('e1',1,i*.4,3.6+i*.4);shipAt(s2,i?R_BOHAI2:R_BOHAI1,u,.5,Math.sin(t*2+i)*2);op(s2,u>0&&u<1?1:(u>=1&&!after('f1',.6)?1:0));});
    drawLine(W.rB1,pce('e1',1,0,3));drawLine(W.rB2,pce('e1',1,.4,3.4));op(W.rB1,pce('e1',1,0,.6)*(1-pe('f1',0,.6)));op(W.rB2,pce('e1',1,.4,1.0)*(1-pe('f1',0,.6)));
    const v=pc('e1',2,0,1.8);const q=L2(GP['能登'],[598,214],ease(v));tr(M.gift2,q[0],q[1],1.1);op(M.gift2,v>0&&v<1?1:0);}
   // 「書籍や陶磁器が、手に入る」：商人の船から品が都へ
   M.goods.forEach((G2,i)=>{const u=pc('f1',2,i*.3,1.4+i*.3);const q=bez([GP['博多'][0]+8,GP['博多'][1]-6],[650,400],[690,428],ease(u));tr(G2,q[0],q[1],1.3);op(G2,u>0&&u<1?1:0);});
   // 「遣唐使は、派遣されないまま」：出ようとした船が止まり、もどる／「唐は滅んだ」：長安の灯が消える
   {const u=pc('f2',0,.4,2.6);const k3=u<.5?u*2:2-u*2;shipAt(M.stopShip,R_SOUTH,.12*ease(k3),1.0,0);op(M.stopShip,u>0&&u<1?1:0);
    tr(M.stopX,0,0,1);op(M.stopX,pce('f2',1,0,.3)*(1-pe('f2',D('f2')-.2,D('f2'))));
    const lit=pe('fOut',.4,1.0)*(1-pce('f2',2,0,1.0));op(M.glow,lit*(.45+.25*Math.sin(t*5)));}
  }
  // ===== 吹き出し
  for(const [who,inId,outId] of [['yakunin','cIn','cOut'],['sendo','dIn','dOut'],['michizane','fIn','fOut']]){
    const bb=W.bub[who];const hp=scr(c,...HEADS[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
  if(!W.SUBJ){W.SUBJ=[];W.fleet.forEach((s,i)=>W.SUBJ.push([s,'遣唐使船'+i]));W.bohai.forEach((s,i)=>W.SUBJ.push([s,'渤海の船'+i]));W.mer.forEach((s,i)=>W.SUBJ.push([s,'商人の船'+i]));
    W.SUBJ.push([W.mv.ship630,'最初の遣唐使船'],[W.mv.sillaShip,'新羅の使いの船'],[W.mv.sink,'沈む船'],[W.mv.stopShip,'止まる船'],[W.mv.gift,'朝貢の品'],[W.mv.gift2,'通交の品'],[W.mv.seal,'唐の印'],[W.mv.fS,'新羅の旗'],[W.mv.fJ,'日本の旗']);W.mv.rep.forEach((s2,i)=>W.SUBJ.push([s2,'くり返しの船'+i]));W.mv.goods.forEach((s2,i)=>W.SUBJ.push([s2,'品'+i]));W.SUBJ.push([W.bigShip,'嵐の船'],[W.sailor,'船乗り'],[W.yakunin,'役人'],[W.michizane,'菅原道真']);W.wreck.forEach((w,i)=>W.SUBJ.push([w,'遭難の船'+i]));
    W.TXT=[];[...W.O.children].forEach(e=>{if(e.classList.contains('tag'))W.TXT.push([e,(e.querySelector('text')||{}).textContent]);});
    W.names.forEach(e=>W.TXT.push([e,'地名:'+e.textContent]));
    Object.entries(W.bub).forEach(([k,v])=>W.TXT.push([v.G,'吹き出し:'+k]));W.TXT.push([W.legend,'道の見本']);}
}

// ===== 確かめ
const QS=[
 {t:'遣唐使の航路が、北路から南路に変わったのは、なぜ？',a:0,
  opts:[['朝鮮半島を統一した新羅との関係が悪化したから',''],
        ['渤海との関係が悪化したから','渤海は、唐・新羅と対抗していたため日本に使節を送り、友好的に通交した。悪化したのは新羅との関係。'],
        ['南路のほうが島づたいで安全だったから','逆。南路は島かげのない東シナ海を横切る道で、遭難が多かった（阿倍仲麻呂の帰国の船、鑑真の渡航の失敗）。'],
        ['唐が山東半島への上陸を禁じたから','教科書の地図の説明は「新羅との関係が悪化した8世紀以降は南路」。唐が上陸を禁じたのではない。']],
  fb:'教科書 p.41 の地図の説明：遣唐使の航路は、初め北路をとったが、新羅との関係が悪化した8世紀以降には南路をとった。'},
 {t:'北路と南路の説明の組み合わせとして、正しいものは？',a:0,
  opts:[['北路＝朝鮮半島の西の沿岸を伝う／南路＝五島列島から東シナ海を横切る',''],
        ['北路＝五島列島から東シナ海を横切る／南路＝朝鮮半島の西の沿岸を伝う','北路と南路が入れかわっている。'],
        ['北路＝日本海を渡り渤海を経由する／南路＝朝鮮半島の西の沿岸を伝う','日本海を渡るのは渤海の使節の道。朝鮮半島の沿岸を伝うのが北路。'],
        ['北路＝朝鮮半島の西の沿岸を伝う／南路＝新羅の都・金城を通って唐へ','南路は新羅を通らない。新羅との関係が悪くなったので、東シナ海を横切った。']],
  fb:'北路は山東半島に、南路は揚州・蘇州・明州あたりに着き、そこから陸路で長安へ向かった（教科書 p.41 の地図）。'},
 {t:'727年に日本に使節を送り、従属するかたちで友好的に通交した国は？',a:0,
  opts:[['渤海',''],['新羅','新羅は対等の外交を主張し、日本と緊張が生じた。8世紀末には使節の来日がなくなる。'],
        ['高句麗','高句麗は668年に唐と新羅に滅ぼされた。渤海は、靺鞨族や旧高句麗人を中心に建てられた国。'],['百済','百済は660年に唐と新羅に滅ぼされた（663年の白村江の戦いで、日本は百済復興を支援して大敗）。']],
  fb:'教科書 p.42：渤海は、唐・新羅との対抗関係から727年に日本に使節を派遣して国交を求め、従属するかたちをとり、日本と友好的に通交した。'},
 {t:'894年、遣唐使の派遣の中止を提案した人物と、その理由の組み合わせは？',a:0,
  opts:[['菅原道真／唐はすでに衰退し、多くの危険をおかしてまで交渉を続ける必要がない',''],
        ['菅原道真／唐が滅んだので、使いを送る相手がいない','唐が滅んだのは907年で、894年の提案のあと。道真は「唐はすでに衰退している」とした。'],
        ['藤原仲麻呂／新羅を攻める計画を優先するため','藤原仲麻呂が新羅攻撃を計画したのは8世紀半ば（安史の乱のころ）で、遣唐使の停止とは別の話。'],
        ['吉備真備／渤海との通交を優先するため','吉備真備は8世紀の遣唐留学生。894年の提案とは関係がない。']],
  fb:'教科書 p.64：9世紀には新羅や唐の商人が来航して書籍や陶磁器が手に入った。こうした背景があったので、894年に遣唐大使に任じられた菅原道真は、派遣の中止を提案した。'},
];
const VIDEO={ref:'古代③ 遣唐使 ・ 動く図（試作）',title:'遣唐使の航路は、なぜ南へ変わったのか',
 note:'地図の海岸線：Natural Earth（パブリックドメイン）・地球地図日本（国土地理院）。道すじ・船の形・国の色の範囲はおおよそ（教科書 p.41 の地図による）。年・数字・人物は教科書 p.34・38・41・42・52・64 による。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:剣崎雌雄（朝廷の役人）／VOICEVOX:白上虎太郎（船乗り）／VOICEVOX:青山龍星（菅原道真）。人物のセリフは、教科書の流れから考えた想像のことば（道真のことばは、教科書にある中止の理由を言いかえたもの）。'};
