# 指示書 §4-1：gendai4（現代④）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_gendai4.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
g = [p for p in packs if p['id'] == 'gendai4'][0]
Q = {q['id']: q for q in g['quiz']}

# quiz #16：教科書の表記は「三重苦（トリレンマ）」。トリレンマ＝三つを同時には満たせない板ばさみ、の意味で書く
Q[16]['exp'] = ('教科書は「三重苦（トリレンマ）」と書く。トリレンマは、三つの目標（成長・物価の安定・国際収支の黒字）を'
                '同時には満たせない板ばさみのこと（景気を刺激すれば物価が上がり、物価をおさえれば不況が深まる）。'
                '不況とインフレの二つが重なる「スタグフレーション」と区別する。')

# quiz #107：内閣は「成立」しない。法の成立（2015年）は第3次内閣のとき
Q[107]['q'] = '2012年に首相に返り咲き、2015年に安全保障関連法を成立させた首相は？'
Q[107]['exp'] = ('2012年12月に第2次内閣が発足（第1次は2006〜07年）。安全保障関連法が成立した2015年は第3次内閣。'
                 'PKO協力法（1992年、宮沢喜一内閣）と取りちがえない。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
