# 近世③（kinsei3）の授業を 7 → 5 にまとめて、一から書き直した本文（kinsei3_v3_text.py）に入れかえる（2026-12-16）。
#   python3 rebuild_kinsei3_v3.py ../app/source.html ../app/source.html   →  pack_out.py
# 一度だけ回す（授業が7あるときだけ動く）。post.py・tts_script_build.py は回さない。やることは近世②の作り直し（rebuild_kinsei2_v3.py）と同じ：
#   1) 本文＋付箋（fusen_kinsei3_v3.NT）＋史料ボックス＋地図＋整理するで5授業。朱印船（もと02）は01に、蝦夷地（もと06）は朝鮮・琉球（もと05）に入れた。
#      「入試ではこう出る」（exam）はなくす。年表・見取り図（.np）の CSS を足す（まだなければ）。
#   2) 一問一答の link・unit を新しい授業に付けかえる。消す問いはない（懸造・夕顔棚納涼図屏風・舟橋蒔絵硯箱は問題集の解説にあるので残す）。
#      13 は奉書船の年をなおす。ほかは解説から「取りちがえない」「記述でも問われる」など根拠のない言い方と、教科書にない話を外す。
#   3) ほかのセットの「近世③ 授業NN」、このセットの中の「授業NN」、飛ぶボタン（data-p='kinsei3'）の行き先を新しい番号に。
#   4) 読み上げ：kinsei3:* の台本を消し、TTS_FORCE の授業の番号を付けかえる。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import kinsei_text, kinsei2_text, kinsei3_text, kinsei3_v3_text as T
from fusen_kinsei3_v3 import NT, COL, COLTITLE

src, out = sys.argv[1], sys.argv[2]
PID = 'kinsei3'
NOLD = 7
OLD2NEW = {'01': '01', '02': '01', '03': '02', '04': '03', '05': '04', '06': '04', '07': '05'}
SRC = {'01': 'kinsei3-01', '02': 'kinsei3-03', '03': 'kinsei3-04', '04': 'kinsei3-05', '05': 'kinsei3-07'}
SRC_OLD2NEW = {'kinsei3-02': 'kinsei3-01', 'kinsei3-06': 'kinsei3-05'}
ILINK = "<p class='ilink'>▶ <b>将軍と、政治を動かした人を、表で見る。</b>テーマ史：為政者の表 授業08 へ（金色の点線の文字をタップすると飛べる）。</p>"
SB = lambda s, m, label: f"<button class='jump' data-p='seiri' data-s='{s}' data-m='{m}'>{label} →</button>"
SEIRI = {'01': [SB('seiri-01', 'betsumei', '別名で出てくる人'), SB('seiri-02', 'kozan', '鉱山の移り変わり')],
         '02': [SB('seiri-03', 'shima', '島で出るできごと')],
         '03': [],
         '04': [],
         '05': [SB('seiri-09', 'kenchiku', '建築の様式'), SB('seiri-02', 'gakko', '学校（古代〜江戸）')]}
DEL = set()
LINKFIX = {25: '04'}  # 島津家久（琉球の征服）は、もとの朱印船の授業に付いていた
FIXQ = {2: (None, 'オランダ人で、日本名は耶揚子。イギリス人のウィリアム＝アダムズ（三浦按針）とともに、家康の外交・貿易の顧問になった。'),
        3: (None, 'イギリス人で、日本名は三浦按針。オランダ人のヤン＝ヨーステン（耶揚子）とともに、家康の外交・貿易の顧問になった。'),
        4: (None, '肥前の港。オランダ商館は1641年に長崎の出島へ移された。イギリスは1623年、オランダとの競争に負けて商館を閉じ、引きあげた。'),
        13: ('朱印状に加えて、老中の許可状（老中奉書）も受けた海外渡航船は？', '1631年に始まった。1633年にはこの船のほかの海外渡航が禁じられ、1635年には日本人の海外渡航そのものが禁じられた。'),
        14: (None, 'スペインはマニラを拠点に、布教にもっとも熱心だった。生糸を運ぶポルトガル船の来航禁止は、島原の乱のあとの1639年。'),
        15: (None, '島原の乱のあと。ポルトガルはマカオから中国の生糸を運んでいた。布教に熱心なスペイン船は、それより早く1624年に禁止された。'),
        22: (None, '幕府と朝鮮の条約ではなく、対馬の宗氏と朝鮮のあいだの約束。宗氏は朝鮮との貿易をひとりじめする特権を認められた。'),
        23: (None, '朝鮮の釜山に置かれ、対馬の宗氏の役人や商人が住んだ。中世の日朝貿易では、三浦に倭館が置かれた。'),
        24: (None, '「信（よしみ）を通わせる」使節。多くは新しい将軍の就任を祝って来た。最初の3回は回答兼刷還使。全部で12回。'),
        30: (None, '松前藩は津軽藩の協力を得てしずめた。このあとアイヌは松前藩に全面的に従わされた。'),
        37: ('寛永期に幕府の御用絵師となった狩野派の画家は？', '『大徳寺方丈襖絵』をえがいた。狩野派の祖の狩野正信（東山文化）、『唐獅子図屏風』の狩野永徳（桃山文化）と区別する。'),
        40: (None, '有田焼の赤絵。色絵を完成させたのは、元禄期の京都の野々村仁清。'),
        49: ('1639年の禁令で来航を禁じられた、ポルトガル船を指す史料の言葉は？', '寛永十六年禁令の「かれうた渡海の儀、之を停止せられ訖」。かれうたは帆船のことで、ここではとくにポルトガル船を指す。'),
        52: (None, '清水寺本堂は寛永期に建てなおされた。同じころ、日光東照宮は権現造、桂離宮は数寄屋造。'),
        62: (None, '家光のころに建てかえられた日光東照宮の門。彫刻と色ですきまなくかざられている。'),
        68: (None, 'いまのジャカルタ。長崎の出島のオランダ商館は、ここに置かれた東インド会社の支店だった。')}
CTX = []
s = open(src, encoding='utf-8').read()
# ---- 0) 年表・見取り図（.np）の CSS。枠で囲わず、左の色の線で分ける。iPad 横・パソコンでは大きく
NPCSS = """  .np{margin:16px 0 20px;font-size:13.5px;line-height:1.95;color:var(--ivory);}
  .np .np-t{font-family:var(--mincho);font-size:16px;font-weight:700;padding-bottom:5px;border-bottom:1px solid var(--gold-deep);margin-bottom:8px;}
  .np .np-t span{font-family:inherit;font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--gold);margin-right:8px;}
  .np .np-k{display:flex;flex-wrap:wrap;gap:3px 14px;font-size:11.5px;color:var(--ivory-dim);margin:0 0 8px;}
  .np .np-k i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px;}
  .np .np-r{display:grid;grid-template-columns:minmax(3.2em,auto) 1fr;gap:10px;padding:4px 0 4px 10px;margin:3px 0;border-left:3px solid var(--ash);}
  .np .np-r b{font-weight:700;color:var(--gold-bright);font-variant-numeric:tabular-nums;white-space:nowrap;}
  .np .np-r span{min-width:0;}
  .np .np-r.g,.np .np-k i.g{border-color:var(--gold);background-color:transparent;}.np .np-k i.g{background:var(--gold);}
  .np .np-r.r{border-color:var(--shu);}.np .np-k i.r{background:var(--shu);}
  .np .np-r.b{border-color:var(--mentor);}.np .np-k i.b{background:var(--mentor);}
  .np .np-r.x{border-color:var(--line);color:var(--ivory-dim);}.np .np-r.x b{color:var(--ash);}.np .np-k i.x{background:var(--ash);}
  .np rt{font-size:8px;color:var(--ash);-webkit-text-fill-color:var(--ash);font-weight:400;}
"""
NPLAND = "    .np{font-size:17.5px;line-height:1.7;}.np .np-t{font-size:20px;}.np .np-t span{font-size:13px;}.np .np-k{font-size:14px;}.np .np-k i{width:12px;height:12px;}.np rt{font-size:.5em;}\n"
if ".np .np-r{" not in s:
    a = "  /* /授業の付箋 */"; assert s.count(a) == 1
    s = s.replace(a, NPCSS + a)
    b = "    .viz-cap{font-size:14.5px;line-height:1.7;}.jm-src{font-size:11px;}\n"; assert s.count(b) == 1
    s = s.replace(b, b + NPLAND)
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert len(c['lessons']) == NOLD, ('もう作り直してある', len(c['lessons']))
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
c['lessons'] = new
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
    q['link'] = LINKFIX.get(q['id'], OLD2NEW[q['link']]); q['unit'] = UNIT[q['link']]

# ---- 3) 参照の番号を直す
def remap_ext(t):  # ほかのセットの「近世③ 授業NN」
    def f(mm):
        pre = re.sub(r'<rt>[^<]*</rt>|<[^>]+>', '', t[max(0, mm.start() - 160):mm.start()])[-45:]
        nums = [OLD2NEW[x] for x in re.findall(r'\d\d', mm.group(2))]
        for w, n in CTX:
            if w in pre: nums = [n]; break
        nums = sorted(set(nums))
        return '近世③' + mm.group(1) + '授業' + '・'.join(nums)
    return re.sub(r'近世③(\s*)授業(\d\d(?:・\d\d)*)', f, t)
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
print('近世③の番号を直したセット', n_ext)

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
s, nj = re.subn(r"(<button class='jump' data-p='kinsei3' data-s=')([^']+)('[^>]*>)(.*?)</button>", jb, s)
print('飛ぶボタン', nj)

# ---- 5) 読み上げ
def js_obj(s, head):
    i = s.index(head) + len(head); o, j = json.JSONDecoder().raw_decode(s, i); return o, i, j
S, i, j = js_obj(s, 'const TTS_SCRIPT=')
S = {k: v for k, v in S.items() if not k.startswith(PID + ':')}
s = s[:i] + json.dumps(S, ensure_ascii=False, separators=(',', ':')) + s[j:]
F, fi, fj = js_obj(s, 'let TTS_FORCE=')
IDX = {str(i): str(int(OLD2NEW[f'{i+1:02d}']) - 1) for i in range(NOLD)}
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
        open(fn, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, indent=0) + ('\n' if t.endswith('\n') else ''))
print('rebuilt', PID, [l['no'] + ' ' + l['navTitle'] for l in c['lessons']], 'quiz', len(c['quiz']))
