"""置きかえで消えた本文の強調（kw）を、残っている同じ語にかけ直す。付箋の中はさわらない。
python3 review_1216_rewrap.py 前のsource 今のsource"""
import re, sys
a = open(sys.argv[1], encoding='utf-8').read(); b = open(sys.argv[2], encoding='utf-8').read()
rx = r'"html": "((?:[^"\\]|\\.)*)"'
A = [m.group(1) for m in re.finditer(rx, a)]
def plain(h): return re.sub(r'<[^>]+>', '', re.sub(r'<rt>[^<]*</rt>', '', h))
def ok(y, pos):
    pre = y[:pos]
    if pre.rfind('<') > pre.rfind('>'): return False
    if pre.rfind("<span class='kw'>") > pre.rfind('</span>'): return False
    if pre.rfind('<!--fs-->') > pre.rfind('<!--/fs-->'): return False   # 付箋の中
    if pre.rfind("<ruby>") > pre.rfind('</ruby>'): return False
    if pre.rfind('<!--sy-->') > pre.rfind('<!--/sy-->'): return False   # 史料の中
    return True
out = []; last = 0; i = 0
for m in re.finditer(rx, b):
    x = A[i]; y = m.group(1); i += 1
    if x != y:
        ky = set(re.findall(r"<span class='kw'>(.*?)</span>", y))
        for w in dict.fromkeys(re.findall(r"<span class='kw'>(.*?)</span>", x)):
            if w in ky: continue
            done = False
            for cand, rep in ([(w, w)] if '<ruby>' in w else []) + [(plain(w), w)]:
                for mm in re.finditer(re.escape(cand), y):
                    if ok(y, mm.start()):
                        y = y[:mm.start()] + "<span class='kw'>" + rep + "</span>" + y[mm.end():]
                        print('rewrap', plain(w)); done = True; break
                if done: break
            ky = set(re.findall(r"<span class='kw'>(.*?)</span>", y))
    out.append(b[last:m.start(1)]); out.append(y); last = m.end(1)
out.append(b[last:])
open(sys.argv[2], 'w', encoding='utf-8').write(''.join(out))
