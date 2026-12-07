# 空だった解説（exp）を埋める。何度回しても同じ結果になる。
# 解説の文面は tools/exp/<pack id>.json（{"問題id": "解説"}）に置く。json には、もともと解説が空だった問題だけを入れる
# （もとからある解説は json に入れないので変わらない）。json の問題は json の文面にそろえる。
# python3 fill_exp.py ../app/source.html [pack id ...]
import json, re, sys, os

path = sys.argv[1]
only = set(sys.argv[2:])
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
here = os.path.dirname(os.path.abspath(__file__))
n = 0
for p in packs:
    f = os.path.join(here, 'exp', p['id'] + '.json')
    if not os.path.exists(f) or (only and p['id'] not in only):
        continue
    E = json.load(open(f, encoding='utf-8'))
    Q = {str(q['id']): q for q in p['quiz']}
    for k, v in E.items():
        q = Q[k]  # 存在しない id なら止まる
        if q.get('exp') != v:
            q['exp'] = v; n += 1
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('filled', n)
