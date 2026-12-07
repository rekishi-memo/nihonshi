# 指示書 §4-1：kodai2（古代②）の修正。何度回しても同じ結果になる。
# python3 fix41_kodai2.py ../app/source.html
import json, re, sys

path = sys.argv[1]
s = open(path, encoding='utf-8').read()
m = re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);', s)
packs = json.loads(m.group(1))
k = [p for p in packs if p['id'] == 'kodai2'][0]
Q = {q['id']: q for q in k['quiz']}

# quiz #18：3分の1なのは家人・私奴婢だけ（授業07 の本文と同じ）
Q[18]['exp'] = ('班田収授法による。男2段、女はその3分の2。賤民のうち陵戸・官戸・公奴婢は良民と同じで、'
                '家人・私奴婢だけが良民の3分の1。')

# quiz #74：衛士府と兵衛府を分ける条件を足す（#55 の答え「衛士」は問いに出さない）
Q[74]['q'] = '五衛府のうち、諸国の軍団から交代で上京した兵士をひきいて宮城を警備した、左右に分かれる府は？'
Q[74]['exp'] = ('五衛府＝衛門府・左右衛士府・左右兵衛府。衛士府は諸国から来た衛士が中心で宮城を警備、'
                '兵衛府は郡司の子弟などから選ばれた兵衛が中心で天皇の身辺を守った。衛門府は宮城の門を守った。')

# F-7 授業06：白村江のあとも665〜669年に唐への使いは出ていた。「初めての正式な使い」を正確に
l6 = k['lessons'][5]
l6['html'] = l6['html'].replace(
    "<span class='kw'>白村江</span>で戦ってから初めての正式な使いだった。",
    "<span class='kw'>白村江</span>で戦ったあとも665〜669年に唐への使いは出ていたけど、669年を最後にとだえていた。")

s = s[:m.start(1)] + json.dumps(packs, ensure_ascii=False, indent=1) + s[m.end(1):]
open(path, 'w', encoding='utf-8').write(s)
print('ok')
