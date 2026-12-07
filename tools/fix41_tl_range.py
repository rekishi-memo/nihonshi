# 指示書 §4-1 単位（表292）：年表のパック範囲外の項目に「参考」注記をつける（削除・移設はしない）。何度回しても同じ結果になる。
# python3 fix41_tl_range.py ../app/source.html
# chusei4 の三浦の乱・寧波の乱は同じパックの授業10・09と一問一答（#59・#53）で扱うので、パックに残す。
# theme_ryukyu の小笠原諸島返還も授業06と #27 で扱う（奄美→小笠原→沖縄の返還順）。
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
P = {p['id']: p for p in packs}

fix = {
    ('chusei4', '1510'): ('三浦の乱', '三浦の乱（参考：日朝貿易のその後。応仁の乱より後の出来事）'),
    ('chusei4', '1523'): ('寧波の乱', '寧波の乱（参考：日明貿易のその後。応仁の乱より後。以後は大内氏が独占）'),
    ('theme_ryukyu', '1968'): ('小笠原諸島返還', '小笠原諸島返還（参考：沖縄ではない。返還は奄美→小笠原→沖縄の順）'),
}
n = 0
for (pid, y), (old, new) in fix.items():
    for t in P[pid]['timeline']:
        if t['y'] == y and t['t'] in (old, new):
            t['t'] = new
            t['ref'] = True
            n += 1
assert n == 3, n

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
