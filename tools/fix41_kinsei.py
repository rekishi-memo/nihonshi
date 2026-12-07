# 指示書 §4-1 単位12：kinsei（近世①）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kinsei.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei'][0]
Q = {q['id']: q for q in k['quiz']}

# 年表 #26：26聖人殉教は1597年（2月、長崎西坂）。サン＝フェリペ号事件1596年と分ける
tl = k['timeline']
for i, t in enumerate(tl):
    if t == {'y': '1596', 't': 'サン＝フェリペ号事件・26聖人殉教'}:
        tl[i] = {'y': '1596', 't': 'サン＝フェリペ号事件'}
        tl.insert(i + 1, {'y': '1597', 't': '26聖人殉教（長崎）'})
        break

# quiz #10：イエズス会はカトリックの修道会（宗教改革に対抗する側）
Q[10]['q'] = 'ザビエルが創立者の1人だった、宗教改革に対抗するカトリックの修道会は？'
Q[10]['exp'] = ('プロテスタントではなく、カトリックの側で勢いを取りもどそうとした修道会で、海外布教に力を入れた。'
                'ポルトガル系。26聖人殉教で処刑されたのはスペイン系のフランシスコ会で、別の修道会。')

# 授業04（F-4）：光秀の領地は最大ではない（秀吉・柴田勝家のほうが大きい）。最上級をやめる
l = k['lessons'][3]
l['html'] = l['html'].replace(
    "<span class='kw'>信長</span>がいちばん信頼し、いちばん大きな領地をあたえた重臣だ。",
    "<span class='kw'>信長</span>に取り立てられて、近江の坂本と丹波をまかされた重臣だ。")

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
