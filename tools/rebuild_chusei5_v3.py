# 中世⑤（chusei5）の6授業の本文を、一から書き直した版（chusei5_v3_text.py）に入れかえる（2026-12-15）。
#   python3 rebuild_chusei5_v3.py ../app/source.html ../app/source.html  →  pack_out.py
# 一度だけかける（6授業の source に。post.py・tts_script_build.py は回さない）。
# 変えるもの：授業の title・theme・html（付箋 fusen_chusei5_v3.NT、史料ボックス、地図・整理する・流れは今のものを使う）、穴埋めの3か所。
# 変えないもの：navTitle・unitLink・src・深掘り（colHtml）・一問一答・用語・年表・論述。
import json, re, subprocess, sys, os
from buildpack import load_rd, rubify_fn, SINGLE
import chusei5_text, chusei6_text, chusei5_v3_text as T
from fusen_chusei5_v3 import NT

src, out = sys.argv[1], sys.argv[2]
PID = 'chusei5'
ILINK = "<p class='ilink'>▶ <b>室町幕府の将軍を、表で見る。</b>テーマ史：為政者の表 授業06 へ（金色の点線の文字をタップすると飛べる）。</p>"

s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == PID][0]
assert [l['no'] for l in c['lessons']] == ['01', '02', '03', '04', '05', '06']
assert 'くじで選ばれた将軍が殺され' not in c['lessons'][1]['title'], 'もう入れてある'

rd = chusei5_text.EXTRA_RD + ' ' + chusei6_text.EXTRA_RD + ' ' + T.EXTRA_RD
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

# 穴埋め：本文から外した語（一味神水・老松堂日本行録）と、同朋衆の名前
CZ = [(0, '強い連帯で結ばれた村々は、神前で起請文を焼いた灰をまぜた水を回し飲む[[一味神水]]によって一揆を結び、',
          '強い連帯で結ばれた村々は、神に誓って一揆を結び、'),
      (3, '1420年に来日した朝鮮の使節宋希璟は、その紀行文『[[老松堂日本行録]]』に摂津でこれを見たことを記している。', ''),
      (4, 'また将軍のまわりには、能阿弥・相阿弥ら芸能に秀でた[[同朋衆]]が集められた。',
          'また将軍のまわりには、茶や花などの芸能に秀でた[[同朋衆]]が集められた。')]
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
