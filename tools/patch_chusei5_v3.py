# 中世⑤の直し（2026-12-14 ユーザー：「試験の目印とかもいらない」「重要なことだけ書け」「頻出度にすらない問題を作って載せただろ」
#   「難関私大レベルも、あれ出たことあるの？」→ CLAUDE.md 11）。一度だけかける。
#   python3 patch_chusei5_v3.py ../app/source.html ../app/source.html → pack_out.py
#   1) 付箋12枚を fusen_chusei5_v3.py の形に入れかえ（.nt の CSS を足す）
#   2) 本文から、根拠のない「史料問題では」「引っかけてくる」の文を消す
#   3) 授業の問い：作った引っかけの問い（代始＝どの将軍）を、正長と嘉吉の幕府の対応のちがいに。撰銭令の答えから試験の話を消す
#   4) 深掘り：過去問に記録のある日野富子・三条西実隆だけ残す
import json, re, sys
from fusen_kit import tpat
from fusen_chusei5_v3 import NT, CSS
from buildpack import Q
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
assert ".nt{" not in s
a = "  .siryo{"
assert s.count(a) == 1; s = s.replace(a, CSS + a)
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
c = [p for p in packs if p['id'] == 'chusei5'][0]
L = {l['no']: l for l in c['lessons']}

def sub1(h, text, new=''):
    mm = list(re.finditer(tpat(text), h)); assert len(mm) == 1, (len(mm), text[:30])
    return h[:mm[0].start()] + new + h[mm[0].end():]

# 1) 付箋
for k, l in L.items():
    fs = list(re.finditer(r'<!--fs-->[\s\S]*?<!--/fs-->', l['html'])); assert len(fs) == 2, k
    h = l['html']
    h = h[:fs[0].start()] + NT[k][0] + h[fs[0].end():fs[1].start()] + NT[k][1] + h[fs[1].end():]
    l['html'] = h
# 2) 本文
DEL = {'01': ['史料問題では、森の木を切った者への罰＝「村を落す」と、家を売った納めにそむいた者への罰＝「座をぬく」を取りちがえないように。'],
       '02': ['「日本開白以来」は日記のほう、「ヲヰメ」は岩のほう。史料問題で入れかえてくるから注意しよう。'],
       '03': ['史料問題で「文明六年」の加賀の記事が出たら、本番の前の段階だ。'],
       '04': ['「油座の本所は離宮八幡宮」とひっかけてくるから注意しよう。'],
       '05': ['大仙院は庭（枯山水）でも絵（花鳥図）でも出るから、写真問題で注意しよう。']}
for k, ts in DEL.items():
    for t in ts: L[k]['html'] = sub1(L[k]['html'], t)
# 3) 授業の問い
h = L['02']['html']
mm = [x for x in re.finditer(r"<details class='qcheck'>[\s\S]*?</details>", h) if '代始' in x.group(0)]
assert len(mm) == 1
newq = Q("正長の徳政一揆と嘉吉の徳政一揆では、幕府の対応はどうちがった？",
         "1428年の正長の徳政一揆では、幕府は徳政令を出さなかった。一揆は各地で、力ずくで証文を破って借金を帳消しにした（私徳政）。"
         "1441年の嘉吉の徳政一揆では、数万人が京都を占拠し、幕府ははじめて徳政令を出した。将軍が殺された直後で、幕府には一揆をおさえる力がなかった。")
L['02']['html'] = h[:mm[0].start()] + newq + h[mm[0].end():]
L['04']['html'] = sub1(L['04']['html'], '（共通テストで、永楽銭は好まれず需要が低かったと読ませた）')
# 4) 深掘り
KEEP = {'03': '日野富子', '06': '三条西実隆'}
for k, l in L.items():
    ps = re.findall(r'<p><b>■ [\s\S]*?</p>', l['colHtml'])
    assert ''.join(ps) == l['colHtml'], k
    keep = [p for p in ps if k in KEEP and re.sub(r'<rt>[^<]*</rt>|<[^>]+>', '', p).startswith('■ ' + KEEP[k])]
    assert len(keep) == (1 if k in KEEP else 0), (k, len(keep))
    l['colHtml'] = ''.join(keep)
    l['colTitle'] = '難関私大レベル'
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(out, 'w', encoding='utf-8').write(s)
print('ok')
