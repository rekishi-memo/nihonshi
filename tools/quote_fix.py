# 授業本文のセリフ・命令に「」をつける（2026-11-25 ユーザーの指示「セリフにはしっかりカギカッコつけて」）
#   cd tools && python3 quote_fix.py [--write]
#   app/source.html の DEFAULT_PACKS と、同じ文をもつ tools/*.py（元の文）の両方を直す。
#   (セット, 授業, S, E)：S＝「を入れる位置から始まる文字列、E＝」を入れる直前で終わる文字列（ふりがな・タグ・《》をのぞいた文字で書く）。中の「」は『』にする。
#   文の中身は変えない（「」をつけるだけ）。キャラの声の音声は、vv_rehash.py で「」以外が同じことを確かめて照合の記録だけ直す。
import re,sys,json,os,glob
H=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(H); WRITE='--write' in sys.argv
E=[
 ('kodai2','02','太陽ののぼる国の天子が','お元気ですか'),
 ('chusei4','01','君と臣の区別を正せ','君と臣の区別を正せ'),
 ('kinsei','07','国ごとに検地の結果','郡ごとの地図を出せ'),
 ('kinsei','08','5層7階の天主','金を惜しむな'),
 ('kinsei2','02','大名が住む城は一つの国に','ほかの城はこわせ'),
 ('kinsei2','05','学問と和歌にはげんでください','政治はこちらでやります'),
 ('kinsei2','05','紫衣（','はむやみに許すな'),
 ('kinsei4','02','だれがいくら出すかは村で決めろ','村でうめろ'),
 ('kinsei4','03','庄屋は紬と木綿','田にたばこをつくるな'),
 ('kinsei5','01','主君が死んでも、死ぬな','新しい主君に仕えよ'),
 ('kinsei6','03','神の子孫である天皇にまごころをつくせ','神の子孫である天皇にまごころをつくせ'),
 ('kinsei6','03','聖人の「道」とは個人の心がけじゃない','制度と政治の技術だ'),
 ('kinsei6','03','武士を城下町から農村にもどせ','才能のある者を用いよ'),
 ('kinsei9','02','実の父、閑院宮典仁親王に','尊号をおくりたい'),
 ('kinsei9','03','上陸したら、とらえるか、殺せ','上陸したら、とらえるか、殺せ'),
 ('kinsei9','04','世の中そのものをなおせ','世の中そのものをなおせ'),
 ('kinsei9','04','漂流民を送ってきた船まで撃てば','いくさの口実をあたえるな'),
 ('kinsei9','06','外国の船がせまってる','そのうえで外国を打ちはらえ'),
 ('kinsei8','03','正直であれ。客をだまして','勤勉であれ'),
 ('kinsei8','03','すべての人が自分で田をたがやして','身分も年貢もなくせ'),
 ('kinsei10','01','武士は「商売はいやしい」と言う','売って、もうけよ'),
 ('kinsei10','01','西洋と交易せよ','鉱山を掘れ'),
 ('bakumatsu','02','貿易をさせろ','貿易をさせろ'),
 ('bakumatsu','07','世の中をひっくり返して','立て直せ'),
 ('kindai','07','国会をひらいて、国民を','政治に参加させろ'),
 ('rikken','01','①地租を軽くしろ','（対等な条約を結べ）'),
 ('rikken','05','役所のむだづかいを減らせ','民を休ませろ'),
 ('rikken','06','津田を死刑にしろ','外国の皇太子にもあてはめろ'),
 ('rikken','06','法律に書いてないことで','人を死刑にはできない'),
 ('taisho','07','朝鮮も台湾も満洲も、手放せ','貿易で栄えるほうが、得だ'),
 ('taisho','08','国民が戦争を支えるなら','権利と発言の場をあたえよ'),
 ('taisho','08','収穫の半分をもっていく小作料を','下げろ'),
 ('kyoko','06','実力に合った比率','わざわざ不況をつくる必要はない'),
 ('gunbu','02','日本が行きづまったのは','軍を中心とする強い政府をつくれ'),
 ('gunbu','04','国防のために、政治も経済も','つくりかえよ'),
 ('taisen','02','節約しろ','日の丸弁当を食べろ'),
 ('taisen','04','ドイツが勝つ','勝つ側につけ'),
 ('taisen','05','中国と仏印から','実質的に捨てよ'),
 ('gendai','01','治安維持法をやめろ','政治犯を釈放しろ'),
 ('gendai','06','いま使ってるお札を','期限をすぎたら紙くずになる'),
 ('gendai','06','全部に少しずつ配るから','資材もお金も集中させろ'),
 ('gendai4','02','工場を地方に移せ','全国に張りめぐらせろ'),
 ('gendai4','04','政府が大きすぎる','市場にまかせろ'),
 ('gendai4','07','民間にできることは民間に','民間にできることは民間に'),
 ('gendai4','07','痛みはともなうが、がまんしろ','痛みはともなうが、がまんしろ'),
]
SKIP_HTML=re.compile(r'<rt>[\s\S]*?</rt>|<[^>]+>')
SKIP_PY=re.compile(r'<rt>[\s\S]*?</rt>|<[^>]+>|[《》]')
def plainmap(s,skip):
    out=[];idx=[];i=0
    for m in skip.finditer(s):
        for k in range(i,m.start()): out.append(s[k]);idx.append(k)
        i=m.end()
    for k in range(i,len(s)): out.append(s[k]);idx.append(k)
    return ''.join(out),idx
def wrap(s,S,Ee,skip):
    pl,idx=plainmap(s,skip)
    a=pl.find(S)
    if a<0: return None,'S無し'
    if pl.find(S,a+1)>=0: return None,'S重複'
    if pl[a-1:a]=='「': return None,'済'
    b=pl.find(Ee,a)
    if b<0 or b-a>400: return None,'E無し'
    b+=len(Ee); ha=idx[a]; hb=idx[b-1]+1
    seg=s[ha:hb].replace('「','『').replace('」','』')
    return s[:ha]+'「'+seg+'」'+s[hb:],'ok'
src=os.path.join(ROOT,'app','source.html'); s=open(src,encoding='utf-8').read()
m=re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);',s); P=json.loads(m.group(1)); byid={p['id']:p for p in P}
changed=set();bad=[]
for pid,no,S,Ee in E:
    li,L=[(i,l) for i,l in enumerate(byid[pid]['lessons']) if l['no']==no][0]
    new,st=wrap(L['html'],S,Ee,SKIP_HTML)
    if st=='ok': L['html']=new; changed.add(f'{pid}:{li}')
    else: bad.append((pid,no,S,'html',st))
    for f in [x for x in glob.glob(os.path.join(H,'*.py')) if not x.endswith('quote_fix.py')]:
        t=open(f,encoding='utf-8').read()
        if S[:6] not in t: continue
        nt,st2=wrap(t,S,Ee,SKIP_PY)
        if st2!='ok': bad.append((pid,no,S,os.path.basename(f),st2))
        elif WRITE: open(f,'w',encoding='utf-8').write(nt)
for x in bad: print('NG',*x)
print('changed lessons',len(changed),sorted(changed))
if WRITE:
    s=s[:m.start(1)]+json.dumps(P,ensure_ascii=False,indent=1)+s[m.end(1):]
    open(src,'w',encoding='utf-8').write(s)
    json.dump(sorted(changed),open('/tmp/quote_changed.json','w'))
