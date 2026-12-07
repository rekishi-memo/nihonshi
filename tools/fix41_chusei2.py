# 指示書 §4-1 単位28：chusei2（中世②）#57・用語「地頭請所」の併記。何度回しても同じ結果になる。
# 教科書は鎌倉の所で「地頭請所の契約」（p.98）、室町の所で「地頭請や守護請」（p.113）と両方を使うので、2つを並べて書く
# python3 fix41_chusei2.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == 'chusei2'][0]
Q = {q['id']: q for q in c['quiz']}

Q[57]['a'] = '地頭請所（地頭請）'
Q[57]['mark'] = '地頭請所'
Q[57]['exp'] = ('「地頭請」とも書く。年貢を請け負うのが地頭請所、土地そのものを分けるのが下地中分（#58）で、中身の入れかえが定番。'
                '室町時代に守護が年貢を請け負うのは守護請。')
for t in c['terms']:
    if t['term'] == '地頭請所':
        t['desc'] = '現地の管理を地頭に任せ、一定の年貢納入を請け負わせる契約。「地頭請」ともいう。'

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
