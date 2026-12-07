# 指示書 §4-1 単位21：rikken（近代③）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_rikken.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
r = [p for p in packs if p['id'] == 'rikken'][0]
Q = {q['id']: q for q in r['quiz']}

# quiz #3：問い文が崩れていた（「皇居から3里以内から退去させた」）
Q[3]['q'] = ('1887年、三大事件建白運動をおさえるため、在京の民権派を皇居から3里の外へ退去させ、'
             '最長3年間その中に住むことを禁じた法令は？')
Q[3]['exp'] = ('尾崎行雄・中江兆民・星亨ら約570人が東京から追放された。'
               '1880年の集会条例は集会・結社を取りしまる法令で、人を追い出すものではない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
