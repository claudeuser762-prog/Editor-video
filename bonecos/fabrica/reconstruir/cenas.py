"""Le todos os quadros, acha cada troca de cena e separa cada cena em cenario + camera (keyframes) + elementos que se mexem."""
import os,sys,json,numpy as np,cv2
from scipy import ndimage as nd
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','copia')]
from projeto import quadros,Grava,simplifica,valor
import ver

# ---------- trocas de cena ----------
def acha_cortes(F,fps):
    """F = todos os quadros em tamanho pequeno. Devolve [{q,tipo,de,ate}] ; fusao vem com a opacidade medida em cada quadro."""
    C,L,_=ver.cortes(F,fps);C=ver.limpa(C,F,fps,[]);P=np.stack([cv2.GaussianBlur(cv2.resize(f,(48,48),interpolation=cv2.INTER_AREA),(3,3),0) for f in F]).astype(np.float32);n=len(P);G=[]
    for c,t in C:  # fusoes coladas sao pedacos da mesma fusao longa
        if t=='fusao' and G and G[-1][1]=='fusao' and c-G[-1][2]<=.75*fps:G[-1][2]=c
        else:G.append([c,t,c])
    o=[]
    for i,(c,t,u) in enumerate(G):
        if t!='fusao':o.append({'q':int(c),'tipo':t,'de':int(c),'ate':int(c)});continue
        lo=o[-1]['ate']+2 if o else 0;hi=G[i+1][0]-3 if i+1<len(G) else n-1;melhor=None
        for K in sorted({round(fps*s) for s in(.2,.3,.45,.6,.8,1,1.3)}):
            a,z=max(lo,c-K),min(hi,u+K)
            if z-a<4:continue
            X,Y=P[a],P[z];d=Y-X;m=(d**2).sum();ad=np.abs(d).mean()
            if ad<5:continue
            w=np.array([float(((P[q]-X)*d).sum()/m) for q in range(a,z+1)]);res=np.mean([np.abs(P[q]-(X+d*np.clip(w[q-a],0,1))).mean() for q in range(a,z+1)])/ad;x=int(np.argmax(w>.035));y=len(w)-1-int(np.argmax(w[::-1]<.965));mono=float(-np.diff(w).clip(None,0).sum());passo=float(np.diff(w).max());nota=res+mono*.4-.05*(x>=2)-.05*(len(w)-1-y>=2)
            if y>x and passo<.55 and (melhor is None or nota<melhor[0]):melhor=(nota,a+x,min(z,a+y+1),res)
        if melhor and melhor[3]<.2:o.append({'q':int((melhor[1]+melhor[2])//2),'tipo':'fusao','de':int(melhor[1]),'ate':int(melhor[2]),'erro':round(float(melhor[3]),3)})
        # mistura ruim: era movimento de camera, nao fusao
    r=[]
    for c in o:  # fusao com o preto e escurecimento: a cena fica inteira e a luz dela vira keyframe
        if c['tipo']=='fusao' and min(L[c['de']],L[min(n-1,c['ate'])])<7:q=c['ate'] if L[min(n-1,c['ate'])]<L[c['de']] else c['de'];c={'q':int(q),'tipo':'preto','de':int(q),'ate':int(q)}
        if r and c['tipo']=='preto'==r[-1]['tipo'] and c['q']-r[-1]['q']<6:continue
        r.append(c)
    return r,L
# ---------- camera ----------
def registra(G,masc,ref):
    """leva cada quadro cinza ate o quadro ref (sem acumular erro). Devolve matriz ref->quadro e certeza de cada um."""
    n=len(G);H,W=G[0].shape;T=[None]*n;cf=np.zeros(n);T[ref]=np.eye(3);cf[ref]=1
    p0=cv2.goodFeaturesToTrack(G[ref],700,.004,5,mask=masc(ref))
    if p0 is None or len(p0)<14:return [np.eye(3)]*n,cf*0+(1 if p0 is None and np.std(G[ref])<4 else .0)
    for passo in(1,-1):
        cur=np.eye(3);vel=np.eye(3);i=ref+passo
        while 0<=i<n:
            chute=vel@cur
            for volta in range(2):
                w=cv2.warpPerspective(G[i],np.linalg.inv(chute),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);q,s,_=cv2.calcOpticalFlowPyrLK(G[ref],w,p0,None,winSize=(21,21),maxLevel=2 if volta==0 else 0,criteria=(3,20,.01));k=s.ravel()==1
                x=(chute[:2,:2]@p0[:,0].T+chute[:2,2:]).T;k&=(x[:,0]>2)&(x[:,0]<W-3)&(x[:,1]>2)&(x[:,1]<H-3)
                if k.sum()<12:M=None;break
                M,inl=cv2.estimateAffinePartial2D(p0[k],q[k],ransacReprojThreshold=.8,maxIters=800)
                if M is None:break
                chute=chute@np.vstack([M,[0,0,1]])
            if M is None:cf[i]=0;T[i]=chute if M is not None else cur.copy()
            else:
                cf[i]=float(inl.mean());s=np.hypot(chute[0,0],chute[1,0])
                if not .2<s<5:cf[i]=0;chute=cur.copy()
                vel=chute@np.linalg.inv(cur) if cf[i]>.4 else np.eye(3);cur=chute;T[i]=chute.copy()
            i+=passo
    return T,cf
def abre_t(M):return np.hypot(M[0,0],M[1,0]),np.degrees(np.arctan2(M[1,0],M[0,0]))
def luz_do_quadro(x,p,m):
    """quadro = ganho * cenario + claro ; devolve (ganho, claro 0..1)"""
    a,b=p[m].astype(np.float32).ravel(),x[m].astype(np.float32).ravel()
    if len(a)<50 or a.std()<3:return float(np.clip(b.mean()/max(a.mean(),1),0,3)) if a.mean()>4 else 1.,0.
    g,o=1,0;w=np.ones_like(a)
    for _ in range(4):
        sw=w.sum();ma,mb=(w*a).sum()/sw,(w*b).sum()/sw;g=((w*(a-ma)*(b-mb)).sum()/max((w*(a-ma)**2).sum(),1e-3));o=mb-g*ma
        if o<6 or g>1:g=(w*a*b).sum()/max((w*a*a).sum(),1);o=0
        r=np.abs(b-g*a-o);w=1/np.maximum(r,2.)
    li=max(0.,float(np.percentile(b,.4))-2)  # clarao verdadeiro nao deixa ponto escuro na tela: letra preta ja visivel desmente o clarao
    if o>li:o=li if li>=6 else 0;g=(w*a*(b-o)).sum()/max((w*a*a).sum(),1)
    c=float(np.clip(o/255,0,1));return float(np.clip(g/max(1-c,.02),0,3)),c

# ---------- uma cena ----------
def dilata(m,k):return cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*k+1,2*k+1)))
def cena(z):
    """z=(fonte,pasta,W,H,fps,indice,ini,fim,est_a,est_z,textos) : [ini,fim) inclui as fusoes; [est_a,est_z) so esta cena na tela."""
    fonte,D,W,H,fps,ix,ini,fim,ea,ez,textos=z;fonte,_=limpo(fonte,textos);cv2.setNumThreads(1);cv2.setRNGSeed(3)
    k=min(1,640/max(W,H));w,h=round(W*k/2)*2,round(H*k/2)*2;F=np.stack(list(quadros(fonte,ea,ez,fps,w,h)));n=len(F);nome=f'c{ix+1:03d}';R={'indice':ix,'ini':ini,'fim':fim,'itens':[],'elementos':[],'efeitos':[],'info':{}}
    def mt(j,ex=3,ww=w,hh=h):  # onde NAO ha texto por cima, no quadro j da cena
        m=np.full((hh,ww),255,np.uint8)
        for t in textos:
            if t['ini']<=ea+j<t['fim']:x0,y0,x1,y1=t['cx'];e=ex*ww/w;m[max(0,int(y0*hh-e)):int(y1*hh+e)+1,max(0,int(x0*ww-e)):int(x1*ww+e)+1]=0
        return m
    G=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in F];lum=np.array([g.mean() for g in G]);det=np.array([cv2.Laplacian(g,cv2.CV_32F).std() for g in G])
    preto=lum.max()<3
    def item_video(motivo):
        a=f'midia/{nome}.mp4';g=Grava(D+'/'+a,W,H,fps,10,gop=round(fps));tem=bool(textos) and not fonte.endswith('limpo.mp4')
        for j,q in enumerate(quadros(fonte,ini,fim,fps,W,H)):
            if tem:q=apaga(q,[t for t in textos if t['ini']<=ini+j<t['fim']],W,H)
            g(q)
        g.fecha();R['itens']=[{'id':nome,'tipo':'video','ini':ini,'fim':fim,'arq':a,'w':W,'h':H,'kf':{'x':[[ini,.5]],'y':[[ini,.5]],'escala':[[ini,1]],'giro':[[ini,0]],'opacidade':[[ini,1]],'ganho':[[ini,1]]}}];R['elementos']=[];R['info']['modo']='video';R['info']['motivo']=motivo;return R
    if preto:
        cv2.imwrite(f'{D}/midia/{nome}.png',np.zeros((8,8,3),np.uint8));R['itens']=[{'id':nome,'tipo':'imagem','ini':ini,'fim':fim,'arq':f'midia/{nome}.png','w':W,'h':H,'kf':{}}];R['info']['modo']='preto';return R
    ref=int(np.argmax(det*(lum>.8*np.percentile(lum,90))));T,cf=registra(G,mt,ref);ruim=float((cf[lum>.35*lum.max()]<.35).mean());R['info']['camera_certeza']=round(float(np.median(cf)),2)
    S=np.array([[*abre_t(M),*(M[:2,:2]@[w/2,h/2]+M[:2,2])] for M in T])
    for c in range(2,4):S[:,c]/=(w,h)[c-2]
    R['info']['camera']={'zoom':round(float(S[-1,0]/S[0,0]),3),'dx':round(float(S[-1,2]-S[0,2]),3),'dy':round(float(S[-1,3]-S[0,3]),3),'giro':round(float(S[-1,1]-S[0,1]),2)}
    if ruim>.25:return item_video('camera e cena mudam juntas')
    parada=np.abs(S[:,0]-1).max()<.0025 and np.abs(S[:,1]).max()<.08 and np.abs((S[:,2]-.5)*w).max()<.45 and np.abs((S[:,3]-.5)*h).max()<.45
    if parada:T=[np.eye(3)]*n
    # area do cenario que aparece em algum quadro
    c=np.concatenate([(np.linalg.inv(M)@np.array([[0,w,0,w],[0,0,h,h],[1,1,1,1.]]))[:2] for M in T],1);x0,y0=np.floor(c.min(1)-1.5);x1,y1=np.ceil(c.max(1)+1.5)
    if parada:x0=y0=0;x1,y1=w,h
    if (x1-x0)*(y1-y0)>7*w*h:return item_video('camera anda demais para um cenario so')
    den=float(np.clip(S[:,0].max(),1,1.6)) if not parada else 1.
    if (x1-x0)*(y1-y0)*den*den>4.5*w*h:den=max(1,np.sqrt(4.5*w*h/((x1-x0)*(y1-y0))))
    pw,ph=round((x1-x0)/k*den),round((y1-y0)/k*den);kx,ky=W/w,H/h
    def ate_tela(M,sx,sy):  # cenario guardado -> tela na escala sx,sy
        return np.diag([sx,sy,1])@M@np.array([[(x1-x0)/pw,0,x0],[0,(y1-y0)/ph,y0],[0,0,1.]])
    def cenario(js,parte=None):
        """mediana de varios quadros inteiros, cada um desentortado; texto por cima fica de fora"""
        js=sorted(set(js));X=[];M_=[]
        for a in js:
            q=next(quadros(fonte,ea+a,ea+a+1,fps,W,H));B=np.linalg.inv(ate_tela(T[a],kx,ky));g=ganho0[a]
            if parada:v=q;m=mt(a,3,W,H)
            else:v=cv2.warpPerspective(q,B,(pw,ph),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);m=cv2.warpPerspective(mt(a,3,W,H),B,(pw,ph),flags=cv2.INTER_NEAREST,borderValue=0)
            X.append(np.clip(v.astype(np.float32)/g,0,255).astype(np.uint8) if abs(g-1)>.01 else v);M_.append(m>0)
        X=np.stack(X);M_=np.stack(M_);o=np.empty((ph,pw,3),np.uint8);nt=np.zeros((ph,pw),bool)
        for y in range(0,ph,128):
            f,mm=X[:,y:y+128],M_[:,y:y+128];s=np.median(f,0);pr=~mm.all(0);c=mm.sum(0);nt[y:y+128]=c==0
            if pr.any():
                v=f[:,pr].astype(np.float32);v[~mm[:,pr]]=np.nan
                with np.errstate(all='ignore'):
                    import warnings;warnings.simplefilter('ignore');u=np.nanmedian(v,0)
                s=s.astype(np.float32);s[pr]=np.nan_to_num(u)
            o[y:y+128]=np.clip(np.round(s),0,255)
        return o,nt
    top=np.percentile(lum,75);ganho0=np.clip(lum/max(top,1),.05,4);ganho0[lum>.85*top]=1
    bons=np.flatnonzero((lum>.85*top)&(lum<1.15*top+2)&(cf>=.35 if not parada else cf>-1));bons=bons if len(bons)>4 else np.arange(n)
    if len(bons)<8 and n>=8:bons=np.arange(n)
    esc=[int(bons[i]) for i in np.unique(np.linspace(0,len(bons)-1,min(len(bons),23)).round().astype(int))];Pl,nt=cenario(esc)
    def reduz(P):return cv2.resize(P,(round((x1-x0)),round((y1-y0))),interpolation=cv2.INTER_AREA)
    def vista(ps,j):  # cenario pequeno visto pela camera no quadro j
        if parada:return ps
        return cv2.warpPerspective(ps,T[j]@np.array([[1,0,x0],[0,1,y0],[0,0,1.]]),(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    LZ=np.ones((n,2));LZ[:,1]=0
    def residuo(ps):
        m=np.zeros((n,h//4,w//4),np.uint8);e=np.zeros(n)
        for j in range(n):
            v=vista(ps,j);ok=mt(j)>0;g,cl=luz_do_quadro(F[j][::3,::3],v[::3,::3],ok[::3,::3]);g=1. if abs(g-1)<.025 and cl==0 else g;LZ[j]=g,cl;v=v.astype(np.float32)*g;v=v*(1-cl)+255*cl
            d=cv2.absdiff(F[j],np.clip(v,0,255).astype(np.uint8)).max(2);d[~ok]=0;d=cv2.GaussianBlur(d,(3,3),0);b=(d>18).astype(np.uint8);b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((2,2),np.uint8));e[j]=b.mean();m[j]=cv2.resize(b*255,(w//4,h//4),interpolation=cv2.INTER_AREA)>50
        return m,e
    ps=reduz(Pl);m,e=residuo(ps)
    # um elemento que entra e fica: o cenario certo e o de antes dele entrar
    if parada and n>10:
        for _ in range(3):
            tc=m[:max(1,n//12)].mean(0)>.6;tf=m[-max(1,n//12):].mean(0)>.5;troca=tc&~tf;lb,nl=nd.label(nd.binary_dilation(troca,iterations=2));mudou=False
            for i in range(1,nl+1):
                r=(lb==i)
                if (r&troca).sum()<6:continue
                at=m[:,r&troca].mean(1);fimj=int(np.argmax(at<.5)) if (at<.5).any() else n
                if fimj<3:continue
                js=np.unique(np.linspace(0,fimj-2,min(9,fimj-1)).round().astype(int)).tolist();N,_=cenario(js);mk=dilata(cv2.resize(r.astype(np.uint8),(pw,ph),interpolation=cv2.INTER_NEAREST),3)[...,None]>0;Pl=np.where(mk,N,Pl);mudou=True
            if not mudou:break
            ps=reduz(Pl);m,e=residuo(ps)
    R['info']['mexe']=round(float(e.mean()),4)
    if nt.any() and nt.mean()<.3:Pl=cv2.inpaint(Pl,(nt*255).astype(np.uint8),4,cv2.INPAINT_TELEA)
    if m.any(0).mean()>.72 and e.mean()>.12 or e.mean()>.33:return item_video('quase tudo se mexe por conta propria')
    # keyframes da camera, no centro do cenario
    arq=f'midia/{nome}.png';cv2.imwrite(f'{D}/{arq}',Pl);lw,lh=(x1-x0)*kx,(y1-y0)*ky;cx,cy=(x0+x1)/2,(y0+y1)/2;K=np.array([[abre_t(M)[0],abre_t(M)[1],*(((M[:2,:2]@[cx,cy])+M[:2,2])/[w,h])] for M in T])
    def estica(v):  # leva ate as fusoes, seguindo o mesmo movimento
        a,b=ea-ini,fim-ez;p=min(12,n-1);r=np.asarray(v,float)
        if not(a or b):return r
        ya=(r[p]-r[0])/p if p else 0;yb=(r[-1]-r[-1-p])/p if p else 0;return np.r_[r[0]-ya*np.arange(a,0,-1),r,r[-1]+yb*np.arange(1,b+1)]
    alc=max(lw,lh)/2;kf={'escala':simplifica(estica(K[:,0]),ini,.45/alc),'giro':simplifica(estica(K[:,1]),ini,np.degrees(.45/alc)),'x':simplifica(estica(K[:,2]),ini,.35/W),'y':simplifica(estica(K[:,3]),ini,.35/H),'opacidade':[[ini,1]]}
    LG=np.r_[np.repeat(LZ[:1],ea-ini,0),LZ,np.repeat(LZ[-1:],fim-ez,0)];kf['ganho']=simplifica(LG[:,0],ini,.02);R['itens']=[{'id':nome,'tipo':'imagem','ini':ini,'fim':fim,'arq':arq,'w':round(lw,2),'h':round(lh,2),'kf':kf}];R['info']['modo']='cenario'
    if (LZ[:,1]>.03).any():R['efeitos'].append({'id':nome+'_claro','tipo':'efeito','efeito':'claro','ini':ini,'fim':fim,'kf':{'forca':simplifica(LG[:,1],ini,.02)}})
    elementos(R,m,F,ps,vista,LZ,fonte,D,W,H,fps,ea,ez,nome,textos,Pl if parada else None);return R
def apaga(q,tx,W,H):
    """tira o texto de cima do quadro, para ele virar camada separada"""
    if not tx:return q
    q=q.copy()
    for t in tx:
        x0,y0,x1,y1=[int(a*b) for a,b in zip(t['cx'],(W,H,W,H))];p=max(6,(y1-y0)//2);a,b,c,d=max(0,x0-p),max(0,y0-p),min(W,x1+p),min(H,y1+p);r=q[b:d,a:c];m=np.zeros(r.shape[:2],np.uint8);m[y0-b-3:y1-b+3,x0-a-3:x1-a+3]=255;q[b:d,a:c]=cv2.inpaint(r,m,3,cv2.INPAINT_TELEA)
    return q
def limpo(fonte,textos):
    l=os.path.join(os.path.dirname(fonte),'limpo.mp4');return (l,()) if textos and os.path.exists(l) else (fonte,textos)
def corta_video(fonte,D,arq,W,H,fps,a,z,cx,textos=()):
    fonte,textos=limpo(fonte,textos)
    x,y,w,h=cx;g=Grava(f'{D}/{arq}',w,h,fps,10,gop=round(fps))
    for j,q in enumerate(quadros(fonte,a,z,fps,w,h,(x,y,w,h)) if not textos else (apaga(q,[t for t in textos if t['ini']<=a+j<t['fim']],W,H)[y:y+h,x:x+w] for j,q in enumerate(quadros(fonte,a,z,fps,W,H)))):g(q)
    g.fecha()
def elementos(R,m,F,ps,vista,LZ,fonte,D,W,H,fps,ea,ez,nome,textos,Pl):
    n,mh,mw=m.shape;h,w=F.shape[1:3];M3=nd.binary_dilation(m,np.ones((5,5,5),bool)) if n>4 else nd.binary_dilation(m,np.ones((1,5,5),bool));lb,nl=nd.label(M3)
    if not nl:return
    sl=nd.find_objects(lb);vol=nd.sum(m,lb,range(1,nl+1));orde=np.argsort(-vol)[:24]
    for i in orde:
        if vol[i]<max(12,.00004*m.size):continue
        s=sl[i];r=(lb[s]==i+1);a,z=max(0,s[0].start),min(n,s[0].stop);at=(r&(m[s]>0)).reshape(z-a,-1).sum(1)>0;t=np.flatnonzero(at)
        a2,z2=a+int(t[0]),a+int(t[-1])+1;id=f"{nome}_e{len(R['elementos'])+1:02d}"
        if z2-a2<2:continue
        U=np.zeros((mh,mw),np.uint8);U[s[1:]]=r[t[0]:t[-1]+1].any(0);q=rigido(R,id,F,ps,vista,LZ,m,lb==i+1 if m.size<4e7 else None,U,a2,z2,fonte,D,W,H,fps,ea) if Pl is not None else None
        if q:R['elementos'].append(q);continue
        mk=cv2.resize(dilata(U,1)*255,(W,H),interpolation=cv2.INTER_LINEAR);mk=cv2.GaussianBlur(mk,(0,0),max(2,W/200));ys,xs=np.where(mk>4)
        if not len(ys):continue
        x0,y0=xs.min()//2*2,ys.min()//2*2;cw,ch=min(W-x0,(xs.max()-x0+2)//2*2),min(H-y0,(ys.max()-y0+2)//2*2)
        if cw<8 or ch<8:continue
        cv2.imwrite(f'{D}/midia/{id}_m.png',mk[y0:y0+ch,x0:x0+cw]);corta_video(fonte,D,f'midia/{id}.mp4',W,H,fps,ea+a2,ea+z2,(int(x0),int(y0),int(cw),int(ch)),[t for t in textos if t['ini']<ea+z2 and t['fim']>ea+a2])
        R['elementos'].append({'id':id,'tipo':'video','ini':ea+a2,'fim':ea+z2,'arq':f'midia/{id}.mp4','mascara':f'midia/{id}_m.png','w':int(cw),'h':int(ch),'kf':{'x':[[ea+a2,round((x0+cw/2)/W,5)]],'y':[[ea+a2,round((y0+ch/2)/H,5)]],'escala':[[ea+a2,1]],'giro':[[ea+a2,0]],'opacidade':[[ea+a2,1]],'ganho':[[ea+a2,1]]}})
def rigido(R,id,F,ps,vista,LZ,m,lb,U,a,z,fonte,D,W,H,fps,ea):
    """o elemento e uma figura que so anda, cresce ou aparece? Entao vira UMA imagem recortada com keyframes."""
    if lb is None:return None
    h,w=F.shape[1:3];kx,ky=W/w,H/h;ar=np.array([(m[j]&lb[j]).sum() for j in range(a,z)]);best=a+int(len(ar)-1-np.argmax(ar[::-1]>=.97*ar.max()));best=min(best,z-1)
    if ar.max()<10:return None
    mm=dilata(cv2.resize((lb[best]&(m[best]>0)).astype(np.uint8),(w,h),interpolation=cv2.INTER_NEAREST),5);d=cv2.absdiff(F[best],ps).max(2);sm=((d>14)&(mm>0)).astype(np.uint8);sm=cv2.morphologyEx(sm,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));sm=nd.binary_fill_holes(sm).astype(np.uint8);ys,xs=np.where(sm)
    if len(ys)<20:return None
    x0,y0,x1,y1=max(0,xs.min()-2),max(0,ys.min()-2),min(w,xs.max()+3),min(h,ys.max()+3);spr=F[best][y0:y1,x0:x1].astype(np.float32);al=cv2.GaussianBlur(sm[y0:y1,x0:x1].astype(np.float32),(3,3),0);sh,sw=al.shape
    if sh*sw>.8*h*w:return None
    P=[];pos=np.array([1.,0,0]);ep=er=0;reg=dilata(cv2.resize(U,(w,h),interpolation=cv2.INTER_NEAREST),3)>0;ps_=ps.astype(np.float32)
    def poe(s,dx,dy,op):
        M=np.array([[s,0,x0+sw/2*(1-s)+dx],[0,s,y0+sh/2*(1-s)+dy]],np.float32);c=cv2.warpAffine(spr*al[...,None],M,(w,h),flags=cv2.INTER_LINEAR);b=cv2.warpAffine(al,M,(w,h),flags=cv2.INTER_LINEAR)[...,None];return ps_*(1-b*op)+c*op,b[...,0]
    er_=np.zeros(z-a);ep_=np.zeros(z-a);ant=None
    for j in list(range(best,a-1,-1))+list(range(best+1,z)):
        if j==best+1:ant=None
        if ant is None:ant=np.array([1.,0,0,1])
        X=F[j].astype(np.float32);melhor=None;q=m[j]&lb[j];cand=[ant]
        if q.any():
            yy,xx=np.where(q);cand+=[np.array([1,(xx.min()+xx.max()+1)*2-(x0+x1)/2,(yy.min()+yy.max()+1)*2-(y0+y1)/2,1.]),np.array([np.clip(np.sqrt(q.sum()/max(1,ar.max())),.1,1.3),(xx.min()+xx.max()+1)*2-(x0+x1)/2,(yy.min()+yy.max()+1)*2-(y0+y1)/2,1.])]
        def erro(v):
            o,b=poe(*v[:3],1.);u=b>.5
            if u.sum()<8:return 1e9,0
            df=o[u]-ps_[u];op=float(np.clip((df*(X[u]-ps_[u])).sum()/max((df*df).sum(),1),0,1));o=ps_*(1-(b*op)[...,None])+ (o-ps_*(1-b[...,None]))*op;return float(np.abs(o-X)[reg].mean()),op
        for v in cand:
            e,op=erro(v)
            if melhor is None or e<melhor[0]:melhor=(e,v,op)
        for ps2 in((0,6,.06),(0,2,.02),(0,.6,.006),(0,.25,.002)):
            for _ in range(6):
                mud=False
                for dv in((0,ps2[1],0,0),(0,-ps2[1],0,0),(0,0,ps2[1],0),(0,0,-ps2[1],0),(ps2[2],0,0,0),(-ps2[2],0,0,0)):
                    v=melhor[1]+dv
                    if not .05<v[0]<2:continue
                    e,op=erro(v)
                    if e<melhor[0]-1e-4:melhor=(e,v,op);mud=True
                if not mud:break
            if melhor[0]<1.2:break
        ant=np.array(melhor[1]);P.append((j,*melhor[1][:3],melhor[2]));er_[j-a]=melhor[0];ep_[j-a]=np.abs(ps_-X)[reg].mean()
        if len(P)==12 and er_[er_>0].mean()>.5*ep_[er_>0].mean() and er_[er_>0].mean()>4:return None
    if er_.mean()>max(1.6,.3*ep_.mean()) or np.percentile(er_,95)>max(4,.6*ep_.mean()):return None
    P=np.array(sorted(P));Q=next(quadros(fonte,ea+best,ea+best+1,fps,W,H));X0,Y0,X1,Y1=int(x0*kx),int(y0*ky),int(x1*kx),int(y1*ky);A_=cv2.resize(al,(X1-X0,Y1-Y0),interpolation=cv2.INTER_CUBIC);pc=cv2.resize(ps,(W,H),interpolation=cv2.INTER_CUBIC) if R.get('_pl') is None else R['_pl']
    df=cv2.absdiff(Q[Y0:Y1,X0:X1],pc[Y0:Y1,X0:X1]).max(2).astype(np.float32);dentro=cv2.erode((A_>.5).astype(np.uint8),np.ones((7,7),np.uint8));A2=np.where(dentro>0,1,np.clip((df-8)/22,0,1)*(A_>.03));cv2.imwrite(f'{D}/midia/{id}.png',np.dstack([Q[Y0:Y1,X0:X1],(A2*255).astype(np.uint8)]));i=ea+a;k=lambda v,t:simplifica(v,i,t)
    return {'id':id,'tipo':'imagem','ini':ea+a,'fim':ea+z,'arq':f'midia/{id}.png','w':X1-X0,'h':Y1-Y0,'kf':{'x':k(((x0+x1)/2+P[:,2])/w,.6/W),'y':k(((y0+y1)/2+P[:,3])/h,.6/H),'escala':k(P[:,1],.006),'giro':[[i,0]],'opacidade':k(P[:,4],.03),'ganho':[[i,1]]}}
