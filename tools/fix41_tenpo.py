# 指示書 §4-1 単位14：天保の飢饉の期間を1833〜39年に統一（kinsei9 を theme_saigai に合わせる）。何度回しても同じ結果になる。
# 根拠：教科書の年表「天保の飢饉（〜39）」。本文も「1832〜33年の凶作」から始まる。theme_saigai は年表・用語・授業とも1833〜39。
# python3 fix41_tenpo.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei9'][0]
Q = {q['id']: q for q in k['quiz']}

for t in k['timeline']:
    if t == {'y': '1832', 't': '天保の飢饉（〜1838）'}:
        t['y'] = '1833'
        t['t'] = '天保の飢饉（〜1839）'

Q[39]['q'] = '1833〜39年の全国的な飢饉は？'
Q[39]['exp'] = ('1832〜33年の凶作から始まり、冷たい夏と大雨が続いた。郡内騒動・加茂一揆（1836）、大塩の乱（1837）につながる。'
                '同じ三大飢饉でも、天明の飢饉（1782〜87）は浅間山の噴火が重なり、寛政の改革につながった方。')

l = k['lessons'][3]
l['html'] = l['html'].replace('1833年ごろから1838年にかけての', '1833年から1839年にかけての')
l['html'] = l['html'].replace("<span class='kw'>天保の飢饉</span>（1832〜38）", "<span class='kw'>天保の飢饉</span>（1833〜39）")
l['visual'] = l['visual'].replace('<span>1832〜38</span><span>天保の飢饉', '<span>1833〜39</span><span>天保の飢饉')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
