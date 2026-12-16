# 鎌倉の図の地形（本当の標高から描いた陰影つきの地形）をつくる（2026-12-16 ユーザー「リアルにしてよ」）
#   python3 kamakura_relief.py <タイルを置くフォルダ>   → tools/kamakura_relief.webp と tools/kamakura_coast.json
# 標高：Terrain Tiles（Mapzen、AWS Open Data。https://registry.opendata.aws/terrain-tiles/ 。日本は SRTM ほか）。
#   terrarium 形式の z14 タイル（1画素 約8m）をつなぎ、範囲を切りぬいて、陰影（北西から光）と高さの色で塗る。
#   海岸線（標高0m）は線（SVG）で上に描くので、座標を json に書く。miyako.kamakura() がこの二つを使う。
import sys,os,math,json,urllib.request
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
Z=14; BBOX=(139.519,139.592,35.293,35.343)   # 西・東・南・北
W=330.0; SC=3                                 # 図の幅（SVG の単位）と、画像の倍率
def gpx(lon,lat):
    n=2**Z*256; return (lon+180)/360*n,(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
def tiles(cache):
    x0,y0=gpx(BBOX[0],BBOX[3]); x1,y1=gpx(BBOX[1],BBOX[2])
    tx=range(int(x0//256),int(x1//256)+1); ty=range(int(y0//256),int(y1//256)+1)
    M=np.zeros((256*len(ty),256*len(tx)))
    for i,y in enumerate(ty):
        for j,x in enumerate(tx):
            f=os.path.join(cache,f't_{x}_{y}.png')
            if not os.path.exists(f): urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',f)
            a=np.asarray(Image.open(f).convert('RGB')).astype(float)
            M[i*256:(i+1)*256,j*256:(j+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    return M,(x0-tx[0]*256,y0-ty[0]*256,x1-tx[0]*256,y1-ty[0]*256)
def main(cache):
    M,(x0,y0,x1,y1)=tiles(cache)
    H=W*(y1-y0)/(x1-x0); w,h=int(W*SC),int(round(H*SC))
    im=Image.fromarray(M.astype(np.float32),'F').resize((w,h),Image.BICUBIC,box=(x0,y0,x1,y1))
    e=np.asarray(im).astype(float)
    k=np.exp(-np.arange(-4,5)**2/(2*1.4**2)); k/=k.sum()            # 拡大で出る細かい段をならす
    e=np.apply_along_axis(lambda v:np.convolve(np.pad(v,4,mode='edge'),k,'valid'),0,e)
    e=np.apply_along_axis(lambda v:np.convolve(np.pad(v,4,mode='edge'),k,'valid'),1,e)
    m=156543.03*math.cos(math.radians(35.32))/2**Z*(x1-x0)/w
    # 海と陸：標高の細かい乱れで海岸に点が出るので、小さな島・小さな水たまりは消す
    from scipy import ndimage
    landm=e>0.8
    landm=np.pad(landm,12,mode='edge'); landm=ndimage.binary_closing(landm,structure=np.ones((11,11)))[12:-12,12:-12]   # 海岸ぞいの、点のような海を消す
    lab,n=ndimage.label(landm); sz=ndimage.sum(landm,lab,range(1,n+1)); landm=np.isin(lab,1+np.where(sz>=400)[0])
    lab,n=ndimage.label(~landm); sz=ndimage.sum(~landm,lab,range(1,n+1)); landm=~np.isin(lab,1+np.where(sz>=400)[0])
    e=np.where(landm,np.maximum(e,1.0),np.minimum(e,0.0))   # 陸の中のくぼみ・海の中の出っぱりをならす（陰影に点が出ないように）
    g=ndimage.grey_closing(e,size=(13,13)); e=np.where(landm&(e<15),np.maximum(e,np.minimum(g,15)),e)   # 海岸の低い所にある、標高データの小さなくぼみをうめる
    gy,gx=np.gradient(e*2.2,m)                     # 起伏を2.2倍に（低い山なので）
    az,alt=math.radians(315),math.radians(40)
    slope=np.arctan(np.hypot(gx,gy)); asp=np.arctan2(-gx,gy)
    hs=np.sin(alt)*np.cos(slope)+np.cos(alt)*np.sin(slope)*np.cos(az-asp)
    hs=np.clip(hs,0,1)
    # 高さの色：平地は落ちついた灰青、山は緑（暗い画面でも、海・平地・山が見分けられるように）
    stops=[(0,(64,72,92)),(10,(66,76,90)),(30,(62,84,76)),(70,(66,98,70)),(120,(88,116,78)),(200,(120,136,96))]
    E=np.clip(e,0,200); col=np.zeros(e.shape+(3,))
    for (a0,ca),(b0,cb) in zip(stops,stops[1:]):
        t=np.clip((E-a0)/(b0-a0),0,1)[...,None]; sel=((E>=a0)&(E<=b0))[...,None]
        col=np.where(sel,np.array(ca)*(1-t)+np.array(cb)*t,col)
    shade=(0.5+0.8*hs)[...,None]
    land=np.clip(col*shade,0,255)
    sea=np.zeros_like(land)+np.array([15,22,38])
    out=np.where(landm[...,None],land,sea).astype(np.uint8)
    Image.fromarray(out,'RGB').save(os.path.join(HERE,'kamakura_relief.webp'),quality=82,method=6)
    # 海岸線を SVG の座標で（陸のかたちのふちを、少しならして）
    mk=ndimage.gaussian_filter(landm.astype(float),1.5)
    import contourpy
    cg=contourpy.contour_generator(z=mk,line_type='Separate')
    lines=[]
    for L in cg.lines(0.5):
        if len(L)<12: continue
        lines.append([[round(float(p[0])/SC,1),round(float(p[1])/SC,1)] for p in L[::2]])
    json.dump({'W':W,'H':round(H,1),'bbox':BBOX,'coast':lines},open(os.path.join(HERE,'kamakura_coast.json'),'w'))
    print('image',w,h,os.path.getsize(os.path.join(HERE,'kamakura_relief.webp'))//1024,'KB','coast lines',len(lines),sum(map(len,lines)))
if __name__=='__main__': main(sys.argv[1])
