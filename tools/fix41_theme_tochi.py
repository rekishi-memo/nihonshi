# 指示書 §4-1 単位13：theme_tochi（テーマ史・土地制度史）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_theme_tochi.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
p = [x for x in packs if x['id'] == 'theme_tochi'][0]
Q = {q['id']: q for q in p['quiz']}

# 年表 #11：新補率法は1223年（承久の乱1221年と分ける。theme_zaisei・本文の1223と合わせる）
tl = p['timeline']
for i, t in enumerate(tl):
    if t == {'y': '1221', 't': '承久の乱 → 新補地頭・新補率法'}:
        tl[i] = {'y': '1221', 't': '承久の乱 → 新補地頭'}
        tl.insert(i + 1, {'y': '1223', 't': '新補率法'})
        break

# 授業05 の図も同じく分ける（本文はもとから1223年）
l = p['lessons'][4]
l['visual'] = l['visual'].replace(
    "<span>1221</span><span>承久の乱 → 新補地頭（新補率法：",
    "<span>1221</span><span>承久の乱 → 新補地頭</span></div><div class='vr'><span>1223</span><span>新補率法（")

# quiz #15：問いに答えの「田堵」が出ていた（R1）
Q[15]['q'] = '受領から田地の耕作を請け負った有力農民の呼び名で、規模の大きい者は頭に「大名」をつけて呼ばれたのは？'
Q[15]['exp'] = ('大規模な者は大名田堵。田堵は有力農民の呼び名で、'
                '請け負った田地（名）に請負人として名をつけられた立場が負名。のちに名の権利を強めた者が名主になる。')

# quiz #42：京枡の肝は枡の容量の統一（1段＝300歩は面積の話）
Q[42]['exp'] = ('太閤検地で、それまで地域ごとにまちまちだった枡の大きさを京枡にそろえ、'
                '石高を全国同じ物差しで計れるようにした。1段＝300歩は面積の統一で、枡とは別。'
                '後三条天皇の宣旨枡（1072年）と区別する。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
