// ===== 延久の荘園整理令と荘園公領制：なぜ延久の荘園整理令は、それまでの整理令とちがって効いたのか（教科書 p.62〜63・71・76〜77）
const BEATS=[
 {id:'q',ch:0,kind:'n',min:7.0,txt:'1069年、後三条天皇は延久の荘園整理令を出した。荘園を整理する命令は、それまでにも出ていた。なのに、なぜこの整理令だけが効いたのだろう。',
  parts:['1069年、ごさんじょうてんのうは、','えんきゅうの、しょうえんせいりれいを出した。','荘園を整理する命令は、それまでにも出ていた。','なのに、なぜ、この整理令だけが、効いたのだろう。']},
 {id:'r0',ch:0,kind:'n',min:12.0,txt:'古代⑤で見たように、開発領主は土地を摂関家などに寄進して名義を上へ重ね、不輸・不入を得た。荘園は増え続けた。そして摂関家は、外戚として国司の人事も左右していた。',
  parts:['古代5で見たように、','開発領主は、土地を、せっかんけなどに寄進して、名義を上へ重ね、','ふゆや、ふにゅうを得た。荘園は、増え続けた。','そして、せっかんけは、がいせきとして、こくしの人事も、左右していた。']},
 {id:'a1',ch:1,kind:'n',min:7.0,txt:'11世紀、天皇家や摂関家、大寺社は、荘園を広げていった。荘園が一つ増えるたびに、国司が税をとる公領は、一つ減る。',
  parts:['11世紀、天皇家や、せっかんけ、大寺社は、','荘園を、広げていった。','荘園が、一つ増えるたびに、','こくしが税をとる、こうりょうは、一つ減る。']},
 {id:'a3',ch:1,kind:'n',min:7.6,txt:'慈円の『愚管抄』は、頼通の時代、摂関家の領地だといって荘園が国々に満ち、受領のつとめが果たせないほどだった、と伝えている。',
  parts:['じえんの、ぐかんしょうは、','よりみちの時代、せっかんけの領地だといって、荘園が、国々に満ち、','ずりょうの、つとめが、果たせないほどだった、と伝えている。']},
 {id:'a2',ch:1,kind:'n',min:5.6,txt:'国司は、荘園の不入の権利を取り消すなどして整理しようとし、荘園の側との対立が深まった。',
  parts:['こくしは、荘園の、ふにゅうの権利を、取り消すなどして、','整理しようとし、','荘園の側との、対立が深まった。']},
 {id:'b1',ch:2,kind:'n',min:7.0,txt:'902年、醍醐天皇の延喜の荘園整理令。1045年の、寛徳の荘園整理令。整理令は、何度も出された。',
  parts:['902年、だいごてんのうの、えんぎの荘園整理令。','1045年の、かんとくの荘園整理令。','整理令は、何度も出された。']},
 {id:'b2',ch:2,kind:'n',min:5.0,txt:'でも、整理の審査は、地方の国司にゆだねられていた。',parts:['でも、整理の審査は、','地方の、こくしに、ゆだねられていた。']},
 {id:'kIn',ch:2,kind:'s',d:1.25},
 {id:'kLine',ch:2,kind:'l',who:'kokushi',min:2.6,txt:'（国司）摂関家のご領地を止めたら、次の任官にさわる……。とても止められぬ。',
  bubble:'摂関家のご領地を止めたら、／次の任官にさわる……。／とても止められぬ。',parts:['せっかんけの、ご領地を止めたら、','次の、にんかんに、さわる……。','とても、止められぬ。']},
 {id:'kOut',ch:2,kind:'s',d:0.95},
 {id:'b3',ch:2,kind:'n',min:6.0,txt:'国司になる貴族は、摂関家に取り入っていた。だから、摂関家の荘園は止められず、整理は不徹底に終わった。',
  parts:['国司になる貴族は、せっかんけに、取り入っていた。','だから、せっかんけの荘園は、止められず、','整理は、ふてっていに終わった。']},
 {id:'c1',ch:3,kind:'n',min:9.0,txt:'関白の藤原頼通に、長く皇位につくことを抑えられてきた後三条天皇が、1068年、即位した。母は禎子内親王で、ときの摂政・関白を外戚としなかった。',
  parts:['関白の、ふじわらのよりみちに、','長く、皇位につくことを、抑えられてきた、','ごさんじょうてんのうが、1068年、即位した。','母は、ていしないしんのうで、','ときの、せっしょう、かんぱくを、がいせきとしなかった。']},
 {id:'gIn',ch:3,kind:'s',d:1.25},
 {id:'gLine',ch:3,kind:'l',who:'gosan',min:2.6,txt:'（後三条天皇）摂関家に遠慮はいらぬ。荘園が増えて、公領が細っている。審査は国司にまかせず、都でおこなおう。',
  bubble:'摂関家に遠慮はいらぬ。／荘園が増えて、公領が細っている。／審査は国司にまかせず、／都でおこなおう。',
  parts:['せっかんけに、遠慮はいらぬ。','荘園が増えて、こうりょうが、細っている。','審査は、こくしに、まかせず、','みやこで、おこなおう。']},
 {id:'gOut',ch:3,kind:'s',d:0.95},
 {id:'c2',ch:3,kind:'n',min:6.6,txt:'天皇は、大江匡房ら、学識にすぐれた人材を登用し、1069年、延久の荘園整理令を出した。',
  parts:['天皇は、おおえのまさふさら、学識にすぐれた人材を、登用し、','1069年、えんきゅうの荘園整理令を、出した。']},
 {id:'d1',ch:4,kind:'n',min:6.4,txt:'審査は、地方の国司にゆだねず、都に、記録所、すなわち記録荘園券契所を設けて、おこなった。',
  parts:['審査は、地方の、こくしに、ゆだねず、','みやこに、きろくしょ、','すなわち、きろくしょうえんけんけいじょを、設けて、おこなった。']},
 {id:'d2',ch:4,kind:'n',min:6.6,txt:'荘園の持ち主に、証拠の書類、券契を出させ、国司の報告と、つきあわせて審査した。',
  parts:['荘園の持ち主に、証拠の書類、けんけいを出させ、','こくしの報告と、','つきあわせて、審査した。']},
 {id:'d3',ch:4,kind:'n',min:5.6,txt:'新しく立てられた荘園や、書類のそろわない荘園は、停止された。',parts:['新しく、立てられた荘園や、','書類の、そろわない荘園は、','停止された。']},
 {id:'d4',ch:4,kind:'n',min:8.0,txt:'摂関家の荘園も、例外ではなかった。石清水八幡宮でも、34か所の荘園のうち、21か所だけが認められ、13か所が停止された。',
  parts:['せっかんけの荘園も、例外ではなかった。','いわしみずはちまんぐうでも、','34か所の荘園のうち、21か所だけが、認められ、','13か所が、停止された。']},
 {id:'d5',ch:4,kind:'n',min:6.6,txt:'天皇は、枡の大きさも一定にした。これを宣旨枡といい、太閤検地まで、枡の基準として使われた。',
  parts:['天皇は、ますの大きさも、一定にした。','これを、せんじますといい、','たいこうけんちまで、ますの基準として、使われた。']},
 {id:'d6',ch:4,kind:'n',min:6.0,txt:'審査する人を、国司から、都の記録所に変えた。だから、この整理令は効いたのだ。',
  parts:['審査する人を、こくしから、','みやこの、きろくしょに、変えた。','だから、この整理令は、効いたのだ。']},
 {id:'e1',ch:5,kind:'n',min:4.8,txt:'整理によって、荘園と公領の区別が、はっきりした。',parts:['整理によって、','荘園と、こうりょうの区別が、はっきりした。']},
 {id:'e2',ch:5,kind:'n',min:8.4,txt:'国司は、公領を、郡・郷・保という新しい単位に分け直し、地元の豪族や開発領主を、郡司・郷司・保司に任命して、税の取り立てを請け負わせた。',
  parts:['こくしは、こうりょうを、ぐん、ごう、ほという、新しい単位に、分け直し、','地元の豪族や、かいはつりょうしゅを、','ぐんじ、ごうじ、ほうじに、任命して、','税の取り立てを、請け負わせた。']},
 {id:'e3',ch:5,kind:'n',min:7.6,txt:'国衙では、田所や税所などの役所を整え、都から送った目代の指揮のもとで、在庁官人に実務をおこなわせた。',
  parts:['こくがでは、たどころや、さいしょなどの、役所を整え、','みやこから送った、もくだいの、指揮のもとで、','ざいちょうかんじんに、実務を、おこなわせた。']},
 {id:'hIn',ch:5,kind:'s',d:1.25},
 {id:'hLine',ch:5,kind:'l',who:'goshi',min:2.6,txt:'（郷司）国司さまから、この郷をまかされた。ここはもう、わしの領地のようなものだ。',
  bubble:'国司さまから、／この郷をまかされた。／ここはもう、／わしの領地のようなものだ。',parts:['こくしさまから、この、ごうを、まかされた。','ここはもう、','わしの領地のような、ものだ。']},
 {id:'hOut',ch:5,kind:'s',d:0.95},
 {id:'e4',ch:5,kind:'n',min:9.0,txt:'在庁官人や郡司らは、武士として、公領を自分の領地のように管理し、荘園の領主に寄進することもあった。こうして、荘園と公領が並び立つ、荘園公領制ができあがった。',
  parts:['ざいちょうかんじんや、ぐんじらは、武士として、','こうりょうを、自分の領地のように、管理し、','荘園の領主に、寄進することもあった。','こうして、荘園と、こうりょうが、並び立つ、','しょうえんこうりょうせいが、できあがった。']},
 {id:'f1',ch:6,kind:'n',min:11.8,txt:'荘園の側は、本家・領家・預所、現地の下司や公文。公領の側は、朝廷のもとの国司・目代・在庁官人、郡司・郷司・保司。',
  parts:['荘園の側は、ほんけ、りょうけ、あずかりどころ、','現地の、げしや、くもん。','こうりょうの側は、朝廷のもとの、こくし、もくだい、ざいちょうかんじん、','ぐんじ、ごうじ、ほうじ。']},
 {id:'f2',ch:6,kind:'n',min:7.4,txt:'荘園でも公領でも、田は名に分けられた。名を請け負った田堵は、しだいに権利を強め、名主と呼ばれるようになった。',
  parts:['荘園でも、こうりょうでも、田は、みょうに、分けられた。','みょうを請け負った、たとは、','しだいに、権利を強め、','みょうしゅと、呼ばれるようになった。']},
 {id:'f3',ch:6,kind:'n',min:8.6,txt:'名主は、下人や作人に田を耕させ、年貢・公事・夫役を、領主に納めた。',
  parts:['みょうしゅは、げにんや、さくにんに、田を耕させ、','ねんぐ、','くじ、','ぶやくを、領主に納めた。']},
];
const CHAPTERS=['問い','公領が細る','それまでの整理令','後三条天皇','記録荘園券契所','荘園公領制','名主と負担'];
const VOICE_CAST={narr:[14,1.45],kokushi:[21,1.2],gosan:[52,1.15],goshi:[11,1.2]};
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
const walkBob=(u,t)=>(u>0&&u<1?Math.abs(Math.sin(t*8))*2.2:0);

// ===== 場所
const RD={o:[40,330],U:[360,0],V:[60,-170]};      // 内裏
const RH={o:[500,330],U:[340,0],V:[50,-160]};     // 記録所
const RB={o:[160,1165],U:[560,0],V:[140,-380]};   // 一つの国の土地（6×4）
const KG='translate(110,-640) scale(1.4)';         // 国衙（art.js の drawKokuga を移す）
const P_KOKUSHI=[430,668], P_GATE=[359,623], P_KOKUGA=[310,580];
// 持ち主：ten＝天皇家　sek＝摂関家　ji＝大寺社
const INIT=[[0,3,'ten'],[1,1,'ji'],[4,3,'sek'],[5,0,'ji'],[2,2,'sek']];
const ADD1=[[5,2,'ten'],[0,1,'ji'],[2,0,'ji'],[3,1,'ji'],[5,3,'ten'],[0,0,'ten']];
const ADD3=[[3,3,'sek'],[1,3,'sek'],[4,1,'sek'],[3,0,'sek']];
const STOP3=[[2,0,'new'],[0,1,'new'],[3,1,'doc']], STOP4=[4,1];
const KISHIN4=[2,1];
const GROUP=i=>i<2?'gun':i<4?'go':'ho';
const W={};
function wrap(par,fn,...args){const G=g(par);fn(G,0,0,...args);return G;}
function place(G,x,y,s,dir){set(G,'transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${((s||1)*(dir||1)).toFixed(3)},${(s||1).toFixed(3)})`);}
function build(){
  const svg=document.getElementById('world');defs(svg);paperNoise(svg);W.svg=svg;
  el('rect',{x:-60,y:-60,width:1020,height:1400,fill:C.washi},svg);el('rect',{x:-60,y:-60,width:1020,height:1400,fill:'url(#pPaper)'},svg);
  pine(svg,470,360,.7);pine(svg,40,700,.8);tree(svg,860,720,.8);
  // 都から国衙への道
  el('path',{d:'M330,352 C420,430 470,520 520,700',fill:'none',stroke:'#e6dbbe','stroke-width':14,'stroke-linecap':'round',opacity:.95},svg);
  // 内裏
  W.roomD=roomYatai(svg,RD.o,RD.U,RD.V,{tatami:[[.4,.3,.75,.75,'ungen']],mokou:'#3b2a6a'});W.RD=W.roomD._R;
  // 記録所（あとで建つ）
  W.hall=buildHall(svg,RH.o,RH.U,RH.V);W.RH=W.hall._R;
  // 国衙
  W.kokuga=g(svg,{transform:KG});drawKokuga(W.kokuga);
  // 田所・税所（あとで建つ）
  W.tadokoro=smallOffice(svg,560,660,1.1);W.saisho=smallOffice(svg,668,660,1.1);
  // 国の土地
  W.board=drawBoard(svg,RB.o,RB.U,RB.V,6,4);W.cells=W.board._cells;W.RB=W.board._R;
  W.cell=(i,j)=>W.cells.find(c=>c.i===i&&c.j===j);
  // 持ち主の旗
  W.flags={};[...INIT,...ADD1,...ADD3].forEach(([i,j,o])=>{const c=W.cell(i,j);const f=ownerFlag(svg,EK.own[o]);f._own=o;W.flags[i+','+j]=f;c.own=o;});
  {const c=W.cell(...KISHIN4);const f=ownerFlag(svg,EK.own.ji);W.flags[KISHIN4.join(',')]=f;}
  // 武士の旗（公領を自分の領地のように）
  W.bflags=[[0,2],[1,0],[3,2],[2,0],[5,1],[4,0]].map(([i,j])=>{const f=bushiFlag(svg);f._cell=W.cell(i,j);return f;});
  // 停止の判
  W.stamps=[...STOP3.map(s=>s.slice(0,2)),STOP4].map(([i,j])=>{const h=hanko(svg,'停止',34);h._cell=W.cell(i,j);return h;});
  // 国衙の俵（公領から入る税）
  W.bales=[...Array(8)].map((_,k)=>{const b=wrap(svg,bale,1.05);b._p=[120+(k%4)*26,700-Math.floor(k/4)*14];return b;});
  // 人物
  W.gosan=wrap(svg,figEmperor,1.15,-1);
  W.yori=wrap(svg,figNoble,1.05,1);
  W.masa=wrap(svg,figNoble,.95,1);
  W.kokushi=wrap(svg,figZuryo,1.12,-1);
  W.kokushiTo=wrap(svg,figZuryo,.8,1);           // 都にいる国司（目代を送る）
  W.envoy=wrap(svg,figEnvoy,.8,1,true);W.envoyBack=wrap(svg,figEnvoy,.8,-1,false);
  W.guard=wrap(svg,figSamurai,.75,-1);
  W.yoriki=[[.25,.55],[.8,.55]].map(([u,v])=>{const G=wrap(svg,figNoble,.72,u<.5?1:-1);G._p=W.RH(u,v);return G;});
  W.bushi=[[0,2,'郡司'],[3,2,'郷司'],[5,1,'保司']].map(([i,j,n])=>{const G=wrap(svg,figSamurai,.9,-1);G._cell=W.cell(i,j);G._n=n;return G;});
  W.mokudai=wrap(svg,figEnvoy,.85,1,false);
  W.zaicho=[[606,716],[712,716]].map(p=>{const G=wrap(svg,figEnvoy,.8,-1,false);G._p=p;return G;});
  W.zaichoDoc=W.zaicho.map(()=>wrap(svg,scroll,.7));
  W.tato=wrap(svg,figFarmer,1.0,1,'#b0905e');W.genin=wrap(svg,figFarmer,.95,-1,'#a3845a');W.sakunin=wrap(svg,figFarmer,.95,1,'#9b7b4e');
  W.fueki=wrap(svg,figFarmer,.7,1,'#a98a5a');
  // 文書・品
  W.decree=wrap(svg,scroll,1.5,true);W.decree902=wrap(svg,scroll,1.2);W.decree1045=wrap(svg,scroll,1.2);W.decree1069=wrap(svg,scroll,1.6,true);
  W.cancel=wrap(svg,scroll,.9,true);
  W.oldD=[0,1].map(()=>wrap(svg,scroll,1.2));
  W.qmark=el('text',{x:0,y:0,'text-anchor':'middle','font-size':60,'font-weight':900,fill:'#b8913f',stroke:'#fbf6e8','stroke-width':5,'paint-order':'stroke',class:'mincho',opacity:0},svg);W.qmark.textContent='？';
  W.kenkei=[...INIT,[5,2],[0,0],[1,3]].slice(0,7).map(([i,j])=>{const G=wrap(svg,scroll,.9);G._cell=W.cell(i,j);return G;});
  W.report=wrap(svg,scroll,1.0,true);
  W.cmpA=wrap(svg,scroll,1.1);W.cmpB=wrap(svg,scroll,1.1,true);
  W.marks=[0,1,2].map(i=>{const G=g(svg,{opacity:0});const ok=i!==1;const t=el('text',{x:0,y:0,'text-anchor':'middle','font-size':34,'font-weight':900,fill:ok?'#3f7a3a':'#c0432c',stroke:'#fbf6e8','stroke-width':4,'paint-order':'stroke'},G);t.textContent=ok?'✓':'✕';return G;});
  W.appoint=W.bushi.map(()=>wrap(svg,scroll,.9,true));
  W.taxB=W.bushi.map(()=>wrap(svg,bale,.9));
  W.kishinS=wrap(svg,scroll,1.0);
  W.masu=[.6,1.0,1.4].map(s=>{const G=masu(svg,s);return G;});
  W.gift=[0,1].map(i=>i?wrap(svg,iconCloth):wrap(svg,bale,.9));
  W.kuji=[wrap(svg,iconThread),wrap(svg,iconCharcoal),wrap(svg,iconRadish)];
  // 光の輪
  W.ring=el('ellipse',{cx:0,cy:0,rx:50,ry:13,fill:'none',stroke:'#e2b13c','stroke-width':3.4,opacity:0},svg);
  W.ring2=el('ellipse',{cx:0,cy:0,rx:40,ry:11,fill:'none',stroke:'#e2b13c','stroke-width':3,opacity:0},svg);
  W.hallRing=el('path',{d:P([W.RH(-.04,-.06),W.RH(1.04,-.06),W.RH(1.04,1.06),W.RH(-.04,1.06)]),fill:'none',stroke:'#e2b13c','stroke-width':5,opacity:0},svg);
  // 対立の火花・審査の矢印・境の線
  W.spark=g(svg,{opacity:0});[0,1,2,3,4,5].forEach(k=>{const a=k*Math.PI/3;el('path',{d:`M${Math.cos(a)*6},${Math.sin(a)*6} L${Math.cos(a)*18},${Math.sin(a)*18}`,stroke:'#c0432c','stroke-width':3,'stroke-linecap':'round'},W.spark);});
  W.arrowS=el('path',{d:'M470,560 C560,470 640,430 690,370',fill:'none',stroke:'#2f4a7a','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'400 400','stroke-dashoffset':400,opacity:0},svg);
  W.arrowSh=el('path',{d:'M672,372 L692,366 L688,388',fill:'none',stroke:'#2f4a7a','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round',opacity:0},svg);
  W.blockBar=el('path',{d:'M150,190 L150,300',stroke:'#8a2b1c','stroke-width':6,'stroke-linecap':'round',opacity:0},svg);
  W.mists=g(svg);[[-60,368,520,38],[470,380,520,34],[-60,738,360,36]].forEach(a=>mist(W.mists,...a));
  // ===== 札
  const O=g(svg);W.O=O;
  W.tDairi=tag(O,120,60,'内裏',null,{fs:18});
  W.tGosan=tag(O,268,330,'後三条天皇',null,{fs:17});
  W.tYori=tag(O,190,300,'藤原頼通','関白',{fs:16});
  W.tMother=tag(O,250,395,'母：禎子内親王','三条天皇の皇女',{fs:15});
  W.tGaiseki=tag(O,250,395,'摂政・関白を外戚としない',null,{fs:15,col:'#8a2b1c'});
  W.tMasa=tag(O,380,300,'大江匡房','学識にすぐれた人材',{fs:15});
  W.tOld=tag(O,250,40,'それまでの整理令','902年・1045年',{fs:15});
  W.tEnkyu=tag(O,250,380,'延久の荘園整理令','1069年',{fs:16,col:'#8a2b1c'});
  W.tEngi=tag(O,650,440,'延喜の荘園整理令','902年・醍醐天皇',{fs:15});
  W.tKantoku=tag(O,650,570,'寛徳の荘園整理令','1045年',{fs:15});
  W.tKokuga=tag(O,200,470,'国衙','国司の役所',{fs:16});
  W.tKokushi=tag(O,430,700,'国司','受領',{fs:16,col:'#8a2b1c'});
  W.tFutettei=tag(O,300,760,'不徹底','国司まかせの審査',{fs:16,col:'#8a2b1c'});
  W.tKiroku=tag(O,640,378,'記録荘園券契所','記録所（都）',{fs:16,col:'#2f4a7a'});
  W.tKenkei=tag(O,790,520,'券契','荘園の証拠書類',{fs:15});
  W.tReport=tag(O,580,650,'国司の報告',null,{fs:15,col:'#8a2b1c'});
  W.tNew=tag(O,480,700,'新しく立てられた荘園','1045年より後に立ったもの',{fs:15,col:'#8a2b1c'});
  W.tDoc=tag(O,480,710,'書類のそろわない荘園',null,{fs:15,col:'#8a2b1c'});
  W.tSekkan=tag(O,640,1215,'摂関家の荘園も停止',null,{fs:15,col:'#6a3e8e'});
  W.tGukan=tag(O,330,745,'宇治殿＝藤原頼通','一ノ所＝摂関家',{fs:14});
  W.tMasu=tag(O,210,410,'宣旨枡','枡の大きさを一定に',{fs:16,col:'#8a5a10'});
  W.tTaiko=tag(O,210,458,'太閤検地まで基準',null,{fs:14});
  W.tMasuOld=tag(O,210,410,'国ごとにちがう枡',null,{fs:15});
  W.tShinsaHere=tag(O,700,420,'審査は都の記録所で',null,{fs:15,col:'#2f4a7a'});
  W.tShoen=tag(O,700,1180,'荘園',null,{fs:16,col:'#3f6a3a'});W.tKouryo=tag(O,330,1180,'公領',null,{fs:16,col:'#2f4a7a'});
  W.tGun=tag(O,250,1180,'郡',null,{fs:16});W.tGo=tag(O,440,1180,'郷',null,{fs:16});W.tHo=tag(O,700,1180,'保',null,{fs:16});
  W.tBushi=W.bushi.map(b=>{const c=b._cell.ctr;return tag(O,c[0]+78,c[1]-40,b._n,null,{fs:15});});
  W.tTadokoro=tag(O,560,575,'田所',null,{fs:15});W.tSaisho=tag(O,668,575,'税所',null,{fs:15});
  W.tMokudai=tag(O,470,430,'目代','国司が送る代官',{fs:15});
  W.tKokushiTo=tag(O,360,475,'国司','都にいる',{fs:15,col:'#8a2b1c'});
  W.tZaicho=tag(O,700,755,'在庁官人','国衙の実務',{fs:15});
  W.tLord=tag(O,760,470,'荘園の領主へ',null,{fs:15,col:'#3f6a3a'});
  W.tHeiritsu=tag(O,520,735,'国・郡・里（郷）の上下のしくみ','→ 荘園と公領が並び立つ',{fs:14});
  W.tMyo=tag(O,560,1000,'名','徴税の単位',{fs:15});
  W.tTato=tag(O,552,980,'田堵',null,{fs:15});W.tMyoshu=tag(O,552,980,'名主',null,{fs:16,col:'#8a5a10'});
  W.tGenin=tag(O,690,1186,'下人',null,{fs:14});W.tSakunin=tag(O,600,1186,'作人',null,{fs:14});
  W.tNengu=tag(O,750,905,'年貢','米・絹布など',{fs:14,col:'#8a5a10'});
  W.tKuji=tag(O,750,962,'公事','糸・炭・野菜など',{fs:14,col:'#2f5a3a'});
  W.tBuyaku=tag(O,750,1019,'夫役','労役',{fs:14,col:'#5a3a6a'});
  W.tKanmotsu=tag(O,620,1220,'国司が田堵に課した官物・臨時雑役の流れ',null,{fs:13});
  W.tRyoshu=tag(O,520,880,'領主へ',null,{fs:14});
  W.tz=tanzaku(O,860,410,'宇治殿ノ時一ノ所ノ御領トノミ云テ');
  // 審査の印
  W.shinsaK=shinsaMark(O);W.shinsaH=shinsaMark(O);
  W.badges=STOP3.map(([i,j,k])=>{const c=W.cell(i,j);const b=badge(O,k==='new'?'新':'書類✕',k==='new'?'#8a2b1c':'#5a3a10');b._x=c.ctr[0];b._y=c.ctr[1]+30;return b;});
  {const c=W.cell(...STOP4);const b=badge(O,'新','#8a2b1c');W.badgeS=b;b._x=c.ctr[0];b._y=c.ctr[1]+30;}
  W.hankoBig=hanko(O,'荘園公領制',40);W.hankoOk=hanko(O,'効いた',30);
  W.scaled=[...[...O.children].filter(e=>e.classList.contains('tag')).map(e=>[e,e._x,e._y]),[W.tz,W.tz._x,W.tz._y,1]];
  buildDoc();buildFx();
}

// ===== doc 層（300×400）：石清水八幡宮の34か所／荘園公領制のしくみ
function node(par,x,y,name,opt){opt=opt||{};const G=g(par,{opacity:0});const fs=opt.fs||12,w=Math.max(40,[...name].length*fs+14),h=fs+12;
  el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:4,fill:opt.fill||'#fbf6e8',stroke:opt.stroke||'#8a7a5a','stroke-width':1.2},G);
  const t=el('text',{x,y:y+fs*.36,'text-anchor':'middle','font-size':fs,'font-weight':700,fill:opt.col||'#2a241e',class:'mincho'},G);t.textContent=name;G._x=x;G._y=y;G._w=w;G._h=h;return G;}
function buildDoc(){
  const m=document.getElementById('map');m.setAttribute('viewBox','0 0 300 400');W.doc=m;
  el('rect',{x:-20,y:-20,width:340,height:440,fill:C.washi},m);el('rect',{x:-20,y:-20,width:340,height:440,fill:'url(#pPaper)'},m);
  const cap=(par,y,txt)=>{const t=el('text',{x:150,y,'text-anchor':'middle','font-size':14,'font-weight':700,fill:'#5a3a10',class:'mincho'},par);t.textContent=txt;return t;};
  // 石清水
  W.Iw=g(m,{opacity:0});cap(W.Iw,58,'石清水八幡宮の荘園　34か所');
  W.iwSq=[...Array(34)].map((_,k)=>{const x=24+(k%7)*36,y=78+Math.floor(k/7)*36;const G=g(W.Iw,{opacity:0});
    const r=el('rect',{x,y,width:30,height:30,rx:4,fill:'#e4cf98',stroke:'#9a8a60','stroke-width':1},G);
    const ok=el('text',{x:x+15,y:y+21,'text-anchor':'middle','font-size':17,'font-weight':900,fill:'#3f7a3a',opacity:0},G);ok.textContent='✓';
    const ng=el('text',{x:x+15,y:y+21,'text-anchor':'middle','font-size':17,'font-weight':900,fill:'#c0432c',opacity:0},G);ng.textContent='✕';
    G._r=r;G._ok=ok;G._ng=ng;G._k=k;G._cx=x+15;G._cy=y+15;return G;});
  W.iwOk=g(W.Iw,{opacity:0});el('rect',{x:24,y:276,width:120,height:30,rx:15,fill:'#3f7a3a'},W.iwOk);{const t=el('text',{x:84,y:296,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'#fff',class:'mincho'},W.iwOk);t.textContent='認められた 21';}
  W.iwNg=g(W.Iw,{opacity:0});el('rect',{x:156,y:276,width:120,height:30,rx:15,fill:'#c0432c'},W.iwNg);{const t=el('text',{x:216,y:296,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'#fff',class:'mincho'},W.iwNg);t.textContent='停止 13';}
  W.iwNote=el('text',{x:150,y:336,'text-anchor':'middle','font-size':11.5,fill:'#5a4a32',class:'mincho',opacity:0},W.Iw);W.iwNote.textContent='記録所の審査で（教科書 p.77 の注）';
  // 前の授業のふり返り（寄進地系荘園・摂関政治）
  W.Rc=g(m,{opacity:0});cap(W.Rc,46,'前の授業のふり返り');
  {const sub=(y,t)=>{const x=el('text',{x:150,y,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#7a5a2a',class:'mincho'},W.Rc);x.textContent=t;};
   sub(70,'寄進地系荘園（古代⑤ 授業06）');sub(272,'摂関政治（古代⑤ 授業07）');
   W.rcN=[['本家',96],['領家',132],['開発領主（→ 荘官）',168]].map(([n,y])=>node(W.Rc,150,y,n,{fs:12}));
   W.rcUp=g(W.Rc,{opacity:0});el('path',{d:'M48,176 L48,94 M42,102 L48,92 L54,102',fill:'none',stroke:'#b8913f','stroke-width':2.4},W.rcUp);
   {const t=el('text',{x:42,y:138,'text-anchor':'end','font-size':11.5,'font-weight':800,fill:'#9a7420',class:'mincho'},W.rcUp);t.textContent='寄進';}
   W.rcDn=g(W.Rc,{opacity:0});el('path',{d:'M252,94 L252,176 M246,168 L252,178 L258,168',fill:'none',stroke:'#2f6fb0','stroke-width':2.4},W.rcDn);
   {const t=el('text',{x:258,y:138,'font-size':11.5,'font-weight':800,fill:'#2f6fb0',class:'mincho'},W.rcDn);t.textContent='保護';const t2=el('text',{x:150,y:196,'text-anchor':'middle','font-size':10.5,'font-weight':700,fill:'#2f6fb0',class:'mincho'},W.rcDn);t2.textContent='上の権威で、不輸・不入を得る';}
   W.rcFlags=[60,96,132,168,204,240].map((x,k)=>{const G=g(W.Rc,{opacity:0});el('path',{d:`M${x},230 L${x},208`,stroke:'#5a3f2a','stroke-width':1.6},G);el('path',{d:`M${x},208 L${x+14},212 L${x},217Z`,fill:['#b8913f','#7a4a9a','#b0302a'][k%3]},G);G._x=x;return G;});
   W.rcMore=g(W.Rc,{opacity:0});{const t=el('text',{x:150,y:246,'text-anchor':'middle','font-size':11.5,'font-weight':700,fill:'#3f6a3a',class:'mincho'},W.rcMore);t.textContent='荘園が増え続けた';}
   W.rcS=node(W.Rc,74,316,'摂関家',{fs:12.5,fill:'#f6e3b0',stroke:'#b8913f'});
   W.rcT=node(W.Rc,226,292,'天皇（外孫）',{fs:12});W.rcK=node(W.Rc,226,342,'国司',{fs:12});
   W.rcA1=g(W.Rc,{opacity:0});el('path',{d:'M108,310 L184,294',stroke:'#8a5a10','stroke-width':2},W.rcA1);{const t=el('text',{x:146,y:292,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#8a5a10',class:'mincho'},W.rcA1);t.textContent='外戚';}
   W.rcA2=g(W.Rc,{opacity:0});el('path',{d:'M108,322 L196,340 M188,334 L198,341 L188,346',fill:'none',stroke:'#b0302a','stroke-width':2},W.rcA2);{const t=el('text',{x:150,y:352,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#b0302a',class:'mincho'},W.rcA2);t.textContent='人事を左右';}}
  // しくみ図（教科書 p.77 の図による）
  W.Sk=g(m,{opacity:0});cap(W.Sk,52,'荘園公領制のしくみ');
  const hdr=(x,txt,col)=>{const G=g(W.Sk,{opacity:0});el('rect',{x:x-34,y:62,width:68,height:20,rx:10,fill:col},G);const t=el('text',{x,y:76,'text-anchor':'middle','font-size':12,'font-weight':800,fill:'#fff',class:'mincho'},G);t.textContent=txt;return G;};
  W.hK=hdr(84,'公領の側','#2f4a7a');W.hS=hdr(206,'荘園の側','#3f6a3a');
  const YY=[104,140,176,214,252];
  W.colK=['朝廷','国司','目代','在庁官人','郡司・郷司・保司'].map((n,i)=>node(W.Sk,84,YY[i],n,{fs:i===4?11.5:12}));
  W.colS=['本家','領家','預所','預所代','下司・公文'].map((n,i)=>node(W.Sk,206,YY[i],n,{fs:12}));
  W.lnK=YY.slice(0,4).map((y,i)=>{const G=g(W.Sk,{opacity:0});el('path',{d:`M84,${y+12} L84,${YY[i+1]-12}`,stroke:'#5a4a32','stroke-width':1.6},G);return G;});
  W.lnS=YY.slice(0,4).map((y,i)=>{const G=g(W.Sk,{opacity:0});el('path',{d:`M206,${y+12} L206,${YY[i+1]-12}`,stroke:'#5a4a32','stroke-width':1.6},G);return G;});
  W.divider=g(W.Sk,{opacity:0});el('path',{d:'M18,195 L270,195',stroke:'#8a7a5a','stroke-width':1,'stroke-dasharray':'4 4'},W.divider);
  W.lbTop=g(W.Sk,{opacity:0});W.lbLoc=g(W.Sk,{opacity:0});
  [[W.lbTop,'荘公領主',118],[W.lbLoc,'在地領主',214]].forEach(([G,s,y0])=>{[...s].forEach((ch,k)=>{const t=el('text',{x:284,y:y0+k*14,'text-anchor':'middle','font-size':12,'font-weight':800,fill:'#5a3a10',class:'mincho'},G);t.textContent=ch;});});
  W.nMyo=node(W.Sk,145,296,'名主・百姓（田堵）',{fs:12,fill:'#f6e3b0',stroke:'#b8913f'});
  W.nGe=node(W.Sk,145,338,'下人・所従',{fs:12});
  W.lnB=g(W.Sk,{opacity:0});el('path',{d:'M84,264 L84,276 L206,276 L206,264 M145,276 L145,284 M145,308 L145,326',fill:'none',stroke:'#5a4a32','stroke-width':1.6},W.lnB);
  W.skNote=el('text',{x:150,y:376,'text-anchor':'middle','font-size':11,fill:'#5a4a32',class:'mincho',opacity:0},W.Sk);W.skNote.textContent='教科書 p.77「荘園公領制の仕組み」による';
}
// ===== 重ねるもの（年表の帯・吹き出し・色の見本）
function buildFx(){
  const f=document.getElementById('fx');W.fx=f;W.bub={};
  document.getElementById('stage').insertBefore(f,document.getElementById('big'));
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
    {const nm=(b.txt.match(/^（([^）]+)）/)||[])[1];if(nm){const nw=nm.length*13+22;el('rect',{x:x0+14,y:y0-11,width:nw,height:22,rx:11,fill:'#2a241e'},G);
      const nt=el('text',{x:x0+14+nw/2,y:y0+4.5,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#EFD9A0',class:'mincho'},G);nt.textContent=nm;}}
    const dots=[0,1,2].map(i=>el('circle',{cx:0,cy:0,r:[4,6.5,9][i],fill:'#fffdf6',stroke:'#2a241e','stroke-width':2,opacity:0},f));
    W.bub[b.who]={G,dots,bottom:y0+h+4,h};
  });
  // 色の見本（ます目の色と旗の色）
  W.legend=g(f,{opacity:0});
  el('rect',{x:6,y:33,width:288,height:46,rx:10,fill:'rgba(251,246,232,.95)',stroke:'#b8913f','stroke-width':1},W.legend);
  [[EK.kouryo,'公領（国司が税をとる）',14],[EK.shoen,'荘園',158]].forEach(([c,s,x])=>{el('rect',{x,y:40,width:16,height:13,rx:2.5,fill:c,stroke:'#7a6a4a','stroke-width':.6},W.legend);const t=el('text',{x:x+21,y:51,'font-size':11.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legend);t.textContent=s;});
  const lt=el('text',{x:14,y:71,'font-size':11,fill:'#2a241e',class:'mincho'},W.legend);lt.textContent='旗＝荘園の持ち主';
  W.legGKH=g(W.legend,{opacity:0});{const t0=el('text',{x:14,y:71,'font-size':11,fill:'#2a241e',class:'mincho'},W.legGKH);t0.textContent='公領の新しい単位：';
   [['gun','郡',120],['go','郷',170],['ho','保',220]].forEach(([k,s2,x])=>{el('rect',{x,y:61,width:16,height:12,rx:2.5,fill:EK[k],stroke:'#7a6a4a','stroke-width':.6},W.legGKH);const t=el('text',{x:x+20,y:71,'font-size':11.5,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legGKH);t.textContent=s2;});}
  W.legOwn=g(W.legend);lt.remove();W.legOwn.appendChild(lt);
  [['ten','天皇家',112],['sek','摂関家',172],['ji','大寺社',232]].forEach(([k,s,x])=>{el('path',{d:`M${x},74 L${x},60 L${x+11},63 L${x},66`,fill:EK.own[k],stroke:'#2a1d12','stroke-width':.6},W.legOwn);const t=el('text',{x:x+14,y:71,'font-size':11,'font-weight':700,fill:'#2a241e',class:'mincho'},W.legOwn);t.textContent=s;});
}

// ===== カメラ
const CQ=[0,10,480,640], CB=[140,300,740,987], CF=[0,0,900,1200], CK=[250,420,420,560], CR=[440,10,460,613], CBZ=[150,640,660,880], CL=[280,280,480,640], CN=[470,860,360,480];
const HEADS={kokushi:[430,588],gosan:[270,160],goshi:[574,860]};
const CLOSE={kokushi:[348,456,165,220],gosan:[188,28,165,220],goshi:[492,728,165,220]};
function camList(){return [
 [B('a1'),B('a1')+1.4,CB],
 [B('b1'),B('b1')+1.2,CF],[B('b2'),B('b2')+1.0,CK],
 [B('kIn'),B('kIn')+.75,CLOSE.kokushi],[B('kOut')+.05,B('kOut')+.8,CB],
 [B('c1'),B('c1')+1.2,CQ],
 [B('gIn'),B('gIn')+.75,CLOSE.gosan],[B('gOut')+.05,B('gOut')+.8,CQ],
 [B('d1'),B('d1')+1.0,CF],[CU('d1',1),CU('d1',1)+1.0,CR],
 [B('d2'),B('d2')+1.0,CF],
 [B('d3'),B('d3')+1.0,CBZ],
 [B('d5'),B('d5')+1.0,CQ],
 [B('d6'),B('d6')+1.0,CF],
 [B('e1'),B('e1')+1.0,CB],
 [B('e3'),B('e3')+1.0,CL],
 [B('hIn'),B('hIn')+.75,CLOSE.goshi],[B('hOut')+.05,B('hOut')+.8,CB],
 [B('f2'),B('f2')+.8,CN],
];}
let CAMS=null;
function camAt(){if(!CAMS)CAMS=camList();let c=CQ;for(const [a,b,to] of CAMS){const u=ease((NOW-a)/(b-a));if(u>0)c=c.map((v,k)=>lerp(v,to[k],u));}
  return [c[0]-c[2]*.04,c[1]-c[3]*.08,c[2]*1.08,c[3]*1.08];} // 上の帯の分
const scr=(c,x,y)=>[(x-c[0])/c[2]*300,(y-c[1])/c[3]*400];

// 荘園になる時刻（なければ null）と停止の時刻
function shoenState(i,j,t){
  const key=i+','+j;let on=null,stop=null;
  if(INIT.some(a=>a[0]===i&&a[1]===j))on=-1;
  ADD1.forEach((a,k)=>{if(a[0]===i&&a[1]===j)on=CU('a1',1)+k*.42;});
  ADD3.forEach((a,k)=>{if(a[0]===i&&a[1]===j)on=CU('a3',1)+.6+k*.45;});
  if(KISHIN4[0]===i&&KISHIN4[1]===j)on=CU('e4',2)+1.2;
  STOP3.forEach(a=>{if(a[0]===i&&a[1]===j)stop=CU('d3',2)+.1;});
  if(STOP4[0]===i&&STOP4[1]===j)stop=CU('d4',0)+.6;
  const s=on===null?0:clamp((t-on)/.5)*(stop===null?1:1-clamp((t-stop-.3)/.6));
  return {on,stop,s};
}

// ===== 描く
function render(t){
  NOW=t;
  const c=camAt();set(W.svg,'viewBox',c.map(v=>v.toFixed(1)).join(' '));
  op(W.O,1-clamp((330-c[2])/120));
  W.scaled.forEach(([e,x0,y0,f])=>{if(!e._fs){const tx=e.querySelector('text');e._fs=tx?+tx.getAttribute('font-size'):13;e._x0=e._x;e._y0=e._y;}const kk=13*c[2]/(362*e._fs)*(f||1);
    const x=e._x,y=e._y,dx=x-e._x0,dy=y-e._y0;set(e,'transform',`translate(${dx.toFixed(1)},${dy.toFixed(1)}) translate(${e._x0},${e._y0}) scale(${kk.toFixed(3)}) translate(${-e._x0},${-e._y0})`);});
  [...W.mists.children].forEach((m,kk)=>tr(m,Math.sin(t*.25+kk)*10,0));
  const RD=W.RD,RH=W.RH;
  op(W.tDairi,(1-pe('a1',0,.4))+pe('c1',.2,.7)*(1-pe('d1',0,.4))+pe('d5',.2,.7)*(1-pe('d6',0,.4)));
  const seat=RD(.57,.5);
  // ===== 内裏：後三条天皇
  {// q では即位したあと（座っている）、c1 では外で待ち→即位
   const inQ=1-pe('a1',0,.6);const wait=RD(.06,.5);
   const u=pce('c1',2,0,1.2);const p=after('c1',0)?L2(wait,seat,u):seat;
   place(W.gosan,p[0],p[1]-walkBob(u,t),1,-1);
   op(W.gosan,inQ+pe('c1',.2,.8)*(1-pe('d1',0,.6))+pe('d5',.2,.8)*(1-pe('d6',0,.6)));
   op(W.tGosan,(pce('q',0,0,.5)*inQ)+pe('c1',.4,.9)*(1-pe('d1',0,.5))*1);
   const tp=after('c1',0)?p:seat;W.tGosan._x=tp[0];W.tGosan._y=tp[1]-150;
   // 即位の金の輪
   const r=pc('c1',2,1.0,2.0);set(W.ring,'cx',seat[0].toFixed(1));set(W.ring,'cy',(seat[1]+2).toFixed(1));set(W.ring,'rx',(20+40*eOut(r)).toFixed(1));op(W.ring,(r>0?1:0)*(1-pe('gIn',0,.3)));}
  // 頼通：皇位をふさぐ→わきへ
  {const a=RD(.3,.5),b=RD(.3,.95);const u=pce('c1',2,0,1.0);const p=L2(a,b,u);place(W.yori,p[0],p[1],1,1);
   op(W.yori,pce('c1',0,0,.5)*(1-u));W.tYori._x=a[0]-30;W.tYori._y=a[1]+56;op(W.tYori,pce('c1',0,.2,.7)*(1-u));
   op(W.blockBar,pce('c1',1,0,.4)*(1-u));set(W.blockBar,'d',`M${(a[0]+44).toFixed(1)},${(a[1]-110).toFixed(1)} L${(a[0]+44).toFixed(1)},${(a[1]+10).toFixed(1)}`);}
  // 母と外戚
  op(W.tMother,pce('c1',3,0,.5)*(1-pce('c1',4,0,.4)));op(W.tGaiseki,pce('c1',4,.1,.6)*(1-pe('gIn',0,.3)));
  {const u=pc('c1',4,.1,.6);const x=W.tGaiseki._x,y=W.tGaiseki._y;}
  // 匡房
  {const a=RD(1.15,.55),b=RD(.85,.55);const u=pce('c2',0,0,1.2);const p=L2(a,b,u);place(W.masa,p[0],p[1]-walkBob(u,t),1,-1);
   set(W.masa,'transform',W.masa.getAttribute('transform')+` rotate(${(pc('c2',0,1.3,1.6)*12*(1-pc('c2',1,0,.4))).toFixed(1)})`);
   op(W.masa,pce('c2',0,0,.4)*(1-pe('d1',0,.6)));op(W.tMasa,pce('c2',0,.6,1.1)*(1-pe('d1',0,.5)));
   set(W.ring2,'cx',b[0].toFixed(1));set(W.ring2,'cy',(b[1]+2).toFixed(1));op(W.ring2,pce('c2',0,1.2,1.5)*(1-pe('d1',0,.5)));}
  // 整理令の文書（q と c2）
  {const pd=RD(.57,.18);const uq=pce('q',1,0,.8),u2=pce('c2',1,0,.8);const u=Math.max(uq*(1-pe('q',D('q')-.6,D('q'))),u2*(1-pe('d1',.4,1)));
   set(W.decree1069,'transform',`translate(${pd[0]},${pd[1]}) scale(${Math.max(.05,u).toFixed(3)},1)`);op(W.decree1069,u>0?1:0);
   op(W.tEnkyu,pce('q',1,.4,.9)*(1-pe('q',D('q')-.6,D('q')))+pce('c2',1,.4,.9)*(1-pe('d1',0,.5)));W.tEnkyu._x=pd[0];W.tEnkyu._y=pd[1]+60;}
  // それまでにも出ていた（q：うすい2通）・なぜ
  {const ps=[[110,200],[200,180]];W.oldD.forEach((d,k)=>{const u=pc('q',2,k*.25,.5+k*.25);tr(d,ps[k][0],ps[k][1]-60-8*(1-eOut(u)),pop(u)*.9);op(d,(u>0?.55:0)*(1-pe('q',D('q')-.6,D('q'))));});
   W.tOld._x=300;W.tOld._y=52;op(W.tOld,pce('q',2,.3,.8)*(1-pe('q',D('q')-.6,D('q'))));
   const u=pc('q',3,.3,.8);set(W.qmark,'transform',`translate(395,215) scale(${pop(u).toFixed(3)})`);op(W.qmark,(u>0?1:0)*(1-pe('a1',0,.4)));}
  // ===== 国衙と国司
  place(W.kokushi,P_KOKUSHI[0],P_KOKUSHI[1],1,-1);
  // b3：国司が摂関家の荘園へ歩き、止められずに戻る
  {const cS=W.cell(2,2).ctr;const go=pce('b3',1,0,1.6),back=pce('b3',1,1.9,3.2);let p=P_KOKUSHI;let dir=-1;
   if(go>0&&back<=0){p=L2(P_KOKUSHI,[cS[0]-40,cS[1]+10],go);dir=1;}else if(back>0){p=L2([cS[0]-40,cS[1]+10],P_KOKUSHI,back);dir=-1;}
   place(W.kokushi,p[0],p[1]-walkBob(go>0&&back<1?.5:0,t),1,dir);}
  op(W.kokushi,pe('a1',.4,1.0)*(1-pe('d3',0,.4)*(1-pe('d6',0,.4)))*(1-pe('e3',0,.6)));
  W.tKokushi._x=560;W.tKokushi._y=690;
  op(W.tKokushi,pe('a1',.6,1.2)*(1-pe('kIn',0,.3))*(1-pce('b3',1,0,.3)*(1-pce('b3',2,0,.4)))+pe('kOut',.4,.9)*0);
  op(W.tKokuga,pe('a1',.6,1.2)*(1-pe('b2',0,.4))+pce('b3',0,0,.4)*(1-pe('c1',0,.4))+pe('e1',.2,.7)*(1-pe('e3',0,.4)));
  // 都にいる国司（e3）
  {const p=[360,440];place(W.kokushiTo,p[0],p[1],1,1);op(W.kokushiTo,pce('e3',1,0,.5)*(1-pe('hIn',0,.3)));op(W.tKokushiTo,pce('e3',1,0,.5)*(1-pe('hIn',0,.3)));}
  // 俵：荘園が増えると減り、停止で戻る
  {let lost=0;[...ADD1,...ADD3].forEach(([i,j])=>{const s=shoenState(i,j,t);lost+=s.s;});lost=lost*.62;
   W.bales.forEach((b,k)=>{place(b,b._p[0],b._p[1],1.05);op(b,clamp(8-lost-k)*pe('a1',.2,.8)*(1-pe('c1',0,.6)+pe('e2',0,.6)));});}
  // ===== 国の土地：公領と荘園
  W.cells.forEach(cl=>{const st=shoenState(cl.i,cl.j,t);op(cl.s,st.s);
    // 公領の郡・郷・保
    const isK=st.s<.5;const gr=GROUP(cl.i);op(cl.tint,isK?pce('e2',0,.2+cl.i*.12,.8+cl.i*.12)*.75:0);set(cl.tint,'fill',EK[gr]);
    // 区別がはっきり（e1）
    const ed=pce('e1',1,0,.6);set(cl.edge,'stroke',ed>0?(st.s>.5?'#3f6a3a':'#2f4a7a'):'#e9dcb6');set(cl.edge,'stroke-width',(2+2.2*ed).toFixed(1));
    // 名の仕切り（f2）
    op(cl.myo,(cl.j===0&&(cl.i===4||cl.i===5))?pce('f2',0,.2,.8):0);
  });
  // 旗
  Object.entries(W.flags).forEach(([key,f])=>{const [i,j]=key.split(',').map(Number);const c=W.cell(i,j).ctr;const st=shoenState(i,j,t);
    const up=st.on===null?0:(st.on<0?1:pop(clamp((t-st.on)/.5)));
    const fall=st.stop===null?0:eIn(clamp((t-st.stop-.2)/.7));
    set(f,'transform',`translate(${c[0].toFixed(1)},${(c[1]+4).toFixed(1)}) scale(${Math.max(.01,up).toFixed(3)}) rotate(${(fall*80).toFixed(1)})`);
    const back=(j>=3?pe('hIn',0,.3)*(1-pe('hOut',.3,.8)):0)+(j>=2?pe('f2',0,.5):0);
    op(f,(st.on===null?0:clamp((t-(st.on<0?-9:st.on))/.2))*(1-fall)*pe('a1',.2,.8)*(1-clamp(back)));});
  {const gk=pce('e2',0,0,.4);op(W.legGKH,gk);op(W.legOwn,1-gk);}
  op(W.legend,pce('a1',1,0,.5)*(1-pe('b1',0,.4))+pe('e1',0,.4)*(1-pe('e3',0,.4))+pe('hOut',.4,.8)*(1-pe('f1',0,.4)));
  // 愚管抄：短冊と札
  op(W.tz,pce('a3',0,0,.6)*(1-pe('a2',0,.5)));op(W.tGukan,pce('a3',1,0,.5)*(1-pe('a2',0,.5)));
  // a2：不入を取り消しに行く使い→押し返される→火花
  {const tgt=W.cell(1,1).ctr;const gate=P_GATE;const u=pce('a2',0,.2,1.6),b=pce('a2',2,0,1.2);
   const pIn=L2(gate,[tgt[0]+30,tgt[1]-20],u);place(W.envoy,pIn[0],pIn[1]-walkBob(u,t),1,1);op(W.envoy,(u>0&&b<=0)?1:0);
   const pB=L2([tgt[0]+30,tgt[1]-20],gate,b);place(W.envoyBack,pB[0],pB[1]-walkBob(b,t),1,-1);op(W.envoyBack,b>0&&b<1?1:0);
   place(W.guard,tgt[0]+56,tgt[1]+6,1,-1);op(W.guard,pce('a2',1,0,.4)*(1-pe('b1',0,.5)));
   const sp=pc('a2',2,0,1.6);set(W.spark,'transform',`translate(${(tgt[0]+44).toFixed(1)},${(tgt[1]-50).toFixed(1)}) scale(${(.6+.6*Math.abs(Math.sin(t*9))).toFixed(2)})`);op(W.spark,sp>0&&sp<1?1:0);
   const cu=pce('a2',0,.2,1.6);const pc2=L2([gate[0],gate[1]-30],[tgt[0]+30,tgt[1]-60],cu);tr(W.cancel,pc2[0],pc2[1],1);op(W.cancel,cu>0&&b<=0?1:0);}
  // ===== b1：それまでの整理令が国衙へ
  [[W.decree902,'b1',0,W.tEngi],[W.decree1045,'b1',1,W.tKantoku]].forEach(([d,id,cu,tg])=>{const u=pce(id,cu,0,1.4);const p=bez([240,190],[150,420],[P_KOKUGA[0],P_KOKUGA[1]],u);tr(d,p[0],p[1],1);op(d,u>0?(1-pe('b2',.4,1.0)):0);
    op(tg,pce(id,cu,.8,1.3)*(1-pe('b2',0,.4)));});
  {const u=pce('b1',2,0,.6);/* 何度も：2通が国衙の上でもう一度跳ねる */const j=Math.sin(u*Math.PI)*18;
   if(u>0&&u<1){tr(W.decree902,P_KOKUGA[0]-20,P_KOKUGA[1]-j,1);tr(W.decree1045,P_KOKUGA[0]+20,P_KOKUGA[1]-j*.8,1);}}
  // b2：審査は国司に
  {const u=pce('b2',1,0,.5);W.shinsaK._x=P_KOKUSHI[0]-4;W.shinsaK._y=P_KOKUSHI[1]-128;
   op(W.shinsaK,u*(1-pe('kIn',0,.3))+pe('kOut',.4,.9)*(1-pe('c1',0,.5))+pce('d1',0,0,.4)*(1-pce('d1',1,0,.4))+pe('d6',0,.4)*(1-pce('d6',0,.4,.9)));
   op(W.shinsaK._x2,pce('d1',0,.3,.7)+pce('d6',0,0,.4));}
  // b3：取り入る→不徹底
  op(W.tFutettei,pce('b3',2,0,.5)*(1-pe('c1',0,.5)));
  // ===== 記録所が建つ（d1）
  {const u=pce('d1',2,0,1.4);W.hall._pillars.forEach((pg,k)=>{const b=pg._base;const v=clamp(u*1.6-k*.12);set(pg,'transform',`translate(${b[0]},${b[1]}) scale(1,${Math.max(.01,v).toFixed(3)}) translate(${-b[0]},${-b[1]})`);});
   const r=pce('d1',2,.9,1.6);set(W.hall._roof,'transform',`translate(0,${(-60*(1-r)).toFixed(1)})`);op(W.hall._roof,r);op(W.hall._base,pce('d1',2,0,.5));
   op(W.hall,1);op(W.tKiroku,pce('d1',2,1.2,1.7)*(1-pe('d2',0,.4)));
   W.yoriki.forEach((G,k)=>{place(G,G._p[0],G._p[1],1,k?-1:1);op(G,pce('d1',2,1.4+k*.2,1.8+k*.2)*(1-pe('e1',0,.4)));});}
  // d2：券契が記録所へ、国司の報告も
  const desk=W.hall._desk;
  W.kenkei.forEach((d,k)=>{const c0=d._cell.ctr;const u=pce('d2',0,.2+k*.18,1.6+k*.18);const p=bez([c0[0],c0[1]-30],[c0[0],460],[desk[0]-14,desk[1]-14],u);tr(d,p[0],p[1],1);op(d,u>0&&u<1?1:0);});
  op(W.tKenkei,pce('d2',2,0,.4)*(1-pe('d3',0,.5)));
  {const u=pce('d2',1,0,1.4);const p=bez([P_KOKUSHI[0]+10,P_KOKUSHI[1]-60],[560,420],[desk[0]+14,desk[1]-14],u);tr(W.report,p[0],p[1],1);op(W.report,u>0&&u<1?1:0);op(W.tReport,pce('d2',1,.2,.7)*(1-pce('d2',2,0,.4)));}
  {const on=pce('d2',2,0,.4)*(1-pe('d3',0,.5));tr(W.cmpA,desk[0]-16,desk[1]-14,1);tr(W.cmpB,desk[0]+16,desk[1]-14,1);op(W.cmpA,on);op(W.cmpB,on);
   W.marks.forEach((m,k)=>{const u=pc('d2',2,.4+k*.5,.8+k*.5);tr(m,desk[0],desk[1]-40,pop(u));op(m,(u>0?1:0)*(1-pc('d2',2,.8+k*.5,1.0+k*.5))*(k===2?1:1));});}
  // d3：停止
  W.badges.forEach((b,k)=>{const u=pc('d3',STOP3[k][2]==='new'?0:1,.2+k*.2,.6+k*.2);op(b,(u>0?1:0)*(1-pe('d4',0,.4)));const s=pop(u);b._s=s;});
  op(W.tNew,pce('d3',0,0,.5)*(1-pce('d3',1,0,.3)));op(W.tDoc,pce('d3',1,0,.5)*(1-pe('d4',0,.4)));
  W.stamps.forEach((h,k)=>{const c0=h._cell.ctr;const st=k<3?CU('d3',2)+k*.12:CU('d4',0)+.4;const u=clamp((t-st)/.4);
    set(h,'transform',`translate(${c0[0].toFixed(1)},${(c0[1]-6).toFixed(1)}) scale(${(1.7-.7*eOut(u)).toFixed(3)}) rotate(-8)`);op(h,(u>0?1:0)*(1-pe('e1',0,.5)));});
  op(W.badgeS,pce('d4',0,0,.3)*(1-pce('d4',1,-.2,.1)));op(W.tSekkan,pce('d4',0,.5,1.0)*(1-pce('d4',1,-.2,.1)));
  // d5：宣旨枡
  {const base=[[RD(.22,.15),.6],[RD(.45,.15),1.0],[RD(.68,.15),1.4]];const u=pce('d5',0,.3,1.4);
   W.masu.forEach((m,k)=>{const [p,s0]=base[k];const s=lerp(s0,1.0,u)/s0;set(m,'transform',`translate(${p[0].toFixed(1)},${(p[1]+10).toFixed(1)})`);set(m._inner,'transform',`scale(${(s0*s).toFixed(3)})`);
     op(m,pe('d5',0,.4)*(1-pe('d6',0,.5)));});
   op(W.tMasuOld,pe('d5',.1,.5)*(1-pce('d5',0,.3,.7)));op(W.tMasu,pce('d5',1,0,.5)*(1-pe('d6',0,.5)));op(W.tTaiko,pce('d5',2,0,.5)*(1-pe('d6',0,.5)));}
  // d6：審査する人を変えた
  {const u=pce('d6',1,0,1.0);op(W.arrowS,u>0?(1-pe('e1',0,.5)):0);set(W.arrowS,'stroke-dashoffset',(400-400*u).toFixed(0));op(W.arrowSh,pce('d6',1,.8,1.0)*(1-pe('e1',0,.5)));
   W.shinsaH._x=650;W.shinsaH._y=392;op(W.shinsaH,pce('d6',1,.8,1.2)*(1-pe('e1',0,.5)));op(W.tShinsaHere,0);
   op(W.hallRing,pce('d6',2,0,.5)*(1-pe('e1',0,.5))*(.6+.4*Math.sin(t*5)**2));
   const s=pc('d6',2,.2,.7);W.hankoOk._x=650;W.hankoOk._y=500;op(W.hankoOk,(s>0?1:0)*(1-pe('e1',0,.5)));W.hankoOk._s=1.6-.6*eOut(s);}
  // e1：荘園・公領の札
  op(W.tShoen,pce('e1',1,.3,.8)*(1-pe('e2',0,.5)));op(W.tKouryo,pce('e1',1,.5,1.0)*(1-pe('e2',0,.5)));
  {const cS=W.cell(5,0).ctr,cK=W.cell(1,0).ctr;W.tShoen._x=cS[0];W.tShoen._y=cS[1]+38;W.tKouryo._x=cK[0];W.tKouryo._y=cK[1]+38;}
  // e2：郡・郷・保、郡司・郷司・保司
  [[W.tGun,0,0],[W.tGo,3,0],[W.tHo,5,0]].forEach(([tg,i,j],k)=>{const c0=W.cell(i,j).ctr;tg._x=c0[0];tg._y=c0[1]+38;op(tg,pce('e2',0,.4+k*.25,.8+k*.25)*(1-pe('e3',0,.4))+pe('hOut',.4,.9)*(1-pce('e4',3,0,.5)));});
  W.bushi.forEach((b,k)=>{const c0=b._cell.ctr;const u=pce('e2',1,k*.2,.9+k*.2);const from=[c0[0]-60,c0[1]+30];
    const patrol=pce('e4',1,0,2.2);const px=Math.sin(patrol*Math.PI*2)*16;
    const p=L2(from,[c0[0],c0[1]+8],u);place(b,p[0]+px,p[1]-walkBob(u,t)-(patrol>0&&patrol<1?Math.abs(Math.sin(t*8))*2:0),1,-1);op(b,(u>0?1:0)*(1-pe('f1',0,.5)));
    op(W.tBushi[k],pce('e2',2,.3+k*.2,.8+k*.2)*(1-pe('e3',0,.4))+pe('hOut',.4,.9)*(1-pe('f1',0,.5)));
    const a=pce('e2',2,k*.25,1.2+k*.25);const pa=bez([P_GATE[0],P_GATE[1]-20],[(P_GATE[0]+c0[0])/2,560],[c0[0]-10,c0[1]-60],a);tr(W.appoint[k],pa[0],pa[1],1);op(W.appoint[k],a>0&&a<1?1:0);
    const tx=pce('e2',3,k*.25,1.3+k*.25);const pt=bez([c0[0],c0[1]-10],[(P_GATE[0]+c0[0])/2,600],[P_GATE[0]-60,P_GATE[1]+40],tx);tr(W.taxB[k],pt[0],pt[1],.9);op(W.taxB[k],tx>0&&tx<1?1:0);});
  // e3：田所・税所が建つ／目代が都から／在庁官人が実務
  [[W.tadokoro,W.tTadokoro,0],[W.saisho,W.tSaisho,.5]].forEach(([o,tg,dl])=>{const u=pce('e3',0,dl,dl+.8);set(o._walls,'transform',`translate(0,0) scale(1,${Math.max(.01,u).toFixed(3)})`);
    const r=pce('e3',0,dl+.6,dl+1.1);set(o._roof,'transform',`translate(0,${(-40*(1-r)).toFixed(1)})`);op(o._roof,r);op(o,pce('e3',0,dl,dl+.3));op(tg,pce('e3',0,dl+.8,dl+1.2)*(1-pe('hIn',0,.3)));});
  {const u=pce('e3',1,.2,2.6);const p=along([[392,444],[470,520],[505,600],[520,700]],u);place(W.mokudai,p[0],p[1]-walkBob(u,t),1,1);op(W.mokudai,pce('e3',1,.1,.4)*(1-pe('hIn',0,.3)));
   W.tMokudai._x=640;W.tMokudai._y=500;op(W.tMokudai,pce('e3',1,.4,.9)*(1-pe('hIn',0,.3)));}
  W.zaicho.forEach((G,k)=>{place(G,G._p[0],G._p[1],1,-1);op(G,pce('e3',2,k*.2,.6+k*.2)*(1-pe('hIn',0,.3)));
    const d=W.zaichoDoc[k];const w=Math.sin(t*6+k*2)*3;tr(d,G._p[0]-24,G._p[1]-40+w,.7);op(d,pce('e3',2,.4+k*.2,.8+k*.2)*(1-pe('hIn',0,.3)));});
  op(W.tZaicho,pce('e3',2,.6,1.1)*(1-pe('hIn',0,.3)));
  // e4：武士の旗／寄進／並び立つ／荘園公領制
  W.bflags.forEach((f,k)=>{const c0=f._cell.ctr;const u=pc('e4',1,k*.15,.5+k*.15);set(f,'transform',`translate(${(c0[0]+22).toFixed(1)},${(c0[1]+8-30*(1-eOut(u))).toFixed(1)})`);op(f,(u>0?1:0)*(1-pe('f1',0,.5)));});
  {const c0=W.cell(...KISHIN4).ctr;const u=pce('e4',2,0,1.2);const p=bez([c0[0],c0[1]-20],[c0[0]+120,600],[760,545],u);tr(W.kishinS,p[0],p[1],1);op(W.kishinS,u>0&&u<1?1:0);op(W.tLord,pce('e4',2,.2,.7)*(1-pce('e4',3,0,.5)));}
  op(W.tHeiritsu,pce('e4',3,0,.5)*(1-pce('e4',4,0,.3)));
  {const s=pc('e4',4,.3,.8);W.hankoBig._x=520;W.hankoBig._y=712;W.hankoBig._s=1.6-.6*eOut(s);op(W.hankoBig,(s>0?1:0)*(1-pe('f1',0,.5)));}
  // ===== f2・f3：名・田堵→名主・下人・作人・年貢・公事・夫役
  const cA=W.cell(4,0).ctr,cB=W.cell(5,0).ctr;
  op(W.tMyo,pce('f2',0,.4,.9)*(1-pce('f2',1,0,.4)));W.tMyo._x=(cA[0]+cB[0])/2;W.tMyo._y=cA[1]-80;
  {const u=pce('f2',1,0,1.2);const p=L2([cA[0]-110,cA[1]+10],[cA[0]-34,cA[1]+6],u);const grow=pce('f2',2,0,.8);place(W.tato,p[0],p[1]-walkBob(u,t),1+.12*grow,1);op(W.tato,(u>0?1:0));
   W.tTato._x=p[0];W.tTato._y=p[1]-110;W.tMyoshu._x=p[0];W.tMyoshu._y=p[1]-118;op(W.tTato,pce('f2',1,.4,.9)*(1-pce('f2',3,0,.4)));op(W.tMyoshu,pce('f2',3,.1,.6));
   set(W.ring2,'cx',p[0].toFixed(1));set(W.ring2,'cy',(p[1]+2).toFixed(1));if(after('f2',0))op(W.ring2,pce('f2',2,0,.4)*(1-pce('f2',3,.6,1.0)));
   set(W.tato.querySelector('.arm'),'transform',`rotate(${(-28+30*Math.max(0,Math.sin(t*3.2))).toFixed(1)} 6 -42)`);}
  [[W.genin,W.tGenin,cB,[cB[0]+10,cB[1]+30],0],[W.sakunin,W.tSakunin,cA,[cA[0]+20,cA[1]+34],.3]].forEach(([G,tg,cc,p,dl])=>{const u=pce('f3',0,dl,dl+.5);place(G,p[0],p[1],1,G===W.genin?-1:1);op(G,u);
    set(G.querySelector('.arm'),'transform',`rotate(${(-28+30*Math.max(0,Math.sin(t*3.4+dl*5))).toFixed(1)} 6 -42)`);tg._x=p[0];tg._y=p[1]+26;op(tg,pce('f3',0,dl+.3,dl+.8));});
  W.gift.forEach((G,k)=>{const u=pce('f3',1,k*.25,1.3+k*.25);const p=bez([cA[0]-20+k*20,cA[1]-20],[490,1010],[500,910],u);tr(G,p[0],p[1],1);op(G,u>0&&u<1?1-clamp((u-.7)/.25):0);});
  W.kuji.forEach((G,k)=>{const u=pce('f3',2,k*.2,1.2+k*.2);const p=bez([cB[0]-30+k*16,cB[1]-20],[480,1020],[500,910],u);tr(G,p[0],p[1],1);op(G,u>0&&u<1?1-clamp((u-.7)/.25):0);});
  {const u=pce('f3',3,0,2.0);const p=along([[cA[0]-60,cA[1]+20],[495,1040],[500,940]],u);place(W.fueki,p[0],p[1]-walkBob(u,t),1,1);op(W.fueki,u>0&&u<1?1-clamp((u-.75)/.2):0);}
  op(W.tRyoshu,pce('f3',1,0,.5));W.tRyoshu._x=522;W.tRyoshu._y=880;
  op(W.tNengu,pce('f3',1,.3,.8));op(W.tKuji,pce('f3',2,.3,.8));op(W.tBuyaku,pce('f3',3,.3,.8));op(W.tKanmotsu,pce('f3',3,1.4,1.9));W.tKanmotsu._y=1210;
  // 判・札の大きさ（判は自分の倍率をもつ）
  [W.hankoBig,W.hankoOk].forEach(h=>{const kk=13*c[2]/(362*13)*(h._s||1);set(h,'transform',`translate(${h._x},${h._y}) scale(${kk.toFixed(3)})`);});
  [W.shinsaK,W.shinsaH].forEach(h=>{const kk=13*c[2]/(362*15);set(h,'transform',`translate(${h._x},${h._y}) scale(${kk.toFixed(3)})`);});
  [...W.badges,W.badgeS].forEach(b=>{const kk=10*c[2]/(362*12)*(b._s||1);set(b,'transform',`translate(${b._x},${b._y}) scale(${kk.toFixed(3)})`);});
  W.badgeS._s=pop(pc('d4',0,0,.3));
  // ===== doc
  const dIw=(t>=CU('d4',1)-.2&&t<B('d5')+.6),dSk=(t>=B('f1')-.2&&t<B('f2')+.6),dRc=(t>=B('r0')-.1&&t<B('a1')+.6);
  W.doc.style.display=(dIw||dSk||dRc)?'':'none';
  W.doc.style.opacity=(pce('d4',1,-.2,.3)*(1-pe('d5',0,.5))+pe('f1',-.2,.3)*(1-pe('f2',0,.5))+pe('r0',0,.5)*(1-pe('a1',0,.5))).toFixed(3);
  op(W.Iw,dIw?1:0);op(W.Sk,dSk?1:0);op(W.Rc,dRc?1:0);
  {const pn=(n,u)=>{const s2=pop(u),x=n._x,y=n._y;set(n,'transform',`translate(${x},${y}) scale(${Math.max(.01,s2).toFixed(3)}) translate(${-x},${-y})`);op(n,u>0?1:0);};
   W.rcN.forEach((n,k)=>pn(n,pc('r0',1,(2-k)*.35,(2-k)*.35+.35)));
   op(W.rcUp,pce('r0',1,.3,1.2));op(W.rcDn,pce('r0',2,0,.5));
   W.rcFlags.forEach((G,k)=>{const u=pc('r0',2,.6+k*.12,.9+k*.12);op(G,u>0?1:0);set(G,'transform',`translate(0,${((1-eOut(u))*8).toFixed(1)})`);});op(W.rcMore,pce('r0',2,1.3,1.7));
   pn(W.rcS,pc('r0',3,0,.3));pn(W.rcT,pc('r0',3,.6,.9));op(W.rcA1,pce('r0',3,.4,.9));pn(W.rcK,pc('r0',3,1.4,1.7));op(W.rcA2,pce('r0',3,1.2,1.8));}
  W.iwSq.forEach((G,k)=>{op(G,pce('d4',1,k*.02,.3+k*.02));const ok=k<21;const u=ok?pc('d4',2,.1+k*.06,.3+k*.06):pc('d4',3,.1+(k-21)*.12,.3+(k-21)*.12);
    op(G._ok,ok?u:0);op(G._ng,ok?0:u);set(G._r,'fill',u>0?(ok?'#cfe1b8':'#f2c6bd'):'#e4cf98');set(G,'transform',`translate(${G._cx},${G._cy}) scale(${(u>0&&u<1?pop(u):1).toFixed(3)}) translate(${-G._cx},${-G._cy})`);});
  op(W.iwOk,pce('d4',2,1.4,1.8));op(W.iwNg,pce('d4',3,1.6,2.0));op(W.iwNote,pce('d4',3,1.8,2.3));
  const popN=(n,u)=>{const s2=pop(u),x=n._x,y=n._y;set(n,'transform',`translate(${x},${y}) scale(${Math.max(.01,s2).toFixed(3)}) translate(${-x},${-y})`);op(n,u>0?1:0);};
  op(W.hS,pce('f1',0,0,.3));op(W.hK,pce('f1',2,0,.3));
  W.colS.forEach((n,i)=>popN(n,i<4?pc('f1',0,.3+i*.42,.7+i*.42):pc('f1',1,.2,.6)));
  W.lnS.forEach((l,i)=>op(l,i<3?pce('f1',0,.6+i*.42,.9+i*.42):pce('f1',1,0,.3)));
  W.colK.forEach((n,i)=>popN(n,i<4?pc('f1',2,.2+i*.45,.6+i*.45):pc('f1',3,.1,.5)));
  W.lnK.forEach((l,i)=>op(l,i<3?pce('f1',2,.5+i*.45,.8+i*.45):pce('f1',3,0,.3)));
  op(W.divider,pce('f1',3,.8,1.2));op(W.lbTop,pce('f1',3,.9,1.3));op(W.lbLoc,pce('f1',3,1.1,1.5));
  popN(W.nMyo,pc('f1',3,.3,.7));popN(W.nGe,pc('f1',3,.8,1.2));op(W.lnB,pce('f1',3,.3,.7));op(W.skNote,pce('f1',3,1.1,1.5));
  // ===== 年表の帯
  {const L=[[0,'1069年','延久の荘園整理令'],[B('r0'),'10〜11世紀','前の授業のふり返り'],[B('a1'),'11世紀','荘園が広がる'],[CU('b1',0),'902年','延喜の荘園整理令（醍醐天皇）'],[CU('b1',1),'1045年','寛徳の荘園整理令'],[B('b2'),'10〜11世紀','整理の審査は国司まかせ'],
     [CU('c1',2),'1068年','後三条天皇の即位'],[CU('c2',1),'1069年','延久の荘園整理令'],[B('d1'),'1069年','記録荘園券契所'],[B('d5'),'11世紀後半','宣旨枡'],[B('d6'),'1069年','審査は都の記録所で'],[B('e1'),'11世紀後半〜','荘園公領制'],[B('f2'),'11世紀後半〜','名主と負担']];
   let y='',l='';for(const [a,b2,c2] of L)if(t>=a-.01){y=b2;l=c2;}if(W.bandY.textContent!==y)W.bandY.textContent=y;if(W.bandL.textContent!==l)W.bandL.textContent=l;}
  // ===== 吹き出し
  for(const [who,inId,outId] of [['kokushi','kIn','kOut'],['gosan','gIn','gOut'],['goshi','hIn','hOut']]){
    const bb=W.bub[who];const hp=scr(c,...HEADS[who]);
    const out=pe(outId,0,.3);const top=[118,bb.bottom];
    bb.dots.forEach((d,i)=>{const u=pr(inId,.5+i*.17,.75+i*.17);const p=L2([hp[0]-18,hp[1]-22],top,(i+1)/4);
      op(d,(u>0?1:0)*(1-out));set(d,'transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${pop(u).toFixed(3)})`);});
    const ub=pr(inId,1.0,1.25);const sB=pop(ub)*(1-eIn(out)*.6),cyb=bb.bottom-bb.h/2;
    op(bb.G,(ub>0?1:0)*(1-out));set(bb.G,'transform',`translate(150,${cyb}) scale(${sB.toFixed(3)}) translate(-150,${-cyb})`);
  }
  if(!W.SUBJ){
    W.SUBJ=[[W.gosan,'後三条天皇'],[W.yori,'頼通'],[W.masa,'大江匡房'],[W.kokushi,'国司'],[W.kokushiTo,'都の国司'],[W.envoy,'国司の使い'],[W.envoyBack,'国司の使い(戻り)'],[W.guard,'荘園の武士'],
      [W.mokudai,'目代'],[W.tato,'田堵・名主'],[W.genin,'下人'],[W.sakunin,'作人'],[W.fueki,'夫役の人'],[W.decree902,'902の文書'],[W.decree1045,'1045の文書'],[W.decree1069,'1069の文書'],[W.cancel,'取り消しの文書'],
      [W.report,'国司の報告'],[W.kishinS,'寄進状'],[W.oldD[0],'以前の整理令0'],[W.oldD[1],'以前の整理令1']];
    W.yoriki.forEach((G,k)=>W.SUBJ.push([G,'記録所の役人'+k]));W.bushi.forEach((G,k)=>W.SUBJ.push([G,G._n]));W.zaicho.forEach((G,k)=>W.SUBJ.push([G,'在庁官人'+k]));
    W.kenkei.forEach((G,k)=>W.SUBJ.push([G,'券契'+k]));W.appoint.forEach((G,k)=>W.SUBJ.push([G,'任命書'+k]));W.taxB.forEach((G,k)=>W.SUBJ.push([G,'税の俵'+k]));
    W.gift.forEach((G,k)=>W.SUBJ.push([G,'年貢'+k]));W.kuji.forEach((G,k)=>W.SUBJ.push([G,'公事'+k]));W.masu.forEach((G,k)=>W.SUBJ.push([G,'枡'+k]));
    Object.entries(W.flags).forEach(([k2,f])=>W.SUBJ.push([f,'旗'+k2]));W.bales.forEach((b,k)=>W.SUBJ.push([b,'国衙の俵'+k]));
    W.TXT=[];[...W.O.children].forEach(e=>{if(e.classList.contains('tag')||e.classList.contains('tanzaku'))W.TXT.push([e,(e.querySelector('text')||{}).textContent]);});
    W.TXT.push([W.qmark,'？'],[W.shinsaK,'審査の印(国司)'],[W.shinsaH,'審査の印(記録所)'],[W.hankoBig,'荘園公領制の判'],[W.hankoOk,'効いたの判']);
    W.badges.forEach((b,k)=>W.TXT.push([b,'ます目の札'+k]));W.TXT.push([W.badgeS,'ます目の札(摂関家)']);
    Object.entries(W.bub).forEach(([k2,v])=>W.TXT.push([v.G,'吹き出し:'+k2]));W.TXT.push([W.band,'年表の帯'],[W.legend,'色の見本']);}
}

// ===== 確かめ
const QS=[
 {t:'延久の荘園整理令が、それまでの整理令とちがって効いたのはなぜ？',a:0,
  opts:[['審査を国司にゆだねず、都の記録荘園券契所が、券契と国司の報告をつきあわせて審査したから',''],
        ['審査を地方の国司にゆだね、国司が荘園の書類をきびしく調べたから','国司にゆだねたのは、それまでの整理令。国司は摂関家に取り入っていて、摂関家の荘園を止められず不徹底に終わった（定番の誤文）。'],
        ['1045年の寛徳の荘園整理令で、すでに記録荘園券契所が置かれていたから','記録荘園券契所（記録所）は、1069年の延久の荘園整理令で後三条天皇が置いた。寛徳の荘園整理令は国司まかせだった。'],
        ['摂関家の荘園だけは対象から外し、反発をおさえたから','逆。摂関家の荘園も例外ではなかった。だから「かなりの成果」をあげた。']],
  fb:'教科書 p.76〜77：天皇は整理の審査を地方の国司にゆだねず、中央に記録所（記録荘園券契所）を設け、荘園の所有者から提出された証拠書類（券契）と国司の報告とをあわせて審査した。'},
 {t:'延久の荘園整理令についての説明として、正しいものは？',a:0,
  opts:[['1069年に後三条天皇が出し、摂関家の荘園も例外としなかった',''],
        ['1045年に後三条天皇が出し、摂関家の荘園も例外としなかった','1045年は寛徳の荘園整理令。延久の荘園整理令は1069年。'],
        ['1069年に醍醐天皇が出し、摂関家の荘園も例外としなかった','醍醐天皇が出したのは902年の延喜の荘園整理令（最初の整理令）。'],
        ['1069年に後三条天皇が出したが、摂関家の荘園は停止しなかった','摂関家の荘園も例外ではなかった。石清水八幡宮でも34か所のうち13か所が停止された。']],
  fb:'1069年・後三条天皇・記録荘園券契所・券契と国司の報告をつきあわせる・新しく立てられた荘園や書類不備の荘園を停止・摂関家領も例外でない。あわせて宣旨枡（太閤検地まで基準）。'},
 {t:'荘園公領制のもとで、国司は公領をどうしたか。正しいものは？',a:0,
  opts:[['公領を郡・郷・保に分け直し、郡司・郷司・保司に徴税を請け負わせた',''],
        ['公領を郡・郷・保に分け直し、預所・下司に徴税を請け負わせた','預所・下司は荘園の荘官。公領で請け負ったのは郡司・郷司・保司。'],
        ['公領を国・郡・里に分け直し、里長に徴税を請け負わせた','国・郡・里（郷）は律令の上下の区分。荘園公領制では、荘園と公領（郡・郷・保）が並び立つ。'],
        ['公領を荘園領主に分け与え、本家・領家に徴税を請け負わせた','公領は国司の支配する土地（国衙領）。本家・領家は荘園の側。']],
  fb:'教科書 p.77：国司は公領を郡・郷・保などの新たな単位に再編成し、支配下にある豪族や開発領主を郡司・郷司・保司に任命して徴税を請け負わせた。'},
 {t:'名主がおさめた年貢・公事・夫役の組み合わせとして、正しいものは？',a:0,
  opts:[['年貢＝米・絹布など／公事＝糸・炭・野菜などの手工業製品や特産物／夫役＝労役',''],
        ['年貢＝糸・炭・野菜などの手工業製品や特産物／公事＝米・絹布など／夫役＝労役','年貢と公事が入れかわっている。'],
        ['年貢＝米・絹布など／公事＝労役／夫役＝糸・炭・野菜などの手工業製品や特産物','公事と夫役が入れかわっている。夫役は労役を奉仕すること。'],
        ['年貢・公事・夫役は、律令の租・調・庸の名前を変えただけのもの','教科書は、国司が名を請け負った田堵に課した官物・臨時雑役の系統を引くもの、としている。']],
  fb:'教科書 p.77 の注：名主はおもに米・絹布などでおさめる年貢のほか、糸・炭・野菜など手工業製品や特産物を納入する公事、労役を奉仕する夫役などを負担した。'},
];
const VIDEO={ref:'中世① 延久の荘園整理令 ・ 動く図（試作）',title:'なぜ延久の荘園整理令は、効いたのか',
 note:'建物・人数・ます目の数と色分けはおおよそ（絵巻の描き方を借りた想像図。ます目は一つの国の土地を表す）。年・人物・数字・しくみ図は教科書 p.71・76〜77 による（『愚管抄』の史料も p.76）。「1045年より後に立った荘園」という基準は、教科書本文の「新しく立てられた荘園」の一般的な説明。声：VOICEVOX:冥鳴ひまり（語り）／VOICEVOX:剣崎雌雄（国司）／VOICEVOX:雀松朱司（後三条天皇）／VOICEVOX:玄野武宏（郷司）。人物のセリフは、教科書の流れから考えた想像のことば。'};
