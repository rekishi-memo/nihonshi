# Safari と同じ系統のエンジン（WebKitGTK）でアプリを開いて、JS を順に流し、画面を PNG に撮る（2026-12-16）。
# 入れ方：apt-get install -y gir1.2-webkit2-4.1 python3-gi python3-gi-cairo xvfb xauth dbus-x11
# 使い方（python は /usr/bin/python3.12。/usr/local の python3 では gi が読めない）：
#   cd /tmp && xvfb-run -a /usr/bin/python3.12 wk_shot.py 1180 820 x '[["JS の式",待つms],["SNAP:/path/a.png",100]]'
#   localhost:8765 に http.server を立てておく。"SIZE:w,h" で窓の大きさを変える（小さくはできないことがある）。
import sys, json, gi
gi.require_version('WebKit2','4.1'); import cairo; gi.require_version('Gtk','3.0')
from gi.repository import WebKit2, Gtk, GLib
W,H,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
steps=json.loads(sys.argv[4])  # list of [js, wait_ms]
win=Gtk.OffscreenWindow(); win.set_default_size(W,H)
wv=WebKit2.WebView(); st=wv.get_settings(); st.set_enable_developer_extras(True)
win.add(wv); win.show_all()
res=[]
def snap(name,cb):
    def done(o,r):
        try:
            surf=o.get_snapshot_finish(r); surf.write_to_png(name)
        except Exception as e: print('snaperr',e)
        cb()
    wv.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,done)
def run(i):
    if i>=len(steps): Gtk.main_quit(); return
    js,wait=steps[i]
    if js.startswith('SIZE:'):
        a,b=map(int,js[5:].split(','));win.resize(a,b);wv.set_size_request(a,b);GLib.timeout_add(wait,lambda:(run(i+1),False)[1]);return
    if js.startswith('SNAP:'):
        snap(js[5:],lambda: GLib.timeout_add(wait,lambda:(run(i+1),False)[1])); return
    def done(o,r):
        try:
            v=o.evaluate_javascript_finish(r); print('JS',i,v.to_string() if v else None)
        except Exception as e: print('JSERR',i,e)
        GLib.timeout_add(wait,lambda:(run(i+1),False)[1])
    wv.evaluate_javascript(js,-1,None,None,None,done)
started=[0]
def loaded(w,ev):
    if ev==WebKit2.LoadEvent.FINISHED and not started[0]:
        started[0]=1; GLib.timeout_add(2500,lambda:(run(0),False)[1])
wv.connect('load-changed',loaded)
wv.load_uri('http://localhost:8765/index.html')
GLib.timeout_add(120000,Gtk.main_quit)
Gtk.main()
