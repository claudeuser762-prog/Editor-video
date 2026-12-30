"""ouve_final.py P N : ouve cada fala no som ja misturado e compara com o texto."""
import sys;P,N=map(int,sys.argv[1:3]);src=open('voz.py').read();exec(src[src.index('def num(n)'):src.index('def liga()')],globals().update({'re':__import__('re')}) or globals())
import json,subprocess,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
from misaki import en,espeak
g=en.G2P(trf=False,british=False,fallback=espeak.EspeakFallback(british=False));fon=lambda t:re.sub(r'[^\w]','',g(t)[0]).replace('ˈ','').replace('ˌ','')
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1)
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],capture_output=True,text=True).stdout);a,sr=sf.read('audio/final.wav');a=a.mean(1) if a.ndim>1 else a
it=[(id,i,tx,s['t']+q[1],q[2]) for (id,l,o),s in zip(R,json.load(open('tempo.json'))['sh']) for i,((w,tx),q) in enumerate(zip(l,s['l']))][P::N];o=[]
for id,i,tx,t,d in it:
    x=a[max(0,int((t-.12)*sr)):int((t+d+.12)*sr)];x=x[:len(x)//3*3].reshape(-1,3).mean(1).astype(np.float32);h=' '.join(z.text for z in M.transcribe(np.pad(x,8000),language='en',beam_size=1,condition_on_previous_text=False)[0]).strip()
    o.append([f'{id}_{i}',nz(h)==nz(tx) or fon(nz(h))==fon(nz(tx)),tx,h])
json.dump(o,open(f'final_{P}.json','w'))
