# tempos por palavra a partir da voz pura de cada short
import json,sys,subprocess,numpy as np,re
from faster_whisper import WhisperModel
n=sys.argv[1];M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1,local_files_only=True)
R=json.loads(subprocess.run(['node','-e',f'console.log(JSON.stringify(require("/home/user/sono/curto/s{n}/roteiro.js")))'],capture_output=True,text=True).stdout)
T=json.load(open(f's{n}/tempo.json'))['sh'];a=np.load(f's{n}/audio/voz.npy').astype(np.float32);SR=48000;G=[]
for (id,l,o),s in zip(R,T):
    for (w,tx),(q,u,d) in zip(l,s['l']):
        t0=s['t']+u;x=a[int(t0*SR):int((t0+d)*SR)];x=x[:len(x)//3*3].reshape(-1,3).mean(1);x=x/max(1e-6,abs(x).max())*.7
        ws=[(y.word.strip(),y.start-.4,y.end-.4) for z in M.transcribe(np.pad(x,6400),language='en',beam_size=1,word_timestamps=True,condition_on_previous_text=False)[0] for y in z.words]
        P=tx.split();ini=max(0,ws[0][1]) if ws else 0;fim=min(d,ws[-1][2]) if ws else d
        nz=lambda z:re.sub(r'[^a-z]','',z.lower())
        car=np.cumsum([0]+[len(p)+2+(4 if p[-1] in '.!?,' else 0) for p in P]);est=[ini+(fim-ini)*c/car[-1] for c in car[:-1]]
        # ancora nas palavras reconhecidas iguais, interpola o resto
        an={0:ini};j=0
        for i,p in enumerate(P):
            for k in range(j,min(j+4,len(ws))):
                if nz(ws[k][0])==nz(p) and nz(p):an[i]=max(0,ws[k][1]);j=k+1;break
        ks=sorted(an);an[len(P)]=fim;ks.append(len(P))
        for A,B in zip(ks,ks[1:]):
            for i in range(A+1,B):an[i]=an[A]+(an[B]-an[A])*(car[i]-car[A])/(car[B]-car[A])
        for i in range(1,len(P)):an[i]=max(an[i],an[i-1]+.05)
        g=[];cur=[]
        for i,p in enumerate(P):
            cur.append([p.upper(),round(t0+an[i],2)])
            if len(cur)==3 or p[-1] in '.!?,' or sum(len(c[0]) for c in cur)>13:g.append(cur);cur=[]
        if cur:g.append(cur)
        for i,c in enumerate(g):G.append({'a':c[0][1]-.04,'b':g[i+1][0][1]-.04 if i+1<len(g) else round(t0+d+.2,2),'p':c})
G.sort(key=lambda g:g['a'])
for x,y in zip(G,G[1:]):x['b']=round(min(x['b'],y['a']),2)
json.dump(G,open(f's{n}/leg.json','w'));print(n,len(G),'grupos')
