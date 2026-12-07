# 指示書 §4-1 単位18：kodai3（古代③）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kodai3.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kodai3'][0]
Q = {q['id']: q for q in k['quiz']}

# 年表：708 和同開珎 を 710 平城京遷都 の前へ（年の逆行）
tl = k['timeline']
if tl[0] == {'y': '710', 't': '元明天皇、平城京に遷都'} and tl[1]['y'] == '708':
    tl[0], tl[1] = tl[1], tl[0]

# quiz #67：「金銭」では富本銭・和同開珎などと競合する。日本最初の金貨
Q[67]['q'] = '760年につくられた、日本最初の金貨は？'
Q[67]['exp'] = ('同じ760年に、銅銭の万年通宝、銀銭の大平元宝もつくられた（金・銀・銅の3種）。'
                '708年の和同開珎は銅銭（はじめは銀銭も）で、金貨ではない。')

# 授業04（F-6）：皇后を皇族から立てるのは律令の決まりではなく、それまでの例（ならわし）
l = k['lessons'][3]
l['html'] = l['html'].replace(
    'でも当時、皇后は皇族の出身でなければならなかった。',
    'でもそれまで、皇后はみな皇族の出身で、それがならわしだった。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
