// ===== 摂関政治のしくみ：母方の祖父は、なぜそんなに強いのか（教科書 p.62〜64・76）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:8.0,txt:'1018年、藤原道長は、娘の威子を皇后に立てた日、「この世をば我が世とぞ思ふ」と歌をよんだ。藤原実資の日記『小右記』に書かれている。なぜ、ここまで言えたのか。',
  parts:['1018年、ふじわらのみちながは、娘の、いしを、皇后に立てた日、','このよをば、わがよとぞおもう、と、歌をよんだ。','ふじわらのさねすけの日記、しょうゆうきに、書かれている。','なぜ、ここまで言えたのか。']},
 {id:'m1',ch:1,kind:'n',min:6.4,txt:'当時の貴族は、結婚すると、妻の両親と暮らすか、新しい家を構えた。夫は妻の父に守られ、子どもは母方の手で育てられた。母方の縁が、とても重く考えられていた。',
  parts:['当時の貴族は、結婚すると、妻の両親と暮らすか、新しい家を構えた。','夫は、妻の父に守られ、','子どもは、母方の手で育てられた。','母方の縁が、とても重く考えられていたのだ。']},
 {id:'m2',ch:1,kind:'n',min:7.2,txt:'きさきの生んだ皇子も、母方の縁のなかで育つ。母方の親戚を、外戚という。皇子が天皇になれば、きさきの父は、天皇のいちばん身近な外戚、母方の祖父になる。',
  parts:['きさきの生んだ皇子も、母方の縁のなかで育つ。','母方の親戚を、がいせきという。','皇子が天皇になれば、きさきの父は、','天皇のいちばん身近な、がいせき、母方の祖父になる。']},
 {id:'dIn',ch:1,kind:'s',d:1.25},
 {id:'dLine',ch:1,kind:'l',who:'michinaga',min:2.6,txt:'（藤原道長）娘を天皇のきさきにし、生まれた皇子が天皇になれば、わしは天皇の祖父だ。政治を動かせる。',
  bubble:'娘を天皇のきさきにし、／生まれた皇子が天皇になれば、／わしは天皇の祖父だ。／政治を動かせる。',parts:['娘を、天皇のきさきにし、','生まれた皇子が、天皇になれば、','わしは、天皇の祖父だ。','政治を、動かせる。']},
 {id:'dOut',ch:1,kind:'s',d:0.95},
 {id:'c1',ch:2,kind:'n',min:7.0,txt:'こうして、娘の生んだ孫が天皇になると、天皇が幼いうちは、祖父が摂政として政務を代行し、成人すると、関白として天皇を補佐した。',
  parts:['こうして、娘の生んだ孫が、天皇になると、','天皇が幼いうちは、祖父が、せっしょうとして、政務を代行し、','成人すると、かんぱくとして、天皇を補佐した。']},
 {id:'c2',ch:3,kind:'n',min:7.6,txt:'はじまりは藤原良房だ。858年、幼い外孫を清和天皇として即位させ、みずから摂政となった。あとを継いだ藤原基経は、884年、はじめて関白となった。',
  parts:['はじまりは、ふじわらのよしふさだ。','858年、幼い、がいそんを、せいわてんのうとして即位させ、みずから、せっしょうとなった。','あとを継いだ、ふじわらのもとつねは、884年、はじめて、かんぱくとなった。']},
 {id:'c3',ch:3,kind:'n',min:8.6,txt:'その間、藤原氏の北家は、ほかの氏族を退けていった。842年の承和の変、866年の応天門の変、901年の菅原道真の左遷、969年の安和の変。摂政・関白は、北家から出るようになった。',
  parts:['その間、藤原氏の、ほっけは、ほかの氏族を、退けていった。','はっぴゃくよんじゅうにねんの、じょうわのへん、','はっぴゃくろくじゅうろくねんの、おうてんもんのへん、','きゅうひゃくいちねんの、すがわらのみちざねの左遷、','きゅうひゃくろくじゅうきゅうねんの、あんなのへん。','せっしょう、かんぱくは、ほっけから出るようになった。']},
 {id:'c4',ch:3,kind:'n',min:7.6,txt:'道長は、4人の娘を、皇后や皇太子妃にした。後一条・後朱雀・後冷泉の3代の天皇は、道長の外孫だ。あとを継いだ頼通は、3天皇の50年にわたって、摂政・関白をつとめた。',
  parts:['みちながは、よにんの娘を、皇后や、皇太子妃にした。','ごいちじょう、ごすざく、ごれいぜいの、3代の天皇は、','みちながの、がいそんだ。','あとを継いだ、よりみちは、3天皇の、50年にわたって、せっしょう、かんぱくをつとめた。']},
 {id:'p1',ch:4,kind:'n',min:6.2,txt:'摂政・関白は、藤原氏の氏長者として、人事をにぎった。中・下級の貴族は、摂関家に取り入って、収入の多い国司、受領になろうとした。',
  parts:['せっしょう、かんぱくは、藤原氏の、うじのちょうじゃとして、人事をにぎった。','ちゅう、かきゅうの貴族は、せっかんけに取り入って、','収入の多い、こくし、ずりょうになろうとした。']},
 {id:'bIn',ch:4,kind:'s',d:1.25},
 {id:'bLine',ch:4,kind:'l',who:'kizoku',min:2.6,txt:'（中級の貴族）摂関家にお仕えして、お気に入りになれば、豊かな国の受領になれる……。',
  bubble:'摂関家にお仕えして、／お気に入りになれば、／豊かな国の受領になれる……。',parts:['せっかんけに、お仕えして、','お気に入りになれば、','豊かな国の、ずりょうになれる……。']},
 {id:'bOut',ch:4,kind:'s',d:0.95},
 {id:'p2',ch:4,kind:'n',min:7.6,txt:'政治は、天皇が太政官を通じて官吏を指揮するかたちをとった。国政の重要な問題は、陣定で公卿が意見を出し、天皇の決裁の参考にされた。摂政・関白は、天皇の高い権威を、そのまま利用したのだ。',
  parts:['政治は、天皇が、だいじょうかんを通じて、官吏を指揮する、かたちをとった。','国政の重要な問題は、じんのさだめで、くぎょうが意見を出し、','天皇の決裁の、参考にされた。','せっしょう、かんぱくは、天皇の高い権威を、そのまま利用したのだ。']},
 {id:'y0',ch:5,kind:'n',min:5.0,txt:'しかし、この仕組みには弱みがあった。娘が皇子を生まなければ、外戚になれない。',
  parts:['しかし、この仕組みには、弱みがあった。','娘が皇子を生まなければ、がいせきになれない。']},
 {id:'yIn',ch:5,kind:'s',d:1.25},
 {id:'yLine',ch:5,kind:'l',who:'yorimichi',min:2.6,txt:'（藤原頼通）娘を後冷泉天皇のきさきにしたのに、皇子が生まれない……。これでは、次の天皇の外戚になれぬ。',
  bubble:'娘を後冷泉天皇の／きさきにしたのに、／皇子が生まれない……。／次の天皇の外戚になれぬ。',parts:['娘を、ごれいぜいてんのうの、きさきにしたのに、','皇子が、生まれない……。','これでは、次の天皇の、がいせきになれぬ。']},
 {id:'yOut',ch:5,kind:'s',d:0.95},
 {id:'y1',ch:5,kind:'n',min:6.4,txt:'頼通の娘には、皇子が生まれなかった。やがて、摂政・関白を外戚としない、後三条天皇が即位することとなった。',
  parts:['よりみちの娘には、皇子が生まれなかった。','やがて、せっしょう、かんぱくを、がいせきとしない、','ごさんじょうてんのうが、即位することとなった。']},
];
const CHAPTERS=['問い','母方の縁','摂政と関白','北家の歩み','権力の使い方','弱み'];
const VOICE_CAST={narr:[14,1.45],michinaga:[13,1.15],kizoku:[12,1.2],yorimichi:[41,1.15]};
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

// ===== 場所
const RT={o:[170,340],U:[560,0],V:[140,-200]}, RM={o:[130,752],U:[620,0],V:[150,-230]}, RJ={o:[470,1178],U:[400,0],V:[70,-190]};
const W={};
function wrap(par,fn,...args){const G=g(par);fn(G,0,0,...args);return G;}
function place(G,x,y,s){set(G,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s||1).toFixed(3)})`);}
function build(){
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);W.svg=svg;
  el('rect',{x:-60,y:-60,width:1020,height:1340,fill:C.washi},svg);el('rect',{x:-60,y:-60,width:1020,height:1340,fill:'url(#pPaper)'},svg);
  // 庭と松（中段の左、下段）
  el('path',{d:'M20,860 C60,830 140,828 170,850 C196,872 130,890 80,886 C40,884 10,876 20,860Z',fill:'#5f86ad',stroke:'#3d6185','stroke-width':1},svg);
  pine(svg,60,400,.9);pine(svg,880,820,.85);tree(svg,40,1180,.9);
  W.roomT=roomYatai(svg,RT.o,RT.U,RT.V,{tatami:[[.22,.22,.78,.78,'ungen']],mokou:'#3b2a6a'});
  W.roomM=roomYatai(svg,RM.o,RM.U,RM.V,{tatami:[[.25,.15,.82,.72,'korai']],byobu:[.2,.85],kicho:[.1,.75]});
  W.roomJ=roomYatai(svg,RJ.o,RJ.U,RJ.V,{tatami:[[.12,.18,.88,.42,'korai'],[.12,.58,.88,.82,'korai']]});
  W.gate=drawGate(svg,190,1150);
  const RTf=W.roomT._R,RMf=W.roomM._R,RJf=W.roomJ._R;W.RT=RTf;W.RM=RMf;W.RJ=RJf;
  // 人物（入れものの g に入れて、あとで置き直す）
  W.tenno=wrap(svg,figEmperor,1.15,-1);            // 一条天皇など（内裏）
  W.kisakiT=wrap(svg,figKisaki,1.1,1);             // 内裏のきさき
  W.kisakiM=wrap(svg,figKisaki,1.1,1);             // 実家（摂関家）のきさき
  W.miko=wrap(svg,figBoy,.8,1);                    // 皇子（実家で育つ）
  W.young=wrap(svg,figEmperor,.8,-1);              // 即位した孫（幼い天皇）
  W.sofuT=wrap(svg,figNoble,1.15,-1);              // 内裏で天皇のそばにいる祖父（摂政・関白）
  W.michi=wrap(svg,figNoble,1.3,-1);               // 道長（邸）
  W.yori=wrap(svg,figNoble,1.3,-1);                // 頼通（邸）
  W.kugyo=[[.14,.2],[.24,.62],[.86,.72]].map(([u,v])=>{const G=wrap(svg,figNoble,.85,u<.5?1:-1);G._p=RMf(u,v);return G;});
  W.jin=[[.25,.32],[.5,.32],[.75,.32],[.3,.72],[.55,.72],[.8,.72]].map(([u,v])=>{const G=wrap(svg,figNoble,.7,v<.5?1:-1);G._p=RJf(u,v);return G;});
  W.zuryo=wrap(svg,figZuryo,1.15,-1);
  W.famFa=wrap(svg,figNoble,.85,-1);W.famFa._p=RJf(.78,.5);       // 妻の父
  W.famHu=wrap(svg,figNoble,.85,1);W.famHu._p=RJf(.16,.3);        // 夫（婿）
  W.famWi=wrap(svg,figKisaki,.85,1,{cols:['#2f4a6a','#4f6f9a','#9fb6d4','#e8eef6','#f8f6f2','#a7b98a']});W.famWi._p=RJf(.5,.58);  // 妻
  W.famCh=wrap(svg,figBoy,.7,1);W.famCh._p=RJf(.66,.2);          // 子
  // 威子（皇后に立てられる）・旅するきさき・寛子（頼通の娘）
  W.ishi=wrap(svg,figKisaki,1.05,1,{cols:['#5e1630','#8e2848','#c9a24c','#efb3c1','#f8e6ea','#86ad74']});
  W.ishiGlow=el('ellipse',{cx:0,cy:0,rx:50,ry:13,fill:'none',stroke:'#e2b13c','stroke-width':3.4,opacity:0},svg);
  W.travel=wrap(svg,figKisaki,.55,1);W.mikoUp=wrap(svg,figBoy,.55,1);
  W.hiro=wrap(svg,figKisaki,1.1,1,{cols:['#2f4a6a','#4f6f9a','#9fb6d4','#e8eef6','#f8f6f2','#a7b98a']});
  W.cradle=g(svg,{opacity:0});{const p=W.RM(.47,.25);el('ellipse',{cx:p[0],cy:p[1]-30,rx:22,ry:30,fill:'none',stroke:'#8a7a5a','stroke-width':2.2,'stroke-dasharray':'6 5'},W.cradle);
    W.cradleX=el('path',{d:`M${p[0]-16},${p[1]-46} L${p[0]+16},${p[1]-14} M${p[0]+16},${p[1]-46} L${p[0]-16},${p[1]-14}`,stroke:'#b0302a','stroke-width':4,opacity:0},W.cradle);}
  // 家族：妻の父の守り・母方の縁の線
  {const pf=W.RJ(.78,.5),ph=W.RJ(.16,.3),pw=W.RJ(.5,.58),pc2=W.RJ(.66,.2);
   W.guard=el('path',{d:`M${pf[0]-20},${pf[1]-50} Q${(pf[0]+ph[0])/2},${Math.min(pf[1],ph[1])-130} ${ph[0]+16},${ph[1]-50}`,fill:'none',stroke:'#e2b13c','stroke-width':3.4,'stroke-dasharray':'400 400','stroke-dashoffset':400,opacity:0},svg);
   W.guardRing=el('ellipse',{cx:ph[0],cy:ph[1]-2,rx:34,ry:10,fill:'none',stroke:'#e2b13c','stroke-width':3,opacity:0},svg);
   W.bond=el('path',{d:`M${pf[0]},${pf[1]-40} L${pw[0]},${pw[1]-40} L${pc2[0]},${pc2[1]-30}`,fill:'none',stroke:'#c0432c','stroke-width':3,'stroke-dasharray':'5 5',opacity:0},svg);}
  // 道長が外戚・祖父として光る
  W.halo=el('ellipse',{cx:0,cy:0,rx:52,ry:14,fill:'none',stroke:'#e2b13c','stroke-width':3.4,opacity:0},svg);
  // 文書（政務）：代行／補佐
  W.docS=wrap(svg,scroll,1.1);
  // 門：人事の任命書・贈り物・任命
  W.apps=[0,1,2].map(()=>wrap(svg,scroll,1.4));W.gift=wrap(svg,bale,1);W.appoint=wrap(svg,scroll,1);
  // 陣定：命令の文書・話す印・意見書・権威の光
  W.order=wrap(svg,scroll,1.1);W.speak=W.jin.map(()=>speakMark(svg));W.opinion=wrap(svg,scroll,1.1);
  {const d=svg.querySelector('defs');const lg2=el('linearGradient',{id:'gAuth',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#f2d27a','stop-opacity':.65},lg2);el('stop',{offset:1,'stop-color':'#f2d27a','stop-opacity':0},lg2);}
  W.auth=el('path',{d:'M660,560 L760,560 L860,1100 L560,1100Z',fill:'url(#gAuth)',opacity:0},svg);
  // 弱み：外戚のつながりがちらつく
  W.weak=el('path',{d:'M470,620 C560,520 600,400 600,300',fill:'none',stroke:'#8a7a5a','stroke-width':4,'stroke-dasharray':'6 6',opacity:0},svg);
  W.qmark=el('text',{x:700,y:540,'font-size':54,'font-weight':800,fill:'#b8913f',stroke:'#fbf6e8','stroke-width':4,'paint-order':'stroke',class:'mincho',opacity:0},svg);W.qmark.textContent='？';
  // 霞
  W.mists=g(svg);[[-60,368,560,40],[420,382,560,36],[-80,792,600,40],[380,806,620,36]].forEach(a=>mist(W.mists,...a));
  // 流れの矢印（きさきが実家へ／皇子が内裏へ）
  const O=g(svg);W.O=O;
  W.arDown=el('path',{d:'M392,250 C320,330 330,470 372,560',fill:'none',stroke:'#b8913f','stroke-width':4,'stroke-dasharray':'6 6',opacity:0},O);
  W.arUp=el('path',{d:'M470,620 C560,520 600,400 600,300',fill:'none',stroke:'#2f6fb0','stroke-width':4,'stroke-dasharray':'6 6',opacity:0},O);
  W.arUpHead=el('path',{d:'M588,312 L600,294 L612,312',fill:'none',stroke:'#2f6fb0','stroke-width':4,'stroke-linecap':'round',opacity:0},O);
  W.arDnHead=el('path',{d:'M360,548 L372,566 L384,548',fill:'none',stroke:'#b8913f','stroke-width':4,'stroke-linecap':'round',opacity:0},O);
  // 札
  W.tDairi=tag(O,250,86,'内裏',null,{fs:18});
  W.tTei=tag(O,150,428,'摂関家の邸',null,{fs:17});
  W.tTenno=tag(O,700,120,'天皇',null,{fs:18});
  W.tKisaki=tag(O,262,198,'きさき','道長の娘',{fs:17});
  W.tSato=tag(O,250,525,'きさき','皇子を産み、育てる',{fs:16});
  W.tMiko=tag(O,505,770,'皇子','道長の孫',{fs:16});
  W.tGaiseki=tag(O,690,488,'外戚','母方の祖父',{fs:18,col:'#8a5a10'});
  W.tSessho=tag(O,330,168,'摂政','天皇が幼いうち（代行）',{fs:17,col:'#8a2b1c'});
  W.tKanpaku=tag(O,330,168,'関白','成人ののち（補佐）',{fs:17,col:'#2f4a7a'});
  W.tPoem1=g(O,{class:'tag'});{const x=440,y=414,w=330,h=62;el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:4,fill:'#fbf6e8',stroke:'#b8913f','stroke-width':1.4},W.tPoem1);
    {const d=svg.querySelector('defs');const cp=el('clipPath',{id:'poemClip'},d);W.poemClipR=el('rect',{x:x-w/2,y:y-h/2,width:0,height:h},cp);}
    const pg=g(W.tPoem1,{'clip-path':'url(#poemClip)'});
    [['此の世をば　我が世とぞ思ふ',y-6],['望月の　かけたることも　無しと思へば',y+18]].forEach(([s2,yy])=>{const t=el('text',{x,y:yy,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#2a241e',class:'mincho'},pg);t.textContent=s2;});W.poemW=w;W.poemX0=x-w/2;W.tPoem1._x=x;W.tPoem1._y=y;}
  W.tPoem2=g(O);
  W.tGate=tag(O,120,1030,'摂関家の門','氏長者が人事をにぎる',{fs:16});
  W.tJin=tag(O,690,880,'陣定','内裏の近衛の陣',{fs:17});
  W.tKessai=tag(O,690,1196,'天皇の決裁の参考に',null,{fs:14});
  W.tYori=tag(O,660,486,'藤原頼通','道長の子',{fs:17});
  W.tIshi=tag(O,410,760,'威子','道長の娘・皇后に',{fs:16});
  W.tDiary=tag(O,610,775,'小右記','藤原実資の日記',{fs:16});W.diary=wrap(svg,scroll,1.6);
  W.tHiro=tag(O,300,560,'寛子','頼通の娘',{fs:16});
  W.tWant=tag(O,350,1060,'受領をめざす',null,{fs:15});
  W.tFa=tag(O,770,948,'妻の父','夫を守る',{fs:16});W.tHu=tag(O,505,1012,'夫',null,{fs:16});W.tWi=tag(O,700,968,'妻',null,{fs:16});W.tCh=tag(O,660,1186,'子','母方の手で育つ',{fs:16});
  W.scaled=[W.tFa,W.tHu,W.tWi,W.tCh,W.tDairi,W.tTei,W.tTenno,W.tKisaki,W.tSato,W.tMiko,W.tGaiseki,W.tSessho,W.tKanpaku,W.tJin,W.tKessai,W.tYori,W.tIshi,W.tDiary,W.tHiro,W.tWant].map(e=>[e,e._x,e._y,1]);W.scaled.push([W.tGate,120,1030,.5]);
  W.scaled.push([W.tPoem1,W.tPoem1._x,W.tPoem1._y]);
  buildDoc();moveDoc(W.doc);buildFx();
}

// ===== 系図の画面（doc 層 300×400）
function node(par,x,y,name,opt){opt=opt||{};const G=g(par,{opacity:0});const fs=opt.fs||12.5,w=Math.max(34,[...name].length*fs+12),h=fs+12;
  el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:opt.tenno?3:h/2,fill:opt.fill||'#fbf6e8',stroke:opt.stroke||(opt.tenno?'#b8913f':'#8a7a5a'),'stroke-width':opt.tenno?2.2:1},G);
  const t=el('text',{x,y:y+fs*.36,'text-anchor':'middle','font-size':fs,'font-weight':opt.tenno?800:600,fill:opt.col||'#2a241e',class:'mincho'},G);t.textContent=name;
  G._x=x;G._y=y;G._w=w;G._h=h;return G;}
function lineV(par,x1,y1,x2,y2,dbl){const G=g(par,{opacity:0});const d=Math.abs(x1-x2)<1?`M${x1},${y1} L${x2},${y2}`:`M${x1},${y1} L${x1},${(y1+y2)/2} L${x2},${(y1+y2)/2} L${x2},${y2}`;
  el('path',{d,fill:'none',stroke:'#5a4a32','stroke-width':1.6},G);return G;}
function lineM(par,x1,y,x2){const G=g(par,{opacity:0});el('path',{d:`M${x1},${y-2.2} L${x2},${y-2.2} M${x1},${y+2.2} L${x2},${y+2.2}`,stroke:'#5a4a32','stroke-width':1.4},G);return G;} // 婚姻（二重線）
function moveDoc(m){const G=g(m,{transform:'translate(12,32) scale(.92)'});[...m.children].filter(e=>e!==W.docBg&&e!==G&&e.tagName!=='defs'&&!e._bg).forEach(e=>G.appendChild(e));}
function buildDoc(){
  const m=document.getElementById('map');m.setAttribute('viewBox','0 0 300 400');W.doc=m;
  W.docBg=el('rect',{x:-20,y:-20,width:340,height:440,fill:C.washi},m);el('rect',{x:-20,y:-20,width:340,height:440,fill:'url(#pPaper)'},m)._bg=1;
  const cap=(y,txt)=>{const t=el('text',{x:150,y,'text-anchor':'middle','font-size':14,'font-weight':700,fill:'#5a3a10',class:'mincho',opacity:0},m);t.textContent=txt;return t;};
  // A：良房と基経
  W.A=g(m);W.capA=cap(30,'摂政・関白のはじまり');W.A.appendChild(W.capA);
  W.aYoshi=node(W.A,76,70,'藤原良房');W.aAki=node(W.A,76,130,'明子');W.aMontoku=node(W.A,206,130,'文徳天皇',{tenno:1});
  W.aL1=lineV(W.A,76,80,76,121);W.aM1=lineM(W.A,96,130,172);
  W.aSeiwa=node(W.A,141,196,'清和天皇',{tenno:1,fill:'#f6e3b0'});W.aL2=lineV(W.A,134,134,141,186);
  W.aSesshoTag=g(W.A,{opacity:0});{const r=el('rect',{x:84,y:216,width:114,height:24,rx:12,fill:'#8a2b1c'},W.aSesshoTag);const t=el('text',{x:141,y:232.5,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#fff',class:'mincho'},W.aSesshoTag);t.textContent='858年 良房が摂政';}
  W.aGaison=el('text',{x:190,y:200,'text-anchor':'start','font-size':11.5,fill:'#8a5a10','font-weight':700,class:'mincho',opacity:0},W.A);W.aGaison.textContent='良房の外孫（幼い）';
  W.aMoto=node(W.A,96,300,'藤原基経');
  W.aKanTag=g(W.A,{opacity:0});{el('rect',{x:146,y:288,width:128,height:24,rx:12,fill:'#2f4a7a'},W.aKanTag);const t=el('text',{x:210,y:304.5,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#fff',class:'mincho'},W.aKanTag);t.textContent='884年 はじめて関白';}
  W.aAko=el('text',{x:150,y:336,'text-anchor':'middle','font-size':11.5,fill:'#5a4a32',class:'mincho',opacity:0},W.A);W.aAko.textContent='888年 阿衡の紛議で、関白の地位を固める';
  W.aYoshiNote=el('text',{x:150,y:268,'text-anchor':'middle','font-size':11.5,fill:'#5a4a32',class:'mincho',opacity:0},W.A);W.aYoshiNote.textContent='良房のあとを継ぐ';
  // B：他氏を退ける（年の順）
  W.Bp=g(m);W.capB=cap(30,'ほかの氏族を退ける');W.Bp.appendChild(W.capB);
  W.chips=[['842','承和の変','伴健岑・橘逸勢を退ける'],['866','応天門の変','伴・紀の両氏が没落'],['901','菅原道真の左遷','藤原時平の策謀'],['969','安和の変','源高明が左遷される']].map(([y,n,s],i)=>{const G=g(W.Bp,{opacity:0});const yy=58+i*70;
    el('rect',{x:24,y:yy,width:252,height:56,rx:10,fill:'#fbf6e8',stroke:'#b8913f','stroke-width':1.2},G);
    const a=el('text',{x:40,y:yy+24,'font-size':15,'font-weight':800,fill:'#8a2b1c',class:'mincho'},G);a.textContent=y;
    const b=el('text',{x:84,y:yy+24,'font-size':15,'font-weight':700,fill:'#2a241e',class:'mincho'},G);b.textContent=n;
    const c=el('text',{x:84,y:yy+44,'font-size':12,fill:'#5a4a32',class:'mincho'},G);c.textContent=s;return G;});
  W.chipMen=W.chips.map((ch,i)=>{const G=g(W.Bp,{opacity:0});tinyNoble(G,['#5a4a6a','#3a4a3a','#2a2826','#4a3a2a'][i]);G._y=58+i*70+46;return G;});
  // 北家がほかの氏族を押し出す（はじめの一言のあいだ）
  W.hokke=g(W.Bp,{opacity:0});{const G=W.hokke;el('rect',{x:-46,y:-16,width:92,height:32,rx:16,fill:'#5a3a10'},G);const t=el('text',{x:0,y:5.5,'text-anchor':'middle','font-size':15,'font-weight':800,fill:'#fff',class:'mincho'},G);t.textContent='藤原北家';}
  W.clans=['伴','橘','紀','菅原','源'].map((n,i)=>{const G=g(W.Bp,{opacity:0});tinyNoble(G,['#4a4a6a','#3a5a3a','#6a4a2a','#2a2826','#5a3a5a'][i]);const t=el('text',{x:0,y:20,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#2a241e',class:'mincho'},G);t.textContent=n;G._x=146+i*30;return G;});
  W.chipEnd=g(W.Bp,{opacity:0});{el('rect',{x:24,y:340,width:252,height:34,rx:17,fill:'#5a3a10'},W.chipEnd);const t=el('text',{x:150,y:362,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#fff',class:'mincho'},W.chipEnd);t.textContent='摂政・関白は北家から出るように';}
  // C：道長の娘たちと外孫の天皇（教科書 p.63 の系図による）
  W.Cp=g(m);W.capC=cap(26,'道長の娘と、外孫の天皇');W.Cp.appendChild(W.capC);
  const X=[38,94,150,206,264];
  W.cMichi=node(W.Cp,122,58,'藤原道長');
  W.cKids=[['彰子',X[0]],['妍子',X[1]],['威子',X[2]],['嬉子',X[3]],['頼通',X[4]]].map(([n,x])=>node(W.Cp,x,118,n,{fs:12.5}));
  W.cL0=g(W.Cp,{opacity:0});el('path',{d:`M122,68 L122,92 M${X[0]},92 L${X[3]},92 M${X[0]},92 L${X[0]},108 M${X[1]},92 L${X[1]},108 M${X[2]},92 L${X[2]},108 M${X[3]},92 L${X[3]},108`,fill:'none',stroke:'#5a4a32','stroke-width':1.6},W.cL0);
  W.cL0b=g(W.Cp,{opacity:0});el('path',{d:`M${X[3]},92 L${X[4]},92 L${X[4]},108`,fill:'none',stroke:'#5a4a32','stroke-width':1.6},W.cL0b);
  W.cHus=[['一条',X[0]],['三条',X[1]],['後一条',X[2]],['後朱雀',X[3]]].map(([n,x])=>{const G=g(W.Cp,{opacity:0});el('path',{d:`M${x-2.2},130 L${x-2.2},144 M${x+2.2},130 L${x+2.2},144`,stroke:'#5a4a32','stroke-width':1.3},G);
    const t=el('text',{x,y:160,'text-anchor':'middle','font-size':12.5,'font-weight':800,fill:'#2a241e',class:'mincho'},G);t.textContent=n;return G;});
  W.cHusNote=el('text',{x:150,y:350,'text-anchor':'middle','font-size':11,fill:'#5a4a32',class:'mincho',opacity:0},W.Cp);W.cHusNote.textContent='＝ は結婚（夫は天皇・皇太子）';
  // 外孫の天皇（金）
  W.cGo1=node(W.Cp,40,236,'後一条',{tenno:1,fill:'#f6e3b0'});W.cGo2=node(W.Cp,104,236,'後朱雀',{tenno:1,fill:'#f6e3b0'});W.cGo3=node(W.Cp,206,236,'後冷泉',{tenno:1,fill:'#f6e3b0'});
  W.cLg=g(W.Cp,{opacity:0});el('path',{d:`M${X[0]},166 L${X[0]},196 M40,196 L104,196 M40,196 L40,224 M104,196 L104,224 M${X[3]},166 L${X[3]},224`,fill:'none',stroke:'#5a4a32','stroke-width':1.6},W.cLg);
  W.cGai=g(W.Cp,{opacity:0});{el('rect',{x:40,y:262,width:220,height:26,rx:13,fill:'#8a5a10'},W.cGai);const t=el('text',{x:150,y:279.5,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#fff',class:'mincho'},W.cGai);t.textContent='3代とも道長の外孫';}
  W.cYori50=g(W.Cp,{opacity:0});{el('rect',{x:40,y:298,width:220,height:26,rx:13,fill:'#2f4a7a'},W.cYori50);const t=el('text',{x:150,y:315.5,'text-anchor':'middle','font-size':12.5,'font-weight':700,fill:'#fff',class:'mincho'},W.cYori50);t.textContent='頼通：3天皇の50年、摂政・関白';}
  // D：頼通の娘と後三条天皇
  W.dHiro=node(W.Cp,264,180,'寛子');W.dL1=lineV(W.Cp,X[4],128,264,170);
  W.dM=g(W.Cp,{opacity:0});el('path',{d:'M250,186 C240,210 226,222 222,228',fill:'none',stroke:'#5a4a32','stroke-width':1.3,'stroke-dasharray':'3 2'},W.dM);
  W.dMnote=el('text',{x:268,y:206,'text-anchor':'middle','font-size':10.5,fill:'#5a4a32',class:'mincho',opacity:0},W.Cp);W.dMnote.textContent='＝後冷泉';
  W.dX=g(W.Cp,{opacity:0});el('path',{d:'M230,252 L250,272 M250,252 L230,272',stroke:'#b0302a','stroke-width':3},W.dX);
  W.dXn=el('text',{x:240,y:290,'text-anchor':'middle','font-size':11.5,'font-weight':700,fill:'#b0302a',class:'mincho',opacity:0},W.Cp);W.dXn.textContent='皇子なし';
  W.dTei=node(W.Cp,152,330,'禎子内親王',{fs:12});W.dTeiL=g(W.Cp,{opacity:0});el('path',{d:`M${X[1]},166 L${X[1]},182 L152,182 L152,318`,fill:'none',stroke:'#5a4a32','stroke-width':1.6},W.dTeiL);
  W.dGosan=node(W.Cp,128,378,'後三条天皇',{tenno:1,fill:'#f3d9d3',stroke:'#b0302a'});
  W.dGL=g(W.Cp,{opacity:0});el('path',{d:'M152,342 L152,366 M104,248 L104,366',fill:'none',stroke:'#5a4a32','stroke-width':1.5},W.dGL);
  W.dGn=g(W.Cp,{opacity:0});W._docMove=1;{el('rect',{x:172,y:364,width:124,height:28,rx:14,fill:'#b0302a'},W.dGn);const t=el('text',{x:234,y:382,'text-anchor':'middle','font-size':11.5,'font-weight':700,fill:'#fff',class:'mincho'},W.dGn);t.textContent='摂関家を外戚としない';}
}
// ===== 吹き出し
function buildFx(){
  const f=document.getElementById('fx');W.fx=f;W.bub={};
  document.getElementById('stage').insertBefore(f,document.getElementById('big')); // 帯と吹き出しを系図より上に
  W.band=g(f);el('rect',{x:0,y:0,width:300,height:28,fill:'rgba(14,20,34,.86)'},W.band);el('rect',{x:0,y:27,width:300,height:1,fill:'#D4BD82',opacity:.6},W.band);
  W.bandY=el('text',{x:12,y:19,'font-size':14,'font-weight':800,fill:'#EFD9A0',class:'mincho'},W.band);
  W.bandL=el('text',{x:288,y:18.5,'text-anchor':'end','font-size':11.5,fill:'#E8EBF4',class:'mincho'},W.band);
  BEATS.filter(b=>b.kind==='l').forEach(b=>{
    const G=g(f,{opacity:0});const lines=b.bubble.split('／');const fs=14,lh=20.5,w=262,h=lines.length*lh+32,x0=150-w/2,y0=44;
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
}

// ===== カメラ
const CTM=[40,20,760,1013], CQ=[110,380,600,800], CM=[120,370,640,853], CB=[0,650,420,560], CJ=[440,600,460,613];
const HEADS={michinaga:[577,557],yorimichi:[577,557],kizoku:[256,1076]};
const CLOSE={michinaga:[495,425,165,220],yorimichi:[495,425,165,220],kizoku:[174,944,165,220]};
function camList(){return [
 [B('m1'),B('m1')+1.4,CJ],[B('m2'),B('m2')+1.0,CTM],
 [B('dIn'),B('dIn')+.75,CLOSE.michinaga],[B('dOut')+.05,B('dOut')+.8,CTM],
 [B('p1'),B('p1')+1.2,CB],
 [B('bIn'),B('bIn')+.75,CLOSE.kizoku],[B('bOut')+.05,B('bOut')+.8,CB],
 [B('p2'),B('p2')+1.2,CJ],
 [B('y0'),B('y0')+1.2,CM],
 [B('yIn'),B('yIn')+.75,CLOSE.yorimichi],[B('yOut')+.05,B('yOut')+.8,CM],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=CQ;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}
  return [c[0]-c[2]*.04,c[1]-c[3]*.08,c[2]*1.08,c[3]*1.08];} // 上の30pxは年表の帯
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400];

// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  op(W.O,1-clamp((330-c[2])/120));
  W.scaled.forEach(([e,x,y])=>{if(!e._fs)e._fs=+e.querySelector('text').getAttribute('font-size');const kk=13*c[2]/(362*e._fs);set(e,'transform',`translate(${x},${y}) scale(${kk.toFixed(3)}) translate(${-x},${-y})`);});
  [...W.mists.children].forEach((m,kk)=>tr(m,Math.sin(t*.25+kk)*10,0));
  const RT=W.RT,RM=W.RM,RJ=W.RJ;
  // ===== 人物
  const pT=RT(.55,.5),pK=RT(.28,.5),pM=RM(.62,.42),pKM=RM(.34,.42),pMi=RM(.47,.25);
  // 威子が皇后に立てられる（座へ進み、金の輪）
  {const a=RM(.3,.68),b=RM(.44,.68);const u=pce('q',0,.4,1.6);const p=L2(a,b,u);place(W.ishi,p[0],p[1],1);op(W.ishi,pce('q',0,.2,.6)*(1-pe('m1',0,.8)));
   set(W.ishiGlow,'cx',b[0].toFixed(1));set(W.ishiGlow,'cy',(b[1]+2).toFixed(1));const r=pc('q',0,1.4,2.6);op(W.ishiGlow,(r>0?1:0)*(1-pe('m1',0,.8)));set(W.ishiGlow,'rx',(18+40*eOut(r)).toFixed(1));
   op(W.tIshi,pce('q',0,.6,1.1)*(1-pe('m1',0,.5)));}
  // 歌が書かれていく
  set(W.poemClipR,'width',(W.poemW*pc('q',1,0,2.2)).toFixed(1));
  // 小右記：日記がひらく
  {const u=pce('q',2,0,.8);const p=[610,722];set(W.diary,'transform',`translate(${p[0]},${p[1]}) scale(${Math.max(.05,u).toFixed(3)},1)`);op(W.diary,(u>0?1:0)*(1-pe('m1',0,.5)));op(W.tDiary,pce('q',2,.3,.8)*(1-pe('m1',0,.5)));}
  {const u=pc('q',3,0,.5);op(W.qmark,(u>0?1:0)*(1-pe('m1',0,.4)));set(W.qmark,'transform',`translate(715,520) scale(${pop(u).toFixed(3)}) translate(-715,-520)`);}
  // 宴（問い）：道長と公卿
  place(W.michi,pM[0],pM[1],1);op(W.michi,((1-pe('m1',0,.8))+pe('m2',.6,1.0))*(1-pce('c1',1,0,.6)));
  W.kugyo.forEach((G,i)=>{place(G,G._p[0],G._p[1],1);op(G,1-pe('m1',0,.8));});
  op(W.tPoem1,pce('q',1,0,.5)*(1-pe('m1',0,.5)));op(W.tPoem2,pce('q',1,.3,.8)*(1-pe('m1',0,.5)));
  // 内裏の天皇ときさき
  place(W.tenno,pT[0],pT[1],1);op(W.tenno,pe('m2',.6,1.0)*(1-pce('m2',3,.2,.6)));
  place(W.kisakiT,pK[0],pK[1],1);op(W.kisakiT,pe('m2',.6,1.0)*(1-pe('m2',1.3,1.5)));
  {const u=pe('m2',1.3,2.0);const L=W.arDown.getTotalLength();const q=W.arDown.getPointAtLength(L*u);place(W.travel,q.x,q.y,1);op(W.travel,u>0&&u<1?1:0);}
  // 実家できさきと皇子
  place(W.kisakiM,pKM[0],pKM[1],1);op(W.kisakiM,pe('m2',1.8,2.2)*(1-pe('p1',0,.6)));
  const grow=pce('m2',2,0,1.6);
  place(W.miko,pMi[0],pMi[1],(.75+.25*grow)*pop(pe('m2',2.1,2.5)));op(W.miko,pe('m2',2.1,2.3)*(1-pce('m2',2,.2,.4)));
  {const u=pce('m2',2,.2,1.6);const L=W.arUp.getTotalLength();const q=W.arUp.getPointAtLength(L*u);place(W.mikoUp,q.x,q.y,1);op(W.mikoUp,u>0&&u<1?1:0);}
  {const u=pce('m2',3,0,.6);set(W.halo,'cx',pM[0].toFixed(1));set(W.halo,'cy',(pM[1]+2).toFixed(1));op(W.halo,u*(1-pe('dIn',0,.3))*(1-pce('c1',1,0,.5))*(.55+.45*Math.sin(t*5)**2));}
  const hideAr=1-pe('dIn',0,.3)*(1-pe('dOut',.4,.9));
  op(W.arDown,pe('m2',1.3,1.8)*(1-pe('c1',.5,1))*hideAr);op(W.arDnHead,pe('m2',1.6,1.9)*(1-pe('c1',.5,1))*hideAr);
  op(W.arUp,pce('m2',2,0,.4)*(1-pe('c1',.5,1))*hideAr);op(W.arUpHead,pce('m2',2,.3,.6)*(1-pe('c1',.5,1))*hideAr);
  // 即位した孫と、そばの祖父（摂政→関白）
  const adult=pce('c1',2,0,1.4);
  place(W.young,pT[0],pT[1],(.78+.22*adult)*pop(pc('m2',2,1.5,1.9)));op(W.young,pce('m2',2,1.5,1.8)*(1-pe('c2',0,.6)));
  const pS=RT(.82,.58);{const u=pce('c1',1,0,1.0);const a=RT(1.08,.58);place(W.sofuT,lerp(a[0],pS[0],u),pS[1],1);op(W.sofuT,pce('c1',1,0,.4)*(1-pe('c2',0,.6)));}
  {const st=[226,300],hand=[pS[0]-30,pS[1]-40],emp=[pT[0]+20,pT[1]-40];let p=null;const u1=pce('c1',1,1.0,2.0),u2=pce('c1',2,.6,1.8);
   if(u2>0)p=bez(hand,[(hand[0]+emp[0])/2,hand[1]-50],emp,u2);else if(u1>0)p=bez(st,[(st[0]+hand[0])/2,st[1]-80],hand,u1);
   if(p)set(W.docS,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);op(W.docS,p&&!(u2>=1)?1-pe('c2',0,.4):0);}
  // 一般の家族（下の部屋）
  [[W.famFa,1,0],[W.famHu,0,.6],[W.famWi,0,.2],[W.famCh,2,0]].forEach(([G,cu,a])=>{place(G,G._p[0],G._p[1],1);op(G,pce('m1',cu,a,a+.5)*(1-pe('m2',0,.6)));});
  // 夫が妻の家へ入ってくる／妻の父が守る／子が母方で育つ／母方の縁
  {const u=pce('m1',0,.6,2.2);const a=RJ(-.15,.3),b=W.famHu._p;place(W.famHu,lerp(a[0],b[0],u),lerp(a[1],b[1],u)-(u>0&&u<1?Math.abs(Math.sin(t*8))*2:0),1);op(W.famHu,(u>0?1:0)*(1-pe('m2',0,.6)));}
  {const u=pce('m1',1,.2,1.0);op(W.guard,(u>0?1:0)*(1-pe('m2',0,.6)));set(W.guard,'stroke-dashoffset',(400-400*u).toFixed(0));op(W.guardRing,pce('m1',1,.8,1.2)*(1-pe('m2',0,.6)));}
  {const gr=pce('m1',2,0,1.4);const a=RJ(.8,.2),b=W.famCh._p;place(W.famCh,lerp(a[0],b[0],eOut(pc('m1',2,0,.8))),lerp(a[1],b[1],eOut(pc('m1',2,0,.8))),.6+.4*gr);}
  op(W.bond,pce('m1',3,0,.5)*(1-pe('m2',0,.6))*(.6+.4*Math.sin(t*6)**2));
  op(W.tFa,pce('m1',1,0,.5)*(1-pe('m2',0,.5)));op(W.tHu,pce('m1',0,.6,1.1)*(1-pe('m2',0,.5)));op(W.tWi,pce('m1',0,.2,.7)*(1-pe('m2',0,.5)));op(W.tCh,pce('m1',2,0,.5)*(1-pe('m2',0,.5)));
  // 札
  op(W.tDairi,pe('m2',.6,1.2)*(1-pe('c2',0,.6)));op(W.tTei,pe('m2',.6,1.2)*(1-pe('c2',0,.6)));
  op(W.tKisaki,pe('m2',1.0,1.3)*(1-pe('m2',1.6,1.9)));op(W.tSato,pe('m2',2.0,2.4)*(1-pce('m2',2,0,.4)));
  op(W.tMiko,pe('m2',2.4,2.8)*(1-pce('m2',3,.4,.8)));
  op(W.tGaiseki,pce('m2',1,0,.5)*(1-pe('dIn',0,.3))+pe('dOut',.4,.9)*(1-pe('c2',0,.5)));
  op(W.tTenno,pce('m2',3,.8,1.3)*(1-pce('c1',1,0,.4)));
  op(W.tSessho,pce('c1',1,.2,.7)*(1-pce('c1',2,0,.4)));op(W.tKanpaku,pce('c1',2,.3,.8)*(1-pe('c2',0,.5)));
  // 下段：門・受領を望む貴族・陣定
  {const u=pce('p1',1,0,1.4);place(W.zuryo,lerp(380,256,u),1158-(u>0&&u<1?Math.abs(Math.sin(t*8))*2:0),1);op(W.zuryo,pe('p1',.4,1)*(1-pe('p2',.4,1)));}
  W.apps.forEach((a,i)=>{const u=pce('p1',0,.4+i*.2,1.0+i*.2);const p=L2([190,1125],[[128,1078],[190,1064],[252,1078]][i],u);set(a,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);op(a,(u>0?1:0)*(1-pce('p1',1,0,.5)));});
  {const u=pce('p1',1,1.5,2.4);const p=bez([240,1110],[225,1070],[200,1120],u);set(W.gift,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);op(W.gift,u>0&&u<1?1:0);}
  {const u=pce('p1',2,0,1.0);const p=bez([200,1118],[230,1060],[248,1100],u);set(W.appoint,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(1)`);op(W.appoint,(u>0?1:0)*(1-pe('bIn',0,.3)));op(W.tWant,pce('p1',2,.2,.7)*(1-pe('bIn',0,.3)));}
  op(W.tGate,pce('p1',0,.3,.8)*(1-pe('bIn',0,.3)));
  W.jin.forEach((G,i)=>{place(G,G._p[0],G._p[1],1);op(G,pce('p2',1,i*.12,.5+i*.12)*(1-pe('y0',0,.6)));});
  {const ctr=RJ(.5,.5);const u=pce('p2',0,.2,1.2);const p=L2([705,655],[ctr[0],ctr[1]-40],u);set(W.order,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);op(W.order,(u>0?1:0)*(1-pce('p2',1,0,.4)));}
  W.speak.forEach((sp,i)=>{const G=W.jin[i];const u=pc('p2',1,.5+i*.28,.9+i*.28);const x=G._p[0]+(G._p[0]<705?14:-14),y=G._p[1]-66;set(sp,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${pop(u).toFixed(3)})`);op(sp,(u>0?1:0)*(1-pce('p2',2,0,.4)));});
  {const ctr=RJ(.5,.5);const u=pce('p2',2,0,1.4);const p=bez([ctr[0],ctr[1]-40],[ctr[0]+40,ctr[1]-200],[705,650],u);set(W.opinion,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);op(W.opinion,u>0&&u<1?1-clamp((u-.7)/.3):0);}
  op(W.auth,pce('p2',3,0,.8)*(1-pe('y0',0,.6))*(.7+.3*Math.sin(t*3)));
  op(W.tJin,pce('p2',1,0,.5)*(1-pe('y0',0,.5)));op(W.tKessai,pce('p2',2,0,.5)*(1-pe('y0',0,.5)));
  // 頼通
  {const fl=pce('y0',0,.2,.6)*(1-pe('yIn',0,.3));op(W.weak,fl*(Math.sin(t*14)>0?.9:.2));}
  place(W.hiro,pKM[0],pKM[1],1);op(W.hiro,pce('y0',1,0,.5)*(1-pe('y1',0,.5)));op(W.tHiro,pce('y0',1,.2,.7)*(1-pe('yIn',0,.3))+pe('yOut',.4,.9)*(1-pe('y1',0,.5)));
  op(W.cradle,pce('y0',1,.4,.8)*(1-pe('yIn',0,.3))+pe('yOut',.4,.9)*(1-pe('y1',0,.5)));op(W.cradleX,pce('y0',1,1.0,1.3));
  place(W.yori,pM[0],pM[1],1);op(W.yori,pe('y0',.2,.8));op(W.tYori,pe('y0',.6,1.1)*(1-pe('yIn',0,.3))+pe('yOut',.4,.9)*(1-pe('y1',0,.5)));
  // ===== doc（系図）
  const docOn=(after('c2',0)&&t<B('p1')+.6)||after('y1',0);
  W.doc.style.display=docOn?'':'none';
  const fadeDoc=pe('c2',0,.6)*(1-pe('p1',0,.6))+pe('y1',0,.6);W.doc.style.opacity=fadeDoc.toFixed(3);
  // A
  const showA=1-pe('c3',0,.5);op(W.A,showA);op(W.capA,pe('c2',.2,.7));
  op(W.aYoshi,pce('c2',0,0,.5));op(W.aL1,pce('c2',1,0,.4));op(W.aAki,pce('c2',1,0,.4));op(W.aM1,pce('c2',1,.2,.6));op(W.aMontoku,pce('c2',1,.2,.6));
  op(W.aL2,pce('c2',1,.6,1.0));op(W.aSeiwa,pce('c2',1,.8,1.2));op(W.aGaison,pce('c2',1,1.0,1.4));op(W.aSesshoTag,pce('c2',1,1.8,2.3));
  op(W.aYoshiNote,pce('c2',2,0,.5));op(W.aMoto,pce('c2',2,0,.5));op(W.aKanTag,pce('c2',2,1.2,1.7));op(W.aAko,pce('c2',2,2.0,2.5));
  // B
  op(W.Bp,pe('c3',0,.5)*(1-pe('c4',0,.5)));op(W.capB,pe('c3',.2,.7));
  W.chips.forEach((ch,i)=>op(ch,pce('c3',i+1,0,.5)));op(W.chipEnd,pce('c3',5,0,.5));
  // C・D
  op(W.Cp,pe('c4',0,.5)*(1-pe('p1',0,.5))+pe('y1',0,.5));op(W.capC,pe('c4',.2,.7));
  op(W.cMichi,pce('c4',0,0,.4));op(W.cL0,pce('c4',0,.2,.6));W.cKids.forEach((n,i)=>op(n,i<4?pce('c4',0,.3+i*.15,.7+i*.15):pce('c4',3,0,.5)));op(W.cL0b,pce('c4',3,0,.5));
  W.cHus.forEach((n,i)=>op(n,pce('c4',0,1.2+i*.2,1.6+i*.2)));op(W.cHusNote,pce('c4',0,2.0,2.5)*(1-(after('y1',0)?1:0)));
  op(W.cLg,pce('c4',1,0,.5));[W.cGo1,W.cGo2,W.cGo3].forEach((n,i)=>op(n,pce('c4',1,.2+i*.35,.6+i*.35)));op(W.cGai,pce('c4',2,0,.5));op(W.cYori50,pce('c4',3,.5,1.0));
  const yy=after('y1',0)?1:0;
  op(W.dHiro,yy*pce('y1',0,0,.5));op(W.dL1,yy*pce('y1',0,0,.5));op(W.dM,yy*pce('y1',0,.3,.7));op(W.dMnote,yy*pce('y1',0,.3,.7));op(W.dX,yy*pce('y1',0,.8,1.2));op(W.dXn,yy*pce('y1',0,.8,1.2));
  op(W.dTei,yy*pce('y1',1,0,.5));op(W.dTeiL,yy*pce('y1',1,0,.5));op(W.dGL,yy*pce('y1',2,0,.5));op(W.dGosan,yy*pce('y1',2,.2,.7));op(W.dGn,yy*pce('y1',2,.6,1.1));
  op(W.cYori50,(1-yy)*pce('c4',3,.5,1.0));op(W.cGai,(1-yy)*pce('c4',2,0,.5));
  // 系図の動き
  const popN=(n,u,dy)=>{const s2=pop(u),x=n._x,y=n._y;set(n,'transform',`translate(${x},${(y+(dy||0)*(1-eOut(u))).toFixed(1)}) scale(${Math.max(.01,s2).toFixed(3)}) translate(${-x},${-y})`);};
  popN(W.aYoshi,pc('c2',0,0,.5));popN(W.aMontoku,pc('c2',1,.2,.6));popN(W.aSeiwa,pc('c2',1,.8,1.3),22);popN(W.aMoto,pc('c2',2,0,.5));
  const stamp=(G,u,cx,cy)=>set(G,'transform',`translate(${cx},${cy}) scale(${(1.6-.6*eOut(u)).toFixed(3)}) translate(${-cx},${-cy})`);
  stamp(W.aSesshoTag,pc('c2',1,1.8,2.3),141,228);stamp(W.aKanTag,pc('c2',2,1.2,1.7),210,300);stamp(W.chipEnd,pc('c3',5,0,.5),150,357);
  {const end=CU('c3',1);const fo=1-clamp((NOW-(end-.45))/.4);const u=pce('c3',0,.9,2.6);
   op(W.hokke,pce('c3',0,.2,.5)*fo);set(W.hokke,'transform',`translate(${(70+50*u).toFixed(1)},200) scale(${pop(pc('c3',0,.2,.5)).toFixed(3)})`);
   W.clans.forEach((G,i)=>{const inU=pc('c3',0,.4+i*.08,.6+i*.08),out=pce('c3',0,1.1+i*.28,1.7+i*.28);op(G,(inU>0?1:0)*(1-out)*fo);set(G,'transform',`translate(${(G._x+150*out).toFixed(1)},214) rotate(${(30*out).toFixed(1)})`);});}
  W.chips.forEach((ch,i)=>set(ch,'transform',`translate(${(-30*(1-eOut(pc('c3',i+1,0,.5)))).toFixed(1)},0)`));
  W.chipMen.forEach((m3,i)=>{const inU=pc('c3',i+1,.2,.5),out=pce('c3',i+1,.8,1.6);op(m3,(inU>0?1:0)*(1-out)*(1-pe('c4',0,.5)));set(m3,'transform',`translate(${(252+70*out).toFixed(1)},${m3._y}) rotate(${(25*out).toFixed(1)})`);});
  W.cKids.forEach((n,i)=>popN(n,i<4?pc('c4',0,.3+i*.15,.7+i*.15):pc('c4',3,0,.5)));popN(W.cMichi,pc('c4',0,0,.4));
  W.cHus.forEach((n,i)=>{const u=pce('c4',0,1.2+i*.2,1.6+i*.2);set(n,'transform',`translate(0,130) scale(1,${Math.max(.01,u).toFixed(3)}) translate(0,-130)`);});
  {const pth=W.cLg.firstChild;if(!pth._len){pth._len=pth.getTotalLength();set(pth,'stroke-dasharray',pth._len+' '+pth._len);}set(pth,'stroke-dashoffset',(pth._len*(1-pce('c4',1,0,.6))).toFixed(0));}
  [W.cGo1,W.cGo2,W.cGo3].forEach((n,i)=>popN(n,pc('c4',1,.4+i*.35,.8+i*.35),16));
  stamp(W.cGai,pc('c4',2,0,.5),150,275);
  {const u=pce('c4',3,.5,1.3);set(W.cYori50,'transform',`translate(40,311) scale(${Math.max(.01,u).toFixed(3)},1) translate(-40,-311)`);}
  popN(W.dHiro,pc('y1',0,0,.5));stamp(W.dX,pc('y1',0,.8,1.2),240,262);popN(W.dTei,pc('y1',1,0,.5));popN(W.dGosan,pc('y1',2,.2,.8),24);stamp(W.dGn,pc('y1',2,.6,1.1),234,378);
  {const pth=W.dTeiL.firstChild;if(!pth._len){pth._len=pth.getTotalLength();set(pth,'stroke-dasharray',pth._len+' '+pth._len);}set(pth,'stroke-dashoffset',(pth._len*(1-pce('y1',1,0,.6))).toFixed(0));}
  {const pth=W.dM.firstChild;set(pth,'stroke-dasharray',pc('y1',0,.3,.7)<1?'3 2':'3 2');}
  // ===== 年表の帯
  {const L=[[0,'1018年','道長が威子を皇后に立てた日'],[B('m1'),'10世紀後半〜11世紀','摂関政治の時代'],[CU('c2',1),'858年','良房が摂政に'],[CU('c2',2),'884年','基経がはじめて関白に'],
     [B('c3'),'9〜10世紀','北家がほかの氏族を退ける'],[CU('c3',1),'842年','承和の変'],[CU('c3',2),'866年','応天門の変'],[CU('c3',3),'901年','菅原道真の左遷'],[CU('c3',4),'969年','安和の変'],
     [B('c4'),'1016〜1068年','後一条・後朱雀・後冷泉の時代'],[B('p1'),'10世紀後半〜11世紀','摂関政治の時代'],[B('y0'),'11世紀なかば','頼通の時代'],[CU('y1',2),'11世紀後半','後三条天皇の即位']];
   let y='',l='';for(const [a,b2,c2] of L)if(t>=a-.01){y=b2;l=c2;}if(W.bandY.textContent!==y)W.bandY.textContent=y;if(W.bandL.textContent!==l)W.bandL.textContent=l;}
  // ===== 吹き出し
  for(const [who,inId,outId] of [['michinaga','dIn','dOut'],['kizoku','bIn','bOut'],['yorimichi','yIn','yOut']]){
    const bb=W.bub[who];const hp=scr(c,...HEADS[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
  if(!W.SUBJ){W.SUBJ=[[W.famFa,'妻の父'],[W.famHu,'夫'],[W.famWi,'妻'],[W.famCh,'子'],[W.tenno,'天皇'],[W.kisakiT,'きさき(内裏)'],[W.kisakiM,'きさき(実家)'],[W.miko,'皇子'],[W.young,'幼い天皇'],[W.sofuT,'祖父(内裏)'],[W.michi,'道長'],[W.yori,'頼通'],[W.zuryo,'受領をめざす貴族'],[W.ishi,'威子'],[W.travel,'実家へ向かうきさき'],[W.mikoUp,'内裏へ向かう皇子'],[W.hiro,'寛子'],[W.docS,'政務の文書'],[W.gift,'贈り物'],[W.appoint,'任命の文書'],[W.order,'命令の文書'],[W.opinion,'意見書'],[W.diary,'小右記の巻物']];
    W.apps.forEach((a,i)=>W.SUBJ.push([a,'任命書'+i]));W.chipMen.forEach((m3,i)=>W.SUBJ.push([m3,'退けられる人'+i]));W.clans.forEach((m3,i)=>W.SUBJ.push([m3,'他の氏族'+i]));W.SUBJ.push([W.hokke,'藤原北家']);
    W.kugyo.forEach((G,i)=>W.SUBJ.push([G,'公卿'+i]));W.jin.forEach((G,i)=>W.SUBJ.push([G,'陣定の公卿'+i]));
    W.TXT=[];[...W.O.children].forEach(e=>{if(e.classList.contains('tag')||e.classList.contains('tanzaku'))W.TXT.push([e,(e.querySelector('text')||{}).textContent]);});
    Object.entries(W.bub).forEach(([k2,v])=>W.TXT.push([v.G,'吹き出し:'+k2]));W.TXT.push([W.band,'年表の帯']);}
}

// ===== 確かめ
const QS=[
 {t:'外戚とは何か。正しいものは？',a:0,
  opts:[['母方の親戚',''],['父方の親戚','逆。教科書の定義は「外戚（母方の親戚）」。当時は子が母方の手で育てられ、母方の縁が重く考えられた。'],
        ['天皇の補佐役として置かれた令外官','それは関白など。外戚は役職ではなく、親戚の関係を指すことば。'],['藤原氏の中で最高の地位にある人','それは氏長者。摂政・関白が氏長者を兼ねた。']],
  fb:'教科書 p.62「藤原氏を外戚（母方の親戚）としない宇多天皇」、p.63「摂政・関白は、天皇のもっとも身近な外戚として…大きな権力を握った」。'},
 {t:'摂政と関白のちがいとして、正しいものは？',a:0,
  opts:[['摂政は天皇が幼いうちに政務を代行し、関白は成人した天皇を補佐する',''],
        ['摂政は成人した天皇を補佐し、関白は幼い天皇の政務を代行する','入れかわっている。慣例は「幼少の時は摂政、成人すると関白」。'],
        ['摂政も関白も、天皇が幼いうちだけ置かれる','関白は、天皇が成人してから置かれる。'],
        ['摂政は太政官の長官で、関白は蔵人所の長官','どちらも令の官職の長官ではない。蔵人所の長官は蔵人頭（冬嗣が任じられた）。']],
  fb:'教科書 p.63：天皇が幼少の時は摂政が、成人すると関白がおかれるのが慣例となった。'},
 {t:'人物と出来事の組み合わせとして、正しいものは？',a:0,
  opts:[['藤原良房－858年、外孫の清和天皇を即位させ、摂政となる',''],
        ['藤原基経－858年、外孫の清和天皇を即位させ、摂政となる','基経は884年にはじめて関白となった人物。858年に摂政となったのは良房。'],
        ['藤原良房－884年、はじめて関白となる','884年にはじめて関白となったのは基経。'],
        ['藤原道長－888年、阿衡の紛議で関白の地位を確立','阿衡の紛議（888年）は基経。道長は10世紀末〜11世紀の人物。']],
  fb:'良房＝842年の承和の変・858年に摂政・866年の応天門の変。基経＝884年にはじめて関白・888年の阿衡の紛議。'},
 {t:'後三条天皇が、摂関家に遠慮せずに政治を進められた理由として、正しいものは？',a:0,
  opts:[['摂政・関白を外戚としなかったから',''],
        ['道長の外孫だったから','道長の外孫は後一条・後朱雀・後冷泉の3代。後三条の母は禎子内親王で、摂関家を外戚としない。'],
        ['頼通の娘が生んだ皇子だったから','頼通の娘（寛子）には皇子が生まれなかった。だから外戚でない後三条が即位した。'],
        ['安和の変で藤原氏が没落したから','安和の変（969年）では源高明が左遷され、藤原北家の勢力はかえって不動になった。']],
  fb:'教科書 p.76：摂政・関白の藤原頼通に皇位継承を抑えられてきた後三条天皇は、ときの摂政・関白を外戚としないこともあって、天皇親政を進めた。'},
];
const VIDEO={ref:'古代⑤ 摂関政治 ・ 動く図（試作）',title:'母方の祖父は、なぜそんなに強いのか',
 note:'部屋・人数・服装の形はおおよそ（絵巻の描き方を借りた想像図）。皇子が母方の邸で育つ場面は、教科書の「子は母方の手で養育された」からの描写。系図・年・人物は教科書 p.62〜64・76 による（系図は p.63「天皇家と藤原氏の関係系図」から必要な所だけ）。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:青山龍星（藤原道長）／VOICEVOX:白上虎太郎（中級の貴族）／VOICEVOX:玄野武宏（藤原頼通）。人物のセリフは、教科書の流れから考えた想像のことば。歌は『小右記』の記事（史料）。'};
