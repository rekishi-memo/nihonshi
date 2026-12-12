# 授業の「付箋」（2026-12-12 ユーザーの了承「この付箋の形で、中世①から1セットずつ」）。
# 1つの授業で同じことを書くのは、本文（理由つき）と最後の付箋1枚の2回だけにする。
#   - 「入試ではこう出る」「まとめ」「入試の急所」と、授業の終わりの図（visual）や本文の表で中身が同じものは、付箋1枚にまとめる。
#   - 色はアプリの授業とそろえる（金＝大事な語、朱＝矢印）。黄色い付箋の色は使わない。
#   - 付箋には矢印の意味の説明（凡例）を書かない。矢印の向き（→ ← ↓ ⇄）と置き場所で読ませる。金色の語（.k）はおよそ15語まで。
#   - 付箋は <!--fs-->…<!--/fs--> で囲む。kw_all.js はこの中に色づけ（kw）を入れない。
# 使い方は fusen_chusei1.py を見本に。セットごとのスクリプトが apply(source, SPEC) を呼ぶ。
import re

CSS = """
  /* 授業の付箋（tools/fusen_kit.py） */
  /* 色はアプリの授業とそろえる（2026-12-12 ユーザー「授業の、アプリの色と揃えていい」）：金＝大事な語、朱＝矢印、紺の箱 */
  .fs{position:relative;background:var(--bg-2);color:var(--ivory);border:1px solid var(--line);border-radius:13px;padding:16px 11px 10px;margin:20px 0 10px;font-size:13px;line-height:1.5;overflow:hidden;}
  .fs:before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--gold);}
  .fs .no{font-family:var(--mincho);font-size:11px;letter-spacing:.12em;color:var(--gold);font-weight:700;}
  .fs h4{font-family:var(--mincho);font-size:16px;font-weight:700;margin:1px 0 9px;color:var(--ivory);line-height:1.4;}
  .fs .k{color:var(--gold-bright);font-weight:700;}
  .fs rt{font-size:8px;color:var(--ash);-webkit-text-fill-color:var(--ash);font-weight:400;}
  .fs .bx{background:var(--card-2);border:1px solid var(--line);border-radius:8px;padding:4px 7px;font-size:14px;font-weight:700;line-height:1.45;color:var(--ivory);}
  .fs .bx small{display:block;font-size:11px;font-weight:400;color:var(--ivory-dim);line-height:1.7;}
  .fs .bx.c{text-align:center;}
  .fs .bx.lead{border:1.5px solid var(--gold-deep);}
  .fs .bx.x{border-style:dashed;background:none;color:var(--ash);}
  .fs .bx.s{font-size:12.5px;padding:3px 5px;}
  .fs .row{display:flex;align-items:center;gap:0;margin-top:6px;}
  .fs .row>.bx{flex:1 1 0;min-width:0;}
  .fs .op{flex:none;font-style:normal;font-size:17px;font-weight:800;color:var(--shu);text-align:center;padding:0 4px;line-height:1;}
  .fs .op.eq{color:var(--ivory-dim);}
  .fs .ar{font-size:19px;font-weight:800;color:var(--shu);line-height:1.1;text-align:center;margin:5px 0 3px;}
  .fs .ar span{display:block;font-size:11.5px;color:var(--gold);font-weight:700;line-height:1.45;}
  .fs .g2,.fs .g3{display:grid;gap:6px;margin-top:6px;}
  .fs .g2{grid-template-columns:1fr 1fr;}
  .fs .g3{grid-template-columns:1fr 1fr 1fr;}
  .fs .why{font-size:12.5px;line-height:1.55;margin:3px 0 0 .3em;padding-left:1.1em;text-indent:-1.1em;color:var(--ivory-dim);}
  .fs .why:before{content:"↳ ";color:var(--shu);font-weight:800;}
  .fs .tb{display:grid;gap:4px 5px;margin-top:6px;align-items:stretch;}
  .fs .tb .h{font-size:11px;font-weight:700;color:var(--gold);background:rgba(212,189,130,.13);border-radius:5px;text-align:center;padding:2px 0;}
  .fs .tb .h.e{background:none;}
  .fs .tb .lb{font-size:11px;font-weight:700;color:var(--ash);line-height:1.3;display:flex;align-items:center;}
  .fs .tb .bx{font-size:13px;padding:3px 5px;}
  .fs .lab{font-size:13.5px;font-weight:800;margin:10px 0 0;color:var(--ivory);}
  .fs .sr{margin-top:9px;background:none;border:1px dashed var(--gold-deep);border-radius:8px;padding:5px 8px;font-size:12px;line-height:1.65;color:var(--ivory-dim);}
  .fs .sr .ttl{display:block;font-size:10.5px;color:var(--gold);font-weight:700;}
  .fs .src{font-size:10px;color:var(--ash);text-align:right;margin-top:6px;}
  /* /授業の付箋 */
"""

# ---- 付箋の部品 ----
def K(w): return f"<b class='k'>{w}</b>"
def R(w, r): return f"<ruby>{w}<rt>{r}</rt></ruby>"
def KR(w, r): return K(R(w, r))
def box(main, sub='', cls=''):
    return f"<div class='bx {cls}'>{main}" + (f"<small>{sub}</small>" if sub else '') + "</div>"
def op(sym, eq=False): return f"<i class='op{' eq' if eq else ''}'>{sym}</i>"
def row(*xs):
    # xs: 箱（文字列の html）と矢印（'→' '←' '⇄' '≒' '＝' など1〜2文字）を交互に
    out = []
    for x in xs:
        if len(x) <= 2: out.append(op(x, eq=x in ('＝',)))
        else: out.append(x)
    return "<div class='row'>" + ''.join(out) + "</div>"
def ar(sym='↓', txt=''): return f"<div class='ar'>{sym}" + (f"<span>{txt}</span>" if txt else '') + "</div>"
def g2(*bs): return "<div class='g2'>" + ''.join(bs) + "</div>"
def g3(*bs): return "<div class='g3'>" + ''.join(bs) + "</div>"
def why(t): return f"<div class='why'>{t}</div>"
def tb(cols, head, rows):
    # cols: grid-template-columns、head: 見出し（'' は空き）、rows: [ [ラベル, 箱, 箱 ...], ...]
    h = ''.join(f"<div class='h{' e' if not x else ''}'>{x}</div>" for x in (head or []))
    b = ''
    for r in rows:
        b += f"<div class='lb'>{r[0]}</div>" + ''.join(r[1:])
    return f"<div class='tb' style='grid-template-columns:{cols}'>" + h + b + "</div>"
def lab(t): return f"<div class='lab'>{t}</div>"
def sr(title, t): return f"<div class='sr'><span class='ttl'>{title}</span>{t}</div>"
def fusen(title, body, pages):
    return ("<!--fs--><div class='fs'><div class='no'>この授業の付箋</div><h4>" + title + "</h4>" + body +
            f"<div class='src'>教科書 {pages} で確認</div></div><!--/fs-->")

# ---- 本文の直し ----
GAP = r'(?:<rt>[^<]*</rt>|<[^>]+>)*'
def tpat(text):
    # 色づけ・ふりがなのタグをはさんでも一致する正規表現（本文の文をタグごと見つける）
    return GAP.join(re.escape(ch) for ch in text)
def plain(h): return re.sub(r'<[^>]+>', '', re.sub(r'<rt>[^<]*</rt>', '', h or ''))

def del_text(h, text):
    m = list(re.finditer(tpat(text), h))
    assert len(m) == 1, ('del_text', len(m), text[:30])
    return h[:m[0].start()] + h[m[0].end():]
def rep_text(h, text, new):
    m = list(re.finditer(tpat(text), h))
    assert len(m) == 1, ('rep_text', len(m), text[:30])
    return h[:m[0].start()] + new + h[m[0].end():]
def para_span(h, anchor):
    for m in re.finditer(r'<p>[\s\S]*?</p>', h):
        if anchor in plain(m.group(0)): return m.start(), m.end()
    raise AssertionError(('para', anchor[:30]))
def del_para(h, anchor):
    a, b = para_span(h, anchor); return h[:a] + h[b:]
def qblock(q, a):
    return (f"<details class='qcheck'><summary><span class='qmk'>？</span><span>{q}</span>"
            f"<span class='tp'>タップで確認</span></summary><div class='qa'>{a}</div></details>")
def move_q(h, before_anchor, q=None, a=None):
    qs = re.findall(r"<details class='qcheck'>[\s\S]*?</details>", h)
    assert len(qs) == 1, ('qcheck', len(qs))
    old = qs[0]; h = h.replace(old, '')
    new = qblock(q, a) if q else old
    p0, _ = para_span(h, before_anchor)
    return h[:p0] + new + h[p0:]
def drop_viz(h, cap):
    # 「図 ── …」「表 ── …」の箱を、見出しの文字で消す
    i = h.find("<div class='viz")
    while i >= 0:
        # 対応する </div> をさがす
        depth = 0; j = i
        for m in re.finditer(r'<div\b|</div>', h[i:]):
            depth += 1 if m.group(0) == '<div' else -1
            if depth == 0: j = i + m.end(); break
        blk = h[i:j]
        cm = re.search(r"viz-cap'>([\s\S]*?)</div>", blk)
        if cm and cap in plain(cm.group(1)):
            return h[:i] + h[j:]
        i = h.find("<div class='viz", j)
    raise AssertionError(('viz', cap))

def drop_box(h, cls, anchor):
    # <div class='cls'> の箱（思い出そう など）を、中の文字で消す
    i = h.find(f"<div class='{cls}'")
    while i >= 0:
        depth = 0; j = i
        for m in re.finditer(r'<div\b|</div>', h[i:]):
            depth += 1 if m.group(0) == '<div' else -1
            if depth == 0: j = i + m.end(); break
        if anchor in plain(h[i:j]): return h[:i] + h[j:]
        i = h.find(f"<div class='{cls}'", j)
    raise AssertionError((cls, anchor))

BOXES = [r"<div class='nyushi'>[\s\S]*?</div>", r"<div class='point'>[\s\S]*?</div>"]

def apply_lesson(l, sp):
    h = l['html']
    if '<!--fs-->' in h: return False  # もう付箋にしてある
    for f in sp.get('edit', []): h = f(h)
    for c in sp.get('drop_viz', []): h = drop_viz(h, c)
    for b in BOXES:
        n = len(re.findall(b, h)); assert n <= 1, b
        h = re.sub(b, '', h)
    fs = sp['fusen']
    if '<!--seiri-->' in h: h = h.replace('<!--seiri-->', fs + '<!--seiri-->', 1)
    else:
        k = h.find("<!--flow--><div class='flow next'>")
        h = h[:k] + fs + h[k:] if k >= 0 else h + fs
    l['html'] = h
    for f in sp.get('vedit', []): l['visual'] = f(l.get('visual') or '')  # 終わりの図のうち、地図など残すものがあるとき
    if sp.get('drop_visual'):  # 授業の終わりの図（中身が付箋と同じ）を消す。「次の授業へ」は post.py が付けなおす
        l['visual'] = re.sub(r"^[\s\S]*?(?=<!--flow-->|$)", '', l.get('visual') or '', count=1)
    l['exam'] = ''
    if 'col' in sp: l['colHtml'] = sp['col'](l.get('colHtml') or '')
    return True

def col_drop(*titles):
    def f(col):
        for t in titles:
            n = len(re.findall(r'<p><b>■ ' + GAP + tpat(t) + GAP + r'</b>[\s\S]*?</p>', col)); assert n == 1, ('col', t)
            col = re.sub(r'<p><b>■ ' + GAP + tpat(t) + GAP + r'</b>[\s\S]*?</p>', '', col)
        return col
    return f
def col_set(title, text):
    def f(col):
        pat = r'(<p><b>■ ' + GAP + tpat(title) + GAP + r'</b>)\s*　?[\s\S]*?(</p>)'
        assert len(re.findall(pat, col)) == 1, ('col_set', title)
        return re.sub(pat, lambda m: m.group(1) + '　' + text + m.group(2), col)
    return f
def chain(*fs):
    def f(x):
        for g in fs: x = g(x)
        return x
    return f

def add_css(s):
    # すでに入っていれば、いまの CSS に入れかえる（何度実行しても同じ）
    m = re.search(r'\n  /\* 授業の付箋（tools/fusen_kit.py） \*/[\s\S]*?/\* /授業の付箋 \*/\n', s)
    if m: return s[:m.start()] + CSS + s[m.end():]
    i = s.index('</style>')
    return s[:i] + CSS + s[i:]


# ---- セットごとのスクリプトから呼ぶ ----
TTS_GONE = ('入試では、こう出るよ。', 'では、まとめよう。')
def main(pid, SPEC, argv):
    # python3 fusen_<セット>.py ../app/source.html ../app/source.html
    import json, sys
    src, out = argv[1], argv[2]
    s = open(src, encoding='utf-8').read()
    m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
    packs = json.loads(m.group(1))
    c = [p for p in packs if p['id'] == pid][0]
    done = []
    for i, l in enumerate(c['lessons']):
        sp = SPEC.get(l['no'])
        if sp and apply_lesson(l, sp): done.append(i)
    from apply_flow import apply as _flow
    _flow([c])
    s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
    s = add_css(s)
    open(out, 'w', encoding='utf-8').write(s)
    # 消した「入試では」「まとめ」の読み上げ台本の行を消す（out が本物の source.html のときだけ）
    if out.endswith('app/source.html') and done:
        t = open('tts_script.json', encoding='utf-8').read(); S = json.loads(t)
        for i in done:
            k = f'{pid}:{i}'
            if k in S: S[k] = [e for e in S[k] if not e[0].startswith(TTS_GONE)]
        open('tts_script.json', 'w', encoding='utf-8').write(json.dumps(S, ensure_ascii=False, indent=0) + ('\n' if t.endswith('\n') else ''))
    print('fusen', pid, [c['lessons'][i]['no'] for i in done])
