// ===== 蝦夷と城柵：城柵は、どのように北へのび、なぜ止まったのか（教科書 p.44〜45・55〜56）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:5.4,txt:'城柵は、どのように北へのびていったのか。そして、なぜ止まったのか。',parts:['じょうさくは、どのように北へのびていったのか。','そして、なぜ止まったのか。']},
 {id:'a1',ch:1,kind:'n',min:8.4,txt:'7世紀半ば、日本海側に渟足柵と磐舟柵が設けられた。斉明天皇の時代には阿倍比羅夫が遣わされ、秋田地方など、さらに北の蝦夷と関係を結んだ。',
  parts:['ななせいき半ば、日本海側に、','ぬたりのさくと、いわふねのさくが設けられた。','さいめいてんのうの時代には、あべのひらふが遣わされ、','秋田地方など、さらに北の、えみしと関係を結んだ。']},
 {id:'a2',ch:1,kind:'n',min:6.0,txt:'比羅夫は北の秋田地方まで行ったが、支配がおよんだのは、まだ日本海沿いの柵のあたりまでだった。',parts:['ひらふは、北の秋田地方まで行ったが、','支配がおよんだのは、','まだ、日本海沿いの、さくの、あたりまでだった。']},
 {id:'s1',ch:1,kind:'n',min:9.0,txt:'城柵は、塀で囲まれた外郭の中に、政務をおこなう政庁や倉庫、兵士の住まいを置いた、行政の拠点だ。まわりには、関東の農民などを柵戸として移り住ませ、開発を進めた。',
  parts:['じょうさくは、塀で囲まれた、がいかくの中に、','政務をおこなう、せいちょうや、倉庫、兵士の住まいを置いた、行政の拠点だ。','まわりには、関東の農民などを、さくことして移り住ませ、','開発を進めた。']},
 {id:'b1',ch:2,kind:'n',min:6.0,txt:'8世紀になると、712年に出羽国がおかれ、733年には秋田城が築かれた。',parts:['はちせいきになると、','ななひゃくじゅうにねんに、でわのくにがおかれ、','ななひゃくさんじゅうさんねんには、あきたじょうが築かれた。']},
 {id:'b2',ch:2,kind:'n',min:6.4,txt:'太平洋側には724年、陸奥の国府となる多賀城が築かれた。出羽と陸奥、それぞれの政治と蝦夷対策の拠点だ。',
  parts:['太平洋側には、ななひゃくにじゅうよねん、','むつの国府となる、たがじょうが築かれた。','でわと、むつ、それぞれの、政治と、えみし対策の拠点だ。']},
 {id:'b3',ch:2,kind:'n',min:7.0,txt:'その後も城柵は、北上川沿いと日本海沿いを、北へと築かれていった。',parts:['その後も、じょうさくは、','きたかみがわ沿いと、日本海沿いを、','北へと築かれていった。']},
 {id:'c1',ch:3,kind:'n',min:8.4,txt:'ところが780年、服属していた蝦夷の豪族、伊治呰麻呂が反乱をおこし、多賀城を焼き払った。ここから東北では、30年以上、戦いがあいついだ。',
  parts:['ところが、ななひゃくはちじゅうねん、','服属していた、えみしの豪族、これはりのあざまろが反乱をおこし、','たがじょうを焼き払った。','ここから東北では、さんじゅうねん以上、戦いがあいついだ。']},
 {id:'c2',ch:3,kind:'n',min:6.6,txt:'789年、紀古佐美が征東大使として大軍を進め、北上川中流の胆沢の蝦夷を制圧しようとした。',
  parts:['ななひゃくはちじゅうきゅうねん、きのこさみが、せいとうたいしとして大軍を進め、','きたかみがわ中流の、いさわの、えみしを、制圧しようとした。']},
 {id:'aIn',ch:3,kind:'s',d:1.25},
 {id:'aLine',ch:3,kind:'l',who:'aterui',min:2.6,txt:'（阿弖流為）胆沢は、われらの地だ。都の大軍でも、ここは渡さぬ。',
  bubble:'胆沢は、われらの地だ。／都の大軍でも、／ここは渡さぬ。',parts:['いさわは、われらの地だ。','みやこの大軍でも、','ここは渡さぬ。']},
 {id:'aOut',ch:3,kind:'s',d:0.95},
 {id:'c3',ch:3,kind:'n',min:5.0,txt:'蝦夷の族長、阿弖流為の活躍で、政府軍は大敗することとなった。',parts:['えみしの族長、あてるいの活躍で、','政府軍は、大敗することとなった。']},
 {id:'d1',ch:4,kind:'n',min:8.0,txt:'その後、征夷大将軍となった坂上田村麻呂は、802年、胆沢城を築いて阿弖流為を服属させ、翌年、北上川上流に志波城を築いた。',
  parts:['その後、せいいたいしょうぐんとなった、さかのうえのたむらまろは、','はっぴゃくにねん、いさわじょうを築いて、あてるいを服属させ、','翌年、きたかみがわ上流に、しわじょうを築いた。']},
 {id:'d2',ch:4,kind:'n',min:7.6,txt:'これにともない、多賀城にあった鎮守府は胆沢城へ移された。日本海側でも、米代川の流域まで支配がおよぶようになった。',
  parts:['これにともない、','たがじょうにあった、ちんじゅふは、いさわじょうへ移された。','日本海側でも、よねしろがわの流域まで、','支配がおよぶようになった。']},
 {id:'e1',ch:5,kind:'n',min:6.4,txt:'しかし、東北での戦いと、平安京の造営という二大政策は、国家財政や民衆にとって、大きな負担となった。',
  parts:['しかし、東北での戦いと、','へいあんきょうの造営という、二大政策は、','国家財政や民衆にとって、大きな負担となった。']},
 {id:'oIn',ch:5,kind:'s',d:1.25},
 {id:'oLine',ch:5,kind:'l',who:'otsugu',min:2.6,txt:'（藤原緒嗣）天下の民を苦しめているのは、軍事と造作です。この二つを、やめるべきです。',
  bubble:'天下の民を苦しめているのは、／軍事と造作です。／この二つを、やめるべきです。',parts:['天下の、たみを苦しめているのは、','軍事と、ぞうさくです。','この二つを、やめるべきです。']},
 {id:'oOut',ch:5,kind:'s',d:0.95},
 {id:'e2',ch:5,kind:'n',min:8.4,txt:'805年、桓武天皇は徳政相論と呼ばれる議論を裁定した。続けるべきだとする菅野真道ではなく、藤原緒嗣の意見をとり、蝦夷との戦いと平安京の造営を、ともにやめることとなった。',
  parts:['はっぴゃくごねん、かんむてんのうは、とくせいそうろんと呼ばれる議論を、さいていした。','続けるべきだとする、すがののまみちではなく、','ふじわらのおつぐの意見をとり、','えみしとの戦いと、へいあんきょうの造営を、ともにやめることとなった。']},
 {id:'f1',ch:5,kind:'n',min:5.6,txt:'のちに嵯峨天皇の時、文室綿麻呂が派遣され、最後の城柵、徳丹城が築かれた。',parts:['のちに、さがてんのうの時、ふんやのわたまろが派遣され、','最後の、じょうさく、とくたんじょうが築かれた。']},
 {id:'f2',ch:5,kind:'n',min:7.0,txt:'7世紀なかばに日本海沿いの柵のあたりまでだった支配は、9世紀の初めには、北上川の上流と米代川の流域にまで広がった。',
  parts:['ななせいきなかばに、日本海沿いの、さくのあたりまでだった支配は、','くせいきの初めには、','きたかみがわの上流と、よねしろがわの流域にまで、広がった。']},
];
const CHAPTERS=['問い','7世紀','8世紀の城柵','反乱と阿弖流為','田村麻呂','徳政相論'];
const VOICE_CAST={narr:[14,1.45],aterui:[81,1.15],otsugu:[11,1.15]};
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

// ===== 城柵（地図の座標）と出す時刻
const GP=MAPDATA.pts;
// [名前, 年, 出す場面, 声の区切り, 遅れ, 名前の位置（右=1／左=-1）]
const CASTLES=[['渟足柵','647','a1',1,0,1],['磐舟柵','648','a1',1,.5,1],['出羽柵','708','b1',0,.4,1],['秋田城','733','b1',2,0,-1],['多賀城','724','b2',1,0,-1],
 ['牡鹿柵','737','b3',1,0,1],['雄勝城','759','b3',1,.5,-1],['桃生城','759','b3',1,.9,'u'],['伊治城','767','b3',2,0,-1],['胆沢城','802','d1',1,0,1],['志波城','803','d1',2,0,1],['徳丹城','813','f1',1,0,-1]];
// 場面ごとに名前を出す城柵（いま話している城柵だけ）
const LABELS={q:[],a1:['渟足柵','磐舟柵'],a2:['渟足柵','磐舟柵'],s1:[],b1:['渟足柵','磐舟柵','出羽柵','秋田城'],b2:['多賀城'],b3:['秋田城','多賀城','牡鹿柵','雄勝城','桃生城','伊治城'],
 c1:['多賀城','伊治城'],c2:['多賀城'],aIn:[],aLine:[],aOut:[],c3:['多賀城'],d1:['胆沢城','志波城'],d2:['多賀城','胆沢城','秋田城'],e1:[],oIn:[],oLine:[],oOut:[],e2:[],f1:['胆沢城','志波城','徳丹城'],f2:['渟足柵','秋田城','多賀城','胆沢城','志波城']};
const P_ATERUI=[800,520],P_TAMURA=[772,650],P_OTSUGU=[120,905],P_MAMICHI=[262,905];
const W={};
function build(){
  document.getElementById('map').style.display='none';
  {const w=document.getElementById('world');w.style.top='7.5%';w.style.height='92.5%';}
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);W.svg=svg;
  drawTohoku(svg);
  {const d=svg.querySelector('defs');W.spread={};const C0={s7:GP['渟足柵'],s8:GP['多賀城'],s9:GP['胆沢城']};
   ['s7','s8','s9'].forEach(k=>{const cp=el('clipPath',{id:'sp_'+k},d);const ci=el('circle',{cx:C0[k][0],cy:C0[k][1],r:0},cp);W.spread[k]=ci;
     const gg=g(W.front[k].parentNode,{'clip-path':'url(#sp_'+k+')'});W.front[k].parentNode.insertBefore(gg,W.front[k]);gg.appendChild(W.front[k]);gg.appendChild(W.frontLine[k]);});}
  {const d=svg.querySelector('defs');const mk=el('marker',{id:'emArrow',viewBox:'0 0 10 10',refX:5,refY:5,markerWidth:3.2,markerHeight:3.2,orient:'auto-start-reverse'},d);el('path',{d:'M0,0 L10,5 L0,10 Z',fill:'#9a4a1c'},mk);}
  // 問い：北へのびる2本の矢印（日本海側・太平洋側）
  W.qArrows=[[[340,820],[420,740],[480,600],[515,425]],[[668,735],[668,640],[690,560],[682,430]]].map(pts=>{const d='M'+pts.map(p=>p.join(',')).join(' L');
    const a=el('path',{d,fill:'none',stroke:'#9a4a1c','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round','marker-end':'url(#emArrow)',opacity:0},svg);a._len=a.getTotalLength();set(a,'stroke-dasharray',a._len+' '+a._len);return a;});
  // 7世紀：阿倍比羅夫の船（日本海を北へ）
  W.hirafu=g(svg,{opacity:0});{const s=g(W.hirafu);
    el('path',{d:'M-20,0 C-16,6 14,6 22,-2 L18,-5 L-18,-5Z',fill:'#5a3e28',stroke:'#2e1f12','stroke-width':.8},s);
    el('path',{d:'M0,-5 L0,-30',stroke:'#4a3420','stroke-width':1.3},s);el('rect',{x:-8,y:-28,width:16,height:18,fill:'#e6d6aa',stroke:'#8a6a35','stroke-width':.7},s);W.hirafuShip=s;}
  W.hirafuPath=[[330,830],[380,700],[440,600],[470,480],[490,420]];
  W.hirafuLine=el('path',{d:'M'+W.hirafuPath.map(p=>p.join(',')).join(' L'),fill:'none',stroke:'#efd9a0','stroke-width':3,'stroke-dasharray':'8 7',opacity:0},svg);
  // 城柵
  W.cast={};const CL=g(svg);
  CASTLES.forEach(([n,y,id,cu,dl,side])=>{const p=GP[n];const G=g(CL,{opacity:0});const icw=g(G);josaku(icw,p[0],p[1],1);
    const dust=el('ellipse',{cx:p[0],cy:p[1]+4,rx:4,ry:1.5,fill:'none',stroke:'#efd9a0','stroke-width':2.4,opacity:0},CL);
    const up=side==='u',sd=up?0:side;
    const t=el('text',{x:up?p[0]+4:p[0]+sd*16,y:up?p[1]-16:p[1]+4,'text-anchor':up?'start':(sd>0?'start':'end'),'font-size':14,'font-weight':700,fill:'#2a241e',stroke:'#f4ecd6','stroke-width':3.4,'paint-order':'stroke',class:'mincho'},G);t.textContent=up?n+' '+y:n;
    const ty=el('text',{x:p[0]+sd*16,y:p[1]+18,'text-anchor':sd>0?'start':'end','font-size':11,fill:'#7a2a1c',stroke:'#f4ecd6','stroke-width':3,'paint-order':'stroke'},G);ty.textContent=up?'':y;
    [t,ty].forEach(e=>{e._dx=+e.getAttribute('x')-p[0];e._dy=+e.getAttribute('y')-p[1];e._fs=+e.getAttribute('font-size');});
    W.cast[n]={G,id,cu,dl,t,ty,p,icw,dust};});
  // 阿倍比羅夫を迎えた秋田地方の蝦夷（関係を結ぶ）
  W.meet=g(svg,{opacity:0});W.meetP=[[545,440],[562,448]].map(([x,y])=>{const f=figEmishi(W.meet,.26,-1);set(f,'transform',`translate(${x},${y})`);return f;});
  W.meetRing=el('ellipse',{cx:520,cy:432,rx:46,ry:20,fill:'none',stroke:'#9a4a1c','stroke-width':2.4,'stroke-dasharray':'6 5',opacity:0},svg);
  // 出羽国（範囲が広がる）
  W.dewaArea=el('ellipse',{cx:500,cy:560,rx:0,ry:0,fill:'rgba(138,43,28,.10)',stroke:'#8a2b1c','stroke-width':2,'stroke-dasharray':'7 5',opacity:0},svg);
  // 拠点の脈（秋田城・多賀城）
  W.pulse=['秋田城','多賀城'].map(n=>el('circle',{cx:GP[n][0],cy:GP[n][1],r:6,fill:'none',stroke:'#efd9a0','stroke-width':3,opacity:0},svg));
  // 北へ（北上川沿い・日本海沿い）の矢印
  W.nArrows=[[GP['多賀城'],[690,690],GP['伊治城']],[GP['出羽柵'],[500,520],GP['秋田城']]].map(pts=>{const d='M'+pts.map(p=>p.join(',')).join(' L');
    const a=el('path',{d,fill:'none',stroke:'#9a4a1c','stroke-width':5,'stroke-linecap':'round','marker-end':'url(#emArrow)',opacity:0},svg);a._len=a.getTotalLength();set(a,'stroke-dasharray',a._len+' '+a._len);return a;});
  // 大きな城柵の見取り図（日本海の上に浮かべる）
  W.big=g(svg,{opacity:0});W.bigJ=josakuBig(W.big,250,560);
  // 柵戸：関東などから移ってきた人の列（見取り図の左下から入る）
  W.settlers=g(W.big,{opacity:0});W.settP=[0,1,2,3,4].map(i=>tinyPerson(W.settlers,['#b39f78','#a98a5a','#c2ae86','#9b7b4e','#b8a27a'][i]));
  // 炎（多賀城）
  W.fire=fire(svg,GP['多賀城'][0],GP['多賀城'][1]-6);
  // 軍勢
  W.armyG=army(svg,'#8a2b1c');W.armyE=army(svg,'#3f5a3a');W.armyG2=army(svg,'#8a2b1c');W.armyE2=army(svg,'#3f5a3a');W.armyF=army(svg,'#8a2b1c');
  W.sparks=[[700,615],[730,650],[600,620],[585,690]].map(p=>{const sp=spark(svg);sp._p=p;return sp;});
  W.chinDot=el('circle',{cx:0,cy:0,r:6,fill:'#b0302a',stroke:'#fff','stroke-width':1.5,opacity:0},svg);
  W.x1=el('path',{d:'M0,0',stroke:'#b0302a','stroke-width':5,'stroke-linecap':'round',opacity:0},svg);
  // 平安京の一室（徳政相論の場面）：地図の上に1枚の場面として置く（金の縁・板敷・屏風・御簾）
  W.heian=g(svg,{opacity:0});{const x0=30,y0=742,w=320,h=344,G=W.heian;
    el('rect',{x:x0+5,y:y0+7,width:w,height:h,rx:14,fill:'#000',opacity:.25},G);
    el('rect',{x:x0,y:y0,width:w,height:h,rx:14,fill:'#efe5cf',stroke:'#b8913f','stroke-width':3},G);
    el('rect',{x:x0,y:y0,width:w,height:h,rx:14,fill:'url(#pPaper)'},G);
    el('path',{d:`M${x0+14},${y0+h-14} L${x0+w-14},${y0+h-14} L${x0+w-40},${y0+132} L${x0+40},${y0+132}Z`,fill:'url(#pFloor)',stroke:'#4f3622','stroke-width':1.2},G);
    for(let i=0;i<6;i++){const xx=x0+56+i*36,z=i%2?-5:0;el('path',{d:`M${xx},${y0+134+z} L${xx+36},${y0+134-(i%2?0:5)} L${xx+36},${y0+82-(i%2?0:5)} L${xx},${y0+82+z}Z`,fill:i%2?'#e9dcb6':'#f1e6c6',stroke:'#7a5a3a','stroke-width':1},G);
      el('path',{d:`M${xx+4},${y0+112+z} q10,-10 18,-3 t14,-4`,fill:'none',stroke:'#7fa77a','stroke-width':1.8,opacity:.8},G);}
    el('rect',{x:x0+14,y:y0+20,width:w-28,height:12,rx:5,fill:'#cbb37a',stroke:'#8d7340'},G);el('rect',{x:x0+14,y:y0+16,width:w-28,height:5,fill:'#4a2d5a'},G);}
  // 人物の台
  W.plA=g(svg,{opacity:0});plate(W.plA,...P_ATERUI,30);W.aterui=figEmishi(W.plA,.42,-1);set(W.aterui,'transform',`translate(${P_ATERUI[0]},${P_ATERUI[1]+14})`);
  el('path',{d:`M${GP['胆沢城'][0]+8},${GP['胆沢城'][1]} L${P_ATERUI[0]-22},${P_ATERUI[1]+10}`,stroke:'#efd9a0','stroke-width':1.2,'stroke-dasharray':'3 3'},W.plA);
  W.plT=g(svg,{opacity:0});plate(W.plT,...P_TAMURA,30);W.tamura=figGeneral(W.plT,.42,-1);set(W.tamura,'transform',`translate(${P_TAMURA[0]},${P_TAMURA[1]+14})`);
  W.plO=g(svg,{opacity:0});plate(W.plO,...P_OTSUGU,30);W.otsugu=figNobleStand(W.plO,.42,1);set(W.otsugu,'transform',`translate(${P_OTSUGU[0]},${P_OTSUGU[1]+14})`);
  W.kanmu=g(svg,{opacity:0});{const f=figNoble(W.kanmu,0,0,.36,1);set(f,'transform','translate(190,910) scale(.36,.36)');}
  W.kRay=el('path',{d:'M190,870 Q150,850 126,870',fill:'none',stroke:'#e2b13c','stroke-width':3,'stroke-dasharray':'60 60','stroke-dashoffset':60,opacity:0},svg);
  W.kRing=el('ellipse',{cx:P_OTSUGU[0],cy:P_OTSUGU[1]+15,rx:34,ry:10,fill:'none',stroke:'#e2b13c','stroke-width':3,opacity:0},svg);
  W.plM=g(svg,{opacity:0});plate(W.plM,...P_MAMICHI,30);W.mamichi=figNobleStand(W.plM,.42,-1,'#3a3a46');set(W.mamichi,'transform',`translate(${P_MAMICHI[0]},${P_MAMICHI[1]+14})`);
  // 札
  const O=g(svg);W.O=O;
  W.tHirafu=tag(O,330,520,'阿倍比羅夫','秋田地方の蝦夷と関係を結ぶ',{fs:15});
  W.tEmishi=tag(O,620,180,'蝦夷の地',null,{fs:17,col:'#3f5a3a'});
  W.tStay=tag(O,470,900,'支配はここまで','日本海沿いの柵のあたり',{fs:14});
  W.tDewa=tag(O,330,470,'出羽国','712年',{fs:15});
  W.tMutsu=tag(O,800,780,'陸奥の国府',null,{fs:14});
  W.tKitakami=tag(O,800,420,'北上川',null,{fs:13,col:'#2f5a8a'});
  W.tKoreharu=tag(O,580,806,'伊治呰麻呂の反乱','780年 多賀城を焼く',{fs:14,col:'#8a2b1c'});
  W.tKosami=tag(O,560,690,'紀古佐美','征東大使',{fs:14,col:'#8a2b1c'});
  W.tTaihai=tag(O,540,610,'政府軍、大敗',null,{fs:15,col:'#8a2b1c'});
  W.tTamura=tag(O,772,722,'坂上田村麻呂','征夷大将軍',{fs:14,col:'#8a2b1c'});
  W.tChinju=tag(O,GP['多賀城'][0],GP['多賀城'][1]+52,'鎮守府',null,{fs:14,col:'#7a2a1c'});
  W.tChinju2=tag(O,GP['胆沢城'][0],GP['胆沢城'][1]+52,'鎮守府',null,{fs:14,col:'#7a2a1c'});
  {const a0=GP['多賀城'],a1=GP['胆沢城'];W.chinArrow=el('path',{d:`M${a0[0]+30},${a0[1]-10} C${a0[0]+70},${a0[1]-60} ${a1[0]+70},${a1[1]+40} ${a1[0]+22},${a1[1]+8}`,fill:'none',stroke:'#b0302a','stroke-width':3,'stroke-dasharray':'500 500','stroke-dashoffset':500,'stroke-linecap':'round',opacity:0},O);}
  W.tYoneshiro=tag(O,440,330,'米代川の流域まで',null,{fs:14,col:'#2f5a8a'});
  W.tHeian=tag(O,190,790,'平安京で','805年 徳政相論',{fs:15});
  W.tOtsugu=tag(O,120,990,'藤原緒嗣','やめるべき',{fs:13,col:'#2f5a3a'});
  W.tMamichi=tag(O,262,990,'菅野真道','続けるべき',{fs:13,col:'#8a2b1c'});
  W.tKanmuN=tag(O,190,944,'桓武天皇',null,{fs:13});
  W.tKanmu=tag(O,190,1028,'桓武天皇の裁定','緒嗣の意見をとる',{fs:14});
  W.tFuntai=tag(O,820,410,'文室綿麻呂','嵯峨天皇の時',{fs:13});
  W.bigLab=['政庁','倉庫','兵士の住まい','外郭（塀）'].map((s,i)=>{const p=W.bigJ._lab[i];const off=[[0,-38],[-30,24],[30,-30],[-40,-8]][i];return tag(O,p[0]+off[0],p[1]+off[1],s,null,{fs:13});});
  W.tSakuko=tag(O,250,742,'柵戸','関東などから移った農民',{fs:13});
  W.scaled=[W.tHirafu,W.tEmishi,W.tStay,W.tDewa,W.tMutsu,W.tKitakami,W.tKoreharu,W.tKosami,W.tTaihai,W.tTamura,W.tYoneshiro,W.tHeian,W.tOtsugu,W.tMamichi,W.tKanmu,W.tKanmuN,W.tFuntai,W.tSakuko,...W.bigLab].map(e=>[e,e._x,e._y,1]);
  buildFx();
}
// ===== 重ねるもの（吹き出し・年・色の見本・負担）
function buildFx(){
  const f=document.getElementById('fx');W.fx=f;
  W.bub={};
  BEATS.filter(b=>b.kind==='l').forEach(b=>{
    const G=g(f,{opacity:0});const lines=b.bubble.split('／');const fs=14,lh=20.5,w=262,h=lines.length*lh+32,x0=150-w/2,y0=50;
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
  // 年：画面の上の帯（場所は動かさない）。地図は帯の下に映す
  W.band=g(f);el('rect',{x:0,y:0,width:300,height:30,fill:'rgba(14,20,34,.94)'},W.band);el('path',{d:'M0,30 H300',stroke:'#D4BD82','stroke-width':.8,opacity:.6},W.band);
  W.yearT=el('text',{x:12,y:20.5,'font-size':14.5,'font-weight':700,fill:'#EFD9A0',class:'mincho'},W.band);
  const X=y=>118+(y-640)/(820-640)*170;W.yearX=X;
  el('path',{d:`M${X(640)},15 H${X(820)}`,stroke:'#828DAA','stroke-width':1.4},W.band);
  [650,700,750,800].forEach(y=>{el('path',{d:`M${X(y)},11 V19`,stroke:'#828DAA','stroke-width':1},W.band);const tt=el('text',{x:X(y),y:28,'text-anchor':'middle','font-size':7.5,fill:'#828DAA'},W.band);tt.textContent=y;});
  W.yearDot=el('circle',{cx:X(647),cy:15,r:4.5,fill:'#EFD9A0'},W.band);
  W.year=W.band;
  // 支配の広がりの見本（色の意味）
  W.legend=g(f,{opacity:0});
  el('rect',{x:8,y:318,width:236,height:74,rx:10,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1},W.legend);
  const lt=el('text',{x:18,y:334,'font-size':10.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legend);lt.textContent='支配がおよんだ範囲（おおよそ）';
  [['s7','7世紀なかば'],['s8','8世紀（伊治城・秋田城まで）'],['s9','9世紀はじめ（志波城・米代川まで）']].forEach(([k,t],i)=>{const y=350+i*15;
    el('rect',{x:18,y:y-9,width:16,height:11,rx:2.5,fill:EM_COL[k]},W.legend);const tx=el('text',{x:40,y:y+0.5,'font-size':10.5,fill:'#2a241e',class:'mincho'},W.legend);tx.textContent=t;});
  W.legRows=[...W.legend.querySelectorAll('rect')].slice(1);
  // 二大政策の負担（e1）
  W.burden=g(f,{opacity:0});
  el('rect',{x:20,y:300,width:260,height:92,rx:14,fill:'rgba(251,246,232,.96)',stroke:'#b8913f','stroke-width':1.2},W.burden);
  W.bBoxes=[['東北での戦い','#8a2b1c',58],['平安京の造営','#5a5f6a',172]].map(([t,c,x])=>{const G=g(W.burden);el('rect',{x,y:306,width:70,height:28,rx:6,fill:c},G);const tx=el('text',{x:x+35,y:324,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#fff',class:'mincho'},G);tx.textContent=t;return G;});
  W.bBeam=el('path',{d:'M40,352 Q150,352 260,352',fill:'none',stroke:'#7a5a32','stroke-width':6,'stroke-linecap':'round'},W.burden);
  const bt=el('text',{x:150,y:384,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#2a241e',class:'mincho'},W.burden);bt.textContent='国家財政・民衆の負担';
  W.twoWorks=g(f,{opacity:0});W.twoW=[['東北での戦い','#8a2b1c',62],['平安京の造営','#5a5f6a',170]].map(([t,c2,x])=>{const G=g(W.twoWorks);el('rect',{x,y:372,width:72,height:24,rx:6,fill:c2},G);
    const tx=el('text',{x:x+36,y:388,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#fff',class:'mincho'},G);tx.textContent=t;G._st=el('path',{d:`M${x-4},384 L${x+76},384`,stroke:'#c0432c','stroke-width':3,opacity:0},G);return G;});
  // 負担に押される人々
  W.pressed=[100,150,200].map(x=>{const G=g(W.burden);tinyPerson(G,'#a98a5a');set(G,'transform',`translate(${x},368)`);G._x=x;return G;});
  W.stopStamp=g(f,{opacity:0});
  el('rect',{x:88,y:330,width:124,height:40,rx:6,fill:'rgba(251,246,232,.9)',stroke:'#c0432c','stroke-width':4},W.stopStamp);
  const sst=el('text',{x:150,y:357,'text-anchor':'middle','font-size':18,'font-weight':800,fill:'#c0432c',class:'mincho'},W.stopStamp);sst.textContent='二つとも停止';
}

// ===== カメラ
const OV=[24,0,852,1136];
const CLOSE={aterui:[P_ATERUI[0]-45,P_ATERUI[1]-87,90,120],otsugu:[P_OTSUGU[0]-45,P_OTSUGU[1]-87,90,120]};
const HEADS={aterui:[P_ATERUI[0],P_ATERUI[1]-15],otsugu:[P_OTSUGU[0],P_OTSUGU[1]-15]};
function camList(){return [
 [B('a1'),B('a1')+1.4,[200,330,480,640]],
 [B('s1'),B('s1')+1.2,[60,400,390,520]],
 [B('b1'),B('b1')+1.2,[250,330,450,600]],
 [B('b2'),B('b2')+1.2,[470,540,390,520]],
 [B('b3'),B('b3')+1.2,[330,320,520,693]],
 [B('c1'),B('c1')+1.2,[480,560,360,480]],
 [B('c2'),B('c2')+1.2,[460,450,420,560]],
 [B('aIn'),B('aIn')+.75,CLOSE.aterui],[B('aOut')+.05,B('aOut')+.8,[460,430,420,560]],
 [B('d1'),B('d1')+1.2,[440,330,450,600]],
 [B('d2'),B('d2')+1.2,[300,250,560,747]],
 [B('e1'),B('e1')+1.2,OV],
 [B('oIn'),B('oIn')+.8,CLOSE.otsugu],[B('oOut')+.05,B('oOut')+.8,[35,735,310,413]],
 [B('f1'),B('f1')+1.2,[480,330,400,533]],
 [B('f2'),B('f2')+1.2,OV],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=OV;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}return c;}
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400+15];
// 年の表示：[時刻, 文字]
function yearAt(t){const L=[[CU('a1',1),'647・648年'],[CU('a1',2),'7世紀なかば'],[CU('b1',1),'712年'],[CU('b1',2),'733年'],[CU('b2',0),'724年'],[CU('b3',1),'737年'],[CU('b3',1)+.5,'759年'],[CU('b3',2),'767年'],
  [CU('c1',0),'780年'],[CU('c2',0),'789年'],[CU('d1',1),'802年'],[CU('d1',2),'803年'],[CU('e2',0),'805年'],[CU('f1',1),'813年']];let s='';for(const [a,y] of L)if(t>=a)s=y;return s;}

// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  const k=Math.min(1.8,Math.pow(c[2]/435,.8));
  op(W.O,1-clamp((240-c[2])/90));
  W.scaled.forEach(([e,x,y,f])=>{const kk=Math.max(.6,1+(k-1)*f);set(e,'transform',`translate(${x},${y}) scale(${kk.toFixed(3)}) translate(${-x},${-y})`);});
  // 城柵の名前は、カメラが引いたら少し大きく

  // 支配の広がり
  let s7=pce('a2',1,0,1.2),s8=pce('b3',2,.4,1.6),s9=pce('d2',3,0,1.4);
  // 支配が「およぶ」＝中心から塗り広がる（まとめ f2 でもう一度広げる）
  {let g7=s7,g8=s8,g9=s9;if(after('f2',0)){g7=pce('f2',0,0,1.1);g8=pce('f2',1,0,1.1);g9=pce('f2',2,0,1.4);}
   set(W.spread.s7,'r',(900*g7).toFixed(0));set(W.spread.s8,'r',(900*g8).toFixed(0));set(W.spread.s9,'r',(900*g9).toFixed(0));s7=s7>0?1:0;s8=s8>0?1:0;s9=s9>0?1:0;}
  op(W.front.s7,.42*s7);op(W.front.s8,.42*s8);op(W.front.s9,.45*s9);
  op(W.frontLine.s7,s7*(1-s8*.6));op(W.frontLine.s8,s8*(1-s9*.6));op(W.frontLine.s9,s9);
  // 川：北上川は b3・c2・d1 で、米代川は d2 で強める
  set(W.rivers['北上川'],'stroke-width',(4+3*(pce('b3',1,0,.6)*(1-pe('c1',0,.6))+pce('d1',2,0,.6)*(1-pe('d2',0,.6)))).toFixed(1));
  set(W.rivers['米代川'],'stroke-width',(4+3*pce('d2',2,0,.6)*(1-pe('e1',0,.6))).toFixed(1));
  // 城柵の出現
  {let cur='q';for(const b of BEATS)if(t>=B(b.id))cur=b.id;const ls=LABELS[cur]||[];const into=t-B(cur);
   Object.entries(W.cast).forEach(([n,o])=>{const u=pce(o.id,o.cu,o.dl,o.dl+.5);op(o.G,1);const on=ls.includes(n)?1:0;
     const prev=W._lab&&W._lab[n]!==undefined?W._lab[n]:on;const v=into<.4?lerp(prev,on,into/.4):on;op(o.t,u*v);op(o.ty,u*v);
     // 築く＝地面から立ち上がる（0.5秒）＋足もとの土煙の輪
     const sy=clamp(pce(o.id,o.cu,o.dl,o.dl+.5)*1.12-(pc(o.id,o.cu,o.dl+.45,o.dl+.6)*.12));const sc2=.72+.28*v,bx=o.p[0],by=o.p[1]+4;
     let rot=0,dim=1;if(n==='多賀城'){const burn=pce('c1',2,.3,.8)*(1-pe('c2',.6,1.4));rot=8*burn;dim=1-.45*burn;}
     op(o.icw,(u>0?1:0)*(.5+.5*v)*dim);set(o.icw,'transform',`translate(${bx},${by}) rotate(${rot.toFixed(1)}) scale(${sc2.toFixed(3)},${(sc2*Math.max(.02,sy)).toFixed(3)}) translate(${-bx},${-by})`);
     const du=pc(o.id,o.cu,o.dl,o.dl+.9);op(o.dust,du>0&&du<1?(1-du):0);set(o.dust,'rx',(4+28*eOut(du)).toFixed(1));set(o.dust,'ry',(1.5+8*eOut(du)).toFixed(1));});
   if(into>=.4){W._lab={};Object.keys(W.cast).forEach(n=>W._lab[n]=ls.includes(n)?1:0);}}
  // 阿倍比羅夫の船
  {const u=pc('a1',2,0,3.0);const p=along(W.hirafuPath,u),q=along(W.hirafuPath,Math.min(1,u+.03));const ang=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
   set(W.hirafuShip,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) rotate(${(Math.sin(t*2)*3).toFixed(1)})`);op(W.hirafu,(u>0?1:0)*(1-pe('a2',.4,1.0)));}
  // 問い：のびていく矢印
  W.qArrows.forEach((a,i)=>{const u=pe('q',.5+i*.3,2.3+i*.3);set(a,'marker-end',u>.97?'url(#emArrow)':'');op(a,(u>0?.85:0)*(1-pe('a1',0,.6)));set(a,'stroke-dashoffset',((1-u)*a._len).toFixed(0));});
  // 関係を結ぶ：秋田地方の蝦夷が迎え、輪で結ぶ
  {const u=pce('a1',3,0,.5);op(W.meet,u*(1-pe('s1',0,.5)));W.meetP.forEach((f,i)=>set(f,'transform',`translate(${[545,562][i]},${([440,448][i]-6*(1-pop(pc('a1',3,i*.15,.45+i*.15)))).toFixed(1)})`));
   const r=pc('a1',3,.3,1.1);op(W.meetRing,(r>0?1:0)*(1-pe('s1',0,.5)));set(W.meetRing,'rx',(10+36*eOut(r)).toFixed(1));}
  // 出羽国が「おかれた」：範囲が広がる
  {const u=pc('b1',1,0,.8);op(W.dewaArea,(u>0?1:0)*(1-pe('b2',0,.5)));set(W.dewaArea,'rx',(110*eOut(u)).toFixed(1));set(W.dewaArea,'ry',(190*eOut(u)).toFixed(1));}
  // 拠点（秋田城・多賀城）の脈
  W.pulse.forEach((p2,i)=>{const u=Math.max(0,((t-CU('b2',2))%1.2)/1.2);const on=t>=CU('b2',2)&&t<B('b3')?1:0;op(p2,on*(1-u));set(p2,'r',(6+30*u).toFixed(1));});
  // 北へのびる矢印（北上川沿い・日本海沿い）
  W.nArrows.forEach((a,i)=>{const u=pce('b3',1,i*.2,1.0+i*.2);set(a,'marker-end',u>.97?'url(#emArrow)':'');op(a,(u>0?.9:0)*(1-pe('c1',0,.5)));set(a,'stroke-dashoffset',((1-u)*a._len).toFixed(0));});
  // 見取り図
  op(W.big,pe('s1',.3,1.0)*(1-pe('b1',0,.6)));
  // 外郭が立ち上がる → 建物が1つずつ建つ → 柵戸が歩いて入る → 田がひらける
  W.bigJ._walls.forEach((w,i)=>{const u=pce('s1',0,.3+i*.12,.8+i*.12);const [bx,by]=w._base;set(w,'transform',`translate(${bx},${by}) scale(1,${Math.max(.02,u).toFixed(3)}) translate(${-bx},${-by})`);});
  W.bigJ._bld.forEach((b2,i)=>{const u=pc('s1',1,i*.22,.4+i*.22);op(b2,u>0?1:0);const [bx,by]=b2._base;set(b2,'transform',`translate(${bx},${by}) scale(${pop(u).toFixed(3)}) translate(${-bx},${-by})`);});
  {const o2=W.bigJ._o;const u=pc('s1',2,0,2.4);op(W.settlers,(u>0?1:0)*(1-pe('b1',0,.6)));
   W.settP.forEach((pp,i)=>{const v=clamp(u*1.4-i*.1);const p=L2(o2(1.35,-.1),o2(.12+i*.14,-.1),ease(v));set(pp,'transform',`translate(${p[0].toFixed(1)},${(p[1]-Math.abs(Math.sin(t*8+i))*1.5).toFixed(1)})`);});}
  W.bigJ._fields.forEach((f,i)=>{const u=pc('s1',3,i*.12,.4+i*.12);op(f,eOut(u));});
  W.bigLab.forEach((e,i)=>op(e,pce('s1',i<3?1:0,.2+i*.25,.6+i*.25)*(1-pe('b1',0,.6))));
  op(W.tSakuko,pce('s1',2,0,.5)*(1-pe('b1',0,.6)));
  // 火（多賀城）
  {const u=pce('c1',2,0,.6)*(1-pe('c2',.4,1.2));op(W.fire,u);W.fire._fl.forEach((fl,i)=>{const [bx,by]=fl._b;set(fl,'transform',`translate(${bx},${by}) scale(1,${(1+.15*Math.sin(t*9+i)).toFixed(2)}) translate(${-bx},${-by})`);});
   W.fire._smoke.forEach((s,i)=>set(s,'transform',`translate(${(Math.sin(t+i)*4).toFixed(1)},${(-((t*12+i*10)%20)).toFixed(1)})`));}
  {const u=pce('c1',1,.2,.6);const go=pc('c1',2,0,.9);const p=L2([GP['伊治城'][0]+24,GP['伊治城'][1]+16],[GP['多賀城'][0]+6,GP['多賀城'][1]-28],ease(go));
   tr(W.armyE2,p[0],p[1]-Math.abs(Math.sin(t*9))*2*(go>0&&go<1?1:0),1.2*pop(pc('c1',1,.2,.6)));op(W.armyE2,u*(1-pe('c2',0,.6)));}
  // 戦いがあいつぐ：あちこちで火花
  W.sparks.forEach((sp,i)=>{const on=t>=CU('c1',3)+i*.35&&t<B('c2')+.5;const ph=((t-CU('c1',3)-i*.35)%1.1)/1.1;op(sp,on?(1-ph):0);tr(sp,sp._p[0],sp._p[1],.6+ph*.9);});
  // 軍勢：紀古佐美の軍（多賀城→胆沢の手前）、阿弖流為の軍、田村麻呂の軍
  {const u=pc('c2',0,.3,4.2);const p=along([[GP['多賀城'][0]-10,GP['多賀城'][1]-30],[660,640],[670,600]],ease(u));
   const back=pc('c3',1,0,2.2);const shake=pc('c3',0,.6,1.6);const q=back>0?L2([670,600],[650,700],ease(back)):[p[0]+(shake>0&&shake<1?Math.sin(t*40)*3:0),p[1]];
   tr(W.armyG,q[0],q[1],1.3);op(W.armyG,(u>0?1:0)*(1-pe('d1',0,.5)));}
  {const u=pce('c2',1,0,1.0);const ch=pce('c3',0,0,1.0)*(1-pe('d1',0,.6));const p=L2([GP['胆沢城'][0]+4,GP['胆沢城'][1]+14],[684,586],ch);tr(W.armyE,p[0],p[1],1.3*pop(pc('c2',1,0,.5)));op(W.armyE,u*(1-pe('d1',.4,1.0)));}
  {const u=pc('d1',0,.3,3.0);const p=along([[600,700],[610,620],[660,592]],ease(u));tr(W.armyG2,p[0],p[1],1.3);op(W.armyG2,(u>0?1:0)*(1-pe('d2',0,.5)));}
  set(W.x1,'d','M650,590 l20,20 M670,590 l-20,20');op(W.x1,pce('c3',1,0,.4)*(1-pe('d1',0,.5)));
  // 人物の台
  op(W.plA,pe('aIn',0,.4)*(1-pe('d2',0,.5)));
  {const k2=pce('d1',1,.4,1.0);set(W.aterui,'transform',`translate(${P_ATERUI[0]},${(P_ATERUI[1]+14).toFixed(1)}) rotate(${(k2*-14).toFixed(1)}) scale(1,${(1-.22*k2).toFixed(3)})`);}
  op(W.plT,pce('d1',0,0,.6)*(1-pe('d2',0,.5)));
  op(W.heian,pe('oIn',0,.4)*(1-pe('f1',0,.5)));op(W.plO,pe('oIn',0,.4)*(1-pe('f1',0,.5)));op(W.plM,pce('e2',0,.3,.8)*(1-pe('f1',0,.5)));
  // 札
  op(W.tHirafu,pce('a1',2,.4,.9)*(1-pe('s1',0,.5)));
  {const u=pc('a1',2,0,3.0);op(W.hirafuLine,(u>0?.9:0)*(1-pe('s1',0,.5)));set(W.hirafuLine,'stroke-dasharray',u<1?'8 7':'8 7');}
  op(W.tEmishi,pe('q',.6,1.2)*(1-pe('a1',0,.5))+pce('a1',3,.2,.7)*(1-pe('a2',.4,.9)));
  op(W.tStay,pce('a2',1,.3,.8)*(1-pe('s1',0,.5)));
  op(W.tDewa,pce('b1',1,0,.5)*(1-pe('b2',0,.5)));
  op(W.tMutsu,pce('b2',1,.2,.7)*(1-pe('b3',0,.5)));
  op(W.tKitakami,pce('b3',1,0,.5)*(1-pe('c1',0,.5)));
  op(W.tKoreharu,pce('c1',1,.2,.7)*(1-pe('c2',0,.5)));
  op(W.tKosami,pce('c2',0,.4,.9)*(1-pe('aIn',0,.3)));
  op(W.tTaihai,pce('c3',1,.3,.8)*(1-pe('d1',0,.5)));
  op(W.tTamura,pce('d1',0,.3,.8)*(1-pe('d2',0,.5)));
  {const fadeOut=1-pe('e1',0,.5);op(W.tChinju,pce('d2',1,0,.4)*(1-pce('d2',1,.5,.8))*fadeOut);
   const u=pce('d2',1,.5,1.5);op(W.chinArrow,u>0?fadeOut:0);set(W.chinArrow,'stroke-dashoffset',(500-500*u).toFixed(0));
   op(W.tChinju2,pce('d2',1,1.3,1.7)*fadeOut);
   const L=W.chinArrow.getTotalLength();const q=W.chinArrow.getPointAtLength(L*u);set(W.chinDot,'cx',q.x.toFixed(1));set(W.chinDot,'cy',q.y.toFixed(1));op(W.chinDot,u>0&&u<.8?1:0);}
  op(W.tYoneshiro,pce('d2',2,.3,.8)*(1-pe('e1',0,.5)));
  op(W.tHeian,pe('oIn',0,.4)*(1-pe('f1',0,.5)));
  op(W.kanmu,pce('e2',0,0,.5)*(1-pe('f1',0,.5)));op(W.tKanmuN,pce('e2',0,0,.5)*(1-pe('f1',0,.5)));
  {const u=pce('e2',2,0,.6);op(W.kRay,u>0?(1-pe('f1',0,.5)):0);set(W.kRay,'stroke-dashoffset',(60-60*u).toFixed(0));op(W.kRing,pce('e2',2,.4,.8)*(1-pe('f1',0,.5)));
   const dimM=pce('e2',2,.4,.9);op(W.mamichi,1-.5*dimM);}
  op(W.twoWorks,pce('e2',3,0,.4)*(1-pe('f1',0,.5)));W.twoW.forEach((w,i)=>{op(w._st,pce('e2',3,.3+i*.2,.5+i*.2));});
  W.pressed.forEach((pp,i)=>{const sag=pce('e1',2,0,.8);set(pp,'transform',`translate(${pp._x},${(368+3*sag).toFixed(1)}) scale(1,${(1-.35*sag).toFixed(3)})`);});
  op(W.tOtsugu,pe('oOut',.4,.9)*(1-pe('f1',0,.5)));op(W.tMamichi,pce('e2',0,.3,.8)*(1-pe('f1',0,.5)));op(W.tKanmu,pce('e2',3,0,.5)*(1-pe('f1',0,.5)));
  op(W.tFuntai,pce('f1',0,.3,.8)*(1-pe('f2',0,.5)));
  {const u=pc('f1',0,.2,2.0);const p=L2([665,600],[720,482],ease(u));tr(W.armyF,p[0],p[1]-(u<1?Math.abs(Math.sin(t*9))*2:0),1.1);op(W.armyF,(u>0?1:0)*(1-pe('f2',0,.5)));}
  // 重ねるもの
  op(W.legend,(pce('b3',2,.4,.9)*(1-pe('c1',0,.4))+pce('d2',3,0,.5)*(1-pe('e1',0,.4))+pe('f2',.4,1.0))*(1-clamp((300-c[2])/120)));
  W.legRows.forEach((r,i)=>op(r,[1,s8>0?1:.25,s9>0?1:.25][i]));
  op(W.burden,pce('e1',0,0,.5)*(1-pe('oIn',0,.3)));W.bBoxes.forEach((b2,i)=>{const u=pce('e1',i,.1,.8);op(b2,u);set(b2,'transform',`translate(0,${((1-u)*-6).toFixed(1)})`);});
  {const sag=24*pce('e1',2,0,.8);set(W.bBeam,'d',`M40,352 Q150,${(352+sag*.6).toFixed(1)} 260,352`);}
  op(W.stopStamp,pce('e2',3,.6,1.0)*(1-pe('f1',0,.5)));{const s=1.5-.5*eOut(pc('e2',3,.6,1.0));set(W.stopStamp,'transform',`translate(150,350) scale(${s.toFixed(3)}) translate(-150,-350)`);}
  // ===== 吹き出し
  for(const [who,inId,outId] of [['aterui','aIn','aOut'],['otsugu','oIn','oOut']]){
    const bb=W.bub[who];const hp=scr(c,...HEADS[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
  // 城柵の名前：カメラが引いても画面で11px以上に保つ
  {const sc=(12.5*c[2]/362)/14;Object.values(W.cast).forEach(o=>[o.t,o.ty].forEach(e=>{set(e,'font-size',(e._fs*sc).toFixed(1));set(e,'x',(o.p[0]+e._dx*sc).toFixed(1));set(e,'y',(o.p[1]+e._dy*sc).toFixed(1));set(e,'stroke-width',(3.4*sc).toFixed(1));}));}
  // 年の帯
  {const yt=yearAt(t);W.yearT.textContent=yt||'7世紀';const m=(yt.match(/\d{3}/)||[])[0];const yv=m?+m:650;
   const x=W.yearX(Math.max(640,Math.min(820,yv)));set(W.yearDot,'cx',x.toFixed(1));}
  if(!W.SUBJ){W.SUBJ=[[W.hirafu,'阿倍比羅夫の船'],[W.armyG,'紀古佐美の軍'],[W.armyE,'蝦夷の軍'],[W.armyG2,'田村麻呂の軍'],[W.fire,'多賀城の炎'],[W.aterui,'阿弖流為'],[W.tamura,'坂上田村麻呂'],[W.otsugu,'藤原緒嗣'],[W.mamichi,'菅野真道'],[W.armyE2,'伊治呰麻呂の群れ'],[W.armyF,'文室綿麻呂の軍'],[W.meet,'秋田の蝦夷'],[W.kanmu,'桓武天皇'],[W.settlers,'柵戸の列'],[W.chinDot,'鎮守府の移転']];
    W.sparks.forEach((sp,i)=>W.SUBJ.push([sp,'戦いの火花'+i]));
    Object.entries(W.cast).forEach(([n,o])=>W.SUBJ.push([o.icw,n+'の印']));
    W.TXT=[];[...W.O.children].forEach(e=>{if(e.classList.contains('tag'))W.TXT.push([e,(e.querySelector('text')||{}).textContent]);});
    Object.entries(W.cast).forEach(([n,o])=>{W.TXT.push([o.t,'城柵名:'+n]);});
    Object.entries(W.bub).forEach(([k2,v])=>W.TXT.push([v.G,'吹き出し:'+k2]));W.TXT.push([W.year,'年'],[W.legend,'範囲の見本'],[W.burden,'負担'],[W.stopStamp,'停止の印'],[W.twoWorks,'二つの事業']);}
}

// ===== 確かめ
const QS=[
 {t:'802年、坂上田村麻呂が築き、阿弖流為を服属させた城柵は？',a:0,
  opts:[['胆沢城',''],['志波城','志波城は、その翌年（803年）に北上川上流に築いた、東北経営の前進拠点。'],
        ['多賀城','多賀城は724年に築かれた陸奥の国府。780年に伊治呰麻呂に焼き払われた。'],['伊治城','伊治城は767年に築かれた城柵。780年に反乱をおこした伊治呰麻呂は、この地の蝦夷の豪族。']],
  fb:'教科書 p.56：征夷大将軍となった坂上田村麻呂は、802年、胆沢の地に胆沢城を築いて阿弖流為を服属させ、翌年、北上川上流に志波城を築いた。'},
 {t:'鎮守府はどこからどこへ移された？',a:0,
  opts:[['多賀城から胆沢城へ',''],['胆沢城から多賀城へ','向きが逆。支配が北へ進んだので、鎮守府も北の胆沢城へ移った。'],
        ['多賀城から志波城へ','志波城は前進拠点として築かれたが、鎮守府が移されたのは胆沢城。'],['秋田城から胆沢城へ','秋田城は日本海側（出羽）の拠点。鎮守府は太平洋側の多賀城に置かれていた。']],
  fb:'教科書 p.56：胆沢城・志波城を築いたことにともない、多賀城におかれていた鎮守府は胆沢城に移された。'},
 {t:'780年、服属していたのに反乱をおこし、多賀城を焼き払った蝦夷の豪族は？',a:0,
  opts:[['伊治呰麻呂',''],['阿弖流為','阿弖流為は、789年に紀古佐美の率いる政府軍を大敗させた蝦夷の族長。'],
        ['紀古佐美','紀古佐美は、789年に征東大使として大軍を進めた政府側の人物。'],['文室綿麻呂','文室綿麻呂は、嵯峨天皇の時に派遣された将軍。最後の城柵・徳丹城が築かれた。']],
  fb:'教科書 p.56：光仁天皇の780年、服属していた蝦夷の豪族伊治呰麻呂が反乱をおこし、一時は多賀城をおとしいれて焼き払った。ここから30年以上、戦争があいついだ。'},
 {t:'徳政相論（805年）について、正しい組み合わせは？',a:0,
  opts:[['藤原緒嗣が二大政策の停止を主張し、桓武天皇は緒嗣の意見を採用した',''],
        ['菅野真道が二大政策の停止を主張し、桓武天皇は真道の意見を採用した','主張が入れかわっている。停止を主張したのは藤原緒嗣、継続を主張したのが菅野真道。'],
        ['藤原緒嗣が停止を主張したが、桓武天皇は真道の意見を採用して事業を続けた','桓武天皇は緒嗣の意見を採用し、蝦夷との戦争と平安京の造営をともに停止した。'],
        ['二大政策とは、蝦夷との戦いと長岡京の造営のこと','二大政策は、東北地方での戦いと平安京の造営。長岡京はその前の都（784年遷都）。']],
  fb:'教科書 p.56 注③：藤原緒嗣は、天下の民を苦しめているのは軍事と造作であると批判し、継続を主張する菅野真道と論争した。桓武天皇は緒嗣の意見を採用した。'},
];
const VIDEO={ref:'古代④ 蝦夷と城柵 ・ 動く図（試作）',title:'城柵は、どのように北へのび、なぜ止まったのか',
 note:'城柵の位置・川・支配がおよんだ範囲の線はおおよそ（教科書 p.56 の地図に合わせた）。いまの県境は描いていない。人物の姿（とくに蝦夷の服装）はイメージ。名前・年・城柵は教科書 p.44〜45・55〜56 による。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:青山龍星（阿弖流為）／VOICEVOX:玄野武宏（藤原緒嗣）。人物のセリフは、教科書の流れから考えた想像のことば（緒嗣のことばは教科書の注③の言いかえ）。'};
