"""ver.py VIDEO PASTA [segundos] : le o video de referencia quadro por quadro e escreve a receita da edicao."""
import sys,os,json,subprocess,numpy as np,cv2
import multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
SR=44100
def sonda(v):
    j=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',v],capture_output=True,text=True,check=True).stdout)
    s=[z for z in j['streams'] if z['codec_type']=='video'][0];a,b=map(int,s['avg_frame_rate'].split('/'));f=a/max(b,1)
    return int(s['width']),int(s['height']),min((24,25,30),key=lambda q:abs(q-f)) if f<45 else 30,float(j['format']['duration']),any(z['codec_type']=='audio' for z in j['streams'])
def quadros(v,w,h,fps,d,a=0):
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(d),'-i',v,'-vf',f'fps={fps},scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True,check=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,h,w,3)
def blocos(a,b,n=8):  # parte da tela que mudou (resiste a troca de legenda)
    d=cv2.absdiff(a,b).max(2).astype(np.float32);return float((cv2.resize(d,(n,n),interpolation=cv2.INTER_AREA)>17).mean())
def cortes(F,fps):
    P=[cv2.GaussianBlur(cv2.resize(f,(64,64),interpolation=cv2.INTER_AREA),(5,5),0) for f in F];n=len(P)
    b=np.array([0]+[blocos(P[i],P[i-1]) for i in range(1,n)]);m=np.array([0]+[float(cv2.absdiff(P[i],P[i-1]).mean()) for i in range(1,n)]);L=np.array([p.mean() for p in P])
    C=[]
    for i in range(1,n):
        viz=np.r_[m[max(1,i-7):i],m[i+1:i+8]];base=np.median(viz) if len(viz) else 0
        if b[i]>.3 and m[i]>max(7,3*base) and m[i]>=m[max(1,i-2):i+3].max():C.append([i,'corte'])
    # fusao: antes e depois sao diferentes, sem salto, e o meio e a mistura dos dois
    k=max(4,round(.28*fps));i=k
    while i<n-k:
        if not any(abs(c-i)<=k for c,_ in C) and blocos(P[i-k],P[i+k])>.6:
            a,z,q=[x.astype(np.float32) for x in(P[i-k],P[i+k],P[i])];dif=np.abs(a-z).mean();e=min(np.abs(q-(a*(1-t)+z*t)).mean() for t in(.3,.4,.5,.6,.7))
            if dif>16 and e<.22*dif:C.append([i,'fusao']);i+=k*2;continue
        i+=1
    C.sort();r=[]
    for c,t in C:
        a,z=max(0,c-round(.25*fps)),min(n,c+round(.25*fps)+1);fo=np.median(np.r_[L[max(0,a-8):a],L[z:z+8]]) if n>20 else L.mean();j=L[a:z]
        if j.max()>205 and j.max()>fo+45:t='branco'
        elif j.min()<9 and j.min()<fo-14:t='preto'
        if r and c-r[-1][0]<max(3,.12*fps):
            if t!='corte':r[-1][1]=t
            continue
        r.append([c,t])
    return r,L,b
def mesma(A,B,tx):  # a cena continua? devolve (parecida, salto de escala)
    H,W=A.shape[:2];M=np.full((H,W),255,np.uint8)
    for a,b in tx:M[max(0,int(a*H)):int(b*H)]=0
    n=lambda x:cv2.createCLAHE(3,(4,4)).apply(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY));a,b=n(A),n(B);o=cv2.ORB_create(500,fastThreshold=6);k1,d1=o.detectAndCompute(a,M);k2,d2=o.detectAndCompute(b,M)
    if d1 is None or d2 is None or len(k1)<15 or len(k2)<15:return False,1
    m=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True).match(d1,d2);m=[q for q in m if q.distance<50]
    if len(m)<14:return False,1
    T,i=cv2.estimateAffinePartial2D(np.float32([k1[q.queryIdx].pt for q in m]),np.float32([k2[q.trainIdx].pt for q in m]),ransacReprojThreshold=3)
    if T is None or i.sum()<14 or i.mean()<.45:return False,1
    w=cv2.warpAffine(a,T,(W,H));v=(cv2.warpAffine(M,T,(W,H))>0)&(M>0)
    df=cv2.resize(cv2.absdiff(cv2.GaussianBlur(w,(7,7),0),cv2.GaussianBlur(b,(7,7),0))*v.astype(np.uint8),(8,8),interpolation=cv2.INTER_AREA);mesma.novo=float((df>32).mean())  # algo novo entrou na cena
    return (mesma.novo<.12 and v.mean()>.3 and np.corrcoef(cv2.GaussianBlur(w,(7,7),0)[v],cv2.GaussianBlur(b,(7,7),0)[v])[0,1]>.8),float(np.hypot(T[0,0],T[1,0]))
def limpa(C,F,fps,tx):
    r=[];n=len(F)
    for c,t in C:
        if t=='fusao':
            if mesma(F[max(0,c-round(.28*fps))],F[min(n-1,c+round(.28*fps))],tx)[0]:continue
        elif t=='corte':
            ok,e=mesma(F[c-1],F[min(n-1,c+2)],tx)
            if ok and .94<e<1.06:
                k=round(.5*fps)
                if c>k and c+k<n and not mesma(F[c-k],F[c+k],tx)[0] and blocos(F[c-k],F[c+k])>.6 and not any(0<abs(q-c)<=k for q,_ in C):t='fusao'
                else:continue
        if r and c-r[-1][0]<.2*fps and t=='corte' and F[r[-1][0]:c].mean()<40:r[-1][1]='preto';continue
        r.append([c,t])
    return [q for q in r if n-q[0]>=3]
def moldura(X,texto=(),perto=None):  # perto = altura das bordas nos outros planos; fundo borrado ou barras em volta de uma janela: duas linhas retas, de ponta a ponta, nitido dentro e liso fora
    g=np.stack([cv2.cvtColor(x,cv2.COLOR_BGR2GRAY) for x in X]).astype(np.float32);e=np.stack([np.abs(cv2.Laplacian(x,cv2.CV_32F)) for x in g]).mean(0);med=g.mean(0)
    def acha(m,en,tx):
        n,w=m.shape;d=np.abs(m[4:]-m[:-4])>(3 if perto else 8);f=np.zeros(n);k=max(6,w//14);f[2:-2]=np.minimum(d.mean(1),np.minimum(d[:,:k].mean(1),d[:,-k:].mean(1))+.25)
        pe=en.mean(1);ok=np.ones(n,bool)
        for a,b in tx:ok[max(0,int(a*n)):int(b*n)]=False
        if perto:
            y=[int(np.clip(round(q*n),6,n-7)) for q in perto];r=max(4,round(.035*n));i,j=[max(range(max(2,q-r),min(n-2,q+r+1)),key=lambda t:f[t]) for q in y];return (i,j) if min(f[i],f[j])>=.22 and max(f[i],f[j])>=.4 and np.median(pe[4:i-4])<.6*np.median(pe[i+4:j-4])+.3 else None
        A=[i for i in range(int(.06*n),int(.42*n)) if f[i]>=.5 and f[i]==f[max(0,i-3):i+4].max()];B=[i for i in range(int(.58*n),int(.94*n)) if f[i]>=.5 and f[i]==f[i-3:i+4].max()];best=(0,None)
        for i in A:
            for j in B:
                if abs(i+j-n)>.12*n:continue
                t=np.zeros(n,bool);t[int(.03*n):i-4]=True;t[j+4:int(.97*n)]=True;t&=ok
                if t.sum()<6:continue
                fora,den=np.median(pe[t]),np.median(pe[i+4:j-4])
                if fora<.4*den and fora<5:
                    q=f[i]+f[j]+(1-fora/den)
                    if q>best[0]:best=(q,(i,j))
        return best[1]
    H,W=med.shape;v=acha(med,e,texto);u=None if v or perto else acha(med.T,e.T,())
    if not v and not u:return [0,0,1,1],'cheio'
    fora=np.concatenate([med[:v[0]-4].ravel(),med[v[1]+4:].ravel()]) if v else np.concatenate([med[:,:u[0]-4].ravel(),med[:,u[1]+4:].ravel()])
    if v and texto:M=np.ones(H,bool);M[v[0]-4:v[1]+4]=False;[M.__setitem__(slice(max(0,int(a*H)),int(b*H)),False) for a,b in texto];fora=med[M].ravel()
    cx=[0,round(v[0]/H,3),1,round(v[1]/H,3)] if v else [round(u[0]/W,3),0,round(u[1]/W,3),1]
    return cx,('barras' if fora.std()<7 else 'borrado')
def camera(X,cx,texto):
    n=len(X);H,W=X[0].shape[:2];g=[cv2.cvtColor(x,cv2.COLOR_BGR2GRAY) for x in X];M=np.zeros((H,W),np.uint8);x0,y0,x1,y1=[int(a*b) for a,b in zip(cx,(W,H,W,H))];M[y0+3:y1-3,x0+3:x1-3]=255
    for a,b in texto:M[max(0,int((a-.01)*H)):int((b+.01)*H)]=0
    cur=np.eye(3);r=[[1,0,0,0]];conf=[]
    for i in range(1,n):
        p=cv2.goodFeaturesToTrack(g[i-1],160,.01,6,mask=M);A=None
        if p is not None and len(p)>10:
            q,s,_=cv2.calcOpticalFlowPyrLK(g[i-1],g[i],p,None,winSize=(15,15),maxLevel=2);k=s.ravel()==1
            if k.sum()>8:
                A,inl=cv2.estimateAffinePartial2D(p[k]-[W/2,H/2],q[k]-[W/2,H/2],ransacReprojThreshold=.6);conf.append(float(inl.mean()) if inl is not None else 0)
                if A is None or inl.mean()<.4:A=None
        if A is not None:
            s_=np.hypot(A[0,0],A[1,0])
            if .9<s_<1.11:cur=np.vstack([A,[0,0,1]])@cur
        r.append([float(np.hypot(cur[0,0],cur[1,0])),float(cur[0,2]/W),float(cur[1,2]/H),float(np.degrees(np.arctan2(cur[1,0],cur[0,0])))])
    r=np.array(r)
    if n>6:
        q=np.pad(r,((1,1),(0,0)),'edge');liso=(q[:-2]+q[1:-1]+q[2:])/3;r=liso
    return r,float(np.mean(conf) if conf else 0)
def cor(X,cx):
    H,W=X[0].shape[:2];x0,y0,x1,y1=[int(a*b) for a,b in zip(cx,(W,H,W,H))];l=np.concatenate([cv2.cvtColor(x[y0:y1:2,x0:x1:2],cv2.COLOR_BGR2LAB).reshape(-1,3) for x in X]).astype(np.float32)
    return {'media':[round(float(a),1) for a in l.mean(0)],'desvio':[round(float(a),1) for a in l.std(0)]}
_o=None
def le(a):
    global _o
    if _o is None:
        cv2.setNumThreads(1);from rapidocr_onnxruntime import RapidOCR;_o=RapidOCR(intra_op_num_threads=1,inter_op_num_threads=1)
    t,im=a;h,w=im.shape[:2];r,_=_o(im,use_cls=False);o=[]
    for bx,tx,cf in r or []:
        b=np.array(bx);x0,y0,x1,y1=b[:,0].min(),b[:,1].min(),b[:,0].max(),b[:,1].max()
        if cf<.6 or len(tx.strip())<2:continue
        z=im[max(0,int(y0)):int(y1)+1,max(0,int(x0)):int(x1)+1]
        if z.size==0:continue
        hsv=cv2.cvtColor(z,cv2.COLOR_BGR2HSV).reshape(-1,3);px=z.reshape(-1,3);cl=hsv[:,2]>185;br=cl&(hsv[:,1]<70);sat=cl&(hsv[:,1]>110);esc=float((hsv[:,2]<60).mean())
        o.append({'x':[float(x0/w),float(x1/w)],'y':[float(y0/h),float(y1/h)],'s':tx.strip(),'claro':float(br.mean()),'vivo':float(sat.mean()),'escuro':esc,'cv':[int(q) for q in np.median(px[sat],0)[::-1]] if sat.sum()>20 else None})
    return t,o
def barra(F,fps):  # barra de progresso colada em cima ou embaixo
    n,(H,W)=len(F),F[0].shape[:2];ix=np.linspace(n*.06,n-2,24).astype(int);best=None
    for y in [*range(0,max(3,int(.03*H))),*range(int(.97*H),H)]:
        X=np.stack([F[i][y] for i in ix]).astype(np.float32);c=np.median(X[:,1:4].reshape(-1,3),0)
        if c.max()-c.min()<60:continue
        w=np.array([int(np.argmax(np.r_[np.abs(x-c).max(1)>45,True])) for x in X])/W;a,b=np.polyfit(ix/fps,w,1);e=float(np.abs(a*ix/fps+b-w).mean())
        if a>0 and abs(b)<.03 and e<.012 and w[-1]-w[0]>.12:best=best or [y,y,c,a];best[1]=y
    return best and {'y':[round(best[0]/H,4),round((best[1]+1)/H,4)],'cor':[int(q) for q in best[2][::-1]],'por_segundo':round(float(best[3]),5)}
def legendas(v,W,H,fps,d,F):
    hh=min(H,960);ww=round(W*hh/H/2)*2;pas=2.5;Q=quadros(v,ww,hh,pas,d)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:T=list(x.map(le,[(i/pas,q) for i,q in enumerate(Q)],chunksize=4))
    # faixa da legenda: altura em que o texto muda muitas vezes
    b=np.zeros(50);vis=[set() for _ in b]
    for t,o in T:
        for z in o:
            k=int((z['y'][0]+z['y'][1])*25);k=min(49,max(0,k))
            if abs(sum(z['x'])/2-.5)<.22:vis[k].add(z['s'].lower())
    b=np.array([len(s) for s in vis],float);j=np.convolve(b,np.ones(5),'same');dif=len({z['s'].lower() for t,o in T for z in o})
    if j.max()<max(4,.12*d):return {'tem':False,'textos_na_cena':dif},[]
    c=int(j.argmax());y0,y1=(c-4)/50,(c+5)/50;G=[];ha=[];cl=[];vi=[];es=[];cv=[];lin=[];car=[];mx=0
    for t,o in T:
        l=sorted([z for z in o if y0<=sum(z['y'])/2<=y1 and z['x'][0]<.62 and z['x'][1]>.38],key=lambda z:z['y'][0]);s=' '.join(z['s'] for z in l)
        if l:
            ha+=[z['y'][1]-z['y'][0] for z in l];cl+=[z['claro'] for z in l];vi.append(max(z['vivo'] for z in l));es+=[z['escuro'] for z in l];cv+=[z['cv'] for z in l if z['cv']];lin.append(len(l));car+=[(z['x'][1]-z['x'][0])/max(1,len(z['s'])) for z in l];mx=max(mx,max(z['x'][1]-z['x'][0] for z in l))
        if s and G and G[-1]['z']==t-1/pas and parecido(G[-1]['texto'],s)>.72:G[-1]['z']=t;G[-1]['texto']=max(G[-1]['texto'],s,key=len);continue
        if s:G.append({'a':t,'z':t,'texto':s,'y':[l[0]['y'][0],l[-1]['y'][1]]})
    # troca exata: maior mudanca dentro da faixa
    fh=F[0].shape[0]
    def muda(a,z):
        i,k=max(1,int(a*fps)),min(len(F)-1,int(z*fps)+1);e=[float(cv2.absdiff(F[q][int(y0*fh):int(y1*fh)],F[q-1][int(y0*fh):int(y1*fh)]).mean()) for q in range(i,k+1)];return (i+int(np.argmax(e)))/fps if e else a
    for i,g in enumerate(G):
        g['a']=round(muda(max(0,g['a']-1/pas),g['a']),3) if g['a']>0 else 0
    for i,g in enumerate(G):g['z']=round(G[i+1]['a'] if i+1<len(G) and G[i+1]['a']-g['z']<.9 else min(d,muda(g['z'],min(d,g['z']+1/pas))),3)
    G=[g for g in G if g['z']-g['a']>.08];tx=''.join(g['texto'] for g in G);le_=[q for q in tx if q.isalpha()]
    viv=np.array(vi) if vi else np.zeros(1);des=float((viv>.05).mean())
    return {'tem':True,'y':round(float(np.median([sum(g['y'])/2 for g in G])),3),'altura':round(float(np.median(ha)),4),'linhas':int(round(np.median(lin))),'largura_max':round(float(np.clip(mx,.3,.94)),2),'letra':round(float(np.median(car)),4),'maiusculas':sum(q.isupper() for q in le_)/max(1,len(le_))>.7,'destaque':[int(q) for q in np.median(cv,0)] if des>.35 and cv else None,'contorno':float(np.median(es))>.16,'palavras_por_vez':round(float(np.median([max(len(g['texto'].split()),sum(q.isalnum() for q in g['texto'])/5.2) for g in G])),1),'duracao':round(float(np.median([g['z']-g['a'] for g in G])),2),'textos_na_cena':dif},G
def parecido(a,b):
    import difflib;return difflib.SequenceMatcher(None,a.lower(),b.lower()).ratio()
# ---------- som ----------
def lufs(x,sr=SR):
    if len(x)<sr//2:return -70.
    o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','ebur128=framelog=quiet','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode();import re;q=re.findall(r'I:\s+(-?[\d.]+|-inf)',o);return float(q[-1]) if q and q[-1]!='-inf' else -70.
def carrega(v,d,ch=2):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-t',str(d),'-i',v,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).T
def separa(x):
    import torch;from demucs.pretrained import get_model;from demucs.apply import apply_model
    torch.set_num_threads(4);m=get_model('htdemucs');m.eval();w=torch.tensor(np.array(x));r=w.mean(0);s=(w-r.mean())/(r.std()+1e-6)
    with torch.no_grad():o=apply_model(m,s[None],split=True,overlap=.1,shifts=0)[0]*(r.std()+1e-6)+r.mean()
    return {n:o[i].mean(0).numpy() for i,n in enumerate(m.sources)}
def espectro(x,n=2048,h=441):
    x=np.pad(x,(n//2,n//2));k=1+(len(x)-n)//h;i=np.arange(n)+h*np.arange(k)[:,None];return np.abs(np.fft.rfft(x[i]*np.hanning(n),axis=1)).astype(np.float32)
def transcreve(voz,d):
    """palavras faladas com tempo. O leitor as vezes pula uma janela inteira de 30 s: onde ha voz e nao veio texto, ouve de novo so aquele pedaco"""
    from faster_whisper import WhisperModel
    y=np.interp(np.arange(0,len(voz),SR/16000),np.arange(len(voz)),voz).astype(np.float32);W=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
    def ouve(z,t0,lg=None):
        g,inf=W.transcribe(z,beam_size=2,vad_filter=True,word_timestamps=True,condition_on_previous_text=False,language=lg);return [[w.word.strip(),round(t0+float(w.start),2),round(t0+float(w.end),2)] for s in g if s.no_speech_prob<.7 or s.avg_logprob>-.8 for w in s.words],inf.language
    pal,lg=ouve(y,0)
    if len(pal)<5:return pal,lg
    e=np.sqrt(np.convolve(y**2,np.ones(1600)/1600,'same')[::1600]);viva=e>.18*np.percentile(e,85);t=[0]+[w[2] for w in pal]+[len(y)/16000];u=[w[1] for w in pal]+[len(y)/16000]
    for a,b in [(a,b) for a,b in zip(t,u) if b-a>2.5]:
        if viva[int(a*10)+3:int(b*10)-3].mean()>.35:pal+=[w for w in ouve(y[int(a*16000):int(b*16000)],a,lg)[0] if a-.2<=w[1]<=b]
    return sorted(pal,key=lambda w:w[1]),lg
def som(v,d,C):
    x=carrega(v,d);m=x.mean(0)
    if np.abs(m).max()<1e-3:return {'tem':False}
    st=separa(x);voz,ins=st['vocals'],st['drums']+st['bass']+st['other'];R={'tem':True,'lufs':lufs(m)};dbv,dbi=lufs(voz),lufs(ins);R['voz_lufs'],R['musica_lufs']=dbv,dbi
    # fala
    pal,idioma=transcreve(voz,d);fr=[]
    for w in pal:
        if fr and w[1]-fr[-1]['z']<.32 and len(fr[-1]['s'].split())<16 and not fr[-1]['s'].endswith(('.','!','?')):fr[-1]['s']+=' '+w[0];fr[-1]['z']=w[2]
        else:fr.append({'a':w[1],'z':w[2],'s':w[0]})
    R['idioma']=idioma;R['falas']=fr;t=sum(f['z']-f['a'] for f in fr);R['palavras_por_min']=round(len(pal)/t*60) if t>1 else 0;R['silencio_na_fala']=round(1-t/d,2)
    if t>1:  # altura da voz
        f0=[]
        for f in fr[:25]:
            s=voz[int(f['a']*SR):int(f['z']*SR)][::4];sr=SR//4
            for i in range(0,len(s)-1200,1200):
                q=s[i:i+1200]-s[i:i+1200].mean()
                if q.std()<.01:continue
                a=np.correlate(q,q,'full')[1199:];lo,hi=sr//380,sr//70;k=lo+int(a[lo:hi].argmax())
                if a[k]>.45*a[0]:f0.append(sr/k)
        R['voz_hz']=round(float(np.median(f0))) if f0 else 0
    # musica: batida, tom, curva de volume
    E=espectro(ins);fl=np.maximum(0,np.diff(np.log1p(20*E),axis=0)).mean(1);fl-=np.convolve(fl,np.ones(60)/60,'same');fl=np.maximum(fl,0);ac=np.correlate(fl,fl,'full')[len(fl)-1:];lag=np.arange(len(ac));bp=6000/np.maximum(lag,1);pes=np.exp(-.5*(np.log2(bp/115)/.8)**2)*((bp>60)&(bp<190));k=int((ac*pes).argmax());R['bpm']=round(6000/max(k,1),1);R['batida_forca']=round(float(ac[k]/max(ac[0],1e-9)),2)
    fq=np.fft.rfftfreq(2048,1/SR);ok=(fq>70)&(fq<2000);pc=np.round(12*np.log2(fq[ok]/440)+69).astype(int)%12;H2=espectro(st['bass']+st['other']);ch=np.array([H2[:,ok][:,pc==p].sum() for p in range(12)]);ch=ch/ch.sum();mj=np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]);mn=np.array([6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
    b=max((float(np.corrcoef(ch,np.roll(p,i))[0,1]),i,n) for n,p in(('maior',mj),('menor',mn)) for i in range(12));R['tom']=[int(b[1]),b[2]]
    h=SR//2;env=np.array([np.sqrt((ins[i:i+h]**2).mean()) for i in range(0,len(ins)-h//2,h)]);R['musica_curva']=[round(float(a),2) for a in env/(np.percentile(env,90)+1e-9)];R['bateria']=round(float(np.sqrt((st['drums']**2).mean())/(np.sqrt((ins**2).mean())+1e-9)),2)
    # efeitos: ataques fortes fora da fala, com timbre
    z=st['drums']+st['other'];e=np.sqrt(np.convolve(z**2,np.ones(441)/441,'same')[::441]);le_=np.log(e+1e-4);at=np.r_[np.zeros(3),le_[3:]-le_[:-3]];lim=max(.9,np.percentile(at,97));pk=[];alto=np.percentile(e,70)
    for i in range(4,len(at)-4):
        if at[i]>lim and at[i]==at[i-4:i+5].max() and e[i:i+8].max()>alto*1.25:pk.append(i)
    ef=[]
    for i in pk:
        s=z[i*441:i*441+SR//2]
        if len(s)<4000:continue
        q=np.abs(np.fft.rfft(s[:8820]*np.hanning(len(s[:8820]))));f=np.fft.rfftfreq(len(s[:8820]),1/SR);cen=float((q*f).sum()/(q.sum()+1e-9));pl=float(np.exp(np.log(q+1e-9).mean())/(q.mean()+1e-9));ee=e[i:i+50];mxi=int(ee.argmax());dura=float((ee>ee.max()*.25).sum()/100)
        n='baque' if cen<900 else 'vup' if (pl>.25 and mxi>4) else 'clique' if dura<.12 and cen>2500 else 'ding' if pl<.12 and dura>.25 else 'pop' if dura<.2 else 'vup' if pl>.3 else 'baque'
        t=i/100;ef.append({'t':round(t,2),'som':n,'forca':round(float(ee.max()/(np.percentile(e,98)+1e-9)),2),'no_corte':bool(any(abs(t-c)<.13 for c in C))})
    R['efeitos']=ef;return R
def analisa(v,P,ate=0,quiet=False):
    os.makedirs(P,exist_ok=True);W,H,fps,D,au=sonda(v);d=min(D,ate) if ate else D;lado=384 if d<130 else 256;w=lado if W>=H else round(lado*W/H/2)*2;h=round(w*H/W/2)*2;F=quadros(v,w,h,fps,d);d=len(F)/fps;cv2.setNumThreads(4)
    C,L,b=cortes(F,fps)
    LG,G=legendas(v,W,H,fps,d,F);fx=[(LG['y']-.07,LG['y']+.07)] if LG['tem'] else [];S=[];C=limpa(C,F,fps,fx);cc=[0]+[c for c,_ in C]+[len(F)];tp=['inicio']+[t for _,t in C]
    for i in range(len(cc)-1):
        a,z=cc[i],cc[i+1];X=F[a:z];nn=len(X);me=X[min(2,nn-1):max(1,nn-2)] if nn>6 else X
        cx,tipo=moldura(me[::max(1,len(me)//5)],fx);r,cf=camera(list(X),cx,fx);q=r[-1];zps=(q[0]-1)/(nn/fps);tr=float(np.abs(np.diff(r[:,1:3],2,axis=0)).mean()) if nn>6 else 0
        mv='aproxima' if zps>.012 else 'afasta' if zps<-.012 else 'desliza' if np.hypot(q[1],q[2])>.018 else 'parado'
        S.append({'a':round(a/fps,3),'d':round(nn/fps,3),'entra':tp[i],'camera':mv,'tremor':round(tr,4),'confianca':round(cf,2),'janela':cx,'fundo':tipo,'cor':cor(list(me[::max(1,len(me)//4)]),cx),'curva':[[round(float(k),4) for k in u] for u in r],'mexe':round(float(np.mean(b[a+1:z])) if nn>1 else 0,3)})
    com=[s['janela'] for s in S if s['fundo']!='cheio' and s['janela'][0]==0]
    if len(com)>=.35*len(S):  # o video usa janela: procura de novo, com mais cuidado, nos planos escuros
        md=np.median([[c[1],c[3]] for c in com],0).tolist()
        for i,s in enumerate(S):
            if s['fundo']=='cheio':X=F[cc[i]:cc[i+1]];X=X[2:-2] if len(X)>6 else X;s['janela'],s['fundo']=moldura(X[::max(1,len(X)//5)],fx,md)
    # clarao e escuro, quadro a quadro, em volta das transicoes
    luz=[]
    for c,t in C:
        if t in('branco','preto'):
            a,z=max(0,c-round(.4*fps)),min(len(F),c+round(.4*fps)+1);fo=np.median(np.r_[L[max(0,a-10):a],L[z:z+10]])
            for i in range(a,z):
                q=(L[i]-fo)/(255-fo+1) if t=='branco' else (fo-L[i])/(fo+1)
                if q>.06:luz.append([i,t,round(float(min(1,q)),2)])
    A=som(v,d,[c/fps for c,_ in C]) if au else {'tem':False}
    ds=[s['d'] for s in S];rc={'video':os.path.basename(v),'w':W,'h':H,'fps':fps,'dur':round(d,3),'ritmo':{'planos':len(S),'media':round(float(np.mean(ds)),2),'mediana':round(float(np.median(ds)),2),'menor':min(ds),'maior':max(ds)},'planos':S,'luz':luz,'barra':barra(F,fps),'legenda':LG,'falas_na_tela':G,'som':A}
    json.dump(rc,open(P+'/receita.json','w'),ensure_ascii=False)
    # todos os quadros, um por linha
    lz={q[0]:q[1:] for q in luz}
    with open(P+'/quadro-a-quadro.csv','w') as t:
        t.write('quadro,segundo,plano,entrada,zoom,desloca_x,desloca_y,giro,brilho,mudou,clarao_ou_escuro,texto\n')
        for i,z in enumerate(S):
            for j,c in enumerate(z['curva']):
                k=cc[i]+j;g=next((g['texto'] for g in G if g['a']<=k/fps<g['z']),'');t.write(f"{k},{k/fps:.3f},{i+1},{z['entra'] if j==0 else ''},{c[0]},{c[1]},{c[2]},{c[3]},{L[k]:.0f},{b[k]:.2f},{' '.join(map(str,lz.get(k,[])))},\"{g.replace(chr(34),'')}\"\n")
    # comeco, meio e fim de cada plano em tamanho cheio, para redesenhar a cena com os nossos personagens
    qd=P+'/quadros';os.makedirs(qd,exist_ok=True);[os.remove(qd+'/'+f) for f in os.listdir(qd) if f.endswith('.jpg')]
    if not quiet:
        ix=sorted({min(len(F)-1,cc[i]+int((cc[i+1]-cc[i]-1)*k)) for i in range(len(S)) for k in(.08,.5,.92)});ix=ix[:900]
        subprocess.run(['ffmpeg','-v','error','-y','-i',v,'-vf',f"fps={fps},select='"+'+'.join(f'eq(n,{k})' for k in ix)+"',scale='min(720,iw)':-2",'-fps_mode','vfr','-q:v','4',qd+'/t%04d.jpg'],check=True)
        for j,k in enumerate(ix):
            i=max(q for q in range(len(S)) if cc[q]<=k)
            if os.path.exists(f'{qd}/t{j+1:04d}.jpg'):os.rename(f'{qd}/t{j+1:04d}.jpg',f'{qd}/plano{i+1:03d}_{k/fps:07.2f}s.jpg')
    # folha: um quadro por plano, com o que foi medido
    cel=[];ct={k:sum(s['camera']==k for s in S) for k in('aproxima','afasta','desliza','parado')}
    for i,s in enumerate(S[:60]):
        im=cv2.resize(F[min(len(F)-1,int((s['a']+s['d']*.5)*fps))],(int(240*w/h) if h>w else 300,240 if h>w else int(300*h/w)));im=cv2.copyMakeBorder(im,0,34,2,2,cv2.BORDER_CONSTANT,value=(25,20,20));cv2.putText(im,f"{i+1} {s['a']:.1f}s {s['d']:.2f}s",(5,im.shape[0]-20),0,.38,(255,255,255),1,16);cv2.putText(im,f"{s['entra']} {s['camera']}",(5,im.shape[0]-6),0,.36,(90,220,255),1,16);cel.append(im)
    n=8 if h>w else 5
    while len(cel)%n:cel.append(np.zeros_like(cel[0]))
    cv2.imwrite(P+'/folha.jpg',np.vstack([np.hstack(cel[i:i+n]) for i in range(0,len(cel),n)]))
    if not quiet:relatorio(rc,P)
    return rc
NT='Do Do# Re Re# Mi Fa Fa# Sol Sol# La La# Si'.split()
def relatorio(r,P):
    S,A,G=r['planos'],r['som'],r['legenda'];q=lambda k,v:sum(s[k]==v for s in S);L=[f"# Receita de {r['video']}",f"\n{r['w']}x{r['h']}, {r['fps']} quadros por segundo, {r['dur']:.1f} s",'\n## Edicao',f"- {len(S)} planos; media {r['ritmo']['media']} s (menor {r['ritmo']['menor']}, maior {r['ritmo']['maior']})",'- Entradas: '+', '.join(f"{k} {q('entra',k)}" for k in('corte','branco','preto','fusao') if q('entra',k)),'- Camera: '+', '.join(f"{k} {q('camera',k)}" for k in('aproxima','afasta','desliza','parado') if q('camera',k)),'- Quadro: '+', '.join(f"{k} {q('fundo',k)}" for k in('cheio','borrado','barras') if q('fundo',k)),'\n## Legenda']
    if r.get('barra'):L.insert(-1,f"- Barra de progresso na cor {r['barra']['cor']}")
    L.append(f"- altura {G['y']:.0%} da tela, letra {G['altura']:.1%}, {G['linhas']} linha(s), {G['palavras_por_vez']} palavras por vez, {G['duracao']} s cada; {'MAIUSCULAS' if G['maiusculas'] else 'normal'}; destaque {G['destaque'] or 'nenhum'}; contorno {'sim' if G['contorno'] else 'nao'}" if G['tem'] else '- sem legenda fixa');L.append('\n## Som')
    if A['tem']:
        L+=[f"- volume {A['lufs']} LUFS; voz {A['voz_lufs']}; musica e efeitos {A['musica_lufs']}",f"- fala: {A['palavras_por_min']} palavras por minuto, idioma {A['idioma']}, voz perto de {A.get('voz_hz',0)} Hz",f"- musica: {A['bpm']} batidas por minuto (certeza {A['batida_forca']}), {NT[A['tom'][0]]} {A['tom'][1]}",f"- efeitos: {len(A['efeitos'])} ({sum(e['no_corte'] for e in A['efeitos'])} em cima de cortes)",'\n## Molde das falas: escreva uma linha por vaga em falas.txt, com o seu texto','| # | comeca | dura | ate quantas palavras (ingles) |','|---|---|---|---|']+[f"| {i+1} | {f['a']:.1f} | {f['z']-f['a']:.1f} | {max(1,int(((A['falas'][i+1]['a'] if i+1<len(A['falas']) else r['dur'])-f['a'])*min(3.2,max(2.2,A['palavras_por_min']/60))))} |" for i,f in enumerate(A['falas'])]
    L+=['\n## Planos','| # | comeca | dura | entra | camera | quadro |','|---|---|---|---|---|---|']+[f"| {i+1} | {s['a']:.2f} | {s['d']:.2f} | {s['entra']} | {s['camera']} | {s['fundo']} |" for i,s in enumerate(S)];open(P+'/RECEITA.md','w').write('\n'.join(L)+'\n')
if __name__=='__main__':
    r=analisa(sys.argv[1],sys.argv[2],float(sys.argv[3]) if len(sys.argv)>3 else 0);print(open(sys.argv[2]+'/RECEITA.md').read().split('\n## Molde')[0].split('\n## Planos')[0])
