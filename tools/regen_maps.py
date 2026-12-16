# 地図・配置図を、決めた id だけ作り直して source に入れ直す（2026-12-16）
#   python3 regen_maps.py ../app/source.html id1 id2 ...
# add_maps.py は全部の地図を「授業番号＋段落」で入れ直すので、授業をまとめ直したセット（番号が変わった）では使えない。
# こちらは、いま source にある <!--jm:ID--> の中身だけを maps_def.py／miyako.py から作り直す（置き場所は変えない）。
# 図の題の中の語の色（kw）は、前の題にあったものをそのまま付けなおす。
import re,sys,json
from jmap import jmap
from maps_def import MAPS, PLANS
import miyako
f=sys.argv[1]; ids=sys.argv[2:]
s=open(f,encoding='utf-8').read()
D={m['id']:m for m in MAPS+PLANS}
for id in ids:
    mp=D[id]
    new=getattr(miyako,mp['fn'])() if 'fn' in mp else jmap(**mp['map'])
    pat=re.compile(r'(<!--jm:%s-->)([\s\S]*?)(<!--/jm-->)'%re.escape(id))
    m=pat.search(s); assert m and len(pat.findall(s))==1, id
    old=m.group(2)
    oc=re.search(r"<div class='viz-cap'>([\s\S]*?)</div>",old).group(1)
    kws=re.findall(r"<span class='kw'>([^<]*)</span>",oc)
    newj=json.dumps(new,ensure_ascii=False)[1:-1]
    def wrap(c):
        for k in kws:
            if k in c and "<span class='kw'>"+k not in c: c=c.replace(k,"<span class='kw'>"+k+"</span>",1)
        return c
    newj=re.sub(r"(<div class='viz-cap'>)([\s\S]*?)(</div>)",lambda q:q.group(1)+wrap(q.group(2))+q.group(3),newj,count=1)
    s=s[:m.start(2)]+newj+s[m.end(2):]
    print(id,'ok',len(old),'->',len(newj))
open(f,'w',encoding='utf-8').write(s)
