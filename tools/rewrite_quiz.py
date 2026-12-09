# 一問一答の問題文の書き直しを反映する（2026-12-09〜）
# 使い方: python3 rewrite_quiz.py ../app/source.html <pack> [<pack> ...]
# tools/rewrite/<pack>.tsv : id <TAB> 問題文 <TAB> 答え <TAB> 解説
#   空欄の列は今のまま。問題文が DEL ならその問題を消す（id は idMax で二度と使わない）。
#   解説を変えたとき、tools/exp/<pack>.json で管理している id なら json も直す（fill_exp.py で戻らないように）。
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1]
s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = {p['id']: p for p in json.loads(m.group(1))}
order = [p['id'] for p in json.loads(m.group(1))]
for pid in sys.argv[2:]:
    p = packs[pid]
    rows = [l.rstrip('\n').split('\t') for l in open(os.path.join(here, 'rewrite', pid + '.tsv'), encoding='utf-8') if l.strip() and not l.startswith('#')]
    Q = {q['id']: q for q in p['quiz']}
    f = os.path.join(here, 'exp', pid + '.json')
    E = json.load(open(f, encoding='utf-8')) if os.path.exists(f) else None
    dels = set(); ch = 0
    for r in rows:
        r += [''] * (4 - len(r))
        i, q, a, e = int(r[0]), r[1], r[2], r[3]
        if i not in Q and q == 'DEL': continue  # 削除済み（再実行）
        if i not in Q: sys.exit(f'{pid} #{i} がない')
        if q == 'DEL':
            dels.add(i); continue
        if q: Q[i]['q'] = q
        if a: Q[i]['a'] = a
        if e:
            Q[i]['exp'] = e
            if E is not None and str(i) in E: E[str(i)] = e
        ch += 1
    if dels:
        p['idMax'] = max(list(Q) + [p.get('idMax', 0)])
        p['quiz'] = [q for q in p['quiz'] if q['id'] not in dels]
        if E is not None: E = {k: v for k, v in E.items() if int(k) not in dels}
    if E is not None: json.dump(E, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(pid, '変更', ch, '削除', len(dels), '残り', len(p['quiz']))
s = s[:m.start(1)] + json.dumps([packs[k] for k in order], ensure_ascii=False, indent=1) + s[m.end(1):]
open(src, 'w', encoding='utf-8').write(s)
