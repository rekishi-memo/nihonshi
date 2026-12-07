# 指示書 §4-1 単位10：theme_ainu（テーマ史・アイヌ）の誤り修正。何度回しても同じ結果になる。
# python3 fix41_theme_ainu.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
a = [p for p in packs if p['id'] == 'theme_ainu'][0]

# 年表 #16：日露和親条約は1855年（1855年2月7日、下田で調印。旧暦では安政元年12月）
for t in a['timeline']:
    if t == {'y': '1854', 't': '日露和親条約'}:
        t['y'] = '1855'

# 授業05：本文2か所と図
l = a['lessons'][4]
l['html'] = l['html'].replace("<p>1854年の<span class='kw'><ruby>日露和親条約",
                              "<p>1855年の<span class='kw'><ruby>日露和親条約")
l['html'] = l['html'].replace("<span class='kw'>日露和親条約</span>（1854）→",
                              "<span class='kw'>日露和親条約</span>（1855）→")
l['visual'] = l['visual'].replace("<span>1854</span><span>日露和親条約",
                                  "<span>1855</span><span>日露和親条約")

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
