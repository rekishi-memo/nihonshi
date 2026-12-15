# 近世①（kinsei）の授業を 10 → 6 にまとめて、一から書き直した本文（kinsei_v3_text.py）に入れかえる（2026-12-15 ユーザー「他の単元も続けてやって」）。
#   python3 rebuild_kinsei_v3.py ../app/source.html ../app/source.html   →  pack_out.py
# 一度だけ回す（授業が10あるときだけ動く）。post.py・tts_script_build.py は回さない。
# やることは中世①の作り直し（rebuild_chusei_v3.py）と同じ：
#   1) 本文＋付箋（fusen_kinsei_v3.NT。1授業に2枚）＋史料ボックス（{SY:名前}）＋地図（{JM:id}）＋整理する（SEIRI）で6授業。深掘りは fusen_kinsei_v3.COL。
#      並びは教科書と同じにした（朝鮮侵略 → 桃山文化）。
#   2) 一問一答の link・unit を新しい授業に付けかえ、重なっている 108 を消す（rewrite/kinsei.tsv にも DEL を書く）。5・17 は解説を教科書に合わせる。
#   3) ほかのセットの「近世① 授業NN」（「授業08・09」のような並びも）、このセットの中の「授業NN」、飛ぶボタン（data-p='kinsei'）の行き先と文字を新しい番号に。
#      番号だけでは行き先がずれるもの（聚楽第・秀次・国替）は、前後の文字を見て直す（CTX）。
#   4) 読み上げ：TTS_SCRIPT と tts_script.json の kinsei:* を消す。TTS_FORCE の授業の番号を付けかえる。
#   5) 流れ（flow_data）は近世①にかけなおす。近世②の頭の「前のセットの終わりで、秀吉は…死んだ」は「前のセットで」に（終わりは桃山文化になったので）。
#   6) 地図 kinsei-10 の「20日で落とす」は教科書にないので「日本軍が落とす」に。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import kinsei_text, kinsei2_text, kinsei_v3_text as T
from fusen_kinsei_v3 import NT, COL, COLTITLE

src, out = sys.argv[1], sys.argv[2]
PID = 'kinsei'
OLD2NEW = {'01': '01', '02': '01', '03': '02', '04': '02', '05': '03', '06': '04', '07': '04', '08': '06', '09': '06', '10': '05'}
SRC = {'01': 'kinsei-01', '02': 'kinsei-03', '03': 'kinsei-05', '04': 'kinsei-06', '05': 'kinsei-08', '06': 'kinsei2-01'}
SRC_OLD2NEW = {'kinsei-01': 'kinsei-01', 'kinsei-02': 'kinsei-01', 'kinsei-03': 'kinsei-03', 'kinsei-04': 'kinsei-03',
               'kinsei-05': 'kinsei-05', 'kinsei-06': 'kinsei-06', 'kinsei-07': 'kinsei-06',
               'kinsei2-01': 'kinsei2-01', 'kinsei2-02': 'kinsei2-01', 'kinsei-08': 'kinsei-08'}
ILINK = "<p class='ilink'>▶ <b>信長と秀吉の年表を、表で見る。</b>テーマ史：為政者の表 授業07 へ（金色の点線の文字をタップすると飛べる）。</p>"
SB = lambda s, m, label: f"<button class='jump' data-p='seiri' data-s='{s}' data-m='{m}'>{label} →</button>"
SEIRI = {'01': [SB('seiri-02', 'kozan', '鉱山の移り変わり')],
         '02': [SB('seiri-09', 'machi', '港町・寺内町・門前町')],
         '03': [SB('seiri-01', 'betsumei', '別名で出てくる人')],
         '04': [SB('seiri-04', 'shoen-hito', '荘園と公領にいる人たち')],
         '05': [],
         '06': [SB('seiri-02', 'cha-hana', '茶と花')]}
# 一問一答で消すもの：108（文禄・慶長の役の朝鮮での呼び名を二つまとめて問う。74・80 と同じ）
DEL = {108}
# 解説を教科書に合わせるもの（5：教科書は「堺や国友」。17：清須同盟の名は教科書にない）
FIXQ = {5: (None, '1543年。鉄砲づくりの技術は、和泉の堺や近江の国友など各地に広まった。'),
        17: (None, '今川氏から独立した三河の大名。信長と結び、信長は東を気にせず西へ進めた。')}
# ほかのセットの「近世① 授業NN」で、番号の付けかえだけでは中身がずれるもの（前の文字に入っている語 → 新しい番号）
CTX = [('関東へ移', '03'), ('聚楽第', '03'), ('後陽成', '03'), ('秀次', '05'), ('国替', '04')]

s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert len(c['lessons']) == 10, ('もう作り直してある', len(c['lessons']))
old_nav = {l['src']: l['navTitle'] for l in c['lessons']}
for b in sum(SEIRI.values(), []):  # 整理するのボタンは、もとの授業にあったものだけ
    assert any(b in l['html'] for l in c['lessons']), b

# ---- 1) 5授業をつくる
maps = {}
for l in c['lessons']:
    for mm in re.finditer(r'<!--jm:([^>]*)-->[\s\S]*?<!--/jm-->', l['html']): maps[mm.group(1)] = mm.group(0)
def seiri_box(k):
    bs = SEIRI[k]
    return ("<!--seiri--><div class='seiri-link'><span class='bx-tag'>整理する</span>" + ''.join(bs) + "</div><!--/seiri-->") if bs else ''

rub = rubify_fn(load_rd(kinsei_text.EXTRA_RD + ' ' + kinsei2_text.EXTRA_RD + ' ' + T.EXTRA_RD))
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
c['lessons'] = new
c['range'] = c['range'].replace('・朝鮮侵略', '・朝鮮侵略・桃山文化') if '桃山文化' not in c['range'] else c['range']
UNIT = {l['no']: l['unitLink'] for l in new}

# ---- 2) 一問一答の付けかえ・消す
c['idMax'] = max(c.get('idMax', 0), max(q['id'] for q in c['quiz']))
c['quiz'] = [q for q in c['quiz'] if q['id'] not in DEL]
for q in c['quiz']:
    if q['id'] in FIXQ:
        a, b = FIXQ[q['id']]
        if a: q['q'] = a
        if b: q['exp'] = b
for q in c['quiz']:
    q['link'] = OLD2NEW[q['link']]; q['unit'] = UNIT[q['link']]

# ---- 3) 参照の番号を直す
def remap_ext(t):  # ほかのセットの「近世① 授業NN」「近世① 授業08・09」
    def f(mm):
        pre = re.sub(r'<rt>[^<]*</rt>|<[^>]+>', '', t[max(0, mm.start() - 160):mm.start()])[-45:]
        nums = [OLD2NEW[x] for x in re.findall(r'\d\d', mm.group(2))]
        for w, n in CTX:
            if w in pre: nums = [n]; break
        nums = sorted(set(nums))
        return '近世①' + mm.group(1) + '授業' + '・'.join(nums)
    return re.sub(r'近世①(\s*)授業(\d\d(?:・\d\d)*)', f, t)
def remap_int(t):  # このセットの中の「授業NN」（ほかのセットの名ざし「中世⑤ 授業03」などは変えない）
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
print('近世①の番号を直したセット', n_ext)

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

# ---- 3b) 飛ぶボタン（整理する・思い出そう・授業で読む）の行き先と文字
NEWNAV = {l['src']: l['navTitle'] for l in c['lessons']}
PLAIN = {l['src']: re.sub(r'<rt>[^<]*</rt>|<[^>]+>', '', l['html']) for l in c['lessons']}
def jb(mm):
    a, sid, rest, label = mm.group(1), mm.group(2), mm.group(3), mm.group(4)
    nsid = SRC_OLD2NEW.get(sid, sid)
    dm = re.search(r"data-m='([^']*)'", rest).group(1)
    if nsid in PLAIN and dm not in PLAIN[nsid]:  # 探す語が行き先にない → その語がある授業へ
        hit = [k for k, v in PLAIN.items() if dm in v]
        assert len(hit) >= 1, ('飛ぶ先がない', sid, dm)
        print('行き先を変えた', sid, '→', hit[0], dm); nsid = hit[0]
    plain = re.sub(r'<rt>[^<]*</rt>|<[^>]+>', '', label)  # 文字に色づけ（kw）が入っているボタンもある
    if sid in old_nav and old_nav[sid] in plain: label = plain.replace(old_nav[sid], NEWNAV[nsid])
    return f"{a}{nsid}{rest}{label}</button>"
s, nj = re.subn(r"(<button class='jump' data-p='kinsei' data-s=')([^']+)('[^>]*>)(.*?)</button>", jb, s)
print('飛ぶボタン', nj)

# ---- 5) 読み上げ
def js_obj(s, head):
    i = s.index(head) + len(head); o, j = json.JSONDecoder().raw_decode(s, i); return o, i, j
S, i, j = js_obj(s, 'const TTS_SCRIPT=')
S = {k: v for k, v in S.items() if not k.startswith(PID + ':')}
s = s[:i] + json.dumps(S, ensure_ascii=False, separators=(',', ':')) + s[j:]
F, fi, fj = js_obj(s, 'let TTS_FORCE=')
IDX = {str(i): str(int(OLD2NEW[f'{i+1:02d}']) - 1) for i in range(10)}
lf = {}
for k, v in F['l'].items():
    if k.startswith(PID + ':'):
        nk = PID + ':' + IDX[k.split(':')[1]]; lf.setdefault(nk, {}).update(v)
    else: lf[k] = v
F['l'] = lf
s = s[:fi] + json.dumps(F, ensure_ascii=False, separators=(',', ':')) + s[fj:]

assert s.count('朝鮮の都。20日で落とす') == 1; s = s.replace('朝鮮の都。20日で落とす', '朝鮮の都。日本軍が落とす')
assert s.count('前のセットの終わりで、秀吉は朝鮮侵略のさなかに死んだよね') == 1
s = s.replace('前のセットの終わりで、秀吉は朝鮮侵略のさなかに死んだよね', '前のセットで、秀吉は朝鮮侵略のさなかに死んだよね')
open(out, 'w', encoding='utf-8').write(s)
if out.endswith('app/source.html'):  # tools/ の台本と読みの指定も同じに直す（作業用のもと）
    for fn, fix in (('tts_script.json', lambda D: {k: v for k, v in D.items() if not k.startswith(PID + ':')}),
                    ('tts_force.json', lambda D: dict(D, l={**{k: v for k, v in D['l'].items() if not k.startswith(PID + ':')},
                                                         **{k: v for k, v in lf.items() if k.startswith(PID + ':')}}))):
        t = open(fn, encoding='utf-8').read(); D = fix(json.loads(t))
        open(fn, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, indent=0) + ('\n' if t.endswith('\n') else ''))
print('rebuilt', PID, [l['no'] + ' ' + l['navTitle'] for l in c['lessons']], 'quiz', len(c['quiz']))
