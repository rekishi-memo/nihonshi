# 指示書 §4-1 単位26：kodai4（古代④）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kodai4.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kodai4'][0]

# 年表：804 最澄・空海の入唐を 805 徳政相論 の前へ（年の逆行）
tl = k['timeline']
e804 = {'y': '804', 't': '最澄・空海が入唐（→天台宗・真言宗）'}
e805 = {'y': '805', 't': '徳政相論 → 蝦夷征討と平安京造営を停止'}
if e804 in tl and tl.index(e804) > tl.index(e805):
    tl.remove(e804)
    tl.insert(tl.index(e805), e804)

# 授業04（F-1）：上皇だった期間は19年（823年譲位・842年崩御）
l = k['lessons'][3]
l['html'] = l['html'].replace('は位をゆずったあとも、上皇として30年近く一族の上ににらみをきかせた。',
                              'は位をゆずったあとも、上皇として19年、一族の上ににらみをきかせた。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
