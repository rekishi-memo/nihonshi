# 指示書 §4-1 単位23：kinsei3（近世②）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kinsei3.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kinsei3'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #2・#3：ヤン＝ヨーステンとアダムズを見分けられるようにする。
# 肩書き「航海士」は教科書（「リーフデ号の航海士ヤン＝ヨーステン（耶揚子）と水先案内人のイギリス人ウィリアム＝アダムズ（三浦按針）」）どおり残す
# 問い文はもとのまま（航海士・オランダ人と、#3 の水先案内人・イギリス人で見分けられる。耶揚子は #67 の答えなので問いに出さない）
Q[2]['q'] = 'リーフデ号の航海士で、家康の外交・貿易の顧問となったオランダ人は？'
Q[2]['exp'] = ('江戸の屋敷のあたりが「八重洲」の名のもとになったとされる。'
               '同じリーフデ号の水先案内人で三浦按針と名のったのはイギリス人のウィリアム＝アダムズ（#3）。オランダ人かイギリス人かで見分ける。')
Q[3]['exp'] = ('三浦半島に領地をあたえられ、三浦按針と名のった。'
               '航海士で耶揚子と名のったオランダ人のヤン＝ヨーステン（#2）と区別する。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
