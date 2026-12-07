# 指示書 §4-1 単位20：theme_naikaku（テーマ史・内閣）の年表。何度回しても同じ結果になる。
# python3 fix41_theme_naikaku.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
n = [p for p in packs if p['id'] == 'theme_naikaku'][0]

# 年表 #20・#22：内閣の成立年とできごとの年を分ける（鳩山内閣1954・日ソ共同宣言1956、佐藤内閣1964・日韓基本条約1965）
tl = n['timeline']
for old, new in [({'y': '1956', 't': '鳩山内閣・日ソ共同宣言'},
                  [{'y': '1954', 't': '鳩山一郎内閣'}, {'y': '1956', 't': '日ソ共同宣言（鳩山内閣）'}]),
                 ({'y': '1965', 't': '佐藤内閣・日韓基本条約'},
                  [{'y': '1964', 't': '佐藤栄作内閣'}, {'y': '1965', 't': '日韓基本条約（佐藤内閣）'}])]:
    if old in tl:
        i = tl.index(old)
        tl[i:i + 1] = new

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
