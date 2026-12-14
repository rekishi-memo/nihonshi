# 中世⑤（chusei5）の授業を11 → 6 にまとめて作り直す（2026-12-14 ユーザーの指示。中世④と同じ形に、付箋は授業の区切りごとに、冒頭に史料）。
#   python3 rebuild_chusei5.py ../app/source.html ../app/source.html   →  pack_out.py
# 一度だけ回す（授業が11あるときだけ動く）。post.py は回さない。
# やること（rebuild_chusei4.py と同じ流れ。ちがうのは次の点）：
#   1) 本文（chusei5_v2_text.py）＋付箋（fusen_chusei5.py、1授業に2枚 {FS1}{FS2}）＋史料ボックス（{SY:名前}、<!--sy-->…<!--/sy-->）で6授業。
#      史料ボックスはふりがな（SY_RUBY）を手で入れ、色づけ（kw_all.js）はしない。
#   2) ほかのセット・このセットの中の「授業NN」を新しい番号に直すのは、問題の見直し（chusei5_v2_quiz.py）を入れる前にする
#      （見直しの文はもう新しい番号で書いてある）。
#   3) 一問一答の答えを変えた問いは、重要度・頻度（i d f x）を答えに合わせて付けなおす。足す問いは r で重要度を決められる。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import chusei5_text, chusei6_text, chusei5_v2_text as T
from fusen_chusei5 import FS

src, out = sys.argv[1], sys.argv[2]
PID = 'chusei5'
OLD2NEW = {'01': '01', '02': '01', '03': '02', '04': '02', '05': '03', '06': '03', '07': '04', '08': '04', '09': '05', '10': '06', '11': '06'}
SRC = {'01': 'chusei5-01', '02': 'chusei5-03', '03': 'chusei5-05', '04': 'chusei5-07', '05': 'chusei6-03', '06': 'chusei6-04'}
SRC_OLD2NEW = {'chusei5-01': 'chusei5-01', 'chusei5-02': 'chusei5-01', 'chusei5-03': 'chusei5-03', 'chusei5-04': 'chusei5-03',
               'chusei5-05': 'chusei5-05', 'chusei5-06': 'chusei5-05', 'chusei5-07': 'chusei5-07', 'chusei5-08': 'chusei5-07',
               'chusei6-03': 'chusei6-03', 'chusei6-04': 'chusei6-04', 'chusei6-05': 'chusei6-04'}
ILINK = "<p class='ilink'>▶ <b>室町幕府の将軍を、表で見る。</b>テーマ史：為政者の表 授業06 へ（金色の点線の文字をタップすると飛べる）。</p>"
COLTITLE = '難関私大レベル（標準〜頻出）'

def plain(h): return re.sub(r'<[^>]+>', '', re.sub(r'<rt>[^<]*</rt>', '', h or ''))

s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert len(c['lessons']) == 11, ('もう作り直してある', len(c['lessons']))
old = {l['no']: l for l in c['lessons']}
old_nav = {l['src']: l['navTitle'] for l in c['lessons']}

# ---- 1) 5授業をつくる
maps = {}
for l in c['lessons']:
    for mm in re.finditer(r'<!--jm:([^>]*)-->[\s\S]*?<!--/jm-->', l['html']): maps[mm.group(1)] = mm.group(0)
seiri = {}
for l in c['lessons']:
    mm = re.search(r'<!--seiri-->[\s\S]*?<!--/seiri-->', l['html'])
    if not mm: continue
    k = OLD2NEW[l['no']]
    for b in re.findall(r"<button class='jump'[^>]*>[\s\S]*?</button>", mm.group(0)):
        if b not in seiri.setdefault(k, []): seiri[k].append(b)
def seiri_box(k):
    bs = seiri.get(k, [])[:4]
    return ("<!--seiri--><div class='seiri-link'><span class='bx-tag'>整理する</span>" + ''.join(bs) + "</div><!--/seiri-->") if bs else ''

rd = chusei5_text.EXTRA_RD + ' ' + chusei6_text.EXTRA_RD + ' ' + T.EXTRA_RD_NEW
rub = rubify_fn(load_rd(rd))
def mk(t):
    h = rub(re.sub(r'《([^》]+)》', r"<span class='kw'>\1</span>", t))
    for w, r in SINGLE.items(): h = h.replace(f"<span class='kw'>{w}</span>", f"<span class='kw'><ruby>{w}<rt>{r}</rt></ruby></span>", 1)
    return h

new = []
for k, d in T.L.items():
    h = mk(d['html'])
    for jid in re.findall(r'\{JM:([^}]+)\}', h):
        h = h.replace('{JM:' + jid + '}', maps.pop(jid))
    h = h.replace('{SEIRI}', ILINK + seiri_box(k)).replace('{FS1}', FS[k][0]).replace('{FS2}', FS[k][1])
    for key, box in d['siryo'].items():
        for w, r in T.SY_RUBY.get(key, []):
            i0 = box.index("<div class='sy-t'>"); j0 = box.index(w, i0)
            box = box[:j0] + f'<ruby>{w}<rt>{r}</rt></ruby>' + box[j0 + len(w):]
        assert h.count('{SY:' + key + '}') == 1, (k, key)
        h = h.replace('{SY:' + key + '}', box)
    assert not re.search(r'\{(JM|SEIRI|FS|SY)', h), k
    col = mk(''.join(f"<p><b>■ {t}</b>　{x}</p>" for t, x in d['col']))
    new.append(dict(no=k, navTitle=d['navTitle'], title=d['title'], unitLink=d['unitLink'], theme=d['theme'], html=h,
                    visual='', colTitle=COLTITLE, colHtml=col, keepCol=True, exam='', src=SRC[k]))
assert not maps, ('使われなかった地図', list(maps))
c['lessons'] = new
UNIT = {l['no']: l['unitLink'] for l in new}

# ---- 2) 一問一答の付けかえ
for q in c['quiz']:
    q['link'] = OLD2NEW[q['link']]; q['unit'] = UNIT[q['link']]

# ---- 3) 参照の番号を直す
def remap_ext(t):  # ほかのセットの「中世⑤ 授業NN」
    return re.sub(r'中世⑤(\s*)授業(\d\d)', lambda mm: '中世⑤' + mm.group(1) + '授業' + OLD2NEW[mm.group(2)], t)
def remap_int(t):  # このセットの中の「（授業NN）」（ほかのセットの名ざし「中世⑤ 授業03」などは変えない）
    t = remap_ext(t)
    return re.sub(r'(?<![①-⑩\s])授業(\d\d)', lambda mm: '授業' + OLD2NEW.get(mm.group(1), mm.group(1)), t)
def walk(x, f):
    if isinstance(x, str): return f(x)
    if isinstance(x, list): return [walk(y, f) for y in x]
    if isinstance(x, dict): return {k: (v if k in ('id', 'src', 'no', 'link') else walk(v, f)) for k, v in x.items()}
    return x
n_ext = 0
for i, p in enumerate(packs):
    if p['id'] == PID:
        for k in ('quiz', 'terms', 'cloze', 'ronjutsu', 'timeline', 'goro', 'figures'):
            if k in p: p[k] = walk(p[k], remap_int)
    else:
        before = json.dumps(p, ensure_ascii=False)
        packs[i] = walk(p, remap_ext)
        n_ext += before != json.dumps(packs[i], ensure_ascii=False)
print('中世⑤の番号を直したセット', n_ext)

# ---- 2b) 一問一答の見直し（chusei5_v2_quiz.py）。足す問いは末尾に（id は idMax の次から）
import chusei5_v2_quiz as QZ
byid = {q['id']: q for q in c['quiz']}
mm = re.search(r'/\*TERM_RANK\*/const TERM_RANK=(\{.*?\});/\*/TERM_RANK\*/', s)
RANK = json.loads(mm.group(1))
FREQ = json.load(open('kakomon_freq.json', encoding='utf-8'))['terms']
def rank_fields(a, r=None):
    r = r or RANK.get(a, 'C'); i = {'A': 5, 'B': 4, 'C': 3, 'D': 2}.get(r, 3)
    return dict(d={'A': 1, 'B': 2, 'C': 2, 'D': 3}.get(r, 2), i=i, f=max(3, i)), FREQ.get(a, {}).get('n', 0)
for i, ch in QZ.EDIT.items():
    q = byid[i]; q.update(ch)
    if 'a' in ch:  # 答えを変えた問いは、重要度と頻度を新しい答えで付けなおす
        f, x = rank_fields(ch['a']); q.update(f); q.pop('x', None)
        if x: q['x'] = x
nid = max([q['id'] for q in c['quiz']] + [int(c.get('idMax') or 0)])
for a in QZ.ADD:
    nid += 1
    f, x = rank_fields(a['a'], a.get('r'))
    q = dict(id=nid, unit=UNIT[a['link']], link=a['link'], q=a['q'], a=a['a'], exp=a['exp'], **f)
    if x: q['x'] = x
    c['quiz'].append(q)
c['idMax'] = nid
c['cloze'] = QZ.CLOZE  # 授業と1対1に書き下ろした穴埋め（参照の番号を含まない）
# 用語
tm = {t['term']: t for t in c['terms']}
for k, v in QZ.TERMS_EDIT.items(): tm[k]['desc'] = v
for anchor, pos, t in QZ.TERMS_ADD:
    assert t['term'] not in tm, t['term']
    i = [x['term'] for x in c['terms']].index(anchor)
    c['terms'].insert(i if pos == 'before' else i + 1, t)
# 年表
for t in c['timeline']:
    if t['y'] in QZ.TIMELINE_EDIT:
        y = t['y']; t.clear(); t.update(QZ.TIMELINE_EDIT[y])
def ykey(t): return int(re.match(r'\d+', t['y']).group(0))
for t in QZ.TIMELINE_ADD:
    i = 0
    while i < len(c['timeline']) and ykey(c['timeline'][i]) <= ykey(t): i += 1
    c['timeline'].insert(i, dict(t))
# 論述
# 2問目のあと、3問目（応仁の乱）の前に入れる
for r in reversed(QZ.RONJUTSU_ADD): c['ronjutsu'].insert(2, r)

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

m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]

# ---- 3b) 飛ぶボタン（整理する・思い出そう）の行き先と文字
NEWNAV = {l['src']: l['navTitle'] for l in c['lessons']}
def jb(mm):
    a, sid, rest, label = mm.group(1), mm.group(2), mm.group(3), mm.group(4)
    nsid = SRC_OLD2NEW.get(sid, sid)
    if sid in old_nav and old_nav[sid] in label: label = label.replace(old_nav[sid], NEWNAV[nsid])
    return f"{a}{nsid}{rest}{label}</button>"
s, nj = re.subn(r"(<button class='jump' data-p='chusei5' data-s=')([^']+)('[^>]*>)([^<]*)</button>", jb, s)
print('飛ぶボタン', nj)

# ---- 5) 読み上げ
def js_obj(s, head):
    i = s.index(head) + len(head); o, j = json.JSONDecoder().raw_decode(s, i); return o, i, j
S, i, j = js_obj(s, 'const TTS_SCRIPT=')
S = {k: v for k, v in S.items() if not k.startswith(PID + ':')}
s = s[:i] + json.dumps(S, ensure_ascii=False, separators=(',', ':')) + s[j:]
F, fi, fj = js_obj(s, 'let TTS_FORCE=')
IDX = {str(i): str(int(OLD2NEW[f'{i+1:02d}']) - 1) for i in range(11)}
lf = {}
for k, v in F['l'].items():
    if k.startswith(PID + ':'):
        nk = PID + ':' + IDX[k.split(':')[1]]; lf.setdefault(nk, {}).update(v)
    else: lf[k] = v
F['l'] = lf
s = s[:fi] + json.dumps(F, ensure_ascii=False, separators=(',', ':')) + s[fj:]

open(out, 'w', encoding='utf-8').write(s)
if out.endswith('app/source.html'):  # tools/ の台本と読みの指定も同じに直す（作業用のもと）
    for fn, fix in (('tts_script.json', lambda D: {k: v for k, v in D.items() if not k.startswith(PID + ':')}),
                    ('tts_force.json', lambda D: dict(D, l={**{k: v for k, v in D['l'].items() if not k.startswith(PID + ':')},
                                                         **{k: v for k, v in lf.items() if k.startswith(PID + ':')}}))):
        t = open(fn, encoding='utf-8').read(); D = fix(json.loads(t))
        ind = 0
        open(fn, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, indent=ind) + ('\n' if t.endswith('\n') else ''))
print('rebuilt', PID, [l['no'] + ' ' + l['navTitle'] for l in c['lessons']])
