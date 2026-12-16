// ===== 動く図（dz）：授業の中のカードと、「動画」タブの一覧。中身は iframe（srcdoc）で動かす（tools/dz/patch_dz.py が入れる）
(function(){ "use strict";
const V=(window.DZ&&window.DZ.videos)||[];
const docCache={};
function doc(v){ if(!docCache[v.id]) docCache[v.id]=pako.inflate(Uint8Array.from(atob(v.z),c=>c.charCodeAt(0)),{to:"string"}); return docCache[v.id]; }
const fmt=s=>Math.floor(s/60)+"分"+(s%60?String(s%60).padStart(2,"0")+"秒":"");
let frames=[];
// 横向き（iPad・パソコン・スマホの横）：動く図の枠を画面の高さにそろえ、開いたら全部が見える位置へ動かす。
// 枠の中は、動画を左に高さいっぱいで、題・操作・台本・確かめを右の列に並べる（tools/dz/patch_dz.py の html.land）（2026-12-16）
const land=()=>matchMedia("(orientation:landscape)").matches;
function zoomOf(el){ let z=1; for(let e=el;e&&e!==document.documentElement;e=e.parentElement){ const v=parseFloat(getComputedStyle(e).zoom); if(v&&v!==1) z*=v; } return z; }
// 枠の高さを決めたら、枠の縦横の比を中へ知らせる（中で px に直して並べる。0＝縦向きのふつうの並び）
function tell(f,r){ try{ f.contentWindow.postMessage({dzFit:r},"*"); }catch(e){} }
function fit(f){ if(!land()){ tell(f,0); return false; }
  f.style.height=Math.max(280,Math.round(window.innerHeight/zoomOf(f)-12))+"px";
  if(f.clientWidth) tell(f,f.clientHeight/f.clientWidth); return true; }
window.addEventListener("resize",()=>{ frames.forEach(f=>{ if(document.body.contains(f)) fit(f); }); });
function stopAll(except){ frames.forEach(f=>{ if(f!==except){ try{ f.contentWindow.postMessage({dzStop:1},"*"); }catch(e){} } }); }
function open(box,v){
  box.innerHTML="";
  const close=document.createElement("button"); close.className="dz-close"; close.textContent="× 閉じる";
  const f=document.createElement("iframe"); f.className="dz-frame"; f.title=v.title; f.setAttribute("allow","autoplay");
  f.addEventListener("load",()=>fit(f));
  f.srcdoc=doc(v); box.appendChild(close); box.appendChild(f); frames.push(f);
  if(fit(f)) setTimeout(()=>f.scrollIntoView({block:"center",behavior:"smooth"}),80);
  close.addEventListener("click",()=>{ frames=frames.filter(x=>x!==f); box.innerHTML=""; box.appendChild(card(v,box)); });
}
function card(v,box){
  const b=document.createElement("button"); b.className="dz-card";
  b.innerHTML=`<span class="dz-play">▶</span><span class="dz-txt"><small>動く図 ・ ${fmt(v.dur)} ・ 最後に確認問題</small><b>${v.title}</b></span>`;
  b.addEventListener("click",()=>open(box,v)); return b;
}
window.addEventListener("message",e=>{ const d=e.data; if(!d||!d.dz) return;
  const f=frames.find(x=>x.contentWindow===e.source); if(!f) return;
  if(d.h&&!fit(f)) f.style.height=(d.h+4)+"px";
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
