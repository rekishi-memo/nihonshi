import os
import json,re,zlib,base64,sys
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
m=re.search(r'const DEFAULT_PACKS = (\[[\s\S]*?\n\]);',s)
packs=json.loads(m.group(1))
raw=json.dumps(packs,ensure_ascii=False,separators=(',',':')).encode('utf-8')
comp=zlib.compress(raw,9)
b64=base64.b64encode(comp).decode()
pako=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pako_inflate.min.js'),encoding='utf-8').read()
repl='const DEFAULT_PACKS = JSON.parse(pako.inflate(Uint8Array.from(atob("'+b64+'"),c=>c.charCodeAt(0)),{to:"string"}));'
t=s[:m.start()]+repl+s[m.end():]
# insert pako before the main app script (the one holding DEFAULT_PACKS)
i=t.rfind('<script>',0,m.start())
t=t[:i]+'<script>'+pako+'</script>\n'+t[i:]
# 版の番号（中身から決まる。同じ中身なら同じ番号）。アプリはこれを見て「新しい版があります」を出す（patch_update.py）
# 更新のお知らせ：APP_CHANGES の先頭（いちばん新しい版）の t を、head の meta に入れる。古い版のアプリは、これを「新しい版があります」と一緒に出す。
_c=re.search(r'/\*CHANGES-BEGIN\*/const APP_CHANGES=\[\s*\{[^}]*?t:\[([^\]]*)\]',t)
_chg='・'.join(re.findall(r'"([^"]*)"',_c.group(1))) if _c else ''
t=t.replace('__APP_CHANGES__',_chg.replace('&','&amp;').replace('"','&quot;').replace('<','&lt;'),1)
import hashlib
t=t.replace('__APP_BUILD__',hashlib.md5(t.encode('utf-8')).hexdigest()[:10],1)
open(out,'w',encoding='utf-8').write(t)
print('raw',len(raw),'b64',len(b64),'out',len(t.encode()))
