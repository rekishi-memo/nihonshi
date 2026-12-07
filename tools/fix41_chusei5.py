# 指示書 §4-1：chusei5（中世⑤）#82 の修正。何度回しても同じ結果になる。
# python3 fix41_chusei5.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == 'chusei5'][0]
Q = {q['id']: q for q in c['quiz']}

# quiz #82：「父子は？」と2人を問うて答えが1人だった。問いを1人にそろえる
Q[82]['q'] = '狩野派の祖で、子の元信とともに水墨画に大和絵の手法を取り入れた画家は？'
Q[82]['exp'] = ('子の元信は『大仙院花鳥図』。同じころ大和絵の土佐派の基礎を固めた土佐光信と取りちがえない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
