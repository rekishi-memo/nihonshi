# 動く図（dz）をアプリの土台に入れる（何度回してもよい。前に入れたものは目印で入れ直す）
#   cd tools && python3 dz/patch_dz.py ../app/source.html
# しくみ：
#   - 1本ずつ、試作ページと同じ html を tools/dz の材料から組み立てる。音声だけは埋めこまず audio/dz/<id>.m4a を読む
#     （1ファイル構成の例外は音声だけ。授業の音声（2026-11-14 ユーザー了承）と同じ形）
#   - その html を zlib＋base64 で window.DZ に入れる（アプリの pako で開く）。iframe（srcdoc）の中で動かすので、
#     動く図どうし・アプリとの名前のぶつかりはない
#   - 授業：決めた語のある段落のすぐ下にカード。押すとその場で再生
#   - 「動画」タブ：そのセットの動く図の一覧（古い動画（an3）があれば、その下に残す）
#   - 動く図を再生したら、授業の読み上げを止める（iframe から知らせる）
# 材料の作り方・決まりは tools/dz/RULES.md。動く図を直したら、このスクリプトを回し直して pack_out する
import os,sys,re,json,zlib,base64
D=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(D))
# id, セット, 授業番号, カードを置く段落の語
VIDEOS=[
 ('kentoshi','kodai3','01','南路'),
 ('emishi','kodai4','02','胆沢城'),
 ('ritsu','kodai4','03','偽籍'),
 ('kishin','kodai5','06','寄進地系荘園'),
 ('sekkan','kodai5','07','外戚'),
 ('enkyu','chusei','01','記録荘園券契所'),
]
MAPS={'kentoshi':'map_ea.json','emishi':'map_tohoku.json'}
def rd(p): return open(os.path.join(D,p),encoding='utf-8').read()
def build_doc(name):
    h=rd('player.html'); sc=rd(f'scene_{name}.js')
    v=sc[sc.index('const VIDEO='):]
    title=re.search(r"title:'([^']*)'",v).group(1)
    h=h.replace('/*TITLE*/',title)
    h=re.sub(r'<a href="index\.html"[^>]*>← 動く図の一覧</a>','',h)   # 試作ページへの戻り口は、アプリでは使わない
    # アプリの中（授業の幅）は狭いので、余白と操作ボタンを詰める。「（試作）」の文字も外す
    h=h.replace('</style>','.wrap{padding:6px 2px 24px}.btn{white-space:nowrap;padding:7px 11px;font-size:12.5px}.ctl{gap:6px}.time{font-size:11px;white-space:nowrap}\n/* 横向き：動画を左に高さいっぱい、題・操作・台本・確かめは右の列で（右の列だけ動かして読む）。大きさは枠の中の JS が px で決める（vh・メディアクエリ・fixed は使わない）（2026-12-16） */\nhtml.land,html.land body{overflow:hidden}html.land .wrap{max-width:none;margin:0;padding:8px;display:flex;gap:18px;align-items:flex-start;box-sizing:border-box}html.land .stage{flex:none;aspect-ratio:auto}html.land .dzside{flex:1;min-width:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-right:4px;box-sizing:border-box}html.land .head h1{font-size:22px;margin-bottom:14px}html.land .bar{margin-top:4px}html.land .script{font-size:16px}html.land .qt{font-size:16px}html.land .opt{font-size:15px}html.land .slot{font-size:15px}\n</style>',1)
    sc=sc.replace('・ 動く図（試作）','・ 動く図')
    mp=json.load(open(os.path.join(D,MAPS.get(name,'map.json')),encoding='utf-8'))
    aud=rd(f'aud_{name}.json')
    h=h.replace('/*MAPDATA*/','const MAPDATA='+json.dumps(mp,ensure_ascii=False,separators=(',',':'))+';const AUD='+aud+';const NARR="";const NARR_URL="audio/dz/'+name+'.m4a";')
    art=rd('art.js')+'\n'+(rd(f'art_{name}.js') if os.path.exists(os.path.join(D,f'art_{name}.js')) else '')
    pl=rd('player.js')
    a=pl.index("try{const bin=atob(NARR)"); b=pl.index("\n",a)
    pl=pl[:a]+"aud.src=NARR_URL;aud.preload='auto';"+pl[b:]
    # アプリへの知らせ（高さ・再生の開始）と、アプリからの「止めて」
    pl+=r'''
;(function(){const post=m=>{try{parent.postMessage(Object.assign({dz:1},m),'*');}catch(e){}};
 const sz=()=>post({h:document.documentElement.scrollHeight});try{new ResizeObserver(sz).observe(document.body);}catch(e){}window.addEventListener('load',sz);setTimeout(sz,300);setTimeout(sz,1500);
 aud.addEventListener('play',()=>post({play:1}));const _p=play;play=function(){post({play:1});return _p.apply(this,arguments);};
 // 横長の画面（アプリが横向きで、画面いっぱいの専用の画面に開いたとき）：動画を左に高さいっぱい、ほかは右の列に。
 // 大きさは、この枠そのものの innerWidth・innerHeight で決める（アプリの拡大 zoom には関係しない。2026-12-16 iPad の Safari ではみ出した）
 const W=document.querySelector('.wrap'),st=document.getElementById('stage'),orig=[...W.children];let side=null,key='';
 const fit=()=>{const w=innerWidth,h=innerHeight,land=w>h*1.15&&h>=240;
  if(!land){if(!side)return;orig.forEach(c=>W.appendChild(c));side.remove();side=null;key='';document.documentElement.classList.remove('land');W.style.height=st.style.width=st.style.height='';return;}
  if(side&&key===w+'x'+h)return;key=w+'x'+h;
  document.documentElement.classList.add('land');
  if(!side){side=document.createElement('div');side.className='dzside';orig.forEach(c=>{if(c!==st)side.appendChild(c);});W.appendChild(side);}
  let sh=h-16,sw=Math.round(sh*.75);const mx=Math.round((w-34)*.62);if(sw>mx){sw=mx;sh=Math.round(sw/.75);}
  W.style.height=h+'px';st.style.width=sw+'px';st.style.height=sh+'px';
  const z=Math.max(1,Math.min(1.45,h/600));side.style.zoom=z;side.style.height=Math.floor((h-16)/z)+'px';};   // 大きな画面では右の列の字も大きく
 window.addEventListener('resize',fit);window.addEventListener('load',fit);fit();setTimeout(fit,300);
 window.addEventListener('message',e=>{const d=e.data;if(d&&d.dzStop){try{if(playing)pause();}catch(_){}}});})();
'''
    for k,val in [('ART',art),('SCENE',sc),('PLAYER',pl)]: h=h.replace(f'/*{k}*/',val)
    dur=sum(x['d'] for x in json.loads(aud)['beats'].values())
    return title,dur,h
def main(f):
    s=open(f,encoding='utf-8').read(); vids=[]
    for name,pack,no,anchor in VIDEOS:
        assert os.path.exists(os.path.join(ROOT,'audio','dz',name+'.m4a')),name
        title,dur,doc=build_doc(name)
        z=base64.b64encode(zlib.compress(doc.encode('utf-8'),9)).decode()
        vids.append({'id':name,'pack':pack,'no':no,'anchor':anchor,'title':title,'dur':round(dur),'z':z})
    rt=rd('dz_rt.js'); css=rd('dz.css')
    s=re.sub(r'\n?/\*DZCSS-BEGIN\*/[\s\S]*?/\*DZCSS-END\*/\n?','\n',s)
    s=re.sub(r'<script>/\*DZ-BEGIN\*/[\s\S]*?/\*DZ-END\*/</script>\n?','',s)
    i=s.index('</style>'); s=s[:i].rstrip('\n')+'\n/*DZCSS-BEGIN*/\n'+css.strip()+'\n/*DZCSS-END*/\n'+s[i:]
    data='window.DZ='+json.dumps({'videos':vids},ensure_ascii=False,separators=(',',':'))+';'
    i=s.rindex('</body>'); s=s[:i]+'<script>/*DZ-BEGIN*/'+data+'\n'+rt+'\n/*DZ-END*/</script>\n'+s[i:]
    hook='if(window.an3Mount) an3Mount(document.getElementById("lBody"));'; call=' if(window.dzMount) dzMount(document.getElementById("lBody"));'
    if hook+call not in s: assert s.count(hook)==1; s=s.replace(hook,hook+call)
    sw='if(window.an3Sec) an3Sec(k);'
    if sw+' if(window.dzSec) dzSec(k);' not in s: assert s.count(sw)==1; s=s.replace(sw,sw+' if(window.dzSec) dzSec(k);')
    open(f,'w',encoding='utf-8').write(s)
    print('dz patched',len(vids),'videos',sum(len(v['z']) for v in vids)//1024,'KB')
if __name__=='__main__': main(sys.argv[1])
