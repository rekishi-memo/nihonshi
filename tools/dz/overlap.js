// 文字（札・短冊・系図・吹き出し・見本・パネル）が、人物や動く物にかぶっていないか／文字どうしが重なっていないか／画面からはみ出していないかを、
// 0.25秒ごとに全部調べる。使い方: node overlap.js <html> [刻み秒]
// 動画の側で W.SUBJ（人・動く物）と W.TXT（文字）を [要素, 名前] の配列で用意する。なければ寄進地系荘園の動画として調べる。
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
  await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
  const step=+(process.argv[3]||0.25);
  const res=await p.evaluate((step)=>{
    const vis=e=>{let o=1;for(let n=e;n&&n.nodeType===1;n=n.parentNode){const a=n.getAttribute&&n.getAttribute('opacity');if(a!=null)o*=+a;const cs=getComputedStyle(n);if(cs.display==='none')return 0;o*=+cs.opacity;}return o;};
    render(0);render(1);
    let subj=[],txt=[];
    if(W.SUBJ){subj=W.SUBJ.slice();txt=W.TXT.slice();}
    else{
      const add=(e,n)=>{if(e)subj.push([e,n]);},addT=(e,n)=>{if(e)txt.push([e,n]);};
      add(W.jumyo,'寿妙');add(W.takakata,'中原高方');add(W.zuryo,'受領');add(W.sanemasa,'藤原実政');add(W.gansai,'願西');
      W.farmers.forEach((f,i)=>add(f.f,'農民'+(i+1)));W.envoys.forEach((e,i)=>{add(e.a,'使い'+(i+1));add(e.b,'使い'+(i+1)+'(俵)');});
      W.flyBales.forEach((x,i)=>add(x,'飛ぶ俵'+(i+1)));add(W.scroll1,'寄進状1');add(W.scroll2,'寄進状2');add(W.kanpu,'官符');add(W.ghost,'名義の影');add(W.pile,'収穫の俵');
      [...W.O.children].forEach((e,i)=>{if(e.classList.contains('tag')||e.classList.contains('tanzaku')||e.classList.contains('keizu'))addT(e,(e.querySelector('text')||{}).textContent||('文字'+i));});
      Object.entries(W.bub).forEach(([k,v])=>addT(v.G,'吹き出し:'+k));addT(W.legend,'田の色の見本');addT(W.ring,'季節の輪');
    }
    const stage=document.getElementById('stage').getBoundingClientRect();
    const clip=r=>({l:Math.max(r.left,stage.left),t:Math.max(r.top,stage.top),r:Math.min(r.right,stage.right),b:Math.min(r.bottom,stage.bottom)});
    const area=r=>Math.max(0,r.r-r.l)*Math.max(0,r.b-r.t);
    const inter=(a,c)=>({l:Math.max(a.l,c.l),t:Math.max(a.t,c.t),r:Math.min(a.r,c.r),b:Math.min(a.b,c.b)});
    const hits={},outs={};const push=(o,k,v)=>(o[k]=o[k]||[]).push(v);
    for(let t=0;t<=TOTAL;t+=step){render(t);
      const S=subj.map(([e,n])=>[clip(e.getBoundingClientRect()),n,vis(e)]).filter(x=>x[2]>.3&&area(x[0])>4);
      const T=txt.map(([e,n])=>[clip(e.getBoundingClientRect()),n,vis(e),e]).filter(x=>x[2]>.3&&area(x[0])>4);
      T.forEach(([cr,n,v,e])=>{const r=e.getBoundingClientRect();const o=Math.max(stage.left-r.left,r.right-stage.right,stage.top-r.top,r.bottom-stage.bottom);if(o>4)push(outs,n,+t.toFixed(2));});
      for(let a=0;a<T.length;a++)for(let c=a+1;c<T.length;c++){if(T[a][3].contains(T[c][3])||T[c][3].contains(T[a][3]))continue;
        const f=area(inter(T[a][0],T[c][0]))/Math.min(area(T[a][0]),area(T[c][0]));if(f>.08)push(hits,'文字どうし '+T[a][1]+' × '+T[c][1],[+t.toFixed(2),+f.toFixed(2)]);}
      for(const [tr,tn] of T)for(const [sr,sn] of S){const f=area(inter(tr,sr))/area(sr);if(f>.12)push(hits,tn+' × '+sn,[+t.toFixed(2),+f.toFixed(2)]);}
    }
    return Object.entries(outs).map(([k,v])=>`はみ出し ${k}: ${v.length}回 ${v[0]}〜${v[v.length-1]}秒`)
      .concat(Object.entries(hits).map(([k,v])=>`${k}: ${v.length}回 ${v[0][0]}〜${v[v.length-1][0]}秒 最大${Math.max(...v.map(x=>x[1]))}`));
  },step);
  console.log(res.length?res.join('\n'):'かぶりなし');
  await b.close();
})();
