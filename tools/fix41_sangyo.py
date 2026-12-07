# 指示書 §4-1 単位25：sangyo（近代⑤）#48 の解説。何度回しても同じ結果になる。
# python3 fix41_sangyo.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
g = [p for p in packs if p['id'] == 'sangyo'][0]
Q = {q['id']: q for q in g['quiz']}

# quiz #48：教科書 p.291「尾崎紅葉らの硯友社は、同じく写実主義を掲げながらも文芸小説の大衆化を進めた」。
# 写実主義を理論として唱えた坪内逍遙（#46）との区別を書く
Q[48]['exp'] = ('尾崎紅葉・山田美妙らが中心。写実主義を理論として唱えたのは坪内逍遙の『小説神髄』（#46）で、'
                '硯友社は同じく写実主義を掲げながら、広く読まれる小説（文芸小説の大衆化）を進めた側。'
                '同じころの幸田露伴は、東洋哲学を土台にした理想主義の作品を書いた。')

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
