// ===== 動く図（dz）：授業の中のカードと、「動画」タブの一覧。中身は iframe（srcdoc）で動かす（tools/dz/patch_dz.py が入れる）
(function(){ "use strict";
const V=(window.DZ&&window.DZ.videos)||[];
const docCache={};
function doc(v){ if(!docCache[v.id]) docCache[v.id]=pako.inflate(Uint8Array.from(atob(v.z),c=>c.charCodeAt(0)),{to:"string"}); return docCache[v.id]; }
const fmt=s=>Math.floor(s/60)+"分"+(s%60?String(s%60).padStart(2,"0")+"秒":"");
let frames=[];
// 横向き（iPad・パソコン・スマホの横）：授業の中のまま、枠を画面の高さに収まる大きさにする（中は動画が左、題・操作・台本・確かめが右）。
// 動く図の箱（.dz-box）は、アプリの拡大（.wrap の zoom）を CSS で打ち消して等倍にしてある（tools/dz/dz.css。Safari は拡大の中の iframe を二重に拡大して切れる）。
// だから枠の高さは画面の高さそのままで決める。枠の中は、自分の innerWidth・innerHeight で並べる（tools/dz/patch_dz.py）。
const land=()=>matchMedia("(orientation:landscape)").matches;
function fit(f){ const box=f._box;
  if(!land()){ if(box){ box.style.width=box.style.marginLeft=""; } return false; }
  f.style.height=Math.max(260,Math.round(window.innerHeight-64))+"px";
  // 幅は画面から直接決めて、授業の列からはみ出して画面の真ん中に置く（Safari は拡大の中の vw を二重に割り、列が狭くなるため）
  if(box){ const W=Math.round(Math.min(window.innerWidth-32,(window.innerHeight-64)*2.1));
    box.style.width=W+"px"; const cur=parseFloat(box.style.marginLeft)||0, r=box.getBoundingClientRect();
    box.style.marginLeft=Math.round(cur+(window.innerWidth-W)/2-r.left)+"px"; }
  return true; }
window.addEventListener("resize",()=>frames.forEach(f=>{ if(document.body.contains(f)&&!fit(f)) f.style.height=f._h?f._h+"px":""; }));
function stopAll(except){ frames.forEach(f=>{ if(f!==except){ try{ f.contentWindow.postMessage({dzStop:1},"*"); }catch(e){} } }); }
function open(box,v){
  box.innerHTML=""; box.classList.add("dz-open");
  const close=document.createElement("button"); close.className="dz-close"; close.textContent="× 閉じる";
  const f=document.createElement("iframe"); f.className="dz-frame"; f.title=v.title; f.setAttribute("allow","autoplay");
  f._v=v; f._box=box;
  f.srcdoc=doc(v); box.appendChild(close); box.appendChild(f); frames.push(f);
  if(fit(f)) setTimeout(()=>box.scrollIntoView({block:"center",behavior:"smooth"}),80);
  close.addEventListener("click",()=>{ frames=frames.filter(x=>x!==f); box.classList.remove("dz-open"); box.style.width=box.style.marginLeft=""; box.innerHTML=""; box.appendChild(card(v,box)); });
}
function card(v,box){
  const b=document.createElement("button"); b.className="dz-card";
  b.innerHTML=`<span class="dz-play">▶</span><span class="dz-txt"><small>動く図 ・ ${fmt(v.dur)} ・ 最後に確認問題</small><b>${v.title}</b></span>`;
  b.addEventListener("click",()=>open(box,v)); return b;
}
window.addEventListener("message",e=>{ const d=e.data; if(!d||!d.dz) return;
  const f=frames.find(x=>x.contentWindow===e.source); if(!f) return;
  if(d.h){ f._h=d.h+4; if(!fit(f)) f.style.height=f._h+"px"; }
  if(d.play){ if(typeof ttsStop==="function") ttsStop(); stopAll(f); } });
// 授業：決めた語のある段落のすぐ下に置く（段落 <p> ではないので、読み上げには入らない）
window.dzMount=function(body){ frames=frames.filter(f=>document.body.contains(f));
  if(typeof activeSec!=="undefined"&&activeSec==="video") window.dzSec("video");
  if(!body||typeof activeId==="undefined"||typeof cur!=="function") return; const p=cur(); if(!p) return;
  const l=p.lessons[lIdx]; if(!l) return;
  V.filter(v=>v.pack===activeId&&String(v.no)===String(l.no)).forEach(v=>{
    const ps=[...body.children].filter(el=>el.tagName==="P");
    const at=ps.find(el=>el.textContent.includes(v.anchor))||ps[0]; if(!at) return;
    const box=document.createElement("div"); box.className="dz-box"; box.appendChild(card(v,box)); at.after(box); }); };
// 「動画」タブ：そのセットの動く図を上に並べる
window.dzSec=function(k){ const sec=document.getElementById("sec-video"); if(!sec) return;
  let wrap=document.getElementById("dzList");
  if(k!=="video"){ if(wrap){ wrap.remove(); frames=frames.filter(f=>document.body.contains(f)); } return; }
  if(wrap) wrap.remove();
  const mine=V.filter(v=>v.pack===activeId);
  wrap=document.createElement("div"); wrap.id="dzList";
  if(mine.length){ wrap.innerHTML=`<div class="dz-head"><b>このまとまりの動く図</b><small>1本で1つの問いに答える。最後に確認問題</small></div>`;
    mine.forEach(v=>{ const r=document.createElement("div"); r.className="dz-ref"; r.textContent="授業 "+v.no;
      const box=document.createElement("div"); box.className="dz-box"; box.appendChild(card(v,box)); wrap.appendChild(r); wrap.appendChild(box); }); }
  else { wrap.innerHTML=`<div class="dz-head"><b>動く図</b><small>このまとまりの動く図は、まだありません。いま見られる動く図：</small></div><div class="dz-gos">${V.map(v=>`<button class="dz-go" data-p="${v.pack}">${v.title}</button>`).join("")}</div>`;
    wrap.querySelectorAll(".dz-go").forEach(b=>b.addEventListener("click",async()=>{ if(typeof goPack==="function") await goPack(b.dataset.p,0); if(typeof switchSec==="function") switchSec("video"); })); }
  sec.insertBefore(wrap,sec.firstChild);
  const none=sec.querySelector(".an3-none"); if(none) none.style.display=mine.length?"none":""; };
document.addEventListener("visibilitychange",()=>{ if(document.hidden) stopAll(null); });
})();
