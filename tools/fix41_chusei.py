# 指示書 §4-1：chusei（中世①）#2 の修正。何度回しても同じ結果になる。
# python3 fix41_chusei.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == 'chusei'][0]
Q = {q['id']: q for q in c['quiz']}

# quiz #2：「摂政・関白を外戚とせず」は不正確。用語集と同じ「摂関家を外戚としない」に
Q[2]['q'] = '摂関家（藤原北家）を外戚としない天皇として、1068年に即位して親政をおこなった天皇は？'
Q[2]['exp'] = ('母は三条天皇の皇女で、藤原氏の娘ではなかった（宇多天皇以来約170年ぶり）。大江匡房ら学識ある人材を登用した。'
               '院政を始めた子の白河天皇と取りちがえない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
