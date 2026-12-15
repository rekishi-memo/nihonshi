# 「整理する」を付箋の形で作り直して入れる（2026-12-15）。中身は seiri_v3_data.py。
#   cd tools && python3 seiri_v3.py ../app/source.html ../app/source.html
# 1) セット seiri を、seiri_v3_data.py から作り直す（カードは授業の付箋と同じ見た目：.mm.nt）。
# 2) 授業の「整理する」ボタン（<!--seiri-->の箱）を新しいカードに合わせる：消したカードへのボタンは外す。
#    行き先のまとまり（data-s）と文字を新しいものに直す。箱が空になったら箱ごと外す。ボタンを新しく足すことはしない。
# 3) 《語》は TERM_RANK の A・B か、過去問の記録にある語だけを大事な語にする（ほかは《》を外してふつうの字に）。
# 4) カードに「授業で読む」ボタン（語がいちばん多く出る通史の授業）を付ける（seiri.py と同じ選び方）。
# 何度かけても同じ結果になる。
import re, json, sys, html
from seiri_v3_data import G

PID = 'seiri'
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
m = re.search(r'(const DEFAULT_PACKS = )(\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(2))
TR = json.loads(re.search(r'/\*TERM_RANK\*/const TERM_RANK=(\{.*?\});/\*/TERM_RANK\*/', s, re.S).group(1))
F = json.load(open('kakomon_freq.json', encoding='utf-8'))['terms']
def ok1(w): return TR.get(w) in ('A', 'B') or F.get(w, {}).get('n', 0) > 0
def ok(w, prev=''):
    # 「高橋《至時》」のように名字の外に《》があるときは、名字までふくめた語でも確かめる。= と ＝ のちがいも見る。
    cands = [w] + [prev[-k:] + w for k in (1, 2, 3) if len(prev) >= k]
    return any(ok1(c) or ok1(c.replace('=', '＝')) for c in cands)

esc = lambda t: html.escape(t, quote=False)
dropped = []
def ink(t):
    def k(mm):
        w = mm.group(1)
        if ok(w, re.sub(r'[^一-龥々]+$', '', t[:mm.start()])[-3:] if t[:mm.start()][-1:].strip() and re.match(r'[一-龥々]', t[:mm.start()][-1:]) else ''): return f"<b class='k'>{esc(w)}</b>"
        dropped.append(w); return esc(w)
    return re.sub(r'《([^》]+)》', k, t)

def card_html(c):
    h = f"<div class='mm nt' data-card='{c['id']}'><div class='nt-t'><span>整理する</span>{esc(c['title'])}</div>"
    ul = []
    def flush():
        nonlocal h
        if ul: h += '<ul>' + ''.join(ul) + '</ul>'; ul.clear()
    for ln in c['lines']:
        if ln.startswith('◆'):
            flush(); h += f"<div class='nt-h'>{esc(ln[1:])}</div>"
        elif ln.startswith('↓'):
            ul.append(f"<li class='dn'>{ink(ln)}</li>")
        elif ln.startswith('  '):
            ul.append(f"<li class='sub'>{ink(ln.strip())}</li>")
        elif ln.startswith('※'):
            ul.append(f"<li class='ko'>{ink(ln)}</li>")
        else:
            ul.append(f"<li>{ink(ln)}</li>")
    flush()
    return h

def plain(h): return re.sub(r'<[^>]+>', '', re.sub(r'<rt>[^<]*</rt>', '', h or ''))
def kwset(l):
    h = re.sub(r'<rt>[^<]*</rt>', '', l.get('html') or '')
    return set(re.sub(r'<[^>]+>', '', x) for x in re.findall(r"<span class='kw'>(.*?)</span>", h))
def btn(pid, s_, mark, label): return f"<button class='jump' data-p='{pid}' data-s='{s_}' data-m='{html.escape(mark, quote=True)}'>{esc(label)}</button>"
short = lambda p: re.sub(r'（.*$', '', p['title'])

others = [p for p in packs if p['id'] != PID]
cards = {c['id']: (g, c) for g in G for c in g['cards']}

# --- 2) 授業の「整理する」ボタン
SL = re.compile(r"<!--seiri--><div class='seiri-link'><span class='bx-tag'>整理する</span>([\s\S]*?)</div><!--/seiri-->")
BT = re.compile(r"<button class='jump' data-p='seiri' data-s='[^']*' data-m='([^']*)'>(.*?)</button>")
n_keep = n_drop = n_box_drop = 0
for p in others:
    for l in p['lessons']:
        def fix_box(mm):
            global n_keep, n_drop, n_box_drop
            bs = []
            for b in BT.finditer(mm.group(1)):
                cid = b.group(1)
                if cid not in cards: n_drop += 1; continue
                g, c = cards[cid]; n_keep += 1
                bs.append(btn(PID, f"{PID}-{g['no']}", cid, c['title'] + ' →'))
            if not bs: n_box_drop += 1; return ''
            return "<!--seiri--><div class='seiri-link'><span class='bx-tag'>整理する</span>" + ''.join(bs) + "</div><!--/seiri-->"
        l['html'] = SL.sub(fix_box, l['html'])

# --- 4) カード → 授業（通史の授業で、語がいちばん多く出るところ）
for p in others:
    for l in p['lessons']: l.setdefault('src', f"{p['id']}-{l['no']}")
KW = {l['src']: kwset(l) for p in others for l in p['lessons']}
best = {}
for p in others:
    if p['id'].startswith('theme_'): continue
    for l in p['lessons']:
        for g in G:
            for c in g['cards']:
                hit = [t for t in c['terms'] if t in KW[l['src']]]
                if hit and len(hit) > best.get(c['id'], (0,))[0]:
                    best[c['id']] = (len(hit), p['id'], l['src'], max(hit, key=len), short(p) + ' ' + (l.get('navTitle') or ''))

# --- 1) セット
lessons = []
for g in G:
    hs = []
    if len(g['cards']) >= 2:
        hs.append("<div class='mm-toc'><span class='mm-toc-h'>このページの付箋（タップで飛ぶ）</span>" + ''.join(f"<button class='tocb' data-c='{c['id']}'>{esc(c['title'])}</button>" for c in g['cards']) + "</div>")
    for c in g['cards']:
        go = ''
        if c['id'] in best:
            _, pid, s_, mark, lab = best[c['id']]
            go = "<div class='mm-go'>" + btn(pid, s_, mark, '授業で読む：' + lab + ' →') + "</div>"
        hs.append(card_html(c) + go + "</div>")
    lessons.append(dict(no=g['no'], navTitle=g['nav'], title=g['title'], theme=g['theme'], html=''.join(hs), src=f"{PID}-{g['no']}"))
old = next(p for p in packs if p['id'] == PID)
old.update(lessons=lessons, subtitle='時代をまたいで、まぎらわしい所を付箋で見る', range='時代をまたいで、わかりにくい所だけを集めた。授業の「整理する」ボタンからも飛べる。')

s = s[:m.start(2)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(2):]
open(out, 'w', encoding='utf-8').write(s)
print('cards', len(cards), 'groups', len(G), 'lesson buttons kept', n_keep, 'dropped', n_drop, 'boxes removed', n_box_drop, 'cards with lesson', len(best))
print('《》を外した語:', sorted(set(dropped)))
