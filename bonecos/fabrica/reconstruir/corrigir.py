"""corrigir.py PASTA [voltas] : mede a diferenca em cada quadro, descobre a causa e conserta; so guarda o conserto que melhora."""
import os,sys,json,time,copy,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
import projeto as pj,cenas
from comparar import semelhanca,tam
META=.965
def nota(P,D,F,a,k,passo=1,qs=None):
    R=pj.Render(P,D,k);q_=list(qs if qs is not None else range(a,a+len(F),passo));o=[]
    for q in q_:x=np.round(R(q)).astype(np.uint8);o.append(semelhanca(F[q-a],x))
    R.fecha();return np.array(o)
def conserta(z):
    """uma cena por vez; devolve os itens trocados e o que foi feito"""
    D,ini,fim,P,ix=z;cv2.setNumThreads(1);W,H,fps=P['w'],P['h'],P['fps'];w,h=tam(P);k=w/W;F=np.stack(list(pj.quadros(D+'/fonte.mp4',ini,fim,fps,w,h)));n=len(F);fim=ini+n;log=[];ver=lambda s:float(s[:,0].mean())
    T={t['id']:t for t in P['trilhas']};s=nota(P,D,F,ini,k);base=s;antes=ver(s);sub=lambda:[i for i in T['cenas']['itens'] if i['ini']<fim and i['fim']>ini]
    def tenta(nome,muda):
        nonlocal s
        g=copy.deepcopy(P['trilhas']);r=muda()
        if r is False:P['trilhas'][:]=g;T.update({t['id']:t for t in P['trilhas']});return False
        s2=nota(P,D,F,ini,k);ga=ver(s2)-ver(s);piorou=((s[:,0]-s2[:,0])>.02).mean()
        if ga>.0004 and piorou<.12:log.append({'cena':ix+1,'conserto':nome,'antes':round(ver(s),4),'depois':round(ver(s2),4)});s=s2;return True
        P['trilhas'][:]=g;T.update({t['id']:t for t in P['trilhas']});return False
    cena=next((i for i in T['cenas']['itens'] if i['id']==f'c{ix+1:03d}'),None)
    # 1) opacidade das fusoes, quadro a quadro
    def fusao():
        i=next(i for i in T['cenas']['itens'] if i['id']==cena['id'])
        if len(i['kf'].get('opacidade',[]))<2:return False
        a,b=i['kf']['opacidade'][0][0],i['kf']['opacidade'][-1][0]
        if b-a<3 or a<ini:return False
        ant=next((x for x in T['cenas']['itens'] if x['ini']<a<x['fim']),None);qa,qb=max(ini,a-round(.4*fps)),min(fim-1,b+round(.4*fps));R=pj.Render(P,D,k);R2=pj.Render(P,D,k);lado=max(w,h);S=[0,.7,1.4,2.2,3.2,4.5,6.5,9,13];O=[];B=[]
        g=i['kf']['opacidade'];r8=lambda z:cv2.resize(z.astype(np.float32),(w//2,h//2),interpolation=cv2.INTER_AREA)
        for q in range(qa,qb+1):
            f=r8(F[q-ini]);i['kf']['opacidade']=[[a,0]];x=r8(R(q)) if q<b else None;i['kf']['opacidade']=[[a,1]];y=r8(R2(q)) if q>=a else None;m=None
            for sg in S:
                bl=(lambda z:cv2.GaussianBlur(z,(0,0),sg/2)) if sg else (lambda z:z)
                if y is None:o,r=0.,bl(x)
                elif x is None:o,r=1.,bl(y)
                else:X,Y=bl(x),bl(y);d=Y-X;o=float(np.clip((d*(f-X)).sum()/max((d*d).sum(),1),0,1));r=X+d*o
                e=float(np.abs(r-f).mean())*(1+.0)+.03*(sg>0)
                if m is None or e<m[0]:m=(e,o,sg)
            O.append(m[1]);B.append(m[2]/lado)
        R.fecha();R2.fecha();i['kf']['opacidade']=pj.simplifica(np.array(O)[a-qa:min(b,qb)-qa+1],a,.01)
        if i['kf']['opacidade'][-1][1]>.97:i['kf']['opacidade'][-1][1]=1
        B=np.array(B)
        if (B>1/lado).sum()>=3:
            B=np.convolve(np.pad(B,1,'edge'),[.25,.5,.25],'valid');B[B<.4/lado]=0
            for x in(i,ant):
                if x:
                    u,v=max(x['ini'],qa),min(x['fim'],qb+1);o=[z for z in x['kf'].get('borrao',[]) if z[0]<u or z[0]>=v];x['kf']['borrao']=sorted(o+pj.simplifica(B[u-qa:v-qa],u,.5/lado)+([[u-1,0]] if u>x['ini'] and not any(z[0]==u-1 for z in o) else [])+([[v,0]] if v<x['fim'] and not any(z[0]==v for z in o) else []))
    # 2) camera: reencontra a posicao comparando com o quadro ja montado
    def camera():
        i=next(i for i in T['cenas']['itens'] if i['id']==cena['id'])
        if i['tipo']!='imagem' or not i['kf']:return False
        R=pj.Render(P,D,k);js=list(range(i['ini'],i['fim']));V={p:np.array([pj.valor(i['kf'].get(p),q,p) for q in js]) for p in('x','y','escala','giro')};mudou=0;cx,cy=i['w']*k,i['h']*k
        for a,q in enumerate(js):
            if not ini<=q<fim or pj.valor(i['kf'].get('opacidade'),q,'opacidade')<.6:V['x'][a]=np.nan;continue
            r=cv2.cvtColor(np.round(R(q,sem=())).astype(np.uint8),cv2.COLOR_BGR2GRAY);f=cv2.cvtColor(F[q-ini],cv2.COLOR_BGR2GRAY);p=cv2.goodFeaturesToTrack(r,300,.006,6)
            if p is None or len(p)<20:continue
            u,st,_=cv2.calcOpticalFlowPyrLK(r,f,p,None,winSize=(15,15),maxLevel=1);o=st.ravel()==1
            if o.sum()<16:continue
            M,inl=cv2.estimateAffinePartial2D(p[o],u[o],ransacReprojThreshold=.6)
            if M is None or inl.mean()<.5:continue
            e=np.hypot(M[0,0],M[1,0]);c=M[:,:2]@[V['x'][a]*w,V['y'][a]*h]+M[:,2]
            if abs(e-1)>.1 or np.abs(c-[V['x'][a]*w,V['y'][a]*h]).max()>.08*max(w,h):continue
            V['x'][a],V['y'][a]=c[0]/w,c[1]/h;V['escala'][a]*=e;V['giro'][a]+=np.degrees(np.arctan2(M[1,0],M[0,0]));mudou+=1
        R.fecha()
        if mudou<3:return False
        ok=np.isfinite(V['x']);ix_=np.arange(len(js));alc=max(i['w'],i['h'])/2
        for p,t in(('x',.3/W),('y',.3/H),('escala',.35/alc),('giro',np.degrees(.35/alc))):
            v=V[p];l=np.flatnonzero(ok);v=np.interp(ix_,l,v[l])
            if l[0]>0 and len(l)>12:v[:l[0]]=v[l[0]]-(v[l[12]]-v[l[0]])/12*np.arange(l[0],0,-1)
            if l[-1]<len(v)-1 and len(l)>12:v[l[-1]+1:]=v[l[-1]]+(v[l[-1]]-v[l[-13]])/12*np.arange(1,len(v)-l[-1])
            if len(v)>8:v=cv2.GaussianBlur(np.pad(v,4,'reflect',reflect_type='odd').astype(np.float64)[None],(0,0),1.)[0][4:-4]
            i['kf'][p]=pj.simplifica(v,js[0],t)
    # 3) sobrou diferenca num pedaco da tela: vira uma camada
    def camada(lim=.62):
        R=pj.Render(P,D,k);Q=[];tq=[t for t in T['textos']['itens'] if t.get('usar','texto')=='texto']
        for q in range(ini,fim):
            m=semelhanca(F[q-ini],np.round(R(q)).astype(np.uint8),True);b=((m[2]<.8)&(cv2.GaussianBlur(m[3].max(2).astype(np.float32),(5,5),0)>7)).astype(np.uint8)
            for t in tq:
                if t['ini']<=q<t['fim']:b[int(t['cx'][1]*h):int(t['cx'][3]*h)+1,int(t['cx'][0]*w):int(t['cx'][2]*w)+1]=0
            Q.append(cv2.resize(cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))*255,(w//4,h//4),interpolation=cv2.INTER_AREA)>40)
        R.fecha();Q=np.stack(Q)
        if Q.mean()<.0008 or Q.any(0).mean()>lim:return False
        c=next(i for i in T['cenas']['itens'] if i['id']==cena['id']);a,b=max(ini,c['ini']),min(fim,c['fim'])
        fu=[q for q in range(ini,fim) if sum(i['ini']<=q<i['fim'] for i in T['cenas']['itens'])>1];a=max([a]+[q+1 for q in fu if q<(ini+fim)/2]);b=min([b]+[q for q in fu if q>=(ini+fim)/2])
        if b-a<3:return False
        E=[];tx=[{'ini':t['ini'],'fim':t['fim'],'cx':t['cx']} for t in tq];cenas.elementos({'elementos':E,'info':{}},Q[a-ini:b-ini],F[a-ini:b-ini],None,None,None,D+'/fonte.mp4',D,W,H,fps,a,b,f"{cena['id']}_r{len([e for e in T['elementos']['itens'] if e['id'].startswith(cena['id'])])}",tx,None)
        if not E:return False
        T['elementos']['itens']+=E
    # 4) ultimo recurso: a cena inteira como trecho de video
    def video():
        i=next(i for i in T['cenas']['itens'] if i['id']==cena['id'])
        if i['tipo']=='video':return False
        tx=[{'ini':t['ini'],'fim':t['fim'],'cx':t['cx']} for t in T['textos']['itens'] if t.get('usar','texto')=='texto' and t['ini']<i['fim'] and t['fim']>i['ini']];arq=f"midia/{cena['id']}_v.mp4";cenas.corta_video(D+'/fonte.mp4',D,arq,W,H,fps,i['ini'],i['fim'],(0,0,W,H),tx);i.update(tipo='video',arq=arq,w=W,h=H);i['kf']={**{p:[[i['ini'],pj.PADRAO[p]]] for p in('x','y','escala','giro','ganho')},'opacidade':i['kf'].get('opacidade',[[i['ini'],1]])};T['elementos']['itens'][:]=[e for e in T['elementos']['itens'] if not e['id'].startswith(cena['id']+'_')];T['efeitos']['itens'][:]=[e for e in T['efeitos']['itens'] if not e['id'].startswith(cena['id']+'_')]
        if any(i['ini']<=q<i['fim'] and i['kf']['opacidade'][0][1]==0 for q in(i['ini'],)):i['kf']['opacidade']=[[i['ini'],1]]  # o trecho de video ja traz a fusao pronta
    # 5) texto que nao ficou igual: guarda o recorte do original junto (o texto continua editavel)
    def textos():
        R=pj.Render(P,D,k);tr=0
        for t in T['textos']['itens']:
            if t.get('usar','texto')!='texto' or not(ini<=t['ini']<fim):continue
            y0,y1,x0,x1=[int(v) for v in(t['cx'][1]*h,t['cx'][3]*h+1,t['cx'][0]*w,t['cx'][2]*w+1)];v=[]
            for q in np.unique(np.linspace(t['ini']+1,min(t['fim'],fim)-2,5).astype(int)):
                if q>=fim or q<ini:continue
                m=semelhanca(F[q-ini],np.round(R(q)).astype(np.uint8),True);v.append(float(m[2][y0:y1,x0:x1].mean()))
            if v:t['semelhanca']=round(float(np.mean(v)),3)
            if v and np.mean(v)<.62:t['conferir']=True;tr+=1
        R.fecha();return tr
    if cena is not None:
        tenta('opacidade da fusao',fusao)
        if ver(s)<META and cena['tipo']=='imagem':
            for _ in range(3):
                if not tenta('camera',camera):break
        for _ in range(2):
            if ver(s)<META or (s[:,0]<.93).mean()>.1:
                if not tenta('camada nova',camada):break
        if ver(s)<.93 and cena['tipo']=='imagem':tenta('trecho de video',video)
    textos();return ix,ini,fim,P['trilhas'],log,antes,ver(s),s[:,0].tolist()
def _texto(z):
    """em que quadros este texto esta mesmo na tela, e qual palavra esta acesa: compara com e sem ele, quadro a quadro"""
    D,P,it,u,v=z;cv2.setNumThreads(1);W,H,fps=P['w'],P['h'],P['fps'];k=min(1,1100/max(W,H));w,h=round(W*k/2)*2,round(H*k/2)*2;x0,y0,x1,y1=[int(a*b) for a,b in zip(it['cx'],(w,h,w,h))];x1+=1;y1+=1;c=slice(max(0,y0),y1),slice(max(0,x0),x1);R=pj.Render(P,D,k);me=(it['ini']+it['fim'])//2
    def faixa(a,b):return zip(range(a,b),pj.quadros(D+'/fonte.mp4',a,b,fps,w,h),pj.quadros(D+'/limpo.mp4',a,b,fps,w,h))
    def erro(q,f,l,ac=None):
        T=np.zeros((h,w,3),np.float32);T[c]=l[c];j=dict(it)
        if ac is not None:j['id']=it['id']+f'a{ac}';j['palavras']=[{**p,'acende':-9 if i==ac else None,'apaga':10**9} if i==ac else {x:y for x,y in p.items() if x not in('acende','apaga')} for i,p in enumerate(it['palavras'])]
        R._rgb=True;return float(np.abs(R.pinta(T,j,q)[c]-f[c]).mean())
    S={}
    for a,b in ((max(u,it['ini']-9),min(v,it['ini']+7)),(max(u,it['fim']-7),min(v,it['fim']+9))):
        if a<b:
            for q,f,l in faixa(a,b):S[q]=erro(q,f,l)<.72*max(2.,float(np.abs(l[c].astype(np.float32)-f[c]).mean()))
    ini,fim=it['ini'],it['fim']
    while S.get(ini) is False and ini<me:ini+=1
    if ini==it['ini']:
        while S.get(ini-1):ini-=1
    while S.get(fim-1) is False and fim>me+1:fim-=1
    if fim==it['fim']:
        while S.get(fim):fim+=1
    ac=None
    if it.get('destaque') and len(it['palavras'])>1:  # palavra acesa, conferida no desenho pronto
        ac=[int(np.argmin([erro(q,f,l,i) for i in range(len(it['palavras']))])) for q,f,l in faixa(ini,fim)]
        for i in range(1,len(ac)-1):
            if ac[i]!=ac[i-1] and ac[i]!=ac[i+1]:ac[i]=ac[i-1]
    R.fecha();return it['id'],ini,fim,ac
def acerta_textos(D,P):
    """tempo de entrada, saida e destaque de cada texto, com precisao de um quadro"""
    L=next(t for t in P['trilhas'] if t['id']=='textos')['itens'];L=[i for i in L if not i.get('caixa_palavra')]  # a caixa ja da o tempo exato
    if not L or not os.path.exists(D+'/limpo.mp4'):return 0
    b=[0]+[c['q'] for c in P['cortes']]+[P['n']];J=[];mini={x:P[x] for x in('w','h','fps')};mini['trilhas']=[]
    for i in L:m=(i['ini']+i['fim'])//2;u=max(x for x in b if x<=m);J.append((D,mini,i,u,min(x for x in b if x>u)))
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:R=list(x.map(_texto,J,chunksize=2))
    tr=0
    for i,(id_,a,z,ac) in zip(L,R):
        n=(a!=i['ini'])+(z!=i['fim'])
        if n:
            for p in i['kf']:
                k=i['kf'][p]
                if k[0][0]<a:k[:]=[[a,pj.valor(k,a,p)]]+[q for q in k if q[0]>a]
                k[:]=[q for q in k if q[0]<z] or [[a,k[0][1]]]
            i['ini'],i['fim']=a,z
        if ac:
            v=[(p.get('acende'),p.get('apaga')) for p in i['palavras']]
            for j,p in enumerate(i['palavras']):
                on=[q for q,y in enumerate(ac) if y==j];p.pop('acende',None);p.pop('apaga',None)
                if on:p['acende'],p['apaga']=a+on[0],a+on[-1]+1
            n+=v!=[(p.get('acende'),p.get('apaga')) for p in i['palavras']]
        tr+=n>0
    if tr:P['correcoes'].append({'volta':1,'cena':0,'conserto':f'tempo de {tr} textos','antes':0,'depois':0})
    return tr
def _borda(z):
    """quadros logo antes e logo depois do texto em que ele ja aparece (entrando ou saindo): acha altura e opacidade em cada um"""
    D,P,it,antes,depois=z;cv2.setNumThreads(1);W,H,fps=P['w'],P['h'],P['fps'];k=min(1,960/max(W,H));w,h=round(W*k/2)*2,round(H*k/2)*2;m=max(3,round(.014*h));x0,y0,x1,y1=[int(a*b) for a,b in zip(it['cx'],(w,h,w,h))];c=slice(max(0,y0-m),y1+m+1),slice(max(0,x0-2),x1+3);R=pj.Render(P,D,k);R._rgb=True;o=[[],[]]
    for lado,qs in enumerate((antes,depois)):
        if not qs:continue
        a,b=min(qs),max(qs)+1;G=dict(zip(range(a,b),zip(pj.quadros(D+'/fonte.mp4',a,b,fps,w,h),pj.quadros(D+'/limpo.mp4',a,b,fps,w,h))));ref=it['ini'] if lado==0 else it['fim']-1;j={**it,'ini':a-1,'fim':b+1}
        for q in qs:
            if q not in G:break
            g,l=[v[c].astype(np.float32) for v in G[q]];e0=float(np.abs(g-l).mean())
            if e0<3:break
            # o desenho pronto, uma vez; depois so anda na vertical e muda a opacidade
            T=np.zeros((h,w,3),np.float32);U=np.full((h,w,3),255,np.float32);jj={**j,'kf':{**it['kf'],'opacidade':[[a-1,1]],'y':[[a-1,pj.valor(it['kf'].get('y'),ref,'y')]]}};A1=R.pinta(T,jj,ref).copy();B1=R.pinta(U,jj,ref).copy();al=1-(B1-A1).mean(2,keepdims=True)/255;best=None
            for dy in range(-m,m+1):
                A2,a2=np.roll(A1,dy,0)[c],np.roll(al,dy,0)[c]
                d=A2-l*a2;op=float(np.clip((d*(g-l)).sum()/max((d*d).sum(),1),0,1));e=float(np.abs(l+d*op-g).mean())
                if best is None or e<best[0]:best=(e,dy,op)
            if best[0]>.6*e0 or best[2]<.12:break
            o[lado].append((q,pj.valor(it['kf'].get('y'),ref,'y')+best[1]/h,1. if best[2]>.95 else round(best[2],3)))
    R.fecha();return o
def fecha_buracos(D,P,maior=3):
    L=sorted(next(t for t in P['trilhas'] if t['id']=='textos')['itens'],key=lambda i:i['ini'])
    if not L or not os.path.exists(D+'/limpo.mp4'):return 0
    corte=[0]+[c['q'] for c in P['cortes']]+[P['n']];mini={x:P[x] for x in('w','h','fps')};mini['trilhas']=[];J=[];junto=lambda i,j:j is not i and j['cx'][0]<i['cx'][2] and i['cx'][0]<j['cx'][2] and j['cx'][1]<i['cx'][3] and i['cx'][1]<j['cx'][3];livre=lambda i,q:0<=q<P['n'] and not any(junto(i,j) and j['ini']<=q<j['fim'] for j in L)
    for i in L:
        me=(i['ini']+i['fim'])//2;u=max(c for c in corte if c<=me);v=min(c for c in corte if c>me);a=[];b=[]
        for q in range(i['ini']-1,max(u,i['ini']-maior)-1,-1):
            if not livre(i,q):break
            a.append(q)
        for q in range(i['fim'],min(v,i['fim']+maior)):
            if not livre(i,q):break
            b.append(q)
        J.append((D,mini,i,a,b))
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:R=list(x.map(_borda,J,chunksize=2))
    n=0
    for lado in(0,1):  # a entrada tem preferencia sobre a saida do texto anterior
        for i,r in zip(L,R):
            for q,y,op in r[lado]:
                if not livre(i,q):break
                b=i['ini'] if lado==0 else i['fim']-1
                for p,v in(('y',y),('opacidade',op)):
                    k=i['kf'].setdefault(p,[[i['ini'],pj.PADRAO[p]]]);x=pj.valor(k,b,p)
                    if abs(v-x)>1e-4 or len(k)>1:
                        if not any(z[0]==b for z in k):k.append([b,x])
                        k.append([q,v])
                    k.sort(key=lambda z:z[0])
                if lado==0:
                    for w_ in i['palavras']:
                        if w_.get('acende')==i['ini']:w_['acende']=q
                    i['ini']=q
                else:
                    for w_ in i['palavras']:
                        if w_.get('apaga')==i['fim']:w_['apaga']=q+1
                    i['fim']=q+1
                n+=1
    if n:P['correcoes'].append({'volta':1,'cena':0,'conserto':f'{n} quadros de entrada e saida de texto','antes':0,'depois':0})
    return n
def _bate(z):
    """nota do pior trecho deste texto no resultado montado (1 = igual ao original)"""
    D,P,it=z;cv2.setNumThreads(1);k=min(1,960/max(P['w'],P['h']));R=pj.Render(P,D,k);w,h=R.W,R.H;c=slice(int(it['cx'][1]*h),int(it['cx'][3]*h)+1),slice(int(it['cx'][0]*w),int(it['cx'][2]*w)+1);a,b=max(0,it['ini']-4),min(P['n'],it['fim']+4);o=[]
    for q,f in enumerate(pj.quadros(D+'/fonte.mp4',a,b,P['fps'],w,h),a):
        if b-a<60 or q<it['ini']+8 or q>=it['fim']-8 or q%4==0:o.append(semelhanca(f[c],np.round(R(q)).astype(np.uint8)[c])[0])
    R.fecha();return float(np.percentile(o,8)) if o else 1.
def volta_original(D,P,meta=.6):
    """texto que mesmo corrigido nao fica igual: o pedaco original volta por cima, como camada"""
    T={t['id']:t for t in P['trilhas']};L=T['textos']['itens']
    if not L:return 0
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:v=list(x.map(_bate,[(D,P,i) for i in L],chunksize=2))
    ruins=[i for i,n in zip(L,v) if n<(.42 if i.get('caixa_palavra') else meta)]  # legenda pequena por cima de video em movimento: fonte e lugar ja foram conferidos no conjunto
    for i,n in zip(L,v):i['semelhanca']=round(n,3)
    W,H=P['w'],P['h']
    for i in ruins:
        a,b=max(0,i['ini']-5),min(P['n'],i['fim']+5);lim=[c['q'] for c in P['cortes']];me=(i['ini']+i['fim'])//2;a=max([a]+[c for c in lim if c<=me]);b=min([b]+[c for c in lim if c>me]);p=i['tam']*.6;x0,y0,x1,y1=max(0,int(i['cx'][0]*W-p))//2*2,max(0,int(i['cx'][1]*H-p))//2*2,min(W,int(i['cx'][2]*W+p))//2*2,min(H,int(i['cx'][3]*H+p))//2*2;id_=i['id']+'_orig';w,h=x1-x0,y1-y0
        cenas.corta_video(D+'/fonte.mp4',D,f'midia/{id_}.mp4',W,H,P['fps'],a,b,(x0,y0,w,h));T['elementos']['itens'].append({'id':id_,'tipo':'video','ini':a,'fim':b,'arq':f'midia/{id_}.mp4','w':w,'h':h,'texto_lido':' '.join(p['s'] for p in i['palavras']),'kf':{'x':[[a,(x0+w/2)/W]],'y':[[a,(y0+h/2)/H]],'escala':[[a,1]],'giro':[[a,0]],'opacidade':[[a,1]],'ganho':[[a,1]]}})
    T['textos']['itens']=[i for i in L if i not in ruins]
    if ruins:P['correcoes'].append({'volta':9,'cena':0,'conserto':f'{len(ruins)} textos voltaram ao recorte original','antes':0,'depois':0})
    return len(ruins)
def _faixa_ruim(z):
    """quadros em que a faixa das legendas ainda nao esta igual ao original"""
    D,P,a,b,CX=z;cv2.setNumThreads(1);k=min(1,960/max(P['w'],P['h']));R=pj.Render(P,D,k);w,h=R.W,R.H;o=[];tx=next(t for t in P['trilhas'] if t['id']=='textos')['itens']
    for q,f in enumerate(pj.quadros(D+'/fonte.mp4',a,b,P['fps'],w,h),a):
        r=np.round(R(q)).astype(np.uint8)
        for g,(x0,y0,x1,y1) in enumerate(CX):
            if any(i['ini']<=q<i['fim'] and i['cx'][1]<y1 and i['cx'][3]>y0 for i in tx):continue  # ja tem texto montado aqui
            c=slice(int(y0*h),int(y1*h)+1),slice(int(x0*w),int(x1*w)+1);d=cv2.GaussianBlur(cv2.absdiff(f[c],r[c]),(3,3),0).max(2)
            if (d>70).mean()>.02:o.append((g,q))
    R.fecha();return o
def remenda(D,P):
    """ultima checagem dos textos: onde ainda falta ou sobra palavra, o recorte do original cobre a faixa"""
    T={t['id']:t for t in P['trilhas']};L=T['textos']['itens']
    if not L:return 0
    G=[]
    for i in L:
        c=i['cx'];g=next((g for g in G if abs(g[1]-c[1])+abs(g[3]-c[3])<.04),None)
        if g:g[:4]=[min(g[0],c[0]),min(g[1],c[1]),max(g[2],c[2]),max(g[3],c[3])];g[4]+=1
        else:G.append(list(c)+[1])
    G=[g[:4] for g in G if g[4]>=5]
    if not G:return 0
    W,H,n=P['w'],P['h'],P['n'];p=max(40,n//12+1)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:o=sum(x.map(_faixa_ruim,[(D,P,a,min(n,a+p),G) for a in range(0,n,p)]),[])
    m=int(.012*H);nr=0
    for g,(x0,y0,x1,y1) in enumerate(G):
        qs=sorted(q for k,q in o if k==g);tr=[]
        for q in qs:
            if tr and q-tr[-1][1]<=3 and not any(tr[-1][1]<=c['q']<=q for c in P['cortes']) and not any(i['ini']<q and i['fim']>tr[-1][1] and i['cx'][1]<y1 and i['cx'][3]>y0 for i in L):tr[-1][1]=q+1
            else:tr.append([q,q+1])
        X0,Y0,X1,Y1=max(0,int(x0*W)-m)//2*2,max(0,int(y0*H)-m)//2*2,min(W,int(x1*W)+m)//2*2,min(H,int(y1*H)+m)//2*2;w,h=X1-X0,Y1-Y0
        for a,b in tr:
            nr+=1;id_=f'faixa{g+1}_r{nr:02d}';cenas.corta_video(D+'/fonte.mp4',D,f'midia/{id_}.mp4',W,H,P['fps'],a,b,(X0,Y0,w,h));k=lambda v:[[a,v]];T['elementos']['itens'].append({'id':id_,'remendo':True,'tipo':'video','ini':a,'fim':b,'arq':f'midia/{id_}.mp4','w':w,'h':h,'kf':{'x':k((X0+w/2)/W),'y':k((Y0+h/2)/H),'escala':k(1),'giro':k(0),'opacidade':k(1),'ganho':k(1)}})
    if nr:P['correcoes'].append({'volta':9,'cena':0,'conserto':f'{nr} trechos da faixa de legenda cobertos com o original','antes':0,'depois':0})
    return nr
def _nota_quadros(z):
    D,P,a,b=z;cv2.setNumThreads(1);k=min(1,480/max(P['w'],P['h']));R=pj.Render(P,D,k);o=[]
    for q,f in enumerate(pj.quadros(D+'/fonte.mp4',a,b,P['fps'],R.W,R.H),a):
        r=np.round(R(q)).astype(np.uint8);s,e=semelhanca(f,r);d=cv2.GaussianBlur(cv2.absdiff(f,r).max(2),(5,5),0);o.append((q,s,e,float((d>70).mean())))
    R.fecha();return o
def ultimos(D,P,por_cima=False):
    """quadro a quadro, depois de tudo pronto: onde a montagem ainda foge do original (troca de cena, clarao, fusao), entra o trecho original por baixo dos textos; na ultima passada, por cima de tudo"""
    n=P['n'];p=max(40,n//16+1)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:o=sum(x.map(_nota_quadros,[(D,P,a,min(n,a+p)) for a in range(0,n,p)]),[])
    tr=[]
    for q,s,e,d in o:
        if s<.92 or e>14 or d>(.005 if por_cima else .012):
            if tr and q-tr[-1][1]<=3:tr[-1][1]=q+1
            else:tr.append([q,q+1])
    T={t['id']:t for t in P['trilhas']};W,H=P['w'],P['h'];v=D+'/limpo.mp4' if os.path.exists(D+'/limpo.mp4') and not por_cima else D+'/fonte.mp4';alvo=T['efeitos'] if not por_cima else {'id':'retoques','nome':'Retoques','itens':[]}
    if por_cima and tr:P['trilhas']=[t for t in P['trilhas'] if t['id']!='retoques']+[alvo]
    for j,(a,b) in enumerate(tr):
        k=lambda v_:[[a,v_]];id_=f"{'retoque' if por_cima else 'quadros'}_r{j+1:03d}";cenas.corta_video(v,D,f'midia/{id_}.mp4',W,H,P['fps'],a,b,(0,0,W,H));alvo['itens'].append({'id':id_,'remendo':True,'tipo':'video','ini':a,'fim':b,'arq':f'midia/{id_}.mp4','w':W,'h':H,'kf':{'x':k(.5),'y':k(.5),'escala':k(1),'giro':k(0),'opacidade':k(1),'ganho':k(1)}})
    if tr:P['correcoes'].append({'volta':9,'cena':0,'conserto':f'{len(tr)} trechos ({sum(b-a for a,b in tr)} quadros) cobertos com o original','antes':0,'depois':0})
    return len(tr),sum(b-a for a,b in tr)
def corrige(D,voltas=2):
    P=json.load(open(D+'/projeto.json'));hist=[];feito={};t0=time.time();q=acerta_textos(D,P)
    if q:print(f'tempo de entrada, saida ou destaque corrigido em {q} textos, {time.time()-t0:.0f} s')
    q=fecha_buracos(D,P)
    if q:print(f'{q} quadros de entrada e saida de texto preenchidos')
    for v in range(voltas):
        t0=time.time();C=P['cortes'];b=[0]+[c['de']-(round(.4*P['fps']) if c['tipo']=='fusao' else 0) for c in C]+[P['n']]
        for i in range(1,len(b)-1):b[i]=min(max(b[i],b[i-1]+2),P['n']-1)  # cena curtinha antes de uma fusao: o trecho nunca fica vazio
        J=[(D,b[i],b[i+1],copy.deepcopy(P),i) for i in range(len(b)-1) if b[i+1]>b[i] and (v==0 or feito.get(i,0)>.0005)]
        if not J:break
        with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:R=list(x.map(conserta,sorted(J,key=lambda z:z[1]-z[2])))
        N={tr['id']:{i['id']:i for i in tr['itens']} for tr in P['trilhas']};s=np.zeros(P['n']);tot=0
        for ix,ini,fim,tr,log,an,de,q in R:  # cada cena so mexe no que e dela
            pre=f'c{ix+1:03d}'
            for t in tr:
                dela=lambda i:i['id']==pre or i['id'].startswith(pre+'_') or (t['id']=='textos' and ini<=i['ini']<fim)
                for i in [k for k,x_ in N[t['id']].items() if dela(x_)]:del N[t['id']][i]
                for i in t['itens']:
                    if dela(i):N[t['id']][i['id']]=i
            P['correcoes']+=[{'volta':v+1,**l} for l in log];s[ini:fim]=q;feito[ix]=de-an;tot+=len(log)
        for ix,ini,fim,tr,*_ in R:  # desfoque da saida, medido na fusao da cena seguinte
            x=next((i for i in tr[0]['itens'] if i['id']==f'c{ix:03d}'),None);y=N['cenas'].get(f'c{ix:03d}')
            if x and y and x['kf'].get('borrao'):y['kf']['borrao']=sorted([z for z in y['kf'].get('borrao',[]) if z[0]<x['kf']['borrao'][-1][0]-2*P['fps']]+[z for z in x['kf']['borrao'] if z[0]>=ini-P['fps']]) if y['kf'].get('borrao') else x['kf']['borrao']
        for t in P['trilhas']:t['itens']=sorted(N[t['id']].values(),key=lambda i:(i['ini'],i['id']))
        hist.append(round(float(s.mean() if len(J)==len(b)-1 else 0),4));pj.salva(P,D);print(f"volta {v+1}: {len(J)} cenas conferidas, {tot} consertos, {time.time()-t0:.0f} s");[print(f"   cena {l['cena']}: {l['conserto']}  {l['antes']:.3f} -> {l['depois']:.3f}") for l in P['correcoes'] if l['volta']==v+1 and l['cena']]
        if not tot:break
    q=volta_original(D,P)
    if q:print(f'{q} textos voltaram ao recorte original')
    q=ultimos(D,P)
    if q[0]:print(f'{q[0]} trechos ({q[1]} quadros) ainda diferentes cobertos com o original')
    q=remenda(D,P)
    if q:print(f'{q} trechos curtos da faixa de legenda cobertos com o recorte original')
    q=ultimos(D,P,True)
    if q[0]:print(f'{q[0]} retoques finais ({q[1]} quadros)')
    pj.salva(P,D);return P
if __name__=='__main__':corrige(os.path.abspath(sys.argv[1]),int(sys.argv[2]) if len(sys.argv)>2 else 2)
