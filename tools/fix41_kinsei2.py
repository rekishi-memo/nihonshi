# 指示書 §4-1：kinsei2（近世②）の修正。何度回しても同じ結果になる。
# python3 fix41_kinsei2.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei2'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #34：「前後に従った」だけでは譜代と分けられない。教科書 p.155 注の「前後」は残し、「古くからの家臣ではなく」を足す
Q[34]['q'] = '古くからの徳川氏の家臣ではなく、関ヶ原の戦いの前後に徳川氏に従った大名を何という？'
Q[34]['exp'] = ('教科書の分け方：親藩＝徳川氏一門、譜代＝古くから徳川氏の家臣だった大名、外様＝関ヶ原の戦い前後に従った大名。'
                '譜代は要所に、有力な外様はなるべく江戸から遠い地に置かれた。')

# 年表 #20：ほかの19件（1590〜1637）から離れた1665年。消さずに、4代家綱のときの参考だと書く（ref で灰色表示のまま）
for t in k['timeline']:
    if t['y'] == '1665' and t['t'] == '諸宗寺院法度・諸社禰宜神主法度':
        t['t'] = '諸宗寺院法度・諸社禰宜神主法度（参考：4代家綱のとき。寺社統制のしめくくり）'

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
