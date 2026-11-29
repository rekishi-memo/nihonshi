# 使い方: python3 build.py <name>  → scene_<name>.js・aud_<name>.json・narr_<name>.m4a から <name>.html をつくる
import json,base64,sys,re
name=sys.argv[1]
h=open('player.html').read()
sc=open(f'scene_{name}.js').read()
title=re.search(r"title:'([^']*)'",sc[sc.index('const VIDEO='):]).group(1)
h=h.replace('/*TITLE*/',title)
MAPS={'kentoshi':'map_ea.json','emishi':'map_tohoku.json'}
m=json.load(open(MAPS.get(name,'map.json')))
h=h.replace('/*MAPDATA*/','const MAPDATA='+json.dumps(m)+';const AUD='+open(f'aud_{name}.json').read()+';const NARR="'+base64.b64encode(open(f'narr_{name}.m4a','rb').read()).decode()+'";')
art=open('art.js').read()+'\n'+(open(f'art_{name}.js').read() if __import__('os').path.exists(f'art_{name}.js') else '')
for k,v in [('ART',art),('SCENE',sc),('PLAYER',open('player.js').read())]:h=h.replace(f'/*{k}*/',v)
open(f'{name}.html','w').write(h);print(name,len(h))
