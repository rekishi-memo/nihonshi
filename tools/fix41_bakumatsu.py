# 指示書 §4-1 単位1：bakumatsu（近代①）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_bakumatsu.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
b = [p for p in packs if p['id'] == 'bakumatsu'][0]
Q = {q['id']: q for q in b['quiz']}

# quiz #36：松下村塾を「開いた」のは玉木文之進。松陰は引きついだ側
Q[36]['q'] = '安政の大獄で刑死した長州藩士で、萩の松下村塾を叔父から引きついで門人を育てた人物は？'
Q[36]['exp'] = ('塾を開いたのは叔父の玉木文之進で、松陰はそれを引きついだ（「開いた人」と問われたら玉木文之進）。'
                '教えたのは2年ほどだが、門下から高杉晋作・久坂玄瑞・伊藤博文・山県有朋が出た。')

# quiz #11：日露和親条約は1855年（旧暦では安政元年12月）
Q[11]['q'] = '択捉島以南を日本領とした1855年の条約は？'
Q[11]['exp'] = ('下田で調印（旧暦では安政元年12月）。樺太は境界を定めなかった。'
                '日米和親条約（1854年）と年を取りちがえない。')

# 年表 #6：日米（1854）と日露（1855）を分ける
tl = b['timeline']
for i, t in enumerate(tl):
    if t == {'y': '1854', 't': '日米和親条約・日露和親条約'}:
        tl[i] = {'y': '1854', 't': '日米和親条約'}
        tl.insert(i + 1, {'y': '1855', 't': '日露和親条約'})
        break

# 用語
for t in b['terms']:
    if t['term'] == '日露和親条約':
        t['desc'] = t['desc'].replace('1854年。', '1855年（旧暦では安政元年12月）、下田で調印。')

# 授業01 の図
l = b['lessons'][0]
l['visual'] = l['visual'].replace("<span>1854.12</span><span>日露和親条約", "<span>1855.2</span><span>日露和親条約")

# 授業01 の深掘り：旧暦の月に西暦の年をつけた「1854年12月」をやめる（アプリ内に日露和親条約＝1854年を残さない）
l['colHtml'] = l['colHtml'].replace('1854年12月（西暦1855年2月）に', '1855年2月（旧暦では安政元年12月）に')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
