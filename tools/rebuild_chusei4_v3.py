# 中世④（chusei4）の5授業の本文を、一から書き直した版（chusei4_v3_text.py）に入れかえる（2026-12-15）。
#   python3 rebuild_chusei4_v3.py ../app/source.html ../app/source.html  →  pack_out.py
# 一度だけかける（5授業の source に。post.py・tts_script_build.py は回さない）。
# 変えるもの：授業の title・theme・html（付箋 fusen_chusei4_v3.NT、史料ボックス、地図・整理する・流れは今のものを使う）、
#   深掘り（fusen_chusei4_v3.COL。根拠のある項目だけ）、穴埋めの本文から外した語。
# 変えないもの：navTitle・unitLink・src・一問一答・用語・年表・論述。
# 書き直す前の source（362b1af~1 の app/source.html）にかける。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import chusei4_text, chusei6_text, chusei4_v3_text as T
from fusen_chusei4_v3 import NT, COL, COLTITLE

src, out = sys.argv[1], sys.argv[2]
PID = 'chusei4'
ILINK = "<p class='ilink'>▶ <b>室町幕府の将軍を、表で見る。</b>テーマ史：為政者の表 授業06 へ（金色の点線の文字をタップすると飛べる）。</p>"

s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert [l['no'] for l in c['lessons']] == ['01', '02', '03', '04', '05']
assert c['lessons'][0]['title'] != T.L['01']['title'], 'もう入れてある'

rd = chusei4_text.EXTRA_RD + ' ' + chusei6_text.EXTRA_RD + ' ' + T.EXTRA_RD
rub = rubify_fn(load_rd(rd))
def mk(t):
    h = rub(re.sub(r'《([^》]+)》', r"<span class='kw'>\1</span>", t))
    for w, r in SINGLE.items(): h = h.replace(f"<span class='kw'>{w}</span>", f"<span class='kw'><ruby>{w}<rt>{r}</rt></ruby></span>", 1)
    return h

for l in c['lessons']:
    k = l['no']; d = T.L[k]; old = l['html']
    maps = {mm.group(1): mm.group(0) for mm in re.finditer(r'<!--jm:([^>]*)-->[\s\S]*?<!--/jm-->', old)}
    se = re.search(r'<!--seiri-->[\s\S]*?<!--/seiri-->', old)
    assert old.count("<p class='ilink'>") == 1 and se, k
    h = mk(d['html'])
    for jid in re.findall(r'\{JM:([^}]+)\}', h):
        h = h.replace('{JM:' + jid + '}', maps.pop(jid))
    assert not maps, (k, '使われなかった地図', list(maps))
    h = h.replace('{SEIRI}', ILINK + se.group(0)).replace('{FS1}', NT[k][0]).replace('{FS2}', NT[k][1])
    for key, box in d['siryo'].items():
        for w, r in T.SY_RUBY.get(key, []):
            i0 = box.index("<div class='sy-t'>"); j0 = box.index(w, i0)
            box = box[:j0] + f'<ruby>{w}<rt>{r}</rt></ruby>' + box[j0 + len(w):]
        assert h.count('{SY:' + key + '}') == 1, (k, key)
        h = h.replace('{SY:' + key + '}', box)
    assert not re.search(r'\{(JM|SEIRI|FS|SY)', h), k
    l['title'] = d['title']; l['theme'] = d['theme']; l['html'] = h
    l['colTitle'] = COLTITLE if COL[k] else ''
    ch = ''.join(f"<p><b>■ {mk(t)}</b>　{mk(x)}</p>" for t, x in COL[k])
    l['colHtml'] = re.sub(r'<ruby>([ァ-ヶー]+)<rt>[^<]*</rt></ruby>', r'\1', ch)  # カタカナにふりがなはいらない

# 穴埋め：CZ（本文から外した語）。確かめてから足す
CZ = [(0, '両統迭立]]の方式をとり、1317年には両統の交代を提案した（文保の和談）。', '両統迭立]]の方式をとった。'),
      (0, '1331年の[[元弘の変]]では天皇は南山城の[[笠置山]]にこもったが捕らえられた。', '1331年の[[元弘の変]]でも計画は失敗し、天皇は捕らえられた。'),
      (1, '一時九州に逃れたが、光厳上皇の[[院宣]]を得て東上し、', '一時九州に逃れたが、やがて東上し、'),
      (2, '関銭・津料のほか、遣明船の商人から徴収する[[抽分銭]]など、', '関銭・津料など、'),
      (4, '3代将軍は「日本[[准三后]]」と名のる国書を持たせて側近の僧と博多商人を明に派遣し、', '3代将軍は側近の僧と博多商人を明に派遣し、'),
      (4, '通交を統制し、渡航する船には同氏が発行する[[文引]]を持たせた。', '通交を統制した。'),
      (4, '1443年の[[癸亥約条]]では、同氏が毎年派遣できる歳遣船を50隻と定めた。', ''),
      (5, '蝦夷ヶ島では、アイヌの蜂起をしずめた武田信広が上之国に[[勝山館]]を築いた。', '')]
for i, a, b in CZ:
    t = c['cloze'][i]['text']; assert t.count(a) == 1, a[:20]; c['cloze'][i]['text'] = t.replace(a, b)

# 色づけ（kw_all.js を一時ファイルにかけ、このセットの授業だけを取りこむ）
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
tmp = out + '.rb.tmp'; open(tmp, 'w', encoding='utf-8').write(s)
r = subprocess.run(['node', 'kw_all.js', tmp, tmp + '2'], capture_output=True, text=True); print((r.stdout or r.stderr).split('\n')[0])
s2 = open(tmp + '2', encoding='utf-8').read(); os.remove(tmp); os.remove(tmp + '2')
m2 = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s2)
c2 = [p for p in json.loads(m2.group(1)) if p['id'] == PID][0]
for l, l2 in zip(c['lessons'], c2['lessons']):
    h = l2['html']
    # post.py と同じ直し（「鎌倉」「幕府」を一つの語に、外国人などの「国人」は色をつけない）
    for a, ra in [('鎌倉', 'かまくら'), ('室町', 'むろまち'), ('江戸', 'えど')]:
        pat = r"<span class='kw'>(?:<ruby>)?" + a + r"(?:<rt>[^<]*</rt></ruby>)?</span><ruby>幕府<rt>[^<]*</rt></ruby>"
        h = re.sub(pat, f"<span class='kw'><ruby>{a}幕府<rt>{ra}ばくふ</rt></ruby></span>", h)
    h = re.sub(r"([中外異])<span class='kw'>((?:<ruby>)?国人(?:<rt>[^<]*</rt></ruby>)?)</span>", lambda mm: mm.group(1) + re.sub(r'<rt>[^<]*</rt>|</?ruby>', '', mm.group(2)), h)
    l['html'] = h

from apply_flow import apply as _flow
_flow([c])
from fix_ruby import fix as _fixruby
for l in c['lessons']:
    h = l['html']
    while True:
        h2, _u, _r = _fixruby(h)
        if h2 == h: break
        h = h2
    # 「テーマ史：…」の名前に色やふりがなが入ると、タップで飛べなくなる（post.py と同じ直し）
    h = re.sub(r"テーマ史：(?:<[^>]+>|<rt>[^<]*</rt>|[^<（）。、 ])+",
               lambda mm: re.sub(r"<rt>[^<]*</rt>|</?(?:span|ruby)[^>]*>", '', mm.group(0)), h)
    l['html'] = h

m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(out, 'w', encoding='utf-8').write(s)
print('ok')
