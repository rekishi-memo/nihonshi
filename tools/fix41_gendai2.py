# 指示書 §4-1 単位16：gendai2（現代②）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_gendai2.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
g = [p for p in packs if p['id'] == 'gendai2'][0]
Q = {q['id']: q for q in g['quiz']}

# quiz #84：問いに「マーシャル」と書いてあり、答えの一部が見えていた（R1 部分漏れ）。#2 との統合は第2段階で
Q[84]['q'] = '1947年にアメリカの国務長官が提案した、西ヨーロッパ諸国の復興と軍備の増強を助ける援助計画は？'
Q[84]['exp'] = ('提案した国務長官の名前からマーシャル＝プラン。ヨーロッパで共産主義の勢力と対決するねらいがあった。'
                '同じ1947年のトルーマン＝ドクトリンは、大統領がソ連の「封じ込め」が必要だと唱えた宣言で、援助計画そのものではない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
