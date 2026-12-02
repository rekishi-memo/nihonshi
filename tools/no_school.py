# アプリに志望校の名前を出さない（2026-12-02 ユーザーの指示「アプリ内のどこにおいても、僕の志望校や出身地だけ強調して出したり、
#   わざわざ上げたりするのはやめて」）。post.py が毎回、一問一答の解説・論述のコメントなどを見て直す。
#   歴史として出てくる「慶應義塾」（福沢諭吉・大学令）と年号の「慶応」はそのまま。
#   直せなかったものは apply() が返す（post.py が表示する）。新しく書くときは、はじめから学校名を書かないこと。
import re
FIX=[('慶應商2025・2026で帥升と『後漢書』東夷伝が連続して出題。','57年に奴国王へ印綬を授けた光武帝と取りちがえない。'),
     ('『後漢書』東夷伝。2026年の慶應商で出題。','『後漢書』東夷伝。57年の奴国王（光武帝から印綬）と取りちがえない。'),
     ('慶應商2023で15字の論述に。','15字ほどの短い論述でも問われる。'),
     ('慶應商で出しやすい対比論述。','私大の論述で出しやすい対比。'),
     ('慶應商で狙われやすい「なぜ旧平価で」を','論述で狙われやすい「なぜ旧平価で」を'),
     (re.compile(r'慶應商\d{4}(?:・\d{4})*で連続出題。'),'私大で続けて出題された。'),
     (re.compile(r'慶應商\d{4}(?:・\d{4})*(?:で記述|（記述）)。'),'記述でも問われる。'),
     (re.compile(r'慶應商\d{4}(?:・\d{4})*(?:の文中)?。'),'')]
OK=re.compile(r'慶應義塾')
# 学校名を消すと解説が空になるものは、受験に役立つ一言を入れる（答え → 解説）
EXP={'三条西実隆':'宗祇から古今伝授を受けた公家。日記『実隆公記』。','宣徳通宝':'明銭＝洪武通宝・永楽通宝・宣徳通宝。いちばん多く使われたのは永楽通宝。',
     '吉川惟足':'吉川神道を開き、山崎闇斎（垂加神道）にも教えた。','日新真事誌':'イギリス人ブラックが出した新聞。1874年に民撰議院設立の建白書をのせた。'}
def fix(t):
    for a,b in FIX: t=a.sub(b,t) if hasattr(a,'sub') else t.replace(a,b)
    return t
def apply(packs):
    left=[]
    def walk(o,path):
        if isinstance(o,dict):
            for k,v in o.items():
                if isinstance(v,str) and '慶應' in v:
                    o[k]=fix(v)
                    if k=='exp' and not o[k].strip() and o.get('a') in EXP: o[k]=EXP[o['a']]
                    if '慶應' in OK.sub('',o[k]): left.append(path+'.'+k)
                else: walk(v,path+'.'+k)
        elif isinstance(o,list):
            for i,v in enumerate(o):
                if isinstance(v,str) and '慶應' in v:
                    o[i]=fix(v)
                    if '慶應' in OK.sub('',o[i]): left.append(path)
                else: walk(v,path)
    for p in packs: walk(p,p['id'])
    return left
