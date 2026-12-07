# 指示書 §4-1：kyoko（近代⑦）#93 の表記を教科書（p.305 注❷「憲法第12条の編制大権」）にそろえる。何度回しても同じ結果になる。
# python3 fix41_kyoko.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kyoko'][0]
Q = {q['id']: q for q in k['quiz']}

Q[93]['a'] = '編制大権'
Q[93]['exp'] = ('第11条の統帥権（統帥大権）と区別され、内閣が補佐する事項とされた。'
                '条文は「陸海軍ノ編制及常備兵額ヲ定ム」なので「編成」と書かない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
