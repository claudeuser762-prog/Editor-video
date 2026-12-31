"""Acha cada texto por cima do video, le, e descobre fonte, peso, tamanho, cor, contorno, palavra acesa e animacao, quadro a quadro."""
import os,sys,re,difflib,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','copia')]
from projeto import quadros,simplifica,desenha_texto,FONTES,aceso
_o=None
def le(z):
    global _o
    if _o is None:
        cv2.setNumThreads(1);from rapidocr_onnxruntime import RapidOCR;_o=RapidOCR(intra_op_num_threads=1,inter_op_num_threads=1,det_limit_side_len=960,det_limit_type='max')
    q,im,fx=z;hh,w=im.shape[:2];y0f=0
    if fx:y0f=int(fx[0]*hh);im=im[y0f:int(fx[1]*hh)]
    h=hh;r,_=_o(im,use_cls=False);o=[]
    for b,t,c in r or []:
        b=np.array(b);x0,y0,x1,y1=b[:,0].min(),b[:,1].min()+y0f,b[:,0].max(),b[:,1].max()+y0f;t=re.sub(r'[·•|_~^]+',' ',t).strip()
        if c<.62 or len(re.sub(r'\W','',t))<2 or abs(b[1,1]-b[0,1])>.25*(x1-x0):continue
        o.append({'s':t,'cx':[x0/w,y0/h,x1/w,y1/h],'c':float(c)})
    return q,o
igual=lambda a,b:difflib.SequenceMatcher(None,re.sub(r'\W','',a.lower()),re.sub(r'\W','',b.lower())).ratio()
def perto(a,b,f=.6):
    ha=a[3]-a[1];return abs((a[1]+a[3])-(b[1]+b[3]))/2<f*ha and abs((a[0]+a[2])-(b[0]+b[2]))/2<max(.25*(a[2]-a[0]),f*ha)
def le_todos(fonte,W,H,fps,n,F):
    """1a passada: quadro inteiro, 3 vezes por segundo. 2a: dentro das faixas onde ha texto, todo quadro em que a faixa mudou."""
    k=min(1,960/max(W,H));w,h=round(W*k/2)*2,round(H*k/2)*2;passo=max(1,round(fps/3))
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:
        def roda(lista):
            e={q:f for q,f in lista};fila=[]
            for q,im in enumerate(quadros(fonte,0,n,fps,w,h)):
                if q in e:fila+=[x.submit(le,(q,im.copy() if fx is None else im[:].copy(),fx)) for fx in e[q]]
            R={}
            for f in fila:q,o=f.result();R.setdefault(q,[]).extend(o)
            return R
        R=roda([(q,[None]) for q in sorted(set(range(0,n,passo))|{n-1})]);m=np.zeros(100);qs=sorted(R);an=[]
        for q in qs:  # faixas de texto que ficam no lugar: legendas, letreiros, avisos
            for z in R[q]:
                if any(perto(o['cx'],z['cx'],.25) and abs(o['cx'][0]+o['cx'][2]-z['cx'][0]-z['cx'][2])<.03 for o in an) or not an:m[max(0,int((z['cx'][1]-.02)*100)):int((z['cx'][3]+.02)*100)+1]+=1
            an=R[q]
        on=np.r_[False,m>=max(2,.02*len(qs)),False];b=np.flatnonzero(on[1:]!=on[:-1]);fx=[(u/100,min(1,v/100)) for u,v in zip(b[::2],b[1::2])];e={};fh=F.shape[1]
        for f in fx:
            if f[1]-f[0]>.5:continue  # texto na tela toda: a 1a passada basta
            g=[cv2.cvtColor(q[int(f[0]*fh):max(int(f[0]*fh)+4,int(f[1]*fh))],cv2.COLOR_BGR2GRAY).astype(np.int16) for q in F];ult=0
            for q in range(1,n):
                if (np.abs(g[q]-g[ult])>60).mean()>.006 and q-ult>=2 and (q+1>=n or (np.abs(g[q+1]-g[q])>60).mean()<.004):e.setdefault(q,[]).append(f);ult=q
        e={q:v for q,v in e.items() if q not in R}
        if len(e)>1.2*n/fps*6:e=dict(list(e.items())[::int(np.ceil(len(e)/(n/fps*6)))])
        R2=roda(sorted(e.items())) if e else {}
    for q in R2:  # nos quadros da 2a passada so as faixas foram lidas; o resto continua como na leitura anterior
        an=max((p for p in qs if p<q),default=None);pr=min((p for p in qs if p>q),default=an)
        if an is not None:R2[q]+=[z for z in R[an] if not any(f[0]<=(z['cx'][1]+z['cx'][3])/2<=f[1] for f in e[q]) and any(perto(y['cx'],z['cx']) and igual(y['s'],z['s'])>.7 for y in R[pr])]
    R.update(R2);return sorted(R.items()),sorted(R)
def trilhas(R,fps):
    """junta a mesma frase lida em quadros seguidos"""
    T=[];viva=[]
    for i,(q,o) in enumerate(R):
        nv=[]
        for z in o:
            m=[t for t in viva if perto(t['cx'][-1][1],z['cx'],1.2) and igual(t['s'][-1],z['s'])>.72 and t['ult']>=(R[i-2][0] if i>1 else 0)]
            if m:t=max(m,key=lambda t:igual(t['s'][-1],z['s']));viva.remove(t)
            else:t={'s':[],'cx':[],'c':[],'antes':R[i-1][0] if i else 0,'prim':q};T.append(t)
            t['s'].append(z['s']);t['cx'].append((q,z['cx']));t['c'].append(z['c']);t['ult']=q;t['depois']=R[i+1][0] if i+1<len(R) else None;nv.append(t)
        viva=nv+[t for t in viva if t['ult']>=(R[i-1][0] if i else 0)]
    return T
def sobreposto(t,cortes,n,mov,fps):
    """texto colocado na edicao (e nao desenhado dentro da cena)? fica parado enquanto a camera anda, ou nasce e morre no meio da cena"""
    C=np.array([c for _,c in t['cx']]);an=np.abs(np.c_[(C[:,0]+C[:,2])/2,(C[:,1]+C[:,3])/2]-[(C[0,0]+C[0,2])/2,(C[0,1]+C[0,3])/2]).max() if len(C) else 0
    if an>.012:return False
    a,z=t['prim'],t['ult'];b=[0]+cortes+[n];meio=min(abs(t['antes']-c) for c in b)>.35*fps or min(abs((t['depois'] or n)-c) for c in b)>.35*fps;cruza=any(a+2<c<z-2 for c in cortes)
    return cruza or meio or mov(a,z)>.01
# ---------- estilo ----------
def textura(im):return im.reshape(-1,3).astype(np.float32)
def mascaras(im,k=5):
    """separa o recorte em poucas cores; cada uma e candidata a ser a cor da letra"""
    x=textura(im);cv2.setRNGSeed(1);_,l,c=cv2.kmeans(x[::max(1,len(x)//9000)],k,None,(3,25,.5),2,cv2.KMEANS_PP_CENTERS);o=[]
    for i in range(k):d=np.linalg.norm(x-c[i],axis=1).reshape(im.shape[:2]);o.append((np.clip(1-d/70,0,1),c[i]))
    return o
def ncc(a,b):
    a=a-a.mean();b=b-b.mean();return float((a*b).sum()/max(np.sqrt((a*a).sum()*(b*b).sum()),1e-6))
def molde(it,h,w,X,Y,ac=-1):
    """transparencia so das letras, colocada no recorte com a origem em X,Y"""
    j={**it,'contorno':0,'sombra':None,'caixa':None};L,ox,oy=desenha_texto(j,ac);return cv2.warpAffine(L[...,3]/255,np.float32([[1,0,X-ox],[0,1,Y-oy]]),(w,h),flags=cv2.INTER_LINEAR)
def ajusta(it,alvo,X,Y,rodadas=3,fino=True,trava=False):
    """encaixa tamanho, largura e posicao da letra no recorte"""
    h,w=alvo.shape;m=lambda t,e,X,Y:ncc(molde({**it,'tam':t,'estica':e},h,w,X,Y),alvo);v=[it['tam'],it.get('estica',1),X,Y];b=m(*v);p=[it['tam']*.06,.05,max(1,it['tam']*.06),max(1,it['tam']*.06)]
    for r in range(rodadas if not fino else rodadas+2):
        for i in((2,3) if trava else range(4)):
            for s in(1,-1):
                for _ in range(8):
                    u=list(v);u[i]+=s*p[i]
                    if u[0]<5 or not .6<u[1]<1.7:break
                    q=m(*u)
                    if q<=b+1e-5:break
                    b,v=q,u
        p=[a*.45 for a in p]
    return b,{**it,'tam':round(v[0],2),'estica':round(v[1],4)},v[2],v[3]
def estilo(im,txt,fontes=None):
    """im = recorte com folga, em pixels do video"""
    h,w=im.shape[:2];linhas=txt.split('\n');pal=[{'s':s} for l in linhas for s in l.split()];base={'palavras':pal,'linhas':[len(l.split()) for l in linhas],'cor':[255]*3,'destaque':None};M=mascaras(im);best=None;alt=h/(len(linhas)*1.0)
    # 1) qual cor e a letra e onde ela esta
    for i,(m,c) in enumerate(M):
        for t0 in(.42,.56,.72):
            it={**base,'fonte':'Montserrat','peso':700,'tam':alt*t0,'estica':1};L,ox,oy=desenha_texto({**it,'contorno':0});larg=L.shape[1]-2*(it['tam']*.45+4);e=float(np.clip(w*.86/max(larg,1),.6,1.7)) if len(txt)>3 else 1;it['estica']=e;q=ajusta(it,m,w/2,h/2+it['tam']*.36-(len(linhas)-1)*it['tam']*.6,2,False)
            if best is None or q[0]>best[0]:best=(*q,i)
    # 2) qual fonte e peso
    _,it,X,Y,i=best;alvo=M[i][0];cand=fontes or [(f,p) for f,v in FONTES.items() for p in((500,700,900) if v=='v' else v)];R=[]
    for f,p in cand:q=ajusta({**it,'fonte':f,'peso':p},alvo,X,Y,2,False);R.append((*q,f,p))
    R.sort(key=lambda r:-r[0]-.0*(abs(r[1]['estica']-1)))
    top=[]
    for r in R[:3]:
        q=ajusta(r[1],alvo,r[2],r[3],3);top.append((q[0]-.04*abs(q[1]['estica']-1),*q))
    top.sort(key=lambda r:-r[0]);_,nota,it,X,Y=top[0];it['cor']=[int(round(float(c))) for c in M[i][1][::-1]]
    # cor certa: so o miolo da letra
    a=molde(it,h,w,X,Y);mi=a>.95
    if mi.sum()>12:it['cor']=[int(v) for v in np.median(im[mi],0)[::-1]]
    return nota,it,X,Y
def por_palavra(it,h,w,X,Y):
    o=[]
    for i in range(len(it['palavras'])):
        L,ox,oy=desenha_texto({**it,'contorno':0,'sombra':None,'caixa':None,'cor':[0,0,0],'destaque':[255,255,255]},i);o.append(cv2.warpAffine(L[...,0]/255,np.float32([[1,0,X-ox],[0,1,Y-oy]]),(w,h),flags=cv2.INTER_LINEAR))
    return o
def acabamento(it,im,X,Y):
    """contorno, sombra e caixa: testa e fica com o que deixa o desenho mais parecido com o recorte"""
    h,w=im.shape[:2];al=molde(it,h,w,X,Y);longe=cv2.dilate((al>.05).astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(2,round(it['tam']*.14)))==0
    perto_=(cv2.dilate((al>.2).astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(1,round(it['tam']*.05)))>0)&(al<.02);anel=(cv2.dilate((al>.2).astype(np.uint8),np.ones((3,3),np.uint8),iterations=1+max(1,round(it['tam']*.03)))>0)&(al<.02)
    fundo=cv2.inpaint(im,((~longe)*255).astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32);ca=np.median(im[anel],0)[::-1] if anel.sum()>8 else np.zeros(3)
    def erro(j):L,ox,oy=desenha_texto(j);L=cv2.warpAffine(L,np.float32([[1,0,X-ox],[0,1,Y-oy]]),(w,h));o=fundo*(1-L[...,3:]/255)+L[...,2::-1];return float(np.abs(o-im)[~longe].mean())
    melhor=(erro(it)-.3,it)
    for c in(.03,.05,.08,.11,.15):
        for cc in([int(v) for v in ca],[0,0,0]):j={**it,'contorno':c,'cor_contorno':cc};e=erro(j);melhor=min(melhor,(e,j),key=lambda z:z[0])
    j0=melhor[1]
    for d in((0,0),(.04,.04),(0,.06)):
        for b in(.03,.09,.16):
            for op in(.45,.85):j={**j0,'sombra':{'dx':d[0],'dy':d[1],'borra':b,'op':op,'cor':[0,0,0]}};e=erro(j)+.15;melhor=min(melhor,(e,j),key=lambda z:z[0])
    lisa=im[longe]
    if longe.sum()>30 and lisa.std(0).max()<9:pass  # fundo liso: ja faz parte do cenario
    return melhor
def anima(it,G,X,Y,fps):
    """G = recortes de cada quadro; devolve por quadro a palavra acesa, a escala, a opacidade e o deslocamento da entrada e da saida"""
    n=len(G);h,w=G[0].shape[:2];pm=por_palavra(it,h,w,X,Y);al=np.clip(sum(pm),0,1);cor=np.array(it['cor'][::-1],np.float32);med=np.array([[np.median(g[p>.9],0) if (p>.9).sum()>4 else cor for p in pm] for g in G]);dif=np.linalg.norm(med-cor,axis=2)
    dest=None;ac=[-1]*n;meio=slice(min(3,n//4),max(n-min(3,n//4),1));D=dif[meio]
    if len(pm)>1 or len(it['palavras'])==1:
        lig=D>75;um=(lig.sum(1)==1) if len(pm)>1 else lig[:,0]
        if um.mean()>.25 or (len(pm)==1 and um.mean()>.6 and False):
            C=med[meio][lig&um[:,None]]
            if len(C)>1 and np.median(np.abs(C-np.median(C,0)))<25:dest=np.median(C,0)[::-1]
    return pm,al,med,dest
def separa(txt,im,melhor):
    """poe os espacos que a leitura comeu, medindo os vaos entre as letras"""
    s=re.sub(r'\s+','',txt)
    if len(s)<4 or melhor is None:return txt
    m,h=melhor,im.shape[0];ys=np.where((m>.5).sum(1)>0)[0]
    if len(ys)<4:return txt
    col=(m>.5).sum(0)>max(1,.03*h);xs=np.where(col)[0]
    if len(xs)<4:return txt
    v=[];a=xs[0]
    for x,y in zip(xs,xs[1:]):
        if y-x>1:v.append((x,y))
    alt=np.percentile(ys,97)-np.percentile(ys,3)
    if not v:return txt
    g=[(y-x)/alt for x,y in v];gr=[q for q,l in zip(v,g) if l>.21];from projeto import fonte
    f=fonte('Montserrat',800,60);cum=[f.getlength(s[:i]) for i in range(len(s)+1)];ink=xs[-1]-xs[0]-sum(y-x for x,y in gr);c=[];ac=0;ult=xs[0]
    for x,y in gr:
        ac+=x-ult;ult=y;i=min(range(1,len(s)),key=lambda i:abs(cum[i]/cum[-1]-ac/max(ink,1)) if i not in c else 9)
        # o ponto e a virgula ficam com a palavra da esquerda
        while i<len(s) and s[i] in '.,!?;:\'’)':i+=1
        if i<len(s):c.append(i)
    orig=[];k=0
    for ch in txt:
        if ch.isspace():orig.append(k)
        else:k+=1
    for o in orig:  # espacos que a leitura ja tinha visto continuam
        if all(abs(o-i)>1 for i in c):c.append(o)
        else:c=[o if abs(o-i)==1 else i for i in c]
    return ' '.join(s[a:b] for a,b in zip([0]+sorted(set(c)),sorted(set(c))+[len(s)]))
def pela_fala(t,falas,fps):
    """onde a narracao separa as palavras deste texto: posicoes dentro das letras lidas (a fala nunca troca letra, so ajuda no espaco)"""
    import difflib
    a,b=t['prim']/fps-2.5,t['ult']/fps+2.5;ws=[w for f in falas for w in re.sub(r' -','-',f['s']).replace('-',' ').split() if f['a']<b and f['z']>a];k='';fim=set()
    for w in ws:k+=re.sub(r'\W','',w).lower();fim.add(len(k))
    s=re.sub(r'\s','',t['txt']);ix=[i for i,c in enumerate(s) if c.isalnum()];l=''.join(s[i] for i in ix).lower()
    if len(l)<4 or not k:return None
    B=[m for m in difflib.SequenceMatcher(None,k,l,autojunk=False).get_matching_blocks() if m.size>=2]
    m=max(B,key=lambda m:m.size,default=None)
    if not m or m.size<.45*len(l):return None
    B=[x for x in B if abs((x.a-x.b)-(m.a-m.b))<=3]
    if sum(x.size for x in B)<.75*len(l):return None
    return sorted({ix[m.b+e-m.a] for m in B for e in fim if m.a<e<m.a+m.size})
def espacos(it,alvo,X,Y,fala=None):
    """com o tamanho da letra ja conhecido, poe cada espaco onde o desenho encaixa melhor no quadro"""
    s=''.join(w['s'] for w in it['palavras']);h,w=alvo.shape
    def testa(cs,rod=1):
        ws=[s[a:b] for a,b in zip([0]+cs,cs+[len(s)])];j={**it,'palavras':[{'s':q} for q in ws],'linhas':[len(ws)]};m=molde(j,h,w*2,w,h/2+it['tam']*.36);ys,xs=np.where(m>.05)
        if not len(ys):return (-1,j,X,Y)
        x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        if x1-x0>=w or y1-y0>=h:return (-1,j,X,Y)
        _,v,_,l=cv2.minMaxLoc(cv2.matchTemplate(alvo.astype(np.float32),m[y0:y1,x0:x1].astype(np.float32),cv2.TM_CCOEFF_NORMED));X2,Y2=w-x0+l[0],h/2+it['tam']*.36-y0+l[1];return (ncc(molde(j,h,w,X2,Y2),alvo),j,X2,Y2)
    solta=lambda c:any(b-a==1 and s[a].isalpha() and s[a] not in 'AIOaio' or not any(q.isalnum() for q in s[a:b]) for a,b in zip([0]+c,c+[len(s)]))  # letra sozinha que nao e palavra
    cs=[];b=testa(cs,2)
    while len(cs)<7:
        o=sorted([(testa(sorted(cs+[i]))[0],i) for i in range(1,len(s)) if i not in cs and s[i] not in ".,!?;:'’" and not solta(sorted(cs+[i]))],reverse=True)[:4]
        r=[(testa(sorted(cs+[i]),2),i) for _,i in o]
        if not r:break
        q,i=max(r,key=lambda z:z[0][0])
        if q[0]<b[0]+.02:break
        cs=sorted(cs+[i]);b=q
    if b[0]<.8 and len(s)>5 and not cs:  # as vezes so melhora com dois espacos de uma vez
        o=sorted([(testa([i,j])[0],i,j) for i in range(1,len(s)-1) for j in range(i+1,len(s)) if s[i] not in ".,!?;:'’" and s[j] not in ".,!?;:'’" and not solta([i,j])],reverse=True)[:2]
        for _,i,j in o:
            q=testa([i,j],2)
            if q[0]>b[0]+.03:b,cs=q,[i,j]
    # um espaco pode ter caido uma letra para o lado
    for k in range(len(cs)):
        for d in(-1,1):
            c=sorted(set(cs[:k]+[cs[k]+d]+cs[k+1:]))
            if len(c)==len(cs) and not solta(c) and 0<c[0] and c[-1]<len(s) and s[cs[k]+d] not in ".,!?;:'’":
                q=testa(c,2)
                if q[0]>b[0]+.004:b,cs=q,c
    if fala is not None and fala!=cs:
        q=testa(fala,2)
        if q[0]>b[0]-.04:b,cs=q,fala
    # sinal que o leitor inventou: sai quando o desenho encaixa igual ou melhor sem ele
    for i in range(len(s)-1,-1,-1):
        if s[i].isalnum() or (s[i] in "'’" and re.match(r'(S|T|M|D|RE|VE|LL)$',s[i+1:min([c for c in cs if c>i]+[len(s)])],re.I) and i not in cs):continue
        t_=s;ini_=i==0;meio=0<i<len(s)-1 and s[i+1].isalnum() and i+1 not in cs;s=t_[:i]+t_[i+1:]
        if not s:s=t_;continue
        op=[sorted({c-(c>i) for c in cs}-{0,len(s)})];op+=[sorted(set(op[0])|{i})] if meio else [];r=[(testa(c,2),c) for c in op];q,c=max(r,key=lambda z:z[0][0])
        if q[0]>b[0]+(.004 if not meio else -.01 if t_[i] in ',;:' else .001):b,cs=q,c
        else:s=t_
    return b
def perto_cor(im,cs):return np.clip(1-np.minimum.reduce([np.linalg.norm(im.astype(np.float32)-np.array(c[::-1],np.float32),axis=2) for c in cs])/75,0,1)
textos_iguais=lambda s:re.sub(r'\W','',s.lower())
def recorte(t,W,H):
    x0,y0,x1,y1=t['caixa'];h=(y1-y0)*H/t['nl'];p=max(8,.6*h);a,b=max(0,int(x0*W-p*1.2))//2*2,max(0,int(y0*H-p))//2*2;return a,b,min(W,int(x1*W+p*1.2))//2*2-a,min(H,int(y1*H+p))//2*2-b
def fase1(z):
    """le a fonte e a cor de um texto (sem saber dos outros)"""
    fonte,W,H,fps,t,fontes=z;cv2.setNumThreads(1);cx=recorte(t,W,H);q=(t['prim']+t['ult'])//2;G=list(quadros(fonte,q,q+1,fps,cx[2],cx[3],cx))
    if not G:return None
    im=G[0];txt=t['txt'];M=mascaras(im);k=len(M);op=[(m,1.) for m,_ in M]+[(np.maximum(M[i][0],M[j][0]),.97) for i in range(k) for j in range(i)];base={'palavras':[{'s':s} for s in txt.split()],'linhas':[len(l.split()) for l in txt.split('\n')],'cor':[255]*3,'destaque':None,'fonte':'Montserrat','peso':800};nl=t['nl'];alt=(t['caixa'][3]-t['caixa'][1])*H/nl;lar=(t['caixa'][2]-t['caixa'][0])*W;mel=None
    for i,(m,pe) in enumerate(op):
        it={**base,'tam':alt*.95,'estica':1.};L,_,_=desenha_texto(it);it['estica']=float(np.clip(lar/max(1,L.shape[1]-2*(it['tam']*.45+4)),.6,1.6));r=ajusta(it,m,im.shape[1]/2,im.shape[0]/2+it['tam']*.36-(nl-1)*it['tam']*.6,1,False)
        if mel is None or r[0]*pe>mel[0]:mel=(r[0]*pe,m,r)
    m=mel[1]
    if nl==1:
        n=separa(txt,im,m)
        if n!=txt:base['palavras']=[{'s':s} for s in n.split()];base['linhas']=[len(base['palavras'])];it={**mel[2][1],'palavras':base['palavras'],'linhas':base['linhas'],'estica':1.};L,_,_=desenha_texto(it);it['estica']=float(np.clip(lar/max(1,L.shape[1]-2*(it['tam']*.45+4)),.6,1.6));r=ajusta(it,m,mel[2][2],mel[2][3],2,False);mel=(r[0],m,r) if r[0]>mel[2][0]-.03 else mel
    _,it,X,Y=mel[2];R=[]
    for f,p in fontes or [(f,p) for f,v in FONTES.items() for p in((400,600,700,800,900) if v=='v' else v)]:
        r=ajusta({**it,'fonte':f,'peso':p},m,X,Y,2,False);R.append((r[0]-.05*abs(r[1]['estica']-1),r,f,p))
    R.sort(key=lambda r:-r[0]);r=ajusta(R[0][1][1],m,R[0][1][2],R[0][1][3],3);pm=por_palavra(r[1],*im.shape[:2],r[2],r[3]);cor=[[int(v) for v in np.median(im[p>.9],0)[::-1]] if (p>.9).sum()>5 else None for p in pm]
    return {'nota':r[0],'it':r[1],'X':r[2],'Y':r[3],'cx':cx,'cor':cor,'votos':{f'{f}|{p}':round(s,4) for s,_,f,p in R}}
def fase2(z):
    """com a fonte e as cores do grupo: acabamento, e tudo que muda quadro a quadro"""
    fonte,W,H,fps,n,t,r,G_=z;cv2.setNumThreads(1);f,p,cor,dest,acab,trava=G_;cx=r['cx'];it={**r['it'],'fonte':f,'peso':p,'cor':cor,'destaque':dest};a,b=max(0,t['antes']),min(n,(t['depois'] or n)+1);Q=[q.copy() for q in quadros(fonte,a,b,fps,cx[2],cx[3],cx)];b=a+len(Q);me=min(len(Q)-1,(t['prim']+t['ult'])//2-a);cs=[cor]+([dest] if dest else []);C=[perto_cor(q,cs) for q in Q];h,w=C[0].shape
    if trava:
        it['tam'],it['estica']=trava;nota,it,X,Y=espacos(it,C[me],r['X'],r['Y'],t.get('cs')) if t['nl']==1 else ajusta(it,C[me],r['X'],r['Y'])
    nota,it,X,Y=ajusta(it,C[me],r['X'],r['Y'],3) if not trava else ajusta(it,C[me],X,Y,3,True,True);al=molde(it,h,w,X,Y);s=np.array([ncc(al,c) for c in C]);top=np.percentile(s[max(0,t['prim']-a):max(1,t['ult']-a+1)],60);viva=s>.55*top;i=me
    while i>0 and viva[i-1]:i-=1
    j=me
    while j+1<len(Q) and viva[j+1]:j+=1
    ini,fim=a+i,a+j+1
    if acab is None:e,x=acabamento(it,Q[me],X,Y);acab={k:x[k] for k in('contorno','cor_contorno','sombra') if k in x}
    it.update(acab);pm=por_palavra(it,h,w,X,Y);N=fim-ini
    # palavra acesa em cada quadro
    if dest:
        D=np.array([[np.linalg.norm(np.median(Q[q-a][p>.85],0)[::-1]-cor)-np.linalg.norm(np.median(Q[q-a][p>.85],0)[::-1]-dest) if (p>.85).sum()>3 else -99 for p in pm] for q in range(ini,fim)]);ac=np.where(D.max(1)>0,D.argmax(1),-1)
        for k in range(1,N-1):
            if ac[k]!=ac[k-1] and ac[k]!=ac[k+1]:ac[k]=ac[k-1]
        for i_,pl in enumerate(it['palavras']):
            on=np.flatnonzero(ac==i_)
            if len(on):pl['acende']=int(ini+on[0]);pl['apaga']=int(ini+on[-1]+1)
    # entrada e saida: escala, opacidade e deslocamento
    E=np.ones(N);O=np.ones(N);DX=np.zeros(N);DY=np.zeros(N);miolo=al>.9
    def olha(k):
        q=Q[ini-a+k];c=C[ini-a+k];mk=(cv2.dilate((al>.05).astype(np.uint8),np.ones((3,3),np.uint8),iterations=2)*255);bg=cv2.inpaint(q,mk,3,cv2.INPAINT_TELEA).astype(np.float32);alvo=np.array(cor[::-1],np.float32);cc=np.full((h,w,3),alvo)
        if dest:
            for i_,p in enumerate(pm):
                if it['palavras'][i_].get('acende') is not None and it['palavras'][i_]['acende']<=ini+k<it['palavras'][i_]['apaga']:cc[p>.5]=np.array(dest[::-1],np.float32)
        d=cc-bg;o=float((((q-bg)*d)[miolo]).sum()/max((d*d)[miolo].sum(),1));base=s[ini-a+k];m=(base,1.,0,0)
        if base<.93*top and top>.6:
            fg=round(it['tam']*.45);cp=cv2.copyMakeBorder(c.astype(np.float32),fg,fg,fg,fg,cv2.BORDER_CONSTANT)
            for e in(1,.6,.7,.8,.88,.94,1.06,1.12,1.2):  # primeiro tenta so andar; tamanho diferente precisa ganhar com folga
                M=cv2.warpAffine(al.astype(np.float32),np.float32([[e,0,X*(1-e)],[0,e,(Y-it['tam']*.36)*(1-e)]]),(w,h));ys,xs=np.where(M>.05)
                if len(ys)<9:continue
                x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;R_=cv2.matchTemplate(cp[y0:y1+2*fg,x0:x1+2*fg],M[y0:y1,x0:x1],cv2.TM_CCOEFF_NORMED);_,v,_,l=cv2.minMaxLoc(R_)
                if v>m[0]+(.02 if e==1 else .08) and v>.6*top:m=(v,e,l[0]-fg,l[1]-fg)
        return np.clip(o,0,1),m
    bd=min(round(.45*fps),max(1,N//2))
    for k in sorted(set(range(bd))|set(range(max(0,N-bd),N))):
        o,m=olha(k);O[k]=o;E[k],DX[k],DY[k]=m[1:]
    ref=np.median(O[bd//2:max(bd//2+1,N-bd//2)]) if N>4 else 1
    for lado in(range(bd),range(N-1,max(-1,N-1-bd),-1)):
        ok=False
        for k in lado:
            if ok or O[k]>.9*min(ref,1):ok=True;O[k]=1
    it.update({'id':t['id'],'tipo':'texto','ini':int(ini),'fim':int(fim),'nota':round(float(nota),3),'usar':'texto','entrelinha':it.get('entrelinha',1.2)});x=(cx[0]+X)/W;y=(cx[1]+Y)/H
    tr=lambda v,q:simplifica(v,ini,q);it['kf']={'x':tr(x+DX/W,.8/W),'y':tr(y+DY/H,.8/H),'escala':tr(E,.02),'opacidade':tr(O,.05),'giro':[[int(ini),0]]};L,ox,oy=desenha_texto(it);Lb=[(cx[0]+X-ox)/W,(cx[1]+Y-oy)/H,(cx[0]+X-ox+L.shape[1])/W,(cx[1]+Y-oy+L.shape[0])/H];fz=it['tam']*.3;it['cx']=[round(float(v),5) for v in(max(0,Lb[0]+fz/W),max(0,Lb[1]+fz/H),min(1,Lb[2]-fz/W),min(1,Lb[3]-fz/H))];it['lido']=t['txt'];return it
def monta(T,fonte,W,H,fps,n,C,mov,falas=()):
    X=[];cortes=[c['q'] for c in C];fus=[c for c in C if c['tipo']=='fusao'];md=[np.median([c for _,c in t['cx']],0) for t in T]
    def faixa(i):  # quantas frases diferentes passam por este mesmo lugar, com a mesma letra
        a=md[i];h=a[3]-a[1];return len({textos_iguais(T[j]['s'][0]) for j,b in enumerate(md) if abs((a[1]+a[3])-(b[1]+b[3]))/2<.5*h and abs(b[3]-b[1]-h)<.35*h and abs((b[0]+b[2])/2-(a[0]+a[2])/2)<.06})
    for i,t in enumerate(T):
        s=max(set(t['s']),key=lambda s:(t['s'].count(s),len(s)));let=len(re.sub(r'\W','',s));dur=(t['depois'] or n)-t['antes']
        if let<3 and max(t['c'])<.9 or (len(t['s'])<2 and dur<.12*fps) or np.mean(t['c'])<.7 or (len(t['s'])<2 and max(t['c'])<.85):continue
        leg=faixa(i)>=5
        if not leg:
            if len(t['s'])<2 or np.mean(t['c'])<.82 or dur<.45*fps or any(c['de']-.4*fps<=t['prim'] and t['ult']<=c['ate']+.4*fps for c in fus):continue
            viz=[u for u in T if u is not t and u['prim']<=t['ult']+fps and u['ult']>=t['prim']-fps and abs(u['cx'][0][1][1]+u['cx'][0][1][3]-md[i][1]-md[i][3])<md[i][3]-md[i][1] and abs(u['cx'][0][1][0]+u['cx'][0][1][2]-md[i][0]-md[i][2])<md[i][2]-md[i][0]]
            if any(np.ptp(np.array([(c[0]+c[2])/2 for _,c in u['cx']]))>.012 or igual(u['s'][0],s)>.5 for u in viz):continue
        if not sobreposto(t,sorted(cortes+[c[k] for c in fus for k in('de','ate')]),n,mov,fps):continue
        X.append({'txt':s,'caixa':np.median([c for _,c in t['cx']],0).tolist(),'prim':t['prim'],'ult':t['ult'],'antes':t['antes'],'depois':t['depois'],'nl':1})
    X.sort(key=lambda t:(t['prim'],t['caixa'][1]))
    for i,t in enumerate(X):t['txt']=re.sub(r'[\[\]|](?=[A-Za-z ])','I',t['txt']);t['id']=f't{i+1:03d}';t['cs']=pela_fala(t,falas,fps)
    let=''.join(re.sub(r'\W|\d','',t['txt']) for t in X);mai=sum(c.isupper() for c in let)>.93*max(1,len(let))
    if mai:
        for t in X:t['txt']=t['txt'].upper()
    if not X:return []
    # grupos: mesma altura de letra e mesmo lugar = mesma tipografia
    G=[]
    for t in X:
        a=t['caixa'][3]-t['caixa'][1];y=(t['caixa'][1]+t['caixa'][3])/2;g=next((g for g in G if abs(g[0]['caixa'][3]-g[0]['caixa'][1]-a)<.3*a and abs((g[0]['caixa'][1]+g[0]['caixa'][3])/2-y)<.8*a),None);(g.append(t) if g else G.append([t]))
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:
        am=[(g,t) for g in G for t in sorted(g,key=lambda t:-len(t['txt']))[:4]];am2=[(g,t) for g in G for t in sorted(g,key=lambda t:-len(t['txt']))[4:14]];R=list(ex.map(fase1,[(fonte,W,H,fps,t,None) for _,t in am]));esc={}
        for g in G:
            v={};q=[r for (g2,_),r in zip(am,R) if g2 is g and r]
            for r in q:
                for k,s in r['votos'].items():v[k]=v.get(k,0)+s*r['nota']
            esc[id(g)]=max(v,key=v.get) if v else 'Montserrat|700'
        J=am+am2;R=list(ex.map(fase1,[(fonte,W,H,fps,t,[(esc[id(g)].split('|')[0],int(esc[id(g)].split('|')[1]))]) for g,t in J]));o=[]
        def leve(t,mod):  # fonte, cor e tamanho do grupo ja sao conhecidos: so falta encaixar
            cx=recorte(t,W,H);ws=t['txt'].split();return {'nota':1,'cx':cx,'X':cx[2]/2,'Y':cx[3]/2+mod['tam']*.36,'cor':[],'it':{**mod,'palavras':[{'s':s} for s in ws],'linhas':[len(ws)]}}
        for g in G:
            q=[(t,r) for (g2,t),r in zip(J,R) if g2 is g and r and r['nota']>.5]
            if not q:continue
            C=[np.array(c,float) for _,r in q for c in r['cor'] if c] or [np.array(r['it']['cor'],float) for _,r in q];a=max(C,key=lambda c:sum(np.linalg.norm(c-d)<40 for d in C));I=[c for c in C if np.linalg.norm(c-a)<40];rest=[c for c in C if np.linalg.norm(c-a)>75];cor=np.median(I,0);dest=None
            if rest:
                b=max(rest,key=lambda c:sum(np.linalg.norm(c-d)<40 for d in rest));Ib=[c for c in rest if np.linalg.norm(c-b)<40]
                if len(Ib)>=max(3,.12*len(C)) and len(q)>=4 and sum(any(c and np.linalg.norm(np.array(c)-b)<40 for c in r['cor']) and any(c and np.linalg.norm(np.array(c)-a)<40 for c in r['cor']) for _,r in q)>=3:dest=np.median(Ib,0)
            if dest is not None:  # a acesa e a que aparece sozinha entre as outras
                va=sum(sum(c is not None and np.linalg.norm(np.array(c)-cor)<45 for c in r['cor'])==1 and len(r['cor'])>2 for _,r in q);vb=sum(sum(c is not None and np.linalg.norm(np.array(c)-dest)<45 for c in r['cor'])==1 and len(r['cor'])>2 for _,r in q)
                if va>vb or (va==vb and np.ptp(cor)>np.ptp(dest)+40):cor,dest=dest,cor
            f,p=esc[id(g)].split('|');cor=[int(v) for v in cor];dest=[int(v) for v in dest] if dest is not None else None;pr=max(q,key=lambda z:z[1]['nota']);bo=sorted(q,key=lambda z:-z[1]['nota']);bo=bo[:max(3,len(bo)//4)];tt=[z[1]['it']['tam'] for z in bo];ee=[z[1]['it']['estica'] for z in bo];trv=(round(float(np.median(tt)),2),round(float(np.median(ee)),4)) if len(q)>=4 and np.std(tt)/np.mean(tt)<.08 else None;um=ex.submit(fase2,(fonte,W,H,fps,n,*pr,(f,int(p),cor,dest,None,trv))).result();ac={k:um[k] for k in('contorno','cor_contorno','sombra') if k in um};o.append(um);feitos=[t for t,_ in q]+[t for g2,t in J if g2 is g];o+=list(ex.map(fase2,[(fonte,W,H,fps,n,t,r,(f,int(p),cor,dest,ac,trv)) for t,r in q+[(t,leve(t,pr[1]['it'])) for t in g if not any(t is u for u in feitos) or (trv and not any(t is u for u,_ in q))] if t is not pr[0]]))
    o=[t for t in o if t['nota']>.3];o.sort(key=lambda t:t['ini'])
    for a,b in zip(o,o[1:]):  # duas legendas do mesmo lugar nunca ao mesmo tempo
        if a['fim']>b['ini'] and abs(a['cx'][1]-b['cx'][1])<.02:a['fim']=max(a['ini']+1,b['ini'])
    return o

# ---------- fundo limpo: o que existe atras do texto vem dos quadros vizinhos em que ele aparece ----------
def mascara_txt(it,q,x0,y0,w,h,W,H,C):
    from projeto import valor
    q=min(max(q,it['ini']),it['fim']-1);e=valor(it['kf'].get('escala'),q,'escala');x=valor(it['kf'].get('x'),q,'x')*W;y=valor(it['kf'].get('y'),q,'y')*H;ac=aceso(it,q) if it.get('caixa_palavra') else -1;ch=(it['id'],round(e,3),round(x,1),round(y,1),ac)
    if ch not in C:
        L,ox,oy=desenha_texto(it,ac,dt=0 if ac>=0 else 99);a=(L[...,3]>3).astype(np.uint8)*255;M=np.float32([[e,0,x-ox*e-x0],[0,e,y-oy*e-y0]]);m=cv2.warpAffine(a,M,(w,h));C[ch]=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*max(3,round(it['tam']*.1))+1,)*2))>0
        if it.get('nota',1)<.8:  # leitura duvidosa: a caixa toda
            ys,xs=np.where(C[ch]);C[ch][ys.min():ys.max()+1,max(0,xs.min()-round(it['tam'])):xs.max()+1+round(it['tam'])]=True
    return C[ch]
def mediana_livre(Q,MK):
    """cor de costume de cada ponto que algum texto cobriu, contando so os quadros em que ele estava livre"""
    h,w=MK[0].shape;al=np.logical_or.reduce(MK);md=np.zeros((h,w,3),np.float32);nq=np.zeros((h,w),np.int32);dv=np.full((h,w),99,np.float32)
    if not al.any():return md,nq,dv
    ix=np.unique(np.linspace(0,len(Q)-1,min(len(Q),25)).astype(int));S=np.stack([Q[i][al] for i in ix]).astype(np.int16);M=np.stack([MK[i][al] for i in ix]);c=(~M).sum(0);k=np.maximum(c-1,0)//2;T=S.copy();T[M]=999;T.sort(0);m=np.take_along_axis(T,k[None,:,None].repeat(3,2),0)[0];D=np.abs(S-m).max(2);D[M]=999;D.sort(0);md[al]=np.where(c[:,None]>0,m,0);nq[al]=c;dv[al]=np.where(c>0,np.take_along_axis(D,k[None],0)[0],99);return md,nq,dv
def _limpa(z):
    from projeto import Grava
    fonte,sai,W,H,fps,a,b,ca,cb,TX=z;cv2.setNumThreads(1);G=Grava(sai,W,H,fps,8,gop=round(fps),extra=('-bf','0'));tx=[t for t in TX if t['ini']-2<cb and t['fim']+2>ca]
    if not tx:
        for q in quadros(fonte,a,b,fps,W,H):G(q)
        G.fecha();return sai
    p=int(max(t['tam'] for t in tx));x0,y0=[max(0,int(min(t['cx'][k] for t in tx)*d-p))//2*2 for k,d in((0,W),(1,H))];x1,y1=[min(d,int(max(t['cx'][k] for t in tx)*d+p))//2*2 for k,d in((2,W),(3,H))];w,h=x1-x0,y1-y0;fo=min(45,max(8,int(2e8/(w*h*3*2))));A_,B_=max(ca,a-fo),min(cb,b+fo);Q=[];C={};MK=[];IX=[]
    livre=[j for j in range(ca,cb) if not any(t['ini']-3<=j<t['fim']+3 for t in tx)];n2=max(3,min(12,int(6e7/(w*h*3))))
    fora=sorted({j for j in [j for j in livre if j<A_][-n2:]+[j for j in livre if j>=B_][:n2]});gr=[]
    for j in fora:
        if gr and gr[-1][1]==j:gr[-1][1]=j+1
        else:gr.append([j,j+1])
    cores=[np.array(c[::-1],np.float32) for c in {tuple(x) for t in tx for x in(t['cor'],t.get('destaque'),(t.get('caixa_palavra') or {}).get('cor')) if x}];tm=max(t['tam'] for t in tx);bd=[int(v) for v in(min(t['cx'][0] for t in tx)*W-x0,min(t['cx'][1] for t in tx)*H-y0,max(t['cx'][2] for t in tx)*W-x0,max(t['cx'][3] for t in tx)*H-y0)];kd=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*round(tm*.2)+1,)*2)
    def poe(j,q):
        r=q[y0:y1,x0:x1].copy();m=np.zeros((h,w),bool)
        for t in tx:
            if t['ini']-3<=j<t['fim']+3:m|=mascara_txt(t,j,x0,y0,w,h,W,H,C)
        if any(min(abs(j-t['ini']),abs(j-t['fim']))<9 for t in tx):  # perto da troca: resto da palavra anterior ou da seguinte
            b_=r[bd[1]:bd[3],bd[0]:bd[2]].astype(np.float32);c=np.zeros(b_.shape[:2],np.uint8)
            for k in cores:c|=(np.abs(b_-k).max(2)<38).astype(np.uint8)
            if c.any():e=np.zeros((h,w),np.uint8);e[bd[1]:bd[3],bd[0]:bd[2]]=c;m|=cv2.dilate(e,kd)>0
        Q.append(r);MK.append(m);IX.append(j)
    for u,v in [g for g in gr if g[0]<A_]+[[A_,B_]]+[g for g in gr if g[0]>=B_]:
        for j,q in enumerate(quadros(fonte,u,v,fps,W,H)):poe(u+j,q)
    N=len(Q);pos={v:i for i,v in enumerate(IX)};MD=mediana_livre(Q,MK);ant=np.zeros((h,w,3),np.uint8);da=np.full((h,w),9999,np.int32);AN=[None]*N
    for j in range(N):  # indo
        l=~MK[j];ant[l]=Q[j][l];da+=IX[j]-(IX[j-1] if j else IX[j]-1);da[l]=0
        if MK[j].any() and a<=IX[j]<b:AN[j]=(ant[MK[j]],da[MK[j]])
    pr=np.zeros((h,w,3),np.uint8);dp=np.full((h,w),9999,np.int32);O={}
    for j in range(N-1,-1,-1):  # voltando
        l=~MK[j];pr[l]=Q[j][l];dp+=(IX[j+1] if j+1<N else IX[j]+1)-IX[j];dp[l]=0
        if AN[j] is None:continue
        an,d1=AN[j];AN[j]=None;m=MK[j];ys,xs=np.where(m);uy,vy,ux,vx=max(0,ys.min()-6),ys.max()+7,max(0,xs.min()-6),xs.max()+7;sb=(slice(uy,vy),slice(ux,vx));mm=m[sb]  # so os pontos cobertos
        x=an.astype(np.float32);y=pr[m].astype(np.float32);d2=dp[m];r=x*(1/(1.+d1))[:,None]+y*(1/(1.+d2))[:,None];r/=(1/(1.+d1)+1/(1.+d2))[:,None];t1=d1<9000;t2=d2<9000;e=np.abs(x-y).max(1);nada=~t1&~t2;lon=(e>28)&(np.minimum(d1,d2)>10)
        if nada.any() or lon.any():I=cv2.inpaint(Q[j][sb],mm.astype(np.uint8)*255,3,cv2.INPAINT_TELEA)[mm].astype(np.float32)
        else:I=x
        u=np.where(lon,np.abs(x-I).max(1)<np.abs(y-I).max(1),d1<=d2);r=np.where((e>28)[:,None],np.where(u[:,None],x,y),r);r[t1&~t2]=x[t1&~t2];r[t2&~t1]=y[t2&~t1];r[nada]=I[nada]
        viz=cv2.dilate(mm.astype(np.uint8),np.ones((17,17),np.uint8))>0
        def serve(s_):  # o que esta em volta do texto e igual nos dois quadros?
            a_=viz&~mm&~MK[s_][sb];return a_.sum()<40 or float(np.abs(Q[j][sb][a_].astype(np.int16)-Q[s_][sb][a_]).mean())<13
        b1=np.zeros(len(d1),bool);b2=b1.copy()
        for d_ in np.unique(d1[t1]):
            if not serve(pos[IX[j]-d_]):b1|=d1==d_
        for d_ in np.unique(d2[t2]):
            if not serve(pos[IX[j]+d_]):b2|=d2==d_
        b1|=~t1;b2|=~t2
        if (b1&b2).any() and I is x:I=cv2.inpaint(Q[j][sb],mm.astype(np.uint8)*255,3,cv2.INPAINT_TELEA)[mm].astype(np.float32)
        r[b1&~b2]=y[b1&~b2];r[b2&~b1]=x[b2&~b1];r[b1&b2]=I[b1&b2]
        md=MD[0][m];lg=~(b1&b2)&(np.minimum(d1,d2)>3)&(MD[1][m]>=6)&(np.abs(r-md).max(1)>70)&(MD[2][m]<22)
        if lg.any():  # so se o costume combina com o que esta em volta agora (a cena pode ter mudado)
            if I is x:I=cv2.inpaint(Q[j][sb],mm.astype(np.uint8)*255,3,cv2.INPAINT_TELEA)[mm].astype(np.float32)
            lg&=np.abs(md-I).max(1)+12<np.abs(r-I).max(1)
        r[lg]=md[lg]  # muito diferente do costume num lugar parado: era resto de letra
        s=np.maximum(cv2.GaussianBlur(mm.astype(np.float32),(0,0),1.2)[mm]*2-0,0).clip(0,1)[:,None];o=Q[j].copy();o[m]=(r*s+Q[j][m]*(1-s)).clip(0,255);O[IX[j]]=o
    for j,q in enumerate(quadros(fonte,a,b,fps,W,H)):
        if a+j in O:q=q.copy();q[y0:y1,x0:x1]=O[a+j]
        G(q)
    G.fecha();return sai
def limpa_fundo(fonte,D,W,H,fps,n,cortes,TX):
    """escreve limpo.mp4: o video inteiro sem os textos. Nunca mistura cenas diferentes."""
    import subprocess,os
    c=[0]+cortes+[n];J=[]
    for u,v in zip(c,c[1:]):
        k=max(1,round((v-u)/max(90,n/10)));z=np.linspace(u,v,k+1).astype(int);J+=[(u,v,int(x),int(y)) for x,y in zip(z,z[1:]) if y>x]
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:P=list(ex.map(_limpa,[(fonte,f'{D}/_l{i:03d}.h264',W,H,fps,a,b,u,v,TX) for i,(u,v,a,b) in enumerate(J)]))
    # colado como fluxo unico e com o tempo contado de novo: colar mp4 por mp4 deixava os quadros escorregarem
    with open(D+'/_l.h264','wb') as t:
        for p in P:t.write(open(p,'rb').read());os.remove(p)
    subprocess.run(['ffmpeg','-v','error','-y','-r',str(fps),'-i',D+'/_l.h264','-c','copy',D+'/limpo.mp4'],check=True);os.remove(D+'/_l.h264')
def _confere(z):
    """o texto desenhado por cima do fundo fica mesmo igual ao do video? (1 = igual)"""
    fonte,W,H,fps,it=z;cv2.setNumThreads(1);p=int(it['tam']*.6);x0,y0=max(0,int(it['cx'][0]*W)-p)//2*2,max(0,int(it['cx'][1]*H)-p)//2*2;w,h=min(W-x0,int(it['cx'][2]*W)+p-x0)//2*2,min(H-y0,int(it['cx'][3]*H)+p-y0)//2*2;v=[]
    from projeto import aceso,valor
    for q in sorted({it['ini']+round((it['fim']-1-it['ini'])*f) for f in(.4,.55,.7)}):
        G=list(quadros(fonte,q,q+1,fps,w,h,(x0,y0,w,h)))
        if not G:continue
        f=G[0].astype(np.float32);m=mascara_txt({**it,'nota':1},q,x0,y0,w,h,W,H,{});bg=cv2.inpaint(G[0],m.astype(np.uint8)*255,3,cv2.INPAINT_TELEA).astype(np.float32);L,ox,oy=desenha_texto(it,aceso(it,q));L=cv2.warpAffine(L,np.float32([[1,0,valor(it['kf']['x'],q,'x')*W-ox-x0],[0,1,valor(it['kf']['y'],q,'y')*H-oy-y0]]),(w,h));o=valor(it['kf']['opacidade'],q,'opacidade');r=bg*(1-L[...,3:]/255*o)+L[...,2::-1]*o;u,d=f-bg,r-bg;u[np.abs(u)<14]=0;d[np.abs(d)<14]=0;t=np.abs(u).sum()+np.abs(d).sum();v.append(1-float(np.abs(u-d).sum()/max(t,1)))
    return float(np.median(v)) if v else 0.
def separa_bons(fonte,W,H,fps,TX,meta=.83):
    """texto que nao sai igual ao original fica como esta, dentro da cena"""
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:v=list(ex.map(_confere,[(fonte,W,H,fps,t) for t in TX],chunksize=4))
    for t,n in zip(TX,v):t['igual']=round(n,3)
    # um conjunto de legendas e tratado junto: se a maioria sai igual, as poucas duvidosas ficam na cena do mesmo jeito
    viz=lambda t:sum(abs(u['cx'][1]-t['cx'][1])+abs(u['cx'][3]-t['cx'][3])<.04 and u['tam']==t['tam'] for u in TX)
    bom=lambda t:t['igual']>=meta if viz(t)>=5 else t['igual']>=max(meta,.88) and t['nota']>=.82  # letreiro solto costuma andar com a cena: so sai de la com encaixe alto
    return [t for t in TX if bom(t)],[{'texto':' '.join(w['s'] for w in t['palavras']),'ini':t['ini'],'fim':t['fim'],'cx':t['cx'],'igual':t['igual'],'item':t} for t in TX if not bom(t)]

def editaveis(fonte,D,W,H,fps,n,cq,fica):
    """texto que ficou na cena tambem pode ser mudado: guarda, escondidos, o fundo sem ele e o texto desenhado. No editor, os dois aparecem quando a pessoa muda a palavra"""
    import cenas,tempfile;L=[f.pop('item') for f in fica];L=[t for t in L if t['fim']-t['ini']>=.4*fps and t['nota']>=.55 and len(''.join(w['s'] for w in t['palavras']))>1];o=[]
    if not L:return o
    # caixa e contorno lidos por engano (cor do fundo da cena): fica o visual que mais parece com o original
    V=[]
    for t in L:
        x=[t];x+=[{k:v for k,v in t.items() if k!='caixa'}] if t.get('caixa') else [];x+=[{**y,'contorno':0} for y in x if y.get('contorno')];V.append([{k:v for k,v in y.items() if k!='sombra'} for y in x if y.get('sombra')]+x)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:nt=list(ex.map(_confere,[(fonte,W,H,fps,y) for x in V for y in x],chunksize=2))
    k=0
    for i,x in enumerate(V):q=nt[k:k+len(x)];k+=len(x);sim=[n-.015*(bool(y.get('caixa'))+bool(y.get('contorno'))+bool(y.get('sombra'))) for n,y in zip(q,x)];L[i]=x[int(np.argmax(sim))]
    with tempfile.TemporaryDirectory(dir=D) as tmp:
        limpa_fundo(fonte,tmp,W,H,fps,n,cq,L)
        for t in L:
            a,b,p=t['ini'],t['fim'],t['tam']*.5;x0,y0,x1,y1=max(0,int(t['cx'][0]*W-p))//2*2,max(0,int(t['cx'][1]*H-p))//2*2,min(W,int(t['cx'][2]*W+p))//2*2,min(H,int(t['cx'][3]*H+p))//2*2;id_=t['id']+'_tampa';w,h=x1-x0,y1-y0;cenas.corta_video(tmp+'/limpo.mp4',D,f'midia/{id_}.mp4',W,H,fps,a,b,(x0,y0,w,h));k=lambda v:[[a,v]]
            t.update(oculto=True,na_cena=True);o+=[('elementos',{'id':id_,'tipo':'video','ini':a,'fim':b,'arq':f'midia/{id_}.mp4','w':w,'h':h,'oculto':True,'na_cena':True,'kf':{'x':k((x0+w/2)/W),'y':k((y0+h/2)/H),'escala':k(1),'giro':k(0),'opacidade':k(1),'ganho':k(1)}}),('textos',t)]
    return o
def junta_editaveis(P):
    """so no fim, depois de corrigir e comparar"""
    T={t['id']:t['itens'] for t in P['trilhas']};L=P['analise'].pop('textos_editaveis',[])
    for k,i in L:T[k].append(i)
    return len(L)//2
