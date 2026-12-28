import sys,json,numpy as np,wave,subprocess
sys.argv=[0,'0','1','small.en','NADA']+sys.argv[1:]
exec(open('/tmp/claude-0/s/478502369146/scratchpad/tts/confere2.py').read())
import subprocess as _s
F={f'{i}_{k}':x[1] for i,l,o in json.loads(_s.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],capture_output=True,text=True).stdout) for k,x in enumerate(l)}
P,N=map(int,sys.argv[5:7])
w=wave.open('audio/final.wav');c=w.getnchannels();a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,c).mean(1)/32768
T=json.load(open('tempo.json'))['sh'];it=[(s,i,l) for s in T for i,l in enumerate(s['l'])]
for s,i,(q,u,d) in it[P::N]:
    x=a[int((s['t']+u-.12)*48000):int((s['t']+u+d+.12)*48000)];x=x[:len(x)//3*3].reshape(-1,3).mean(1).astype(np.float32)
    t=' '.join(y.text for y in M.transcribe(np.pad(x,8000),language='en',beam_size=1,condition_on_previous_text=False,without_timestamps=True)[0]).strip();n=f"{s['id']}_{i}"
    print('ok ' if nz(t)==nz(F[n]) else 'XX ',n,F[n],'|',t,flush=True)
