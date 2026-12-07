# 指示書 §4-1 単位11：kindai（近代②）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_kindai.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kindai'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #5：教科書 p.248「満20歳に達した男性から選抜して」。「以上」ではない
Q[5]['q'] = '1873年、満20歳に達した男子に兵役を課した法令と中心人物は？'

# quiz #69：1878年の対米合意と、税権→法権の順番
Q[69]['exp'] = ('寺島は税権（関税自主権）の回復を先にめざし、1878年にアメリカの同意を得たが、'
                '他の国も同意することが条件だったため、イギリス・ドイツの反対で無効になった。'
                '次の井上馨からは法権（領事裁判権の撤廃）を先にする交渉に変わる。'
                '寺島の交渉中にイギリス人のアヘン密輸事件が領事裁判で無罪になり、法権を先にせよという声が強まったため。')

# 授業06：日露和親条約は1855年
l = k['lessons'][5]
l['html'] = l['html'].replace('日露和親条約</span>（1854）', '日露和親条約</span>（1855）')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
