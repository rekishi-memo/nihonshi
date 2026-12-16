# 近世③（kinsei3）の5授業の本文・付箋・深掘りを、kinsei3_v3_text.py / fusen_kinsei3_v3.py から作りなおす（授業の数・一問一答・番号はそのまま）。
#   python3 refresh_kinsei3_v3.py ../app/source.html ../app/source.html   →  pack_out.py
# 2026-12-16：授業から年表の図（.np）を外し、授業02を「語る」形に書き直したときに作った。rebuild_kinsei3_v3.py（7→5授業）はもう回さない。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import kinsei_text, kinsei2_text, kinsei3_text, kinsei3_v3_text as T
from fusen_kinsei3_v3 import NT, COL, COLTITLE

src, out = sys.argv[1], sys.argv[2]
PID = 'kinsei3'
SRC = {'01': 'kinsei3-01', '02': 'kinsei3-03', '03': 'kinsei3-04', '04': 'kinsei3-05', '05': 'kinsei3-07'}
ILINK = "<p class='ilink'>▶ <b>将軍と、政治を動かした人を、表で見る。</b>テーマ史：為政者の表 授業08 へ（金色の点線の文字をタップすると飛べる）。</p>"
SB = lambda s, m, label: f"<button class='jump' data-p='seiri' data-s='{s}' data-m='{m}'>{label} →</button>"
SEIRI = {'01': [SB('seiri-01', 'betsumei', '別名で出てくる人'), SB('seiri-02', 'kozan', '鉱山の移り変わり')],
         '02': [SB('seiri-03', 'shima', '島で出るできごと')], '03': [], '04': [],
         '05': [SB('seiri-09', 'kenchiku', '建築の様式'), SB('seiri-02', 'gakko', '学校（古代〜江戸）')]}
s = open(src, encoding='utf-8').read()
# 年表の図（.np）の CSS は使わなくなったので外す
s = re.sub(r"  \.np\{margin:16px 0 20px;[\s\S]*?  \.np rt\{[^\n]*\n", "", s)
s = re.sub(r"    \.np\{font-size:17\.5px;[^\n]*\n", "", s)
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert len(c['lessons']) == 5
old = {l['no']: l for l in c['lessons']}
# ---- 1) 5授業をつくる
maps = {}
for l in c['lessons']:
    for mm in re.finditer(r'<!--jm:([^>]*)-->[\s\S]*?<!--/jm-->', l['html']): maps[mm.group(1)] = mm.group(0)
def seiri_box(k):
    bs = SEIRI[k]
    return ("<!--seiri--><div class='seiri-link'><span class='bx-tag'>整理する</span>" + ''.join(bs) + "</div><!--/seiri-->") if bs else ''

rub = rubify_fn(load_rd(kinsei_text.EXTRA_RD + ' ' + kinsei2_text.EXTRA_RD + ' ' + kinsei3_text.EXTRA_RD + ' ' + T.EXTRA_RD))
def mk(t):
    h = rub(re.sub(r'《([^》]+)》', r"<span class='kw'>\1</span>", t))
    for w, r in SINGLE.items(): h = h.replace(f"<span class='kw'>{w}</span>", f"<span class='kw'><ruby>{w}<rt>{r}</rt></ruby></span>", 1)
    return h

new = []
for k, d in T.L.items():
    h = mk(d['html'])
    for jid in re.findall(r'\{JM:([^}]+)\}', h):
        h = h.replace('{JM:' + jid + '}', maps.pop(jid))
    h = h.replace('{SEIRI}', ILINK + seiri_box(k)).replace('{FS1}', NT[k][0]).replace('{FS2}', NT[k][1])
    for key, box in d['siryo'].items():
        for w, r in T.SY_RUBY.get(key, []):
            i0 = box.index("<div class='sy-t'>"); j0 = box.index(w, i0)
            box = box[:j0] + f'<ruby>{w}<rt>{r}</rt></ruby>' + box[j0 + len(w):]
        assert h.count('{SY:' + key + '}') == 1, (k, key)
        h = h.replace('{SY:' + key + '}', box)
    assert not re.search(r'\{(JM|SEIRI|FS|SY)', h), k
    ch = ''.join(f"<p><b>■ {mk(t)}</b>　{mk(x)}</p>" for t, x in COL[k])
    ch = re.sub(r'<ruby>([ァ-ヶー]+)<rt>[^<]*</rt></ruby>', r'\1', ch)  # カタカナにふりがなはいらない
    new.append(dict(no=k, navTitle=d['navTitle'], title=d['title'], unitLink=d['unitLink'], theme=d['theme'],
                    html=h, visual='', colTitle=COLTITLE if COL[k] else '', colHtml=ch, keepCol=True, exam='', src=SRC[k]))
assert not maps, ('使われなかった地図', list(maps))
for l in new:
    for k in ('visual', 'exam'): l[k] = old[l['no']].get(k, '')
c['lessons'] = new
# ---- 4) 色づけ（kw_all.js を一時ファイルにかけ、このセットの授業だけを取りこむ）
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
tmp = out + '.rb.tmp'; open(tmp, 'w', encoding='utf-8').write(s)
r = subprocess.run(['node', 'kw_all.js', tmp, tmp + '2'], capture_output=True, text=True); print((r.stdout or r.stderr).split('\n')[0])
s2 = open(tmp + '2', encoding='utf-8').read(); os.remove(tmp); os.remove(tmp + '2')
m2 = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s2)
c2 = [p for p in json.loads(m2.group(1)) if p['id'] == PID][0]
for l, l2 in zip(c['lessons'], c2['lessons']):
    for k in ('html', 'colHtml'):
        h = l2[k]
        # post.py と同じ直し（「鎌倉」「幕府」を一つの語に、外国人などの「国人」は色をつけない）
        for a, ra in [('鎌倉', 'かまくら'), ('室町', 'むろまち'), ('江戸', 'えど')]:
            pat = r"<span class='kw'>(?:<ruby>)?" + a + r"(?:<rt>[^<]*</rt></ruby>)?</span><ruby>幕府<rt>[^<]*</rt></ruby>"
            h = re.sub(pat, f"<span class='kw'><ruby>{a}幕府<rt>{ra}ばくふ</rt></ruby></span>", h)
        h = re.sub(r"([中外異])<span class='kw'>((?:<ruby>)?国人(?:<rt>[^<]*</rt></ruby>)?)</span>", lambda mm: mm.group(1) + re.sub(r'<rt>[^<]*</rt>|</?ruby>', '', mm.group(2)), h)
        l[k] = h

from apply_flow import apply as _flow
_flow([c])
from fix_ruby import fix as _fixruby
for l in c['lessons']:
    for k in ('html', 'colHtml'):
        h = l[k]
        while True:
            h2, _u, _r = _fixruby(h)
            if h2 == h: break
            h = h2
        # 「テーマ史：琉球・沖縄史」などの名前に色やふりがなが入ると、タップで飛べなくなる（post.py と同じ直し）
        h = re.sub(r"テーマ史：(?:<[^>]+>|<rt>[^<]*</rt>|[^<（）。、 ])+",
                   lambda mm: re.sub(r"<rt>[^<]*</rt>|</?(?:span|ruby)[^>]*>", '', mm.group(0)), h)
        l[k] = h

from apply_flow import apply as _flow
_flow([c])
from fix_ruby import fix as _fixruby
for l in c['lessons']:
    for k in ('html', 'colHtml'):
        h = l[k]
        while True:
            h2, _u, _r = _fixruby(h)
            if h2 == h: break
            h = h2
        h = re.sub(r"テーマ史：(?:<[^>]+>|<rt>[^<]*</rt>|[^<（）。、 ])+",
                   lambda mm: re.sub(r"<rt>[^<]*</rt>|</?(?:span|ruby)[^>]*>", '', mm.group(0)), h)
        l[k] = h
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
assert '.np .np-r' not in s
open(out, 'w', encoding='utf-8').write(s)
print('refreshed', PID, [l['no'] + ' ' + l['navTitle'] for l in c['lessons']])
