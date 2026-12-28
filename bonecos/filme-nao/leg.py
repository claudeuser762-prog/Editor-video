# leg.py P N : tempos por palavra no filme inteiro -> leg_P.json
import json,sys,subprocess,numpy as np,re
from faster_whisper import WhisperModel
A0,N0=map(int,sys.argv[1:3]);M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1,local_files_only=True)
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],capture_output=True,text=True).stdout)
T=json.load(open('tempo.json'))['sh'];a=np.load('audio/voz.npy').astype(np.float32);SR=48000;G=[]
it=[(id,w,tx,s['t']+u,d) for (id,l,o),s in zip(R,T) for (w,tx),(q,u,d) in zip(l,s['l'])]
nz=lambda z:re.sub(r'[^a-z]','',z.lower())
for id,w,tx,t0,d in it[A0::N0]:
    x=a[int(t0*SR):int((t0+d)*SR)];x=x[:len(x)//3*3].reshape(-1,3).mean(1);x=x/max(1e-6,abs(x).max())*.7
    ws=[(y.word.strip(),y.start-.4,y.end-.4) for z in M.transcribe(np.pad(x,6400),language='en',beam_size=1,word_timestamps=True,condition_on_previous_text=False)[0] for y in z.words]
    P=tx.split();ini=max(0,ws[0][1]) if ws else 0;fim=min(d,ws[-1][2]) if ws else d
    car=np.cumsum([0]+[len(p)+2+(4 if p[-1] in '.!?,' else 0) for p in P]);an={0:ini};j=0
    for i,p in enumerate(P):
        for k in range(j,min(j+4,len(ws))):
            if nz(ws[k][0])==nz(p) and nz(p):an[i]=max(0,ws[k][1]);j=k+1;break
    ks=sorted(an);an[len(P)]=max(fim,max(an.values())+.05);ks.append(len(P))
    for A,B in zip(ks,ks[1:]):
        for i in range(A+1,B):an[i]=an[A]+(an[B]-an[A])*(car[i]-car[A])/(car[B]-car[A])
    for i in range(1,len(P)):an[i]=max(an[i],an[i-1]+.05)
    # grupos: ate 6 palavras / 30 letras, quebra na pontuacao; nao deixa palavra sozinha no fim
    g=[];cur=[]
    for i,p in enumerate(P):
        cur.append([p,round(t0+an[i],3)]);L=sum(len(c[0])+1 for c in cur);falta=len(P)-i-1
        if p[-1] in '.!?' or (p[-1]==',' and L>12) or L+(len(P[i+1])if falta else 0)>30 or len(cur)==6:g.append(cur);cur=[]
    if cur:g.append(cur)
    for i in range(len(g)-1,0,-1):
        if len(g[i])==1 and g[i-1][-1][0][-1] not in '.!?,' and len(g[i-1])>2:g[i].insert(0,g[i-1].pop())
    for i,c in enumerate(g):G.append({'id':id,'a':round(c[0][1]-.04,3),'b':round(g[i+1][0][1]-.04 if i+1<len(g) else t0+d+.25,3),'p':c})
json.dump(G,open(f'leg_{A0}.json','w'))
