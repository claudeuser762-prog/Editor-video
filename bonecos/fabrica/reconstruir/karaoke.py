"""Legenda com caixa na palavra falada (as seguintes ficam apagadas): acha a caixa em cada quadro e, com ela, o tempo exato de cada palavra."""
import re,difflib,unicodedata,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
from projeto import quadros,desenha_texto,FONTES,Render,valor
liso=lambda s:re.sub(r'\W','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def caixas(im,cor,tol,hm):
    """retangulos cheios desta cor numa faixa; as letras claras por cima nao podem parti-los"""
    a=(np.abs(im.astype(np.int16)-cor).max(2)<tol).astype(np.uint8);k,_,s,_=cv2.connectedComponentsWithStats(a);R=[]
    for x,y,w,h,n in sorted((r for r in s[1:] if r[2]>=.35*hm and r[3]>=.22*hm and r[4]>.22*r[2]*r[3]),key=lambda r:-r[4]):
        for r in R:
            if x<r[2]+3 and x+w>r[0]-3:r[0],r[1],r[2],r[3]=min(r[0],x),min(r[1],y),max(r[2],x+w),max(r[3],y+h);break
        else:R.append([int(x),int(y),int(x+w),int(y+h)])
    return [r for r in R if r[3]-r[1]>=.6*hm]
def procura(F,fps):
    """existe uma caixa de cor viva, sempre na mesma altura, que troca de lugar o video todo? devolve cor e faixa"""
    n,h,w=F.shape[:3];V=[];ix=range(0,n,max(1,round(fps/6)))
    for q in ix:
        f=F[q];g=cv2.cvtColor(f,cv2.COLOR_BGR2HSV);m=((g[...,1]>95)&(g[...,2]>90)).astype(np.uint8)
        k,_,s,_=cv2.connectedComponentsWithStats(m)
        for x,y,a,b,c in s[1:]:
            if .035*h<b<.16*h and .02*w<a<.45*w and c>.45*a*b:
                r=f[y:y+b,x:x+a].reshape(-1,3).astype(np.float32);md=np.median(r,0);cl=(r.min(1)>md.min()+70).mean()
                if (np.abs(r-md).max(1)<34).mean()>.42 and cl>.06:V.append((q,x/w,y/h,(x+a)/w,(y+b)/h,*md))
    if len(V)<12:return None
    V=np.array(V);c=(V[:,2]+V[:,4])/2;best=None
    for v in V[::max(1,len(V)//200)]:
        i=(np.abs(c-(v[2]+v[4])/2)<.02)&(np.abs(V[:,5:]-v[5:]).max(1)<30);best=i if best is None or i.sum()>best.sum() else best
    v=V[best];lug=len({(round(x*25),round(y*25)) for x,y in v[:,[1,3]]})
    if len({*v[:,0]})<max(12,.05*len(ix)) or lug<8:return None
    return {'cor':np.median(v[:,5:],0),'y':(float(np.median(v[:,2])),float(np.median(v[:,4])))}
def _varre(z):
    fonte,W,H,fps,a,b,y0,y1,cor,hm=z;cv2.setNumThreads(1);o=[]
    for q,f in enumerate(quadros(fonte,a,b,fps,W,y1-y0,(0,y0,W,y1-y0)),a):
        for r in caixas(f,cor,42,hm):o.append((q,r[0],r[1]+y0,r[2],r[3]+y0))
    return o
def frases(B,hm,yc):
    """caixas de cada quadro -> palavras (mesmo lugar) -> frases (a caixa anda para a palavra vizinha)"""
    P=[];Q={}
    for b in B:
        if abs((b[2]+b[4])/2-yc)<.3*hm:Q.setdefault(b[0],[]).append(b)
    v=None
    for q in sorted(Q):
        L=Q[q];b=min(L,key=lambda b:abs((b[1]+b[3])/2-v['c'])) if v and len(L)>1 else max(L,key=lambda b:b[3]-b[1]);c=(b[1]+b[3])/2
        if v and q-v['ult']<=4 and abs(c-v['c'])<.16*hm and abs((b[3]-b[1])-np.median([x[3]-x[1] for x in v['b']]))<.6*hm:v['b'].append(b);v['ult']=q;v['c']=float(np.median([(x[1]+x[3])/2 for x in v['b']]))
        else:v={'prim':q,'ult':q,'b':[b],'c':c};P.append(v)
    P=[p for p in P if len(p['b'])>=2]
    for p in P:p['x0'],p['x1']=np.median([b[1] for b in p['b']]),np.median([b[3] for b in p['b']])
    o=[]
    for p in P:
        if o and p['prim']-o[-1][-1]['ult']<=5 and abs(p['x0']-o[-1][-1]['x1'])<.62*hm and p['c']>o[-1][-1]['c']:o[-1].append(p)
        else:o.append([p])
    return o
def _recorta(z):
    """mascara limpa das letras de cada palavra (o branco dentro da caixa), media de varios quadros"""
    fonte,W,H,fps,L,cor,Y=z;cv2.setNumThreads(1);o=[];cm=float(np.min(cor))
    for fr in L:
        a,b=fr[0]['prim'],fr[-1]['ult']+1;G=list(quadros(fonte,a,b,fps,W,Y[1]-Y[0],(0,Y[0],W,Y[1]-Y[0])));T=np.zeros((Y[1]-Y[0],W),np.float32);ks=[]
        for p in fr:
            bs=[c for c in p['b'] if c[0]-a<len(G)];bs=bs[1:-1] if len(bs)>4 else bs;m=np.mean([G[c[0]-a].min(2).astype(np.float32) for c in bs[:14]],0);x0,y0,x1,y1=[int(np.median([c[i] for c in bs])) for i in(1,2,3,4)];m=np.clip((m-cm-12)/(243-cm),0,1);J=np.zeros_like(T);J[max(0,y0-Y[0]+2):y1-Y[0]-2,x0+2:x1-2]=1;T=np.maximum(T,m*J);ks.append((x0,x1))
        o.append((T,ks))
    return o
def _ocr(L):
    import os;cv2.setNumThreads(1);from rapidocr_onnxruntime import RapidOCR;oc=RapidOCR(intra_op_num_threads=1,inter_op_num_threads=1);o=[]
    def le1(T,a,b):
        ys=np.where((T[:,a:b]>.45).sum(1)>0)[0]
        if len(ys)<4:return '',0.
        im=255-(T[max(0,ys.min()-2):ys.max()+3,a:b]*255).astype(np.uint8);k=44/im.shape[0];im=cv2.copyMakeBorder(cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC),6,6,16,16,cv2.BORDER_CONSTANT,value=255);x,_=oc(cv2.cvtColor(im,cv2.COLOR_GRAY2BGR),use_det=False,use_cls=False);return (x[0][0].strip(),float(x[0][1])) if x else ('',0.)
    for T,ks in L:
        r=[le1(T,a,b) for a,b in ks]
        if len(ks)>1:  # a frase inteira costuma ser lida melhor que a palavra sozinha
            s,c=le1(T,ks[0][0],ks[-1][1]);w=s.split()
            if len(w)==len(ks):r=[(x,c) if c>=z[1]-.05 else z for x,z in zip(w,r)]
            else:  # leu sem espaco: reparte pelas letras de cada palavra
                j=s.replace(' ','');i=0;p=[]
                for z in r:p.append(j[i:i+len(z[0])]);i+=len(z[0])
                if i==len(j) and all(difflib.SequenceMatcher(None,x,z[0]).ratio()>=.5 for x,z in zip(p,r)):r=[(x,max(c,z[1])) if c>z[1] else z for x,z in zip(p,r)]
        o.append(r)
    return o
def soletra(L,falas,fps):
    """a leitura diz o que esta escrito; a narracao, posta em ordem ao lado dela, conserta acento e letra trocada"""
    ws=[]
    for f in falas:
        w=[re.sub(r'^\W+|\W+$','',x) for x in re.sub(r'(?<=\w)-(?=\w)',' ',f['s']).split()];w=[x for x in w if x];tt=sum(len(x)+1 for x in w);k=0
        for x in w:ws.append((f['a']+(f['z']-f['a'])*(k+len(x)/2)/tt,x));k+=len(x)+1
    pal=[q for f in L for q in f];tudo=[w for q in pal for w in q['s'].split() if liso(w)];mai=sum(w.isupper() and len(w)>1 for w in tudo)>.8*len(tudo);cap=sum(w[:1].isupper() for w in tudo)>.3*len(tudo);pt=sum(w[-1:] in ',.?!' for w in tudo)>.08*len(tudo)
    if ws:  # alinhamento em ordem: cada caixa casa com 1 ou 2 palavras faladas, ou nenhuma
        T=np.array([w[0] for w in ws]);n,m=len(pal),len(ws);E=np.full((n+1,m+1),-1e9);E[0]=0;V=np.zeros((n+1,m+1),np.int8);R={}
        for i,q in enumerate(pal,1):
            t=(q['prim']+q['ult'])/2/fps;k=liso(q['s']);u,v=np.searchsorted(T,[t-3,t+3]);E[i]=np.maximum.accumulate(E[i-1])-.35
            V[i]=0;ant=np.maximum.accumulate(E[i-1])
            for j in range(u+1,v+1):
                for d in(1,2):
                    if j-d<0:continue
                    x=''.join(liso(w[1]) for w in ws[j-d:j]);r=difflib.SequenceMatcher(None,k,x,autojunk=False).ratio();c=ant[j-d]+r-(0 if r>.45 else .25)-.05*abs(T[j-1]-t)-(.1 if d==2 else 0)
                    if c>E[i,j]:E[i,j]=c;V[i,j]=d;R[i,j]=r
        j=int(E[n].argmax())
        for i in range(n,0,-1):
            # volta pelo melhor caminho
            d=int(V[i,j])
            if d:pal[i-1]['fala']=(' '.join(w[1] for w in ws[j-d:j]),R[i,j],j);j-=d
            if i>1:j=int(E[i-1,:j+1].argmax())
    dic={}
    for _,w in ws:dic.setdefault(liso(w),w)
    for i,q in enumerate(pal):
        s=q['s'];f=q.get('fala');fim=re.search(r'[?!.,…]+$',s)
        if f:
            viz=sum(0<=i+z<len(pal) and pal[i+z].get('fala',(0,0,0))[1]>.7 and abs(pal[i+z]['fala'][2]-f[2])<=2 for z in(-1,1))
            if f[1]>=.6 or q['c']<.9 and f[1]>=.45 or viz==2 and f[1]>=.3 and q['c']<.97 or viz==2 and len(liso(s))<=2 and q['c']<.9:s=f[0]
        elif liso(s) in dic:s=dic[liso(s)];q['fala']=(s,.9,-9)
        elif dic and len(liso(s))>4 and (z:=difflib.get_close_matches(liso(s),dic,1,.84)):s=dic[z[0]];q['fala']=(s,.85,-9)
        s=re.sub(r'^\W+|\W+$','',s);q['s']=(s.upper() if mai else s if cap else s.lower())+(fim.group(0) if pt and fim else '')
def _encaixa(z):
    from textos import molde,ncc
    T,s,x0,x1,tam,cand,fino,yb=z;cv2.setNumThreads(1);h,w=T.shape;best=None;ys,xs=np.where(T>.4)
    if len(ys)<20:return None
    X=(xs.min()+xs.max()+1)/2
    for f,p in cand:
        it={'palavras':[{'s':a} for a in s],'linhas':[len(s)],'fonte':f,'peso':p,'cor':[255]*3,'destaque':None,'estica':1.,'vao':1.,**(fino or {})}
        if not fino:  # tamanho pela altura, largura pela largura
            v=[tam,1.,1.,X,yb];ps=[tam*.08,.06,.15,1.5,1.5]
        else:v=[it['tam'],it['estica'],it['vao'],X,yb];ps=[0,0,0,1.5,1.]
        m=lambda v:ncc(molde({**it,'tam':v[0],'estica':v[1],'vao':v[2]},h,w,v[3],v[4]),T);b=m(v)
        for r in range(6):
            for i in range(5):
                if not ps[i]:continue
                for sg in(1,-1):
                    for _ in range(8):
                        u=list(v);u[i]+=sg*ps[i]
                        if not(4<u[0]<200 and .6<u[1]<1.6 and .2<u[2]<2):break
                        q=m(u)
                        if q<=b+1e-5:break
                        b,v=q,u
            ps=[a*.5 for a in ps]
        if best is None or b>best[0]:best=(b,f,p,*v)
    return best
def le(fonte,W,H,fps,n,F,falas):
    """devolve os itens de texto ja prontos (ou lista vazia, se o video nao usa este tipo de legenda)"""
    e=procura(F,fps)
    if not e:return []
    cor=e['cor'];yc=(e['y'][0]+e['y'][1])/2*H;hm=(e['y'][1]-e['y'][0])*H;Y=[max(0,int(yc-hm*1.1))//2*2,min(H,int(yc+hm*1.1)+2)//2*2];p=max(60,n//24+1);cx=mp.get_context('spawn')
    with ProcessPoolExecutor(4,mp_context=cx) as ex:
        B=sum(ex.map(_varre,[(fonte,W,H,fps,a,min(n,a+p),*Y,cor,hm) for a in range(0,n,p)]),[])
        fr=frases(B,hm,yc)
        if len(fr)<5:return []
        t=max(1,len(fr)//16+1);G=[fr[i:i+t] for i in range(0,len(fr),t)];M=sum(ex.map(_recorta,[(fonte,W,H,fps,g,cor,Y) for g in G]),[]);O=sum(ex.map(_ocr,[M[i:i+t] for i in range(0,len(M),t)]),[]);bons=[]
        for f,(T,ks),r in zip(fr,M,O):
            for q,(s,c) in zip(f,r):q['s'],q['c']=s,c
            if any(not liso(q['s']) for q in f):
                if len(f)>1 and np.mean([bool(liso(q['s'])) for q in f])<.6 or len(f)==1:continue
            f=[q for q in f if q['s']];bons.append((f,T))
        if len(bons)<5:return []
        soletra([f for f,_ in bons],falas,fps);bons=[(f,T) for f,T in (([q for q in f if liso(q['s'])],T) for f,T in bons) if f]
        S=[' '.join(q['s'] for q in f).split() for f,_ in bons];alt=[np.ptp(np.where(T>.4)[0])+1 for _,T in bons];yb=float(np.median([np.percentile(np.where(T>.4)[0],88) for _,T in bons]));tam=float(np.median(alt))*1.15
        am=sorted(range(len(bons)),key=lambda i:-len(''.join(S[i])))[:8];cand=[(f,p) for f,v in FONTES.items() for p in((500,700,800,900) if v=='v' else v)];J=[(bons[i][1],S[i],0,0,tam,[c],None,yb) for i in am for c in cand];R=list(ex.map(_encaixa,J,chunksize=4));no={}
        for j,r in zip(J,R):
            if r:no.setdefault(j[5][0],[]).append(r)
        fam=max(no,key=lambda c:np.mean([r[0] for r in no[c]]));v=np.array([r[3:6] for r in sorted(no[fam],reverse=True)[:4]]);fino=dict(zip(('tam','estica','vao'),[round(float(a),3) for a in np.median(v,0)]))
        R=list(ex.map(_encaixa,[(T,s,0,0,0,[fam],fino,yb) for (_,T),s in zip(bons,S)],chunksize=4))
    print('legenda com caixa:',fam,fino,'encaixe',round(float(np.mean([r[0] for r in no[fam]])),3),flush=True)
    tam=fino['tam'];Yb=float(np.median([r[7] for r in R if r]))+Y[0];o=[]
    # caixa: tamanho parado, e a folga extra nos primeiros quadros (o pulo)
    pw=[q for f,_ in bons for q in f if len(q['b'])>=8];fim=lambda q,i:np.median([b[i] for b in q['b'][-4:]]);dt={}
    for q in pw:
        for b in q['b']:dt.setdefault(b[0]-q['prim'],[]).append(((b[4]-b[2])-(fim(q,4)-fim(q,2)))/2)
    pop=[round(max(0,float(np.median(dt[k])))/tam,3) for k in range(8) if k in dt and len(dt[k])>=5]
    while pop and pop[-1]<.02:pop.pop()
    cima=(Yb-np.median([fim(q,2) for q in pw]))/tam;baixo=(np.median([fim(q,4) for q in pw])-Yb)/tam;it0={'fonte':fam[0],'peso':fam[1],'cor':[255]*3,'destaque':None,**fino}
    from projeto import monta_texto;fo=[]
    for (f,_),s,r in zip(bons,S,R):
        if r and len(s)==len(f):
            L=monta_texto({**it0,'palavras':[{'s':a} for a in s],'linhas':[len(s)]})[4]
            for q,l in zip(f,L):
                if len(q['b'])>=6:fo+=[(l[2]+r[6]-fim(q,1))/tam,(fim(q,3)-l[2]-l[4]-r[6])/tam]
    caixa={'cor':[int(round(c)) for c in cor[::-1]],'cima':round(float(cima),3),'baixo':round(float(baixo),3),'lado':round(float(np.median(fo)),3) if fo else .3,'raio':.22,'pop':pop+[0]}
    for (f,_),s,r in zip(bons,S,R):
        if not r or r[0]<.72 or min(max(q['c'] if not falas or q['c']>.985 else 0,q.get('fala',(0,0))[1]) for q in f)<.55:continue  # leitura duvidosa: fica a imagem original
        pal=[]
        for q in f:
            w=q['s'].split();N=q['ult']+1-q['prim'];tt=sum(map(len,w));k=0
            for a in w:pal.append({'s':a,'acende':q['prim']+round(N*k/tt)});k+=len(a)
        fim_=f[-1]['ult']+1
        for a,b in zip(pal,pal[1:]):a['apaga']=b['acende']
        pal[-1]['apaga']=fim_;ini=f[0]['prim'];it={'id':f'k{len(o)+1:03d}','tipo':'texto','ini':int(ini),'fim':int(fim_),'nota':round(float(r[0]),3),'usar':'texto','entrelinha':1.2,**it0,'palavras':[{k:(int(v) if k!='s' else v) for k,v in p.items()} for p in pal],'linhas':[len(pal)],'contorno':0,'cor_contorno':[0,0,0],'caixa_palavra':caixa,'futuro':.4,'kf':{'x':[[int(ini),round(r[6]/W,5)]],'y':[[int(ini),round(Yb/H,5)]],'escala':[[int(ini),1]],'opacidade':[[int(ini),1]],'giro':[[int(ini),0]]},'lido':' '.join(q['s'] for q in f)}
        L=monta_texto(it)[4];g=(caixa['lado']+max(caixa['pop']))*tam+2;it['cx']=[round(float(v),5) for v in(max(0,(r[6]+L[0][2]-g)/W),max(0,(Yb-(cima+max(caixa['pop']))*tam-2)/H),min(1,(r[6]+L[-1][2]+L[-1][4]+g)/W),min(1,(Yb+(baixo+max(caixa['pop']))*tam+4)/H))];o.append(it)
    o.sort(key=lambda t:t['ini'])
    for a,b in zip(o,o[1:]):
        if a['fim']>b['ini']:a['fim']=b['ini']
    return acabamento(o,fonte,W,H,fps)
def _prova(z):
    """erro do desenho contra o quadro, com as cores do fundo tiradas de perto (so a area pintada conta)"""
    fonte,W,H,fps,its,V=z;cv2.setNumThreads(1);P={'w':W,'h':H,'fps':fps,'trilhas':[]};E=np.zeros((len(its),len(V)))
    for n,it in enumerate(its):
        qs=sorted({it['ini']+k for k in(1,4,9)}|{(it['ini']+it['fim'])//2,it['fim']-2});qs=[q for q in qs if it['ini']<=q<it['fim']]
        for q in qs:
            f=next(quadros(fonte,q,q+1,fps,W,H));x0,y0,x1,y1=[int(a*b) for a,b in zip(it['cx'],(W,H,W,H))];c=slice(y0,y1+1),slice(x0,x1+1)
            for i,v in enumerate(V):
                j={**it,**v[0],'caixa_palavra':{**it['caixa_palavra'],**v[1]},'id':f'{n}_{i}'};R=Render(P,'',1);R._rgb=True;A=R.pinta(np.zeros((H,W,3),np.float32),j,q)[c];B=R.pinta(np.full((H,W,3),255,np.float32),j,q)[c];al=1-(B-A).mean(2)/255;g=f[c].astype(np.float32);liv=al<.02
                bg=np.median(g[liv],0) if liv.sum()>20 else np.zeros(3);E[n,i]+=float((np.abs(A+(1-al[...,None])*bg-g).mean(2)*(al>=.02)).sum()/max(1,(al>=.02).sum()))/len(qs)
    return E
def acabamento(o,fonte,W,H,fps):
    """opacidade das palavras futuras, sombras e cantos: fica o que mais parece com o original"""
    if not o:return o
    am=sorted(o,key=lambda t:-(t['fim']-t['ini']))[:24];cor=o[0]['caixa_palavra']['cor'];esc=[int(c*.4) for c in cor]
    et=[[({'futuro':f},{}) for f in(.25,.3,.35,.4,.45,.5,.6,.8,1)],[({},{'raio':r}) for r in(0,.1,.2,.28)],[({},{'cor':[max(0,min(255,c+d)) for c in cor]}) for d in(-10,0,8)],[({'sombra':None},{})]+[({'sombra':{'dx':d,'dy':d,'borra':b,'op':p,'cor':[0,0,0]}},{}) for d in(.05,.09) for b in(.03,.08) for p in(.35,.7)],[({},{'sombra':None})]+[({},{'sombra':{'dy':d,'cor':esc,'op':p}}) for d in(.06,.12,.18) for p in(.5,.9)]]
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:
        for V in et:
            E=np.concatenate(list(ex.map(_prova,[(fonte,W,H,fps,am[i::4],V) for i in range(4)])));m=np.median(E,0);i=int(m.argmin())
            for t in o:t.update(V[i][0]);t['caixa_palavra']={**t['caixa_palavra'],**V[i][1]}
        E=np.concatenate(list(ex.map(_prova,[(fonte,W,H,fps,o[i::4],[({},{})]) for i in range(4)])))
    print('acabamento: futuro',o[0]['futuro'],'sombra',o[0].get('sombra'),o[0]['caixa_palavra'],'erro',round(float(np.median(E)),1),flush=True);return o
