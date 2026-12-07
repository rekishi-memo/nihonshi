# 指示書 §4-1 単位29：theme_hosei（テーマ史・法制史）の年表 #17。何度回しても同じ結果になる。
# 公事方御定書は1742年（教科書の年表、kinsei7 の年表も1742）。「ごろ」をとって精度をそろえる
# python3 fix41_theme_hosei.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
h = [p for p in packs if p['id'] == 'theme_hosei'][0]

for t in h['timeline']:
    if t == {'y': '1742ごろ', 't': '公事方御定書'}:
        t['y'] = '1742'
# 授業06 の図も同じ
l = h['lessons'][5]
l['visual'] = l['visual'].replace('<span>1742ごろ</span><span>公事方御定書', '<span>1742</span><span>公事方御定書')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
