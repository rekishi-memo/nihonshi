# 指示書 §4-1 単位24：kinsei9（近世⑧）#83 の問い文と解説。何度回しても同じ結果になる。
# python3 fix41_kinsei9.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei9'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #83：設問と解説がかみ合っていなかった。根拠は教科書「その際、江戸湾入航を要求されたことが契機となって、
# 幕府は江戸湾と蝦夷地の海防の強化を諸藩に命じた」。#22 の答え（ラクスマン）は問いに出さない
Q[83]['q'] = '1792年に根室に来たロシア使節が入港を求め、幕府が諸藩に海防の強化を命じるきっかけになった場所は？'
Q[83]['exp'] = ('江戸のすぐ前の海に入ると言われたので、幕府は江戸湾と蝦夷地の守りを固めさせた。'
                '通商の交渉は長崎でと答え、長崎への入港許可証（信牌）を渡した。'
                'この信牌を持って1804年に長崎へ来たのがレザノフで、来航地（根室・長崎）と取りちがえない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
