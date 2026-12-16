"""見た目の文字で指定した置きかえを、ふりがな・タグ入りの授業 html に当てる。
python3 apply_review_edits.py ../app/source.html review_1216_edits.py
"""
import re, sys, importlib.util

src, spec = sys.argv[1], sys.argv[2]
sp = importlib.util.spec_from_file_location('e', spec); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
s = open(src, encoding='utf-8').read()

GAP = r"(?:<rt>[^<]*</rt>|<[^>]+>)*"
def pat(old, new=None):
    # 変わらない頭と尻は残し、変わる真ん中だけをグループ1にする
    i = 0
    if new is not None:
        while i < min(len(old), len(new)) and old[i] == new[i]: i += 1
        j = 0
        while j < min(len(old), len(new)) - i and old[-1 - j] == new[-1 - j]: j += 1
    else:
        j = 0
    k = len(old) - j
    out = ''
    for n, c in enumerate(old):
        if n == i: out += '('
        out += re.escape(c)
        if n == k - 1: out += r"(?:<rt>[^<]*</rt>)?)" if True else ''
        if n < len(old) - 1: out += GAP
    if i == k: # 挿入だけ
        pos = out.find(re.escape(old[i]) if i < len(old) else '$')
    return out, i, k

def region(pack):
    a = s.index('\n {\n  "id": "%s"' % pack)
    a = s.index('\n  "lessons": [', a)
    b = s.index('\n  "quiz": [', a)
    return a, b

def fix(matched, new):
    lead, stack = [], []
    for t in re.findall(r"<(/?)(span|ruby|b|rt)\b[^>]*>", matched):
        pass
    for mt in re.finditer(r"<(/?)(span|ruby|b)\b[^>]*>", matched):
        if mt.group(1):
            if stack: stack.pop()
            else: lead.append(mt.group(0))
        else:
            stack.append(mt.group(0))
    return ''.join(lead) + new + ''.join(stack)

EMPTY = re.compile(r"<span class='kw'>(?:<ruby></ruby>)?</span>|<ruby></ruby>|<b></b>|<b class='k'></b>")
bad = 0
for pack, op, old, new in m.E:
    a, b = region(pack)
    reg = s[a:b]
    pt, i0, k0 = pat(old, new if op == 'r' else None)
    if i0 == k0: print('INSERT-ONLY not supported', old); bad += 1; continue
    ms = list(re.finditer(pt, reg))
    if not ms:
        print('NOT FOUND', pack, old[:40]); bad += 1; continue
    if len(ms) > 1: print('x%d' % len(ms), pack, old[:30])
    if op == 'p':
        cand = [mt for mt in ms if '■' in reg[reg.rfind('<p>', 0, mt.start()):mt.start()] and '"colHtml": "' in reg[reg.rfind('"', 0, mt.start())-12:mt.start()] or '■' in reg[reg.rfind('<p>', 0, mt.start()):mt.start()] and reg.rfind('"colHtml"',0,mt.start())>reg.rfind('"exam"',0,mt.start()) and reg.rfind('"colHtml"',0,mt.start())>reg.rfind('"html"',0,mt.start())]
        if len(cand) < 1: print('NO COL', pack, old); bad += 1; continue
        mt = cand[0]
        ps = reg.rfind('<p>', 0, mt.start()); pe = reg.find('</p>', mt.end()) + 4
        print('  del col:', re.sub('<[^>]+>','',reg[ps:pe])[:50])
        reg = reg[:ps] + reg[pe:]
    else:
        for mt in reversed(ms):
            mid = new[i0:len(new) - (len(old) - k0)]
            reg = reg[:mt.start(1)] + fix(mt.group(1), mid) + reg[mt.end(1):]
    reg = EMPTY.sub('', reg)
    s = s[:a] + reg + s[b:]
open(src, 'w', encoding='utf-8').write(s)
print('done, not found:', bad)
