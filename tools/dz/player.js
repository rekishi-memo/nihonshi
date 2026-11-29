// ===== 再生：声（VOICEVOX で作った1本の音声）の再生位置に合わせて絵を動かす。声が出せないときは時計で進める（止まらない）
build();
const $=id=>document.getElementById(id);
$('vref').textContent=VIDEO.ref;$('vtitle').textContent=VIDEO.title;$('vnote2').textContent=VIDEO.note;$('vnq').textContent='見ただけで終わらせない。'+QS.length+'問。';
let PT=0,playing=false,voice=true,last=0,ended=false,audFail=false,stall=0,lastAT=-1;
// 速さは固定（音声は1.45倍の速さで作ってある。2026-11-23 ユーザーの指示）
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const beatAt=t=>{for(let i=BEATS.length-1;i>=0;i--)if(t>=BS[i]-1e-6)return i;return 0;};
// 音声（base64 → blob）
const aud=new Audio();
try{const bin=atob(NARR),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);aud.src=URL.createObjectURL(new Blob([u8],{type:'audio/mp4'}));aud.preload='auto';}catch(e){audFail=true;}
aud.addEventListener('ended',()=>{if(playing){PT=TOTAL;}});
aud.addEventListener('error',()=>{audFail=true;note('この画面では音声を再生できませんでした。絵だけ進みます（「台本」で文字を読めます）。');});
function note(t){const n=$('vnote');n.textContent=t;n.style.display=t?'block':'none';}
function audOn(){return voice&&!audFail;}
function startAud(){if(!audOn())return;try{aud.currentTime=PT;const p=aud.play();if(p&&p.catch)p.catch(()=>{audFail=true;note('音声の再生が止められました。もう一度「再生」を押すか、絵だけで進みます。');});}catch(e){audFail=true;}stall=0;lastAT=-1;}
// 章のチップ
const chips=$('chips');CHAPTERS.forEach((c,k)=>{const b=document.createElement('button');b.className='chip';b.textContent=(k+1)+' '+c;b.onclick=()=>{seek(BS[BEATS.findIndex(x=>x.ch===k)]);if(!playing)play();};chips.appendChild(b);});
CHAPTERS.forEach((c,k)=>{if(!k)return;const d=document.createElement('div');d.className='tick';d.style.left=(BS[BEATS.findIndex(x=>x.ch===k)]/TOTAL*100)+'%';$('bar').appendChild(d);});
function ui(){
  $('fill').style.width=(PT/TOTAL*100)+'%';$('knob').style.left=(PT/TOTAL*100)+'%';
  $('time').textContent=fmt(PT)+' / '+fmt(TOTAL);
  const b=beatAt(PT);[...chips.children].forEach((c,k)=>c.classList.toggle('on',BEATS[b].ch===k));
  {let i=b;while(i>0&&!BEATS[i].txt)i--;$('script').textContent=BEATS[i].txt||'';}
  $('play').textContent=playing?'❚❚ 一時停止':(ended?'↺ もう一度':'▶ 再生');
  $('big').classList.toggle('hide',playing);$('bigBtn').textContent=ended?'↺':'▶';
}
function seek(t){PT=Math.max(0,Math.min(TOTAL,t));ended=false;if(audOn()){try{aud.currentTime=PT;}catch(e){}}render(PT);ui();}
function play(){if(ended||PT>=TOTAL){PT=0;ended=false;}playing=true;last=performance.now();if(audFail&&voice){audFail=false;note('');}startAud();ui();}
function pause(){playing=false;try{aud.pause();}catch(e){}ui();}
$('play').onclick=()=>playing?pause():play();
$('bigBtn').onclick=e=>{e.stopPropagation();play();};
$('stage').onclick=()=>{if(playing)pause();};
$('voice').onclick=()=>{voice=!voice;$('voice').classList.toggle('on',voice);$('voice').textContent=voice?'声：あり':'声：なし';if(!voice){try{aud.pause();}catch(e){}}else if(playing)startAud();};
$('scr').onclick=()=>{$('script').classList.toggle('show');$('scr').classList.toggle('on');};
(()=>{const bar=$('bar');let drag=false;const at=e=>{const r=bar.getBoundingClientRect();return clamp((e.clientX-r.left)/r.width)*TOTAL;};
 bar.addEventListener('pointerdown',e=>{drag=true;try{bar.setPointerCapture(e.pointerId);}catch(_){}seek(at(e));});
 bar.addEventListener('pointermove',e=>{if(drag)seek(at(e));});
 bar.addEventListener('pointerup',()=>{drag=false;});})();
function loop(now){
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(playing){
    if(audOn()&&!aud.paused){
      const at=aud.currentTime;
      if(at===lastAT){stall+=dt;if(stall>1.5){audFail=true;try{aud.pause();}catch(e){}note('音声が進まないので、絵だけで進めます（「台本」で文字を読めます）。');}}
      else{stall=0;lastAT=at;}
      PT=Math.max(PT,at);
    }else PT+=dt;
    if(PT>=TOTAL){PT=TOTAL;playing=false;ended=true;try{aud.pause();}catch(e){}showQuiz();}
    render(PT);ui();
  }
  requestAnimationFrame(loop);
}
render(0);ui();requestAnimationFrame(t=>{last=t;loop(t);});
window.__render=t=>{render(t);};
window.__state=()=>({PT,playing,audFail,paused:aud.paused,at:aud.currentTime});

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
let qBuilt=false;
function showQuiz(){$('quiz').classList.add('show');if(qBuilt)return;qBuilt=true;const box=$('qs');
  QS.forEach((q,qi)=>{const d=document.createElement('div');d.className='q';d.innerHTML=`<div class="qt">${qi+1}. ${q.t}</div>`;box.appendChild(d);
    const why=document.createElement('div');why.className='fb why';
    const fb=document.createElement('div');fb.className='fb';fb.textContent=q.fb;
    if(q.type==='ladder'){
      const lad=document.createElement('div');lad.className='ladder';const slots=[];
      ['上','中','下'].forEach((lv,k)=>{const l=document.createElement('div');l.className='lv';l.textContent=lv;const s=document.createElement('div');s.className='slot'+(k?'':' cur');s.textContent='？';lad.append(l,s);slots.push(s);});
      d.appendChild(lad);const o=document.createElement('div');o.className='opts';d.appendChild(o);let k=0;
      shuffle(q.opts).forEach(([x,w])=>{const b=document.createElement('button');b.className='opt';b.textContent=x;b.onclick=()=>{if(k>=3||b.disabled)return;
        if(x===q.ans[k]){slots[k].textContent=x;slots[k].className='slot ok';b.disabled=true;b.style.opacity=.35;why.classList.remove('show');k++;if(k<3)slots[k].classList.add('cur');else fb.classList.add('show');}
        else{b.classList.add('ng');setTimeout(()=>b.classList.remove('ng'),600);why.textContent='✕ '+x+'：'+w;why.classList.add('show');}};o.appendChild(b);});
    }else{
      const o=document.createElement('div');o.className='opts';d.appendChild(o);
      const items=shuffle(q.opts.map((x,k)=>({x,k})));
      items.forEach(({x:[txt,w],k})=>{const b=document.createElement('button');b.className='opt';b.textContent=txt;b._k=k;b.onclick=()=>{if(d._done)return;d._done=true;
        b.classList.add(k===q.a?'ok':'ng');if(k!==q.a){[...o.children].find(c=>c._k===q.a).classList.add('ok');why.textContent='✕ 選んだ答え：'+w;why.classList.add('show');}fb.classList.add('show');};o.appendChild(b);});
    }
    d.appendChild(why);d.appendChild(fb);});
  setTimeout(()=>$('quiz').scrollIntoView({behavior:'smooth',block:'start'}),300);
}
