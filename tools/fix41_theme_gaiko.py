# 指示書 §4-1 単位15：theme_gaiko（テーマ史・外交史 中国・朝鮮）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_theme_gaiko.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
g = [p for p in packs if p['id'] == 'theme_gaiko'][0]
Q = {q['id']: q for q in g['quiz']}

# quiz #45：問いに「三浦の乱」と書いてあり、答え「三浦」が見えていた（R1）
Q[45]['q'] = '朝鮮が日本人の来航と貿易のために開いた、富山浦（釜山）・乃而浦・塩浦の3つの港をまとめて何という？'
Q[45]['exp'] = ('この3港と首都の漢城に、日本の使節を接待し貿易をおこなう倭館が置かれた。'
                '港の名が三浦、そこに住む日本人が特権の縮小に反発しておこした1510年の暴動が三浦の乱（#48）。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
