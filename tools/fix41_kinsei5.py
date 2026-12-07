# 指示書 §4-1 単位17：kinsei5（近世④）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kinsei5.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei5'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #39：「一つ答えよ」で野田も銚子も正解になった（R4）。教科書「野田や銚子を代表的な産地とする」どおり2つ答えるセット問題に
Q[39]['q'] = '関東で大量に生産されるようになった醤油の、下総の代表的な産地を2つ答えよ。'
Q[39]['a'] = '野田・銚子'
Q[39]['exp'] = ('醤油は西日本で早くからつくられ、のちに関東の野田・銚子で大量に生産されて江戸へ送られた。'
                '酒の産地（伏見・灘）と取りちがえない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
