# 指示書 §4-1 単位27：kodai5（古代⑤）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kodai5.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kodai5'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #18：「親政のあいだに」は #17（摂関をおかずに親政）と食いちがって見えた。
# 忠平が摂政・関白だったのは醍醐と村上の親政にはさまれた朱雀天皇の時代
Q[18]['q'] = '醍醐天皇と村上天皇の親政にはさまれた朱雀天皇の時代に摂政・関白をつとめ、平将門・藤原純友の乱の処理に当たった人物は？'
Q[18]['exp'] = ('基経の子。930年、醍醐天皇の死で幼い朱雀天皇が即位すると摂政、のち関白になった。'
                '村上天皇の親政は、忠平が亡くなった（949年）あと。安和の変後、摂関の地位には忠平の子孫がつく。'
                'はじめて関白になった父の基経と区別する。')

# 授業01（F-1）：嵯峨上皇が上皇だった期間は19年（823年譲位・842年崩御）
l = k['lessons'][0]
l['html'] = l['html'].replace('842年、30年近く朝廷ににらみをきかせてきた嵯峨上皇が亡くなる',
                              '842年、位をゆずってからも19年、朝廷ににらみをきかせてきた嵯峨上皇が亡くなる')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
