# 指示書 §4-1 単位2：chusei3（中世③）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_chusei3.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == 'chusei3'][0]
Q = {q['id']: q for q in c['quiz']}

# 年表 #14：南宋の滅亡は1279年（1276年は臨安の陥落）
for t in c['timeline']:
    if t == {'y': '1276', 't': '南宋が滅ぶ'}:
        t['y'] = '1279'

# quiz #11：得宗の語源は諸説ある。執権（幕府の役職）と区別する
Q[11]['exp'] = ('名前の由来には、北条義時の別の呼び名「徳宗」からとする説などがあり、はっきりしない。'
                '執権は幕府の役職、得宗は北条氏の家の長の地位で、別のもの。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
