# 使い方: <venv>/bin/python tts3.py <VOICEVOX のフォルダ> <name>
#   scene_<name>.js から書き出した beats_<name>.json を読み、区切りごとに声を作って narr_<name>.m4a と aud_<name>.json をつくる
import sys,os,json,wave,io,dataclasses,subprocess
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
VV,name=sys.argv[1],sys.argv[2];SR=24000
VVM={14:'1',81:'15',53:'12',21:'4',11:'4',13:'15',41:'10',12:'9',42:'10',52:'12',33:'9',84:'15'}
J=json.load(open(f'beats_{name}.json'));B=J['beats'];CAST=J['cast']
ort=Onnxruntime.load_once(filename=os.path.join(VV,'voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3'))
syn=Synthesizer(ort,OpenJtalk(os.path.join(VV,'open_jtalk_dic_utf_8-1.11')),cpu_num_threads=os.cpu_count() or 4)
for f in sorted({VVM[v[0]] for v in CAST.values()}):
    with VoiceModelFile.open(os.path.join(VV,'models',f+'.vvm')) as m: syn.load_voice_model(m)
def synth(text,sid,spd):
    q=syn.create_audio_query(text,sid);q=dataclasses.replace(q,speed_scale=spd,pre_phoneme_length=0.04,post_phoneme_length=0.08)
    with wave.open(io.BytesIO(syn.synthesis(q,sid))) as f: return f.readframes(f.getnframes()),q.kana
out={};segs=[];t=0.0;prev=None;kanas=[]
for b in B:
    if b['kind']=='s': d=b['d'];out[b['id']]={'d':d,'cues':[]};t+=d;prev='s';continue
    sid,spd=CAST[b.get('who') or 'narr']
    lead=0.05 if b['kind']=='l' else (0.4 if prev=='s' else 0.15)
    cues=[];pos=lead;pcm=[]
    for p in b['parts']:
        a,kana=synth(p,sid,spd);kanas.append(f"{b['id']}: {kana}");cues.append(round(pos,3));pcm.append((pos,a));pos+=len(a)/2/SR+0.04
    d=max(b['min'],pos+0.25)
    out[b['id']]={'d':round(d,3),'cues':cues};segs+=[(t+o,a) for o,a in pcm];t+=d;prev=b['kind']
buf=bytearray(b'\0\0'*int(SR*(t+0.2)))
for st,a in segs:
    o=int(SR*st)*2;buf[o:o+len(a)]=a
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','40k','-movflags','+faststart',f'narr_{name}.m4a'],input=bytes(buf),check=True)
json.dump({'beats':out},open(f'aud_{name}.json','w'),ensure_ascii=False)
open(f'kana_{name}.txt','w').write('\n'.join(kanas))
print(name,'total',round(t,1),'s',os.path.getsize(f'narr_{name}.m4a')//1024,'KB')
