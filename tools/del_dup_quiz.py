# 同じパックの中で、同じことを同じ角度で聞いている問題を消す（2026-12-08）
# 答えが同じでも、別の事実を問うもの（人物の別の業績など）は残す。
# 消した id は idMax で二度と使わないようにする。tools/exp の json からも外す。
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
DEL = {
 'kodai':   [62, 73, 78],          # 環状列石 #24・壱与 #34・加耶 #43 と同じ
 'chusei':  [58, 59, 60, 61, 62, 63, 66, 68, 69, 70, 71, 73,  # #1,5,8,18,15,19,20,27,36,50,51,56 と同じ
             25, 54],              # 南都・北嶺は #67、信貴山縁起絵巻は #72 を残す（問い方がよい方）
 'chusei4': [97],                  # 夢窓疎石 #77 と同じ
 'kyoko':   [93],                  # 編制大権 #67 と同じ
 'gendai':  [83],                  # プレス＝コード #22 と同じ
 'gendai2': [84],                  # マーシャル＝プラン #2 と同じ
 'taisen':  [104],                 # 情報局 #26 と同じ
}
src = sys.argv[1]
s = open(src, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
n = 0
for p in packs:
    ids = set(DEL.get(p['id'], []))
    if not ids: continue
    have = {q['id'] for q in p['quiz']}
    p['idMax'] = max(list(have) + [p.get('idMax', 0)])
    p['quiz'] = [q for q in p['quiz'] if q['id'] not in ids]
    n += len(have & ids)
    f = os.path.join(here, 'exp', p['id'] + '.json')
    if os.path.exists(f):
        E = json.load(open(f, encoding='utf-8'))
        E = {k: v for k, v in E.items() if int(k) not in ids}
        json.dump(E, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(src, 'w', encoding='utf-8').write(s)
print('deleted', n)
