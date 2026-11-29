// ===== 律令の税と農民：902年の戸籍は、なぜ女性ばかりなのか（教科書 p.39〜41・47・51・57〜58・70）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:7.0,txt:'902年、阿波国の戸籍。この戸籍では、女性の数が、男性に比べて一方的に多い。なぜだろう。',
  parts:['きゅうひゃくにねん、あわのくにの、戸籍。','この戸籍では、女性の数が、男性に比べて、一方的に多い。','なぜだろう。']},
 {id:'h0',ch:1,kind:'n',min:5.0,txt:'話は、8世紀の村から始まる。律令国家は、人々を戸ごとに戸籍に登録し、6年ごとにつくり直した。',
  parts:['話は、はちせいきの村から始まる。','りつりょう国家は、人々を、こごとに戸籍に登録し、','ろくねんごとに、つくり直した。']},
 {id:'h1',ch:1,kind:'n',min:6.0,txt:'その戸籍をもとに、6歳以上の男女に口分田が配られた。男は2段、女はその3分の2。5歳の子どもには、まだない。',
  parts:['その戸籍をもとに、','ろくさい以上の男女に、くぶんでんが配られた。','男は、にたん、','女は、その、さんぶんのに。','ごさいの子どもには、まだない。']},
 {id:'h2',ch:2,kind:'n',min:6.0,txt:'田には、租がかかる。収穫の3%ほどの稲を、郡の正倉に納める。女性の田にもかかる。春に稲を貸して秋に5割の利息をとる、公出挙もあった。',
  parts:['田には、そがかかる。','収穫の、さんパーセントほどの稲を、郡の、しょうそうに納める。','女性の田にも、かかる。','春に稲を貸して、秋に、ごわりの利息をとる、くすいこもあった。']},
 {id:'h3',ch:2,kind:'n',min:7.6,txt:'ところが、調と庸は、成人男性が中心の税だ。絹や布、地域の特産品を、男たちが自分で、都まで運んだ。これを運脚という。',
  parts:['ところが、ちょうと、ようは、成人男性が中心の税だ。','絹や布、地域の特産品を、','男たちが自分で、みやこまで運んだ。','これを、うんきゃくという。']},
 {id:'h4',ch:2,kind:'n',min:6.4,txt:'さらに雑徭。国司の命令で、水路の工事などに、年60日まで働く。兵役は、正丁3、4人に1人。武器も食料も、自分持ちだった。',
  parts:['さらに、ぞうよう。','こくしの命令で、水路の工事などに、年、ろくじゅうにちまで働く。','兵役は、せいてい、さん、よにんに、ひとり。','武器も食料も、自分持ちだった。']},
 {id:'h5',ch:2,kind:'n',min:4.6,txt:'並べてみると、女性の負担は、租だけ。男であるだけで、これだけ重い。',
  parts:['並べてみると、','女性の負担は、そだけ。','男であるだけで、これだけ重い。']},
 {id:'sIn',ch:2,kind:'s',d:1.25},
 {id:'sLine',ch:2,kind:'l',who:'seitei',min:2.6,txt:'（正丁）同じ村で、同じように耕すのに……。男だというだけで、調も庸も雑徭も兵役も、こっちにかかってくる。',
  bubble:'同じ村で、同じように耕すのに……。／男だというだけで、／調も庸も雑徭も兵役も、／こっちにかかってくる。',
  parts:['同じ村で、同じように耕すのに……。','男だというだけで、','ちょうも、ようも、ぞうようも、兵役も、','こっちにかかってくる。']},
 {id:'sOut',ch:2,kind:'s',d:0.95},
 {id:'r1',ch:2,kind:'n',min:5.4,txt:'山上憶良の貧窮問答歌は、むちを持った里長が、寝床の戸口まで来て呼び立てる、とよんでいる。',
  parts:['やまのうえのおくらの、ひんきゅうもんどうかは、','むちを持った、さとおさが、','寝床の戸口まで来て、呼び立てる、とよんでいる。']},
 {id:'f0',ch:3,kind:'n',min:4.4,txt:'8世紀後半から9世紀になると、負担から逃れようとする人が、増えていった。',
  parts:['はちせいき後半から、くせいきになると、','負担から逃れようとする人が、増えていった。']},
 {id:'fIn',ch:3,kind:'s',d:1.25},
 {id:'fLine',ch:3,kind:'l',who:'furou',min:2.6,txt:'（村の男）このままじゃ、自分の田も耕せない……。口分田を捨てて、よその国へ行こう。',
  bubble:'このままじゃ、／自分の田も耕せない……。／口分田を捨てて、／よその国へ行こう。',parts:['このままじゃ、自分の田も耕せない……。','くぶんでんを捨てて、','よその国へ行こう。']},
 {id:'fOut',ch:3,kind:'s',d:0.95},
 {id:'f1',ch:3,kind:'n',min:7.2,txt:'口分田を捨てて、戸籍に登録された地を離れる浮浪。都の造営工事の現場などから逃げ出し、地方の豪族のもとに身を寄せる逃亡。',
  parts:['くぶんでんを捨てて、戸籍に登録された地を離れる、ふろう。','みやこの、ぞうえい工事の現場などから逃げ出し、','地方の豪族のもとに身を寄せる、とうぼう。']},
 {id:'kIn',ch:4,kind:'s',d:1.25},
 {id:'kLine',ch:4,kind:'l',who:'koshu',min:2.6,txt:'（戸主）戸籍の上だけでも、女ということにできたら……。田はもらえて、重い負担はかからない。',
  bubble:'戸籍の上だけでも、／女ということにできたら……。／田はもらえて、／重い負担はかからない。',parts:['戸籍の上だけでも、女ということにできたら……。','田はもらえて、','重い負担はかからない。']},
 {id:'kOut',ch:4,kind:'s',d:0.95},
 {id:'g1',ch:4,kind:'n',min:7.0,txt:'こうして戸籍には、兵役・労役・租税を負担する成人男性を避けて、負担の少ない女性などと書く、偽りの記載が目立つようになった。これを偽籍という。',
  parts:['こうして戸籍には、','兵役や労役、租税を負担する成人男性を避けて、','負担の少ない女性などと書く、偽りの記載が、目立つようになった。','これを、ぎせきという。']},
 {id:'g2',ch:4,kind:'n',min:6.0,txt:'902年の戸籍で女性が多いのは、班田は受けるが調・庸を負担しない女性を、増やそうとしたため、と考えられている。',
  parts:['きゅうひゃくにねんの戸籍で、女性が多いのは、','班田は受けるが、ちょう、ようを負担しない女性を、','増やそうとしたため、と考えられている。']},
 {id:'m1',ch:5,kind:'n',min:6.4,txt:'政府も手を打った。桓武天皇は、班田を12年に1回にし、雑徭を60日から30日に、公出挙の利息を5割から3割に下げた。',
  parts:['政府も、手を打った。','かんむてんのうは、班田を、じゅうにねんにいっかいにし、','ぞうようを、ろくじゅうにちから、さんじゅうにちに、','くすいこの利息を、ごわりから、さんわりに下げた。']},
 {id:'m2',ch:5,kind:'n',min:5.0,txt:'しかし効果はなく、9世紀には、班田が何十年もとどこおるようになった。',
  parts:['しかし効果はなく、','くせいきには、班田が何十年も、とどこおるようになった。']},
];
const CHAPTERS=['問い','戸籍と班田','負担の重さ','逃げる人々','偽籍','政府の手当て'];
const VOICE_CAST={narr:[14,1.45],seitei:[12,1.2],furou:[11,1.2],koshu:[53,1.15]};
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
function bez(p0,p1,p2,u){const a=L2(p0,p1,u),b=L2(p1,p2,u);return L2(a,b,u);}
let NOW=0;
const B=id=>BS[BI[id]], D=id=>BEATS[BI[id]].d, CU=(id,k)=>B(id)+(BEATS[BI[id]].cues[k]||0);
const pr=(id,a,b)=>clamp((NOW-B(id)-a)/(b-a));
const pe=(id,a,b)=>ease(pr(id,a,b));
const pc=(id,k,a,b)=>clamp((NOW-CU(id,k)-a)/(b-a));
const pce=(id,k,a,b)=>ease(pc(id,k,a,b));
const pz=(id,a,b)=>clamp((NOW-(B(id)+D(id))-a)/(b-a));
const after=(id,a)=>NOW>=B(id)+(a||0);
const set=(e,k,v)=>{if(e._c===undefined)e._c={};if(e._c[k]!==v){e._c[k]=v;e.setAttribute(k,v);}};
const op=(e,v)=>set(e,'opacity',(+v).toFixed(3));
const tr=(e,x,y,s,r)=>set(e,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`+(s!=null?` scale(${s.toFixed(3)})`:'')+(r?` rotate(${r.toFixed(1)})`:''));

// ===== 人（戸の7人）。x は家の前の並び
const ROWY=1060,PS=1.25;
const PEOPLE=[
 {id:'koshu',kind:'old',x:100,lab:'戸主（次丁）',land:1,bur:[['租',1],['調',.5],['庸',.5],['雑徭',.5]],ent:['戸主','□□','年六十二','老丁']},
 {id:'a',kind:'man',x:190,lab:'正丁',land:1,bur:[['租',1],['調',1],['庸',1],['雑徭',1],['兵役',1]],ent:['男','□□','年三十四','正丁'],flip:['女','□□','年三十四','丁女']},
 {id:'c',kind:'youth',x:280,lab:'中男',land:1,bur:[['租',1],['調',.25],['雑徭',.25]],ent:['男','□□','年十八','少丁'],flip:['女','□□','年十八','次女']},
 {id:'wife',kind:'woman',x:370,lab:'女',land:2/3,bur:[['租',2/3]],ent:['妻','□□','年五十','丁女']},
 {id:'kid',kind:'child',x:452,lab:'5歳',land:0,bur:[],ent:['男','□□','年五','小子']},
];
const W={};
function build(){
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);W.svg=svg;
  drawCity(svg);drawMiddle(svg);
  const vf=drawVillageFields(svg);W.cells=vf.cells;
  drawRoad(svg);
  W.mists=g(svg);[[-60,284,560,44],[420,298,560,38],[-80,626,600,44],[380,640,620,38]].forEach(a=>mist(W.mists,...a));
  // 正倉へ運ぶ稲束（租）
  W.ine=[0,1,2,3,4,5].map(()=>bale(svg,0,0,.8));
  // 区画（口分田）：足もとに、男 2段＝幅40、女 3分の2
  W.plots=PEOPLE.map(p=>{if(!p.land)return null;const w=50*p.land,x0=p.x-w/2,y0=ROWY+14;
    const G2=g(svg,{opacity:0});el('path',{d:P([[x0,y0+14],[x0+w,y0+14],[x0+w+9,y0],[x0+9,y0]]),fill:'url(#gRice)',stroke:'#e0d3a6','stroke-width':1.6},G2);return G2;});
  // 負担のブロック
  W.blocks=PEOPLE.map(p=>p.bur.map(([k,f],i)=>{const col=BURDEN.find(b=>b[0]===k)[1];const w=32*f,y=ROWY-63*PS-30-i*15;
    const G2=g(svg,{opacity:0});const r=el('rect',{x:p.x-w/2,y,width:w,height:12,rx:3,fill:col,opacity:k==='兵役'?.55:1,stroke:k==='兵役'?'#7a1f12':'none','stroke-dasharray':k==='兵役'?'3 2':'none'},G2);G2._k=k;return G2;}));
  // 人物
  W.p={};
  PEOPLE.forEach(p=>{const o={};
    if(p.kind==='old'){o.base=figCommoner(svg,1,1,{old:1,col:'#bfae86'});}
    else if(p.kind==='man'){o.base=figCommoner(svg,1,1,{col:'#c4ad80'});o.carry=figCommoner(svg,1,1,{carry:'bundle',col:'#c4ad80'});o.hoe=figCommoner(svg,1,1,{carry:'hoe',col:'#c4ad80'});o.bow=figCommoner(svg,1,1,{carry:'bow',col:'#c4ad80'});}
    else if(p.kind==='youth'){o.base=figCommoner(svg,1,1,{col:'#cbb991'});o.carry=figCommoner(svg,1,1,{carry:'bundle',col:'#cbb991'});}
    else if(p.kind==='woman'){o.base=figWoman(svg,1,1,{col:'#d8c9a6',col2:'#b5737a'});}
    else o.base=figChild(svg,1,1);
    W.p[p.id]=o;});
  W.walkers=[0,1].map(i=>figCommoner(svg,1,1,{carry:'bundle',col:i?'#b39f78':'#c2ae86'}));
  W.neighbor=figCommoner(svg,1,-1,{col:'#b8a27a'});W.neighborGo=figCommoner(svg,1,1,{carry:'bundle',col:'#b8a27a'});
  W.worker=figCommoner(svg,.9,1,{col:'#a99170'});
  W.satoosa=figCommoner(svg,1,1,{carry:'whip',col:'#6e6a5e',col2:'#4e4a40'});
  // 札
  const O=g(svg);W.O=O;
  W.tShoso=tag(O,372,566,'正倉','郡家の倉',{fs:17});
  W.tKokufu=tag(O,700,410,'国府','国司の役所',{fs:17});
  W.tMiyako=tag(O,610,196,'平城京','都',{fs:18});
  W.tGozoku=tag(O,820,318,'豪族の屋敷',null,{fs:15});
  W.tSite=tag(O,750,80,'都の造営現場',null,{fs:16});
  W.lab2dan=tag(O,190,1150,'2段',null,{fs:15});
  W.lab23=tag(O,372,1150,'その3分の2',null,{fs:15});
  W.labKid=tag(O,456,1100,'まだない',null,{fs:15});
  W.tFurou=tag(O,760,858,'浮浪','他国へ',{fs:18});
  W.tGun=tag(O,520,420,'兵士','軍団へ（一部は衛士・防人）',{fs:15});
  W.tTobo=tag(O,600,330,'逃亡','豪族のもとへ',{fs:18});
  W.tz=tanzaku(O,318,770,'楚取る五十戸良が声は寝屋戸まで');
  W.scaled=[W.tShoso,W.tKokufu,W.tMiyako,W.tSite,W.lab2dan,W.lab23,W.labKid,W.tFurou,W.tTobo,W.tGun].map(e=>[e,e._x,e._y,1]);
  W.scaled.push([W.tz,W.tz._x,W.tz._y,.5],[W.tGozoku,820,318,.6]);
  buildDoc();buildFx();
  // ===== 語りの動詞を見せる動き（2026-11-24）
  W.mv={};
  {const m=W.doc;W.mv.brush=g(m,{opacity:0});el('path',{d:'M0,0 L18,-34',stroke:'#6b4a31','stroke-width':3.2,'stroke-linecap':'round'},W.mv.brush);el('path',{d:'M0,0 L-3,5 L3,4Z',fill:'#1e1c1b'},W.mv.brush);}  // 筆
  W.mv.sOut=bale(svg,0,0,.8);W.mv.sBack=[bale(svg,0,0,.8),bale(svg,0,0,.45)];  // 公出挙：春に貸す稲・秋に返す稲（利息5割）
  W.tSuiko=tag(W.O,122,770,'公出挙','春に貸し、秋に5割の利息',{fs:15});W.scaled.push([W.tSuiko,122,770,1]);
  W.mv.solBale=bale(svg,0,0,.55);   // 兵士の食料（自分持ち）
}
// ===== 戸籍の画面（doc 層。300×400）
function buildDoc(){
  const m=document.getElementById('map');m.setAttribute('viewBox','0 0 300 400');W.doc=m;
  W.docBg=el('rect',{x:-20,y:-20,width:340,height:440,fill:'#2a2420'},m);
  // 902年の戸籍（イメージ）
  const ent=[['女','□□','年卅二','丁女'],['女','□□','年五十','丁女'],['男','□□','年七十一','耆老'],['女','□□','年廿九','丁女'],['女','□□','年六十八','老女'],['女','□□','年卅七','丁女'],['女','□□','年十九','次女'],
    ['女','□□','年四十四','丁女'],['男','□□','年八','小子'],['女','□□','年廿五','丁女'],['女','□□','年五十三','丁女']];
  W.k902=koseki(m,14,40,272,300,'阿波国板野郡田上郷戸籍',ent,{fs:12.5,colw:22,gap:4});
  W.k902._rows.forEach((r,k)=>{const fem=ent[k][0]==='女';r.mark=el('rect',{x:r.cx-10,y:r.y0,width:20,height:r.y1-r.y0,rx:4,fill:fem?'#e48aa0':'#6f8fd0',opacity:0},W.k902);W.k902.insertBefore(r.mark,r.col);});
  const cap=el('text',{x:150,y:24,'text-anchor':'middle','font-size':13,fill:'#efd9a0',class:'mincho','font-weight':700},m);cap.textContent='902（延喜2）年の戸籍（形はイメージ）';W.cap902=cap;
  W.tally=g(m,{opacity:0});
  el('rect',{x:30,y:350,width:240,height:40,rx:10,fill:'rgba(251,246,232,.95)'},W.tally);
  const a=el('text',{x:44,y:367,'font-size':12,'font-weight':700,fill:'#9a3a52',class:'mincho'},W.tally);a.textContent='女';
  W.barF=el('rect',{x:62,y:358,width:0,height:11,rx:3,fill:'#e48aa0'},W.tally);
  const b=el('text',{x:44,y:384,'font-size':12,'font-weight':700,fill:'#3a5a9a',class:'mincho'},W.tally);b.textContent='男';
  W.barM=el('rect',{x:62,y:375,width:0,height:11,rx:3,fill:'#6f8fd0'},W.tally);
  // この戸の戸籍（8世紀）。偽籍で書きかわる
  W.kFam=g(m,{opacity:0});
  W.kf=koseki(W.kFam,22,10,256,176,'某国某郡某郷戸籍',PEOPLE.map(p=>p.ent),{fs:11.5,colw:26,gap:6});
  W.flips=PEOPLE.map((p,k)=>{if(!p.flip)return null;const r=W.kf._rows[k];
    const nw=g(W.kFam,{opacity:0});let yy=r.y0+4;p.flip.forEach(seg=>{[...seg].forEach(ch=>{const t=el('text',{x:r.cx,y:yy+11.5*.9,'text-anchor':'middle','font-size':11.5,fill:'#b0302a','font-weight':700,class:'mincho'},nw);t.textContent=ch;yy+=11.5*1.08;});yy+=11.5*.6;});
    const strike=el('path',{d:`M${r.cx-8},${r.y0+2} L${r.cx+8},${r.y1-4}`,stroke:'#b0302a','stroke-width':1.6,opacity:0},W.kFam);
    return {r,nw,strike};});
  {const ra=W.kf._rows[1],rc=W.kf._rows[2],x=(ra.cx+rc.cx)/2;W.gTag=g(W.kFam,{opacity:0});
   el('rect',{x:x-26,y:190,width:52,height:22,rx:11,fill:'#b0302a'},W.gTag);const t=el('text',{x,y:205.5,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#fff',class:'mincho'},W.gTag);t.textContent='偽籍';
   el('path',{d:`M${x+8},190 L${ra.cx},178 M${x-8},190 L${rc.cx},178`,stroke:'#b0302a','stroke-width':1.4},W.gTag);}
}
// ===== 重ねるもの（吹き出し・負担の見本・政府の手当て・班田のとどこおり）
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
  // 負担の見本（色の意味）：右に縦
  W.legend=g(f,{opacity:0});
  el('rect',{x:226,y:58,width:70,height:156,rx:10,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1},W.legend);
  BURDEN.forEach(([k,c],i)=>{const y=74+i*20;el('rect',{x:234,y:y-9,width:14,height:12,rx:2.5,fill:c,opacity:k==='兵役'?.6:1,stroke:k==='兵役'?'#7a1f12':'none','stroke-dasharray':k==='兵役'?'3 2':'none'},W.legend);const t=el('text',{x:252,y:y+1.5,'font-size':11.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legend);t.textContent=k;});
  [['幅が半分＝','正丁の2分の1'],['点線＝正丁','3〜4人に1人']].forEach(([a,b],i)=>{const y=176+i*20;const t=el('text',{x:261,y,'text-anchor':'middle','font-size':8.6,fill:'#5a4a32',class:'mincho'},W.legend);t.textContent=a;const t2=el('text',{x:261,y:y+10,'text-anchor':'middle','font-size':8.6,fill:'#5a4a32',class:'mincho'},W.legend);t2.textContent=b;});
  // 政府の手当て（桓武天皇）
  W.pol=g(f,{opacity:0});
  el('rect',{x:16,y:96,width:268,height:180,rx:14,fill:'rgba(251,246,232,.97)',stroke:'#b8913f','stroke-width':1.2},W.pol);
  const t0=el('text',{x:150,y:122,'text-anchor':'middle','font-size':14,'font-weight':700,fill:'#2a241e',class:'mincho'},W.pol);t0.textContent='桓武天皇の手当て';
  W.polRows=[['班田','6年に1回','12年に1回（一紀一班）'],['雑徭','年60日まで','30日まで'],['公出挙の利息','5割','3割']].map(([a,b,c],i)=>{const y=152+i*40;const G=g(W.pol,{opacity:0});
    const ta=el('text',{x:30,y,'font-size':12.5,'font-weight':700,fill:'#3a2a1c',class:'mincho'},G);ta.textContent=a;
    const tb=el('text',{x:30,y:y+18,'font-size':12,fill:'#7a6a50',class:'mincho'},G);tb.textContent=b;
    const ar=el('text',{x:118,y:y+18,'font-size':12,fill:'#8a6a30'},G);ar.textContent='→';
    const tc=el('text',{x:136,y:y+18,'font-size':12.5,'font-weight':700,fill:'#9a3a22',class:'mincho'},G);tc.textContent=c;
    const st=el('path',{d:`M28,${y+14} L${30+b.length*12},${y+14}`,stroke:'#9a3a22','stroke-width':1.4,opacity:0},G);G._st=st;return G;});
  // 班田のとどこおり（年表）
  W.tl=g(f,{opacity:0});
  el('rect',{x:16,y:20,width:268,height:60,rx:12,fill:'rgba(251,246,232,.97)',stroke:'#b8913f','stroke-width':1},W.tl);
  const tt=el('text',{x:28,y:38,'font-size':11.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.tl);tt.textContent='班田をおこなった年（9世紀のイメージ）';
  el('path',{d:'M28,62 L272,62',stroke:'#8a7a50','stroke-width':1.4},W.tl);
  W.tlMarks=[0,1,2,3,4,5,6,7].map(i=>{const x=36+i*32;const G=g(W.tl);el('circle',{cx:x,cy:62,r:5,fill:i<2?'#5a8a4a':'none',stroke:i<2?'none':'#b0302a','stroke-width':1.6},G);
    if(i>=2){el('path',{d:`M${x-4},58 l8,8 M${x+4},58 l-8,8`,stroke:'#b0302a','stroke-width':1.4},G);}return G;});
}

// ===== カメラ
const FAM=[30,520,480,640];
const CLOSE={seitei:[108,849,165,220],furou:[218,765,165,220],koshu:[18,849,165,220]};
const HEADS={seitei:[190,981],furou:[300,897],koshu:[100,981]};
function camList(){return [
 [CU('h3',2),CU('h3',2)+2.2,[120,300,450,600]],[CU('h3',2)+2.2,CU('h3',3)+1.6,[200,40,450,600]],
 [B('h4'),B('h4')+1.2,[300,300,600,800]],
 [B('h5'),B('h5')+1.0,FAM],
 [B('sIn'),B('sIn')+.75,CLOSE.seitei],[B('sOut')+.05,B('sOut')+.8,FAM],
 [B('r1'),B('r1')+1.0,[0,760,340,453]],
 [B('f0'),B('f0')+1.0,[60,620,450,600]],
 [B('fIn'),B('fIn')+.75,CLOSE.furou],[B('fOut')+.05,B('fOut')+.8,[60,620,450,600]],
 [B('f1'),B('f1')+1.2,[0,0,900,1200]],
 [B('kIn'),B('kIn')+.8,CLOSE.koshu],[B('kOut')+.05,B('kOut')+.8,[30,520,480,640]],
 [B('m1'),B('m1')+1.0,[0,0,900,1200]],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=FAM;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}return c;}
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400];

function placeFig(e,x,y,s,dir){set(e,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);if(e._inner)set(e._inner,'transform',`scale(${(s*dir).toFixed(3)},${s.toFixed(3)})`);}
// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  const k=Math.min(1.8,Math.pow(c[2]/435,.8));
  op(W.O,1-clamp((330-c[2])/120));
  W.scaled.forEach(([e,x,y,f])=>{const kk=1+(k-1)*f;set(e,'transform',`translate(${x},${y}) scale(${kk.toFixed(3)}) translate(${-x},${-y})`);});
  [...W.mists.children].forEach((m,kk)=>tr(m,Math.sin(t*.25+kk)*10,0));
  // ===== doc 層（戸籍）
  const docOn=t<CU('h1',1)+.8||(after('g1',0)&&t<B('m1')+.6);
  W.doc.style.display=docOn?'':'none';
  const qOut=pe('h0',0,.8),g2in=pe('g2',0,.6),g2out=pe('m1',0,.6);
  const show902=(1-qOut)*(t<B('g1')+1?1:0)+g2in*(1-g2out);
  op(W.k902,show902);op(W.cap902,show902);op(W.docBg,Math.max(show902,0));
  W.k902._rows.forEach((r,kk)=>{const fem=(kk!==2&&kk!==8);op(r.mark,(pce('q',1,.2+kk*.12,.6+kk*.12)*(1-qOut)+pce('g2',1,kk*.05,.4+kk*.05)*(1-g2out))*.45);});
  op(W.tally,(pce('q',1,1.4,2.0)*(1-qOut)+pce('g2',0,.6,1.2)*(1-g2out)));
  {const u=pce('q',1,1.6,2.6)*(1-qOut)+pce('g2',0,.8,1.8)*(1-g2out);set(W.barF,'width',(190*u).toFixed(1));set(W.barM,'width',(36*u).toFixed(1));}
  op(W.kFam,pce('h0',1,0,.5)*(1-pce('h1',1,0,.6))+pe('g1',0,.6)*(1-pe('g2',0,.5)));op(W.gTag,pce('g1',3,0,.4)*(1-pe('g2',0,.5)));
  W.flips.forEach((f,kk)=>{if(!f)return;const d0=kk===1?0:.7;const u1=pce('g1',2,d0,d0+.4),u2=pce('g1',2,d0+.4,d0+.9);op(f.strike,0);op(f.r.col,1-u1);op(f.nw,u2);});
  // ===== 田
  const wildU=pce('m2',1,0,2.4);
  W.cells.forEach((cl,kk)=>{const u=clamp(wildU*1.6-((kk*7)%36)/36*.6);op(cl.wild,u);op(cl.grass,u);});
  // 区画（口分田）
  PEOPLE.forEach((p,kk)=>{const pl=W.plots[kk];if(!pl)return;const e=pce('h1',1,.1+kk*.18,.9+kk*.18);op(pl,Math.min(1,e*2)*(1-pe('m1',0,.6)));set(pl,'transform',`translate(${((1-e)*(560-p.x)).toFixed(1)},${((1-e)*-90).toFixed(1)})`);});
  op(W.lab2dan,pce('h1',2,0,.5)*(1-pe('h2',0,.5)));op(W.lab23,pce('h1',3,0,.5)*(1-pe('h2',0,.5)));op(W.labKid,pce('h1',4,0,.5)*(1-pe('h2',0,.5)));
  // 負担のブロック
  const when={'租':['h2',0,.3],'調':['h3',0,.3],'庸':['h3',0,.8],'雑徭':['h4',1,0],'兵役':['h4',2,0]};
  const gisekiDrop=pce('g1',2,.2,1.0);
  PEOPLE.forEach((p,kk)=>W.blocks[kk].forEach((bk,i)=>{const [id,cu,a]=(p.kind==='woman'&&bk._k==='租')?['h2',2,0]:when[bk._k];let u=pce(id,cu,a,a+.5);
    let dy=-(1-eOut(pc(id,cu,a,a+.5)))*40;if(p.flip&&bk._k!=='租'){u*=1-gisekiDrop;dy=gisekiDrop*40;}
    op(bk,u*(1-pe('m1',0,.6))*clamp((c[2]-260)/80)*(1-pe('r1',0,.5)*(1-pe('f0',0,.5))));{const r=bk.firstChild;const cx=+r.getAttribute('x')+(+r.getAttribute('width'))/2,cy=+r.getAttribute('y')+6;
      const ps=p.id==='wife'?1+.45*Math.sin(Math.PI*pc('h5',1,0,.8)):1;const sq=p.id==='a'?Math.sin(Math.PI*pc('h5',2,0,1.4))*(6+i*2):0;
      set(bk,'transform',`translate(0,${(dy+sq).toFixed(1)}) translate(${cx},${cy}) scale(${ps.toFixed(3)}) translate(${-cx},${-cy})`);}}));
  op(W.legend,pce('h2',0,0,.4)*(1-pce('h3',2,0,.4))+pe('h5',.2,.6)*(1-pe('sIn',0,.3)));
  // ===== 人
  const roadFrom=p=>[[p.x,ROWY],[230,1080],...ROAD];
  PEOPLE.forEach(p=>{const o=W.p[p.id];let x=p.x,y=ROWY,dir=1,which='base',sc=PS;
    if(p.id==='a'||p.id==='c'){const st=CU('h3',2)+(p.id==='c'?.5:0),u=clamp((t-st)/4.8);
      if(t>=CU('h3',1)+.2&&t<st){which='carry';sc=PS;const k2=pop(pc('h3',1,.2,.6));set(o.carry._bundle,'transform',`translate(-12,-47) scale(${k2.toFixed(3)}) translate(12,47)`);}
      if(t>=st&&t<B('h4')){const q=along(roadFrom(p),ease(u));x=q[0];y=q[1];which='carry';sc=1;}
      if(p.id==='a'&&t>=B('h4')&&t<B('h5')+.6){if(t<CU('h4',2)){x=640;y=596;which='hoe';sc=1;}else{const u2=pc('h4',2,0,3.0);const q=L2([600,620],[310,500],ease(u2));x=q[0];y=q[1];which='bow';dir=-1;sc=1;}}
    }
    for(const kk of Object.keys(o)){op(o[kk],kk===which?1:0);}
    const bob=(which==='carry'||which==='bow')?Math.abs(Math.sin(t*7))*2:0;
    placeFig(o[which],x,y-bob,sc,dir);
    if(which==='bow')W._sol=[x,y-bob];
    if(p.id==='a'&&which==='base'){const sq=Math.sin(Math.PI*pc('h5',2,0,1.4));set(o.base._inner,'transform',`scale(${PS},${(PS*(1-.08*sq)).toFixed(3)})`);}
    if(p.id==='kid'){const w=pc('h1',4,0,.9);set(o.base._inner,'transform',`scale(${PS},${PS}) rotate(${(w>0&&w<1?Math.sin(t*28)*7:0).toFixed(1)})`);}
    if(which==='hoe'){const ang=-28+30*Math.max(0,Math.sin(t*3.4));set(o.hoe._arm,'transform',`rotate(${ang.toFixed(1)} 6 -42)`);}
  });
  W.walkers.forEach((w,i)=>{const st=CU('h3',2)+.25+i*.5,u=clamp((t-st)/4.8);const q=along([[[60,1000],[150,960]][i],[230,1010],...ROAD],ease(u));placeFig(w,q[0],q[1]-Math.abs(Math.sin(t*7+i))*2,1,1);op(w,t>=st&&t<B('h4')?1:0);});
  op(W.tGun,pce('h4',2,.6,1.1)*(1-pe('h5',0,.4)));
  // 水路に水が通る（雑徭の工事）
  set(W.canalWater,'stroke-dashoffset',(400-400*pce('h4',1,.4,3.4)).toFixed(0));
  // 租：田から正倉へ
  W.ine.forEach((b,i)=>{const p=PEOPLE.filter(q=>q.land)[i%4];const u=pc('h2',1,i*.18,1.6+i*.18);const q=bez([p.x,ROWY+10],[p.x-40,780],[110+(i%3)*80,560],ease(u));tr(b,q[0],q[1],.8);op(b,u>0&&u<1?1:0);});
  op(W.tShoso,pce('h2',1,0,.5)*(1-pe('h3',0,.5))+pe('h4',.4,.9)*(1-pe('h5',0,.5)));
  op(W.tKokufu,pe('h4',.4,.9)*(1-pe('h5',0,.5)));
  op(W.tMiyako,pce('h3',3,0,.5)*(1-pe('h4',0,.5)));
  // 里長（貧窮問答歌）
  {const u=pc('r1',1,0,1.6);const q=L2([-30,1000],[118,968],ease(u));placeFig(W.satoosa,q[0],q[1],1,1);op(W.satoosa,(u>0?1:0)*(1-pe('f0',0,.5)));
   set(W.satoosa._arm,'transform',`rotate(${(-10*Math.max(0,Math.sin(t*5))).toFixed(1)} 7 -50)`);}
  op(W.tz,pce('r1',0,.3,.9)*(1-pe('f0',0,.5)));
  // 浮浪：となりの男
  {const nearOn=pe('f0',0,.6);const go=pc('f1',0,0,4.0);placeFig(W.neighbor,300,960,1,-1);op(W.neighbor,nearOn*(go>0?0:1)*(1-pe('kIn',0,.3)));
   const q=along([[300,960],[520,1000],[700,1010],[960,990]],ease(go));placeFig(W.neighborGo,q[0],q[1]-Math.abs(Math.sin(t*7))*2,1,1);op(W.neighborGo,go>0&&go<1?1:0);}
  op(W.tFurou,pce('f1',0,.6,1.1)*(1-pe('kIn',0,.4)));
  // 逃亡：造営現場から豪族の屋敷へ
  {const u=pc('f1',1,0,3.4);const q=along([[700,226],[640,300],[700,420],[800,452]],ease(u));placeFig(W.worker,q[0],q[1]-(u>0&&u<1?Math.abs(Math.sin(t*8))*2:0),.9,u<.35?-1:1);op(W.worker,after('h3',0)?(u>=1?0:1):0);}
  op(W.tTobo,pce('f1',2,0,.5)*(1-pe('kIn',0,.4)));op(W.tGozoku,pce('f1',1,.5,1.0)*(1-pe('kIn',0,.4)));op(W.tSite,pce('f1',1,0,.5)*(1-pe('kIn',0,.4)));
  // 政府の手当て・とどこおり
  op(W.pol,pe('m1',.3,.9));W.polRows.forEach((r,i)=>{op(r,pce('m1',i+1,0,.5));op(r._st,pce('m1',i+1,.5,.9));});
  op(W.tl,pce('m2',1,0,.5));W.tlMarks.forEach((m2,i)=>op(m2,pce('m2',1,.2+i*.15,.5+i*.15)));
  // ===== 語りの動詞を見せる動き
  {const M=W.mv;
   // 「戸籍に登録し」：筆で1行ずつ書く／「6年ごとにつくり直した」：帳簿がめくれる
   let bOn=0,bx=0,by=0;
   if(t<B('g1')){W.kf._rows.forEach((r,k)=>{const u=pc('h0',1,.15+k*.32,.45+k*.32);op(r.col,u);if(u>0&&u<1){bOn=1;bx=r.cx+6;by=r.y0+(r.y1-r.y0)*u;}});}
   {const u=pc('h0',2,0,1.2);const sx=u>0&&u<1?Math.abs(Math.cos(Math.PI*2*u)):1;set(W.kFam,'transform',`translate(150,98) scale(${sx.toFixed(3)},1) translate(-150,-98)`);}
   // 偽籍：筆で「男」を「女」に書きかえる
   W.flips.forEach((f,kk)=>{if(!f)return;const d0=kk===1?0:.7;const u=pc('g1',2,d0+.3,d0+.9);if(u>0&&u<1){bOn=1;bx=f.r.cx+6;by=f.r.y0+(f.r.y1-f.r.y0)*u;}});
   op(M.brush,bOn);if(bOn)set(M.brush,'transform',`translate(${bx.toFixed(1)},${by.toFixed(1)})`);
   // 公出挙：春に稲を貸し、秋に5割増しで返す
   {const u1=pc('h2',3,0,1.1);const p=bez([190,585],[310,800],[236,1000],ease(u1));tr(M.sOut,p[0],p[1],.8);op(M.sOut,u1>0&&u1<1?1:0);
    M.sBack.forEach((b2,i)=>{const u2=pc('h2',3,1.5+i*.15,2.6+i*.15);const q=bez([236+i*16,1000],[340,790],[200+i*16,585],ease(u2));tr(b2,q[0],q[1],i?.45:.8);op(b2,u2>0&&u2<1?1:0);});
    op(W.tSuiko,pce('h2',3,0,.5)*(1-pe('h3',0,.5)));}
   // 「武器も食料も、自分持ち」：兵士の背に食料の俵
   {const u=pc('h4',3,0,.5);if(W._sol&&t<B('h5')+.6&&t>=CU('h4',2)){tr(M.solBale,W._sol[0]+12,W._sol[1]-52,.55*pop(u));op(M.solBale,u>0?1:0);}else op(M.solBale,0);}
   // 貧窮問答歌の短冊は、1字ずつ書かれていく
   {const tx=[...W.tz.querySelectorAll('text')];const u=pc('r1',0,.3,2.2);tx.forEach((e,i)=>op(e,u*tx.length>i?1:0));}
   // 「逃れようとする人が、増えていった」：村の人が1人ずつ荷をまとめて出てくる
   if(t>=B('f0')&&t<B('fIn')+.3){W.walkers.forEach((w,i)=>{const e=pce('f0',1,i*.45,i*.45+.5);placeFig(w,[372,436][i],[975,990][i],1,-1);op(w,e*(1-pe('fIn',0,.3)));});}
   // 浮浪：「口分田を捨てて」、その田が荒れていく
   W.cells.forEach(cl=>{if(cl.j===2&&cl.i<=1){const u=pce('f1',0,.4+cl.i*.3,1.2+cl.i*.3);if(u>+cl.wild.getAttribute('opacity')){op(cl.wild,u);op(cl.grass,u);}}});
   // 桓武天皇の手当て：表が下りてきて、古い値に線が引かれ、新しい値が出る
   {const e=pe('m1',.3,.9);set(W.pol,'transform',`translate(0,${((1-e)*-18).toFixed(1)})`);
    W.polRows.forEach((r,i)=>{const u=pc('m1',i+1,.4,.9);set(r._st,'stroke-dasharray','200 200');set(r._st,'stroke-dashoffset',(200*(1-u)).toFixed(0));op(r._st,u>0?1:0);
      const tc=r.children[3];const x=+tc.getAttribute('x'),y=+tc.getAttribute('y');const k3=pop(pc('m1',i+1,.8,1.2));op(tc,pc('m1',i+1,.8,1.0));set(tc,'transform',`translate(${x},${y}) scale(${k3.toFixed(3)}) translate(${-x},${-y})`);});}
  }
  // ===== 吹き出し
  for(const [who,inId,outId] of [['seitei','sIn','sOut'],['furou','fIn','fOut'],['koshu','kIn','kOut']]){
    const bb=W.bub[who];const hp=scr(c,...HEADS[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
  // 調べる道具のための一覧
  if(!W.SUBJ){W.SUBJ=[];PEOPLE.forEach(p=>Object.entries(W.p[p.id]).forEach(([k,e])=>W.SUBJ.push([e,p.lab+'('+k+')'])));
    W.walkers.forEach((w,i)=>W.SUBJ.push([w,'運脚の男'+i]));W.SUBJ.push([W.mv.sOut,'公出挙の稲'],[W.mv.sBack[0],'返す稲'],[W.mv.sBack[1],'利息の稲'],[W.mv.solBale,'兵士の食料']);W.SUBJ.push([W.neighbor,'村の男'],[W.neighborGo,'村の男(浮浪)'],[W.worker,'工事の男'],[W.satoosa,'里長']);W.ine.forEach((b,i)=>W.SUBJ.push([b,'稲'+i]));
    W.TXT=[];[...W.O.children].forEach(e=>{if(e.classList.contains('tag')||e.classList.contains('tanzaku'))W.TXT.push([e,(e.querySelector('text')||{}).textContent]);});
    Object.entries(W.bub).forEach(([k,v])=>W.TXT.push([v.G,'吹き出し:'+k]));W.TXT.push([W.legend,'負担の見本'],[W.pol,'政府の手当て'],[W.tl,'班田の年表'],[W.kFam,'この戸の戸籍']);}
}

// ===== 確かめ
const QS=[
 {t:'偽籍で、戸籍の上の成人男性を女性などと偽ったのは、なぜ？',a:0,
  opts:[['女性は口分田を受けるが、調・庸・雑徭・兵役を負担しないから',''],
        ['女性は租を免除されていたから','租は田にかかる税なので、口分田を受ける女性にもかかる。女性に軽いのは、調・庸・雑徭・兵役。'],
        ['女性の口分田は、男性より広かったから','逆。女性の口分田は男性（2段）の3分の2。広さではなく、負担の軽さがねらい。'],
        ['女性は戸籍に載らず、班田の手続きがいらなかったから','女性も戸籍に載り、6歳以上なら口分田を受けた。だから「班田は受けるが調・庸を負担しない」女性に書いた。']],
  fb:'教科書 p.70 の写真説明：902年の阿波国の戸籍で女性が一方的に多いのは、班田は受けるが調・庸を負担しない女性の数を増やそうとしたからと思われる。'},
 {t:'租と調・庸のちがいとして、正しいものは？',a:0,
  opts:[['租は田にかかり、おもに郡の正倉へ。調・庸は成人男性中心の人頭税で、都へ運ぶ',''],
        ['租は成人男性中心の人頭税で都へ運び、調・庸は田にかかって正倉に納める','租と調・庸が入れかわっている。'],
        ['租も調・庸も田にかかり、すべて都へ運ぶ','調・庸は田ではなく人にかかる。租はおもに諸国の郡の正倉にたくわえた。'],
        ['調・庸は女性にもかかり、都へ運ぶのは郡司の役目','調・庸は成人男性中心。都まで運ぶ運脚は、民衆の義務だった（郡司のもとでまとめられた）。']],
  fb:'租＝田1段につき稲2束2把（収穫の約3%）、郡の正倉へ。調＝絹・布・特産品、庸＝都の労役10日のかわりに布。調・庸は運脚で都へ。'},
 {t:'「都の造営工事の現場などから逃げ出し、地方の豪族のもとに身を寄せた」のは？',a:0,
  opts:[['逃亡',''],['浮浪','浮浪は、口分田を捨てて戸籍に登録された地を離れ、他国へ移ること。'],['偽籍','偽籍は、戸籍の記載を偽ること（成人男性を女性などと書く）。'],['健児','健児は、792年に軍団・兵士にかえて置かれた、郡司の子弟などの志願兵。']],
  fb:'教科書 p.47：口分田を捨てて他国に浮浪したり、都の造営工事現場などから逃亡して地方豪族のもとに身を寄せたりする者が増えた。'},
 {t:'桓武天皇がおこなった負担の手直しの組み合わせとして、正しいものは？',a:0,
  opts:[['班田を12年に1回に／雑徭を30日に／公出挙の利息を3割に',''],
        ['班田を3年に1回に／雑徭を30日に／公出挙の利息を3割に','班田は回数を減らした（6年に1回→12年に1回、一紀一班）。'],
        ['班田を12年に1回に／雑徭を120日に／公出挙の利息を3割に','雑徭は年60日から30日に減らした。'],
        ['班田を12年に1回に／雑徭を30日に／公出挙の利息を8割に','公出挙の利息は5割から3割に下げた。']],
  fb:'教科書 p.58：班田を12年に1回（一紀一班）、公出挙の利率を5割から3割、雑徭を年60日から30日に。それでも効果はなく、9世紀には班田が何十年もとどこおった。'},
];
const VIDEO={ref:'古代③ 律令の税と農民 ・ 動く図（試作）',title:'902年の戸籍は、なぜ女性ばかりなのか',
 note:'家・人数・建物の形はおおよそ（絵巻の描き方を借りた想像図）。戸籍の文字の形はイメージ（名前は□□）。実際の戸は平均25人ほどで、ここではその一部を描いた。数字・区分は教科書 p.39〜41・47・51・57〜58・70 による。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:白上虎太郎（正丁）／VOICEVOX:玄野武宏（村の男）／VOICEVOX:麒ヶ島宗麟（戸主）。人物のセリフは、教科書の流れから考えた想像のことば。'};
