"""Projeto de edicao editavel e o renderizador dele.

projeto.json
  w,h,fps,n            tamanho, quadros por segundo e total de quadros
  origem               de onde veio e com que autorizacao
  cortes               [{q, tipo, de, ate}] cada troca de cena, no quadro exato
  trilhas              de baixo para cima; cada uma tem "itens"
     item de imagem/video: ini, fim (quadros), arq, w, h (tamanho natural em pixels do projeto), ancora no centro
     item de texto:       palavras [{s, ini, fim_destaque}], linhas, fonte, tam, cor, destaque, contorno...
     legenda com caixa:   caixa_palavra {cor, cima, baixo, lado, raio (em fracao de tam), pop [folga extra a cada quadro], sombra}, futuro (opacidade das palavras ainda nao faladas), vao (largura do espaco)
     item de efeito:      efeito 'claro' ou 'escuro'
     kf: {x, y, escala, giro, opacidade, ganho, borrao}  -> [[quadro, valor], ...] ; x e y em fracao da tela; borrao em fracao do lado maior; entre dois pontos, reta
  audio                faixas separadas; a soma delas e o som original
"""
import os,json,subprocess,numpy as np,cv2
from functools import lru_cache
from PIL import Image,ImageDraw,ImageFont
A=os.path.dirname(os.path.abspath(__file__));FT=os.path.join(A,'..','.deps','fontes')
PADRAO={'x':.5,'y':.5,'escala':1.,'giro':0.,'opacidade':1.,'ganho':1.,'forca':0.,'borrao':0.}
FONTES={'Montserrat':'v','SourceSans3':'v','Nunito':'v','Raleway':'v','Poppins':(400,500,700,900),'Inter':'v','Roboto':'v','OpenSans':'v','Lato':(400,900),'Arimo':'v','Oswald':'v','Anton':(400,),'BebasNeue':(400,),'Bangers':(400,),'PlayfairDisplay':'v','Cinzel':'v','CormorantSC':(500,),'Tinos':(400,)}

def ffprobe(v):return json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',v],capture_output=True,text=True,check=True).stdout)
def quadros(v,a,z,fps,w,h,corte=None):
    """gera TODOS os quadros de a ate z-1 (bgr), um a um, sem guardar o video na memoria"""
    vf=(f'crop={corte[2]}:{corte[3]}:{corte[0]}:{corte[1]},' if corte else '')+f'scale={w}:{h}:flags=area+accurate_rnd+full_chroma_int+full_chroma_inp'
    p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-ss',f'{max(0,(a-.25)/fps):.5f}','-i',v,'-frames:v',str(z-a),'-vf',vf,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,bufsize=w*h*3*2)
    try:
        for _ in range(z-a):
            b=p.stdout.read(w*h*3)
            if len(b)<w*h*3:break
            yield np.frombuffer(b,np.uint8).reshape(h,w,3)
    finally:
        p.stdout.close();p.kill();p.wait()
class Grava:
    def __init__(s,arq,w,h,fps,crf=12,pre='veryfast',gop=None,extra=()):
        s.p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r',str(fps),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int+full_chroma_inp','-c:v','libx264','-preset',pre,'-threads','2','-crf',str(crf),*(['-g',str(gop)] if gop else []),'-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',*extra,arq],stdin=subprocess.PIPE)
    def __call__(s,q):s.p.stdin.write(np.ascontiguousarray(q).tobytes())
    def fecha(s):
        s.p.stdin.close()
        if s.p.wait():raise RuntimeError('ffmpeg nao gravou')

# ---------- keyframes ----------
def valor(k,q,p='x'):
    if not k:return PADRAO[p]
    if q<=k[0][0]:return k[0][1]
    if q>=k[-1][0]:return k[-1][1]
    lo,hi=0,len(k)-1
    while hi-lo>1:
        m=(lo+hi)//2
        if k[m][0]<=q:lo=m
        else:hi=m
    a,b=k[lo],k[hi];return a[1]+(b[1]-a[1])*(q-a[0])/(b[0]-a[0])
def simplifica(v,ini,tol,casas=5):
    """valores de cada quadro -> menos keyframes possiveis, sem errar mais que tol em nenhum quadro"""
    v=np.asarray(v,float);n=len(v);fica={0,n-1};pilha=[(0,n-1)]
    while pilha:
        a,b=pilha.pop()
        if b-a<2:continue
        e=np.abs(v[a:b+1]-np.linspace(v[a],v[b],b-a+1));i=int(e.argmax())
        if e[i]>tol:fica.add(a+i);pilha+=[(a,a+i),(a+i,b)]
    r=[[int(ini+i),round(float(v[i]),casas)] for i in sorted(fica)]
    return r[:1] if len(r)==2 and abs(r[0][1]-r[1][1])<=tol*.5 else r
def matriz(it,q,W,H,k=1.,densidade=1.):
    """pixels da imagem guardada -> pixels da tela (tela na escala k)"""
    K=it['kf'];g=lambda p:valor(K.get(p),q,p);s=g('escala')*k/densidade;r=np.radians(g('giro'));c,n=np.cos(r)*s,np.sin(r)*s;cx,cy=it['w']*densidade/2,it['h']*densidade/2
    return np.array([[c,-n,g('x')*W*k-c*cx+n*cy],[n,c,g('y')*H*k-n*cx-c*cy]],np.float64)

# ---------- texto ----------
@lru_cache(300)
def fonte(nome,peso,tam):
    m=FONTES.get(nome) or 'v'
    if m=='v':
        f=ImageFont.truetype(f'{FT}/{nome}.ttf',tam);ax=f.get_variation_axes();f.set_variation_by_axes([float(np.clip(peso,a['minimum'],a['maximum'])) if a['name'] in(b'Weight','Weight') else a['default'] for a in ax]);return f
    return ImageFont.truetype(f"{FT}/{nome}-{min(m,key=lambda p:abs(p-peso))}.ttf",tam)
def monta_texto(it,k=1.):
    """posicao de cada palavra, em pixels, com a origem no centro da linha de base da primeira linha"""
    tam=it['tam']*k;f=fonte(it['fonte'],it['peso'],max(4,round(tam)));aj=tam/max(4,round(tam));ex=it.get('estica',1)*aj;es=it.get('espaco',0)*tam;o=[];i=0
    larg=lambda s:f.getlength(s)*ex+es*max(0,len(s)-1);sp=f.getlength(' ')*ex*it.get('vao',1)+es*2
    for l,n in enumerate(it['linhas']):
        ws=it['palavras'][i:i+n];t=sum(larg(w['s']) for w in ws)+sp*(len(ws)-1);x=-t/2+(it.get('alinha',0)*t/2)
        for j,w in enumerate(ws):lw=larg(w['s']);o.append((i+j,w['s'],x,l*it.get('entrelinha',1.2)*tam,lw));x+=lw+sp
        i+=n
    return f,ex,es,aj,o
def desenha_texto(it,aceso=-1,k=1.,soma=1.,dt=99):
    """devolve (rgba, ox, oy): camada do texto e onde fica a origem dentro dela"""
    f,ex,es,aj,o=monta_texto(it,k*soma);tam=it['tam']*k*soma;bw=it.get('contorno',0)*tam;cp=it.get('caixa_palavra');pop=cp['pop'][min(dt,len(cp['pop'])-1)] if cp and cp.get('pop') else 0;m=int(bw+tam*.45)+4
    if cp:m=max(m,int(tam*(max(cp['lado'],cp['cima']-1.15,cp['baixo']-.4)+max([0]+cp.get('pop',[]))+.3))+4)
    x0=min(q[2] for q in o)-m;x1=max(q[2]+q[4] for q in o)+m;y0=-tam*1.15-m;y1=o[-1][3]+tam*.4+m;W,H=int(x1-x0)+1,int(y1-y0)+1;S=2
    def camada(sx,sy,larg_c,cores):
        im=Image.new('RGBA',(int(W/ex*S)+2,H*S),(0,0,0,0));d=ImageDraw.Draw(im);F=fonte(it['fonte'],it['peso'],max(4,round(tam))*S)
        for i,s,x,y,lw in o:
            c=cores(i);px=(x-x0+sx)/ex*S
            for ch in ([s] if not es else s):d.text((px,(y-y0+sy)*S),ch,font=F,fill=c,anchor='ls',stroke_width=round(larg_c*S),stroke_fill=c);px+=(F.getlength(ch)+es/ex*S)
        a=np.asarray(im).astype(np.float32);a[...,:3]*=a[...,3:]/255;return cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)
    def sobre(b,c):return c+b*(1-c[...,3:]/255)
    T=np.zeros((H,W,4),np.float32);cx=it.get('caixa')
    if cx:
        p=cx.get('margem',.25)*tam
        for l in sorted({q[3] for q in o}):
            L=[q for q in o if q[3]==l];cv2.rectangle(T,(int(L[0][2]-x0-p),int(l-y0-tam*.78-p*.6)),(int(L[-1][2]+L[-1][4]-x0+p),int(l-y0+tam*.12+p*.6)),(*[c*cx.get('op',1) for c in cx['cor']],255*cx.get('op',1)),-1)
    if cp:  # caixa so na palavra falada; as seguintes ficam apagadas ate a vez delas
        fu=it.get('futuro',1);so=it.get('sombra');nada=(0,0,0,0)
        def palavras(quais):
            nonlocal T
            if so:c=camada(so['dx']*tam,so['dy']*tam,bw,lambda i:(*so['cor'],int(255*so['op']*(fu if i>aceso else 1))) if quais(i) else nada);T=sobre(T,cv2.GaussianBlur(c,(0,0),max(.1,so['borra']*tam)))
            if bw>.3:T=sobre(T,camada(0,0,bw,lambda i:(*it['cor_contorno'],int(255*(fu if i>aceso else 1))) if quais(i) else nada))
            T=sobre(T,camada(0,0,0,lambda i:(*((it.get('destaque') or it['cor']) if i==aceso else it['cor']),int(255*(fu if i>aceso else 1))) if quais(i) else nada))
        palavras(lambda i:i!=aceso)
        if 0<=aceso<len(o):
            _,_,x,y,lw=o[aceso];g=lambda dy,cor,op:ret(x-x0-(cp['lado']+pop)*tam,y-y0+dy-(cp['cima']+pop)*tam,x-x0+lw+(cp['lado']+pop)*tam,y-y0+dy+(cp['baixo']+pop)*tam,cor,op)
            def ret(a,b,c,d,cor,op):
                n=4;im=Image.new('L',(W*n,H*n),0);ImageDraw.Draw(im).rounded_rectangle((a*n,b*n,c*n,d*n),cp.get('raio',.2)*tam*n,fill=255);z=cv2.resize(np.asarray(im),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)[...,None]*op;return np.dstack([z*(v/255) for v in cor]+[z])
            if cp.get('sombra'):T=sobre(T,g(cp['sombra']['dy']*tam,cp['sombra']['cor'],cp['sombra']['op']))
            T=sobre(T,g(0,cp['cor'],cp.get('op',1)));palavras(lambda i:i==aceso)
        return T,-x0,-y0
    if it.get('sombra'):
        s=it['sombra'];c=camada(s['dx']*tam,s['dy']*tam,bw,lambda i:(*s['cor'],int(255*s['op'])));T=sobre(T,cv2.GaussianBlur(c,(0,0),max(.1,s['borra']*tam)))
    if bw>.3:T=sobre(T,camada(0,0,bw,lambda i:(*it['cor_contorno'],255)))
    T=sobre(T,camada(0,0,0,lambda i:(*((it['destaque'] or it['cor']) if i==aceso else (it['palavras'][i].get('cor') or it['cor'])),255)))
    return T,-x0,-y0
def aceso(it,q):
    a=-1
    if it.get('caixa_palavra'):  # a caixa fica na ultima palavra falada
        for i,w in enumerate(it['palavras']):
            if w.get('acende') is not None and w['acende']<=q:a=i
        return a
    for i,w in enumerate(it['palavras']):
        if w.get('acende') is not None and w['acende']<=q<(w.get('apaga') or 1<<30):a=i
    return a

# ---------- render ----------
class Render:
    def __init__(s,P,pasta,k=1.,ate=None):
        s.P,s.d,s.k=P,pasta,k;s.W,s.H=round(P['w']*k/2)*2,round(P['h']*k/2)*2;s.kx,s.ky=s.W/P['w'],s.H/P['h'];s.img={};s.vid={};s.txt={}
    def imagem(s,arq):
        if arq not in s.img:
            im=cv2.imread(os.path.join(s.d,arq),cv2.IMREAD_UNCHANGED)
            if im is None:raise FileNotFoundError(arq)
            if im.ndim==2:im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)
            s.img[arq]=im
            if len(s.img)>40:s.img.pop(next(iter(s.img)))
        return s.img[arq]
    def quadro_video(s,it,q):
        j=q-it['ini']+it.get('de',0);v=s.vid.get(it['id'])
        if v is None or v[1]>j or j-v[1]>40:
            if v:v[0].close()
            I=ffprobe(os.path.join(s.d,it['arq']))['streams'][0];w,h=int(I['width']),int(I['height']);n=it.get('de',0)+it['fim']-it['ini'];f=min(1,max(s.k*1.0,.05));w2,h2=max(2,round(w*f)),max(2,round(h*f))
            v=s.vid[it['id']]=[quadros(os.path.join(s.d,it['arq']),j,n+1,s.P['fps'],w2,h2),j-1,None]
        while v[1]<j:
            z=next(v[0],None);v[1]+=1
            if z is not None:v[2]=z
        return v[2]
    def pinta(s,T,it,q):
        K=it['kf'];op=valor(K.get('opacidade'),q,'opacidade')
        if op<=.002:return T
        W,H=s.W,s.H
        if it['tipo']=='efeito':
            f=valor(K.get('forca'),q,'forca');return T*(1-f)+(255*f if it['efeito']=='claro' else 0) if f>.002 else T
        if it['tipo']=='texto' and it.get('usar','texto')=='texto':
            ac=aceso(it,q);cp=it.get('caixa_palavra');dt=min(q-it['palavras'][ac]['acende'],len(cp.get('pop') or [0])-1) if cp and ac>=0 else 99;ch=(it['id'],ac,dt,json.dumps(it.get('estilo_v',0)))
            if ch not in s.txt:
                if len(s.txt)>30:s.txt.clear()
                s.txt[ch]=desenha_texto(it,ac,s.ky,dt=dt)
            L,ox,oy=s.txt[ch];e=valor(K.get('escala'),q,'escala');r=np.radians(valor(K.get('giro'),q,'giro'));c,n=np.cos(r)*e,np.sin(r)*e;X,Y=valor(K.get('x'),q,'x')*W,valor(K.get('y'),q,'y')*H;M=np.array([[c,-n,X-c*ox+n*oy],[n,c,Y-n*ox-c*oy]]);return s.cola(T,L,M,op,1)
        if it['tipo']=='video':
            im=s.quadro_video(it,q)
            if im is None:return T
            dx=im.shape[1]/it['w'];m=it.get('mascara')
            if m:
                a=s.imagem(m);a=a[...,0] if a.ndim==3 else a;a=cv2.resize(a,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_AREA);im=np.dstack([im,a])
        else:
            im=s.imagem(it['arq']);dx=im.shape[1]/it['w']
        M=matriz(it,q,s.P['w'],s.P['h'],1,dx);M[0]*=s.kx;M[1]*=s.ky;g=valor(K.get('ganho'),q,'ganho')
        bo=valor(K.get('borrao'),q,'borrao')*max(W,H)
        if bo>.25:
            Z=np.zeros_like(T);cv2.setNumThreads(1);c=s.cola(Z,im,M,1,g);u=np.zeros_like(T);b=s.cola(u,np.full(im.shape,255,np.uint8) if im.shape[2]==3 else np.dstack([np.full(im.shape[:2]+(3,),255,np.uint8),im[...,3]]),M,1,1)/255;c=cv2.GaussianBlur(c,(0,0),bo);b=cv2.GaussianBlur(b,(0,0),bo);return T*(1-b*op)+c*op
        if im.shape[2]==3 and op>=.998 and abs(M[0,1])<1e-6 and abs(M[0,0]-1)<1e-4 and abs(M[0,2])<.01 and abs(M[1,2])<.01 and im.shape[:2]==(H,W):r=im.astype(np.float32);return r*g if g!=1 else r
        return s.cola(T,im,M,op,g)
    def cola(s,T,im,M,op,g):
        W,H=s.W,s.H;h,w=im.shape[:2];c=M@np.array([[0,w,0,w],[0,0,h,h],[1,1,1,1.]]);x0,y0=np.floor(c.min(1)).astype(int)-1;x1,y1=np.ceil(c.max(1)).astype(int)+1;x0,y0,x1,y1=max(0,x0),max(0,y0),min(W,x1),min(H,y1)
        if x1<=x0 or y1<=y0:return T
        M=M.copy();M[:,2]-=[x0,y0];e=np.hypot(M[0,0],M[1,0]);fl=cv2.INTER_AREA if e<.6 else cv2.INTER_LINEAR if abs(e-1)<.02 else cv2.INTER_CUBIC
        if e<.6:  # reduz antes, para nao serrilhar
            f=max(e*1.0,.02);im=cv2.resize(im,(max(1,round(w*f)),max(1,round(h*f))),interpolation=cv2.INTER_AREA);M[:,0]*=w/im.shape[1];M[:,1]*=h/im.shape[0];fl=cv2.INTER_LINEAR
        pre=im.dtype==np.float32  # texto ja vem multiplicado pela transparencia
        if im.shape[2]==4 and not pre:im=im.astype(np.float32);im[...,:3]*=im[...,3:]/255;pre=True
        cheia=im.shape[2]==3
        L=cv2.warpAffine(im,M,(x1-x0,y1-y0),flags=fl,borderMode=cv2.BORDER_REPLICATE if cheia else cv2.BORDER_CONSTANT).astype(np.float32)
        if cheia:
            hh,ww=im.shape[:2];ex=x0==0 and y0==0 and x1==W and y1==H and c[0].min()<=.6 and c[1].min()<=.6 and c[0].max()>=W-.6 and c[1].max()>=H-.6 and abs(M[0,1])<1e-6
            a=1. if ex else cv2.warpAffine(np.ones((hh,ww),np.float32),M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)[...,None];C=L*(a if not ex else 1.)
        else:C=np.clip(L[...,:3],0,255);a=np.clip(L[...,3:]/255,0,1)
        if g!=1:C=C*g
        if im.shape[2]==4 and im.dtype==np.float32 and s._rgb:C=C[...,::-1]
        r=T[y0:y1,x0:x1];r[:]=C*op+r*(1-a*op);return T
    _rgb=False
    def __call__(s,q,ate=None,sem=()):
        """quadro q; ate=nome da trilha: para antes dela"""
        T=np.zeros((s.H,s.W,3),np.float32)
        for t in s.P['trilhas']:
            if t['id']==ate:break
            if t.get('oculta'):continue
            for it in t['itens']:
                if it['ini']<=q<it['fim'] and not it.get('oculto') and it['id'] not in sem:
                    s._rgb=it['tipo']=='texto' and it.get('usar','texto')=='texto';T=s.pinta(T,it,q)
        return np.clip(T,0,255)
    def fecha(s):
        for v in s.vid.values():v[0].close()
def parte(z):
    P,d,a,b,sai,k,crf=z;cv2.setNumThreads(1);R=Render(P,d,k);g=Grava(sai,R.W,R.H,P['fps'],crf,extra=('-bf','0'))
    for q in range(a,b):g(np.round(R(q)).astype(np.uint8))
    g.fecha();R.fecha();return sai
def salva(P,d):
    t=d+'/projeto.json.tmp';json.dump(P,open(t,'w'),ensure_ascii=False,separators=(',',':'));os.replace(t,d+'/projeto.json')
def renderiza(P,d,sai,k=1.,crf=14,som=True):
    from concurrent.futures import ProcessPoolExecutor;import multiprocessing as mp
    n=P['n'];p=max(20,n//16+1);L=[(P,d,a,min(n,a+p),f'{sai}.{a:06d}.h264',k,crf) for a in range(0,n,p)]
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:o=list(x.map(parte,L))
    with open(sai+'.h264','wb') as t:
        for f in o:t.write(open(f,'rb').read());os.remove(f)
    au=[a for a in P.get('audio',[]) if not a.get('mudo')] if som else []
    c=['ffmpeg','-v','error','-y','-r',str(P['fps']),'-i',sai+'.h264']
    for a in au:c+=['-i',os.path.join(d,a['arq'])]
    if au:
        f=''.join(f"[{i+1}:a]volume='{volume(a,P['fps'])}':eval=frame[a{i}];" for i,a in enumerate(au))+''.join(f'[a{i}]' for i in range(len(au)))+f'amix=inputs={len(au)}:normalize=0[s]';c+=['-filter_complex',f,'-map','0:v','-map','[s]','-c:a','aac','-b:a','256k']
    subprocess.run(c+['-c:v','copy','-t',f"{n/P['fps']:.5f}",'-movflags','+faststart',sai],check=True);os.remove(sai+'.h264');return sai
def volume(a,fps):  # keyframes de volume -> expressao do ffmpeg
    k=(a.get('kf') or {}).get('volume') or [[0,1]];e=str(k[-1][1])
    for p,q in reversed(list(zip(k,k[1:]))):x,y=p[0]/fps,q[0]/fps;e=f'if(lt(t,{y:.4f}),{p[1]}+({q[1]-p[1]:.5f})*(t-{x:.4f})/{max(y-x,1e-4):.4f},{e})'
    return f'if(lt(t,{k[0][0]/fps:.4f}),{k[0][1]},{e})'
if __name__=='__main__':
    import sys;d=os.path.abspath(sys.argv[1]);renderiza(json.load(open(d+'/projeto.json')),d,sys.argv[2] if len(sys.argv)>2 else d+'/reconstruido.mp4')
