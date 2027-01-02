#!/usr/bin/env python3
"""Regua: mede ritmo, historia e imagem, da nota e guarda em notas.json para o proximo video melhorar.
  python3 regua.py PASTA texto   so roteiro e som (roda sozinho antes de desenhar)
  python3 regua.py PASTA         tudo, com o video pronto; grava a nota
As faixas sao um alvo de trabalho, nao prova de alcance: saem de roteiros virais medidos e do gosto do dono (longo calmo)."""
import sys,json,re,os,subprocess,statistics as st
AQUI=os.path.dirname(os.path.abspath(__file__));NOTAS=AQUI+'/notas.json'
#          nome: (short min,max) (longo min,max) tolerancia, o que fazer
F={'palavras por minuto':((130,195),(125,165),40,'encurtar o silencio ("pausa" em textos.json) ou escrever mais fala; nunca acelerar a voz'),
'pausa tipica (s)':((.15,.5),(.3,1.05),.6,'"pausa":0.45 no short ou 1.0 no longo; "respira":1 so nos planos de emocao'),
'palavras por frase':((5,9),(5,9),3,'juntar frases picadas; a frase tipica tem 5 a 7 palavras'),
'frases de ate 4 palavras (%)':((15,45),(15,45),30,'deixar as frases curtinhas so para os picos'),
'volta do comeco no fim':((2,99),(4,99),4,'o que aparece no primeiro terco tem de voltar no ultimo; se nao volta, cortar'),
'sons por minuto':((12,999),(6,999),8,'um som para o que entra, bate ou muda, e "amb" para o lugar'),
'movimento entre quadros':((2.5,12),(1.8,9),2,'camera entrando de ponta a ponta, fundo vivo, segundo gesto no plano'),
'quadros quase parados (%)':((0,5),(0,6),15,'mover camera, fundo ou pessoa; ou cortar antes'),
'detalhe na imagem (%)':((9,22),(9,22),6,'encher o fundo: objetos, textura, gente; evitar boneco em chao vazio')}
VAZIAS=set("about after again always and another anybody anything around back because been before being best better both came can't come could couldn't day did didn't does doesn't doing don't down each even ever every everybody everything first from get getting going gone good got had has have he's here him his how i'm i've into it's its just keep kept know last left let like little long look made make many maybe more most much must need never next night nobody nothing now off okay once one only other our out over really right said same say see she she's should some somebody something still stop such sure take tell than that that's the their them then there there's these they they're thing things think this those three through time told too took two under until upon very wait want wanted was wasn't way we're well went were what what's when where which while who why will with without won't would yeah year years yes yet you you're your".split())
def texto(P):
    R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],cwd=P,capture_output=True,text=True,check=True).stdout)
    T=json.load(open(P+'/.obra/tempo.json'));M={}
    L=[y[1] for x in R for y in x[1]];n=T.get('fx');n=sum(len(x[2].get('sfx',[])) for x in R) if n is None else n
    M['sons por minuto']=round(n/T['end']*60,1)
    if sum(len(l.split()) for l in L)<20:return M,[]
    f=[(z['t']+u,z['t']+u+d) for z in T['sh'] for _,u,d in z['l']];g=[b[0]-a[1] for a,b in zip(f,f[1:])]
    s=[len(re.findall(r"[\w'’-]+",q)) for l in L for q in re.split(r'(?<=[.!?…])\s+',l)];s=[q for q in s if q]
    w=[q for l in L for q in re.findall(r"[a-z']+",l.lower().replace('’',"'"))]
    M['palavras por minuto']=round(len(w)/T['end']*60);M['pausa tipica (s)']=round(st.median(g),2);M['palavras por frase']=st.median(s);M['frases de ate 4 palavras (%)']=round(sum(q<=4 for q in s)/len(s)*100)
    c=lambda q:{x for x in q if len(x)>3 and x not in VAZIAS};n=len(w);ini=c(w[:n//3]);fim=c(w[-max(12,n//5):]);M['volta do comeco no fim']=len(ini&fim)
    so={x for x in ini if w.count(x)>1 and x not in w[n//3:]}
    return M,[('voltam no fim',sorted(ini&fim)[:12]),('repetidos no comeco e depois esquecidos',sorted(so)[:12])]
def trecho(V,HZ,t0,d):
    import numpy as np
    W,H=(480,270) if HZ else (270,480);p=subprocess.Popen(['ffmpeg','-v','error','-threads','1',*(['-ss',f'{t0:.2f}','-t',str(d)] if d else []),'-i',V,'-vf',f'scale={W}:{H}','-pix_fmt','gray','-f','rawvideo','-'],stdout=subprocess.PIPE);a=None;m=[];e=[];i=0
    while len(b:=p.stdout.read(W*H))==W*H:
        q=np.frombuffer(b,np.uint8).reshape(H,W).astype(np.float32)
        if a is not None:m.append(float(np.abs(q-a).mean()))
        if i%12==0:e.append(float((np.hypot(np.diff(q,axis=0)[:,:-1],np.diff(q,axis=1)[:-1])>25).mean()))
        a=q;i+=1
    return m,e
def imagem(V,HZ):  # video longo: 16 trechos de 6 s espalhados por igual; short: inteiro
    from concurrent.futures import ThreadPoolExecutor
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',V],capture_output=True,text=True,check=True).stdout)
    J=[(0,0)] if D<150 else [(i*(D-6)/15,6) for i in range(16)]
    with ThreadPoolExecutor(3) as x:R=list(x.map(lambda j:trecho(V,HZ,*j),J))
    m=[v for r in R for v in r[0]];e=[v for r in R for v in r[1]]
    return {'movimento entre quadros':round(st.median(m),2),'quadros quase parados (%)':round(sum(x<.6 for x in m)/len(m)*100),'detalhe na imagem (%)':round(sum(e)/len(e)*100,1)}
def nota(k,v,HZ):
    lo,hi=F[k][HZ];return round(100*max(0,1-max(lo-v,v-hi,0)/F[k][2]))
def medir(P,so_texto=False):
    TX=json.load(open(P+'/textos.json'));HZ=TX.get('formato')=='horizontal';M,I=texto(P)
    if not so_texto:M|=imagem(f"{P}/entrega/{TX['arquivo']}.mp4",HZ)
    N={k:nota(k,v,HZ) for k,v in M.items()};tot=round(sum(N.values())/len(N))
    print(f"\nREGUA {'(roteiro e som)' if so_texto else ''} {os.path.basename(P)}: {tot} de 100")
    for k in sorted(N,key=N.get):
        lo,hi=F[k][HZ];print(f"  {N[k]:3d}  {k}: {M[k]} (alvo {lo} a {hi})"+(f" -> {F[k][3]}" if N[k]<85 else ''))
    for a,b in I:print(f'       {a}: '+(', '.join(b) or 'nada'))
    if so_texto:return
    import fcntl;tr=open(AQUI+'/.notas.trava','w');fcntl.flock(tr,fcntl.LOCK_EX)
    L=json.load(open(NOTAS)) if os.path.exists(NOTAS) else [];nome=os.path.basename(P)
    L=[x for x in L if x['video']!=nome]+[{'video':nome,'longo':HZ,'nota':tot,'medidas':M}];json.dump(L,open(NOTAS,'w'),indent=1,ensure_ascii=False)
    A=[x for x in L if x['longo']==HZ];print('  historico:',', '.join(f"{x['video']} {x['nota']}" for x in A[-6:]))
if __name__=='__main__':medir(os.path.abspath(sys.argv[1]),sys.argv[2:]==['texto'])
