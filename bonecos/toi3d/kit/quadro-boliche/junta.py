# junta fundo e personagens em 2560 x 1440; personagens desenhados em 3840 x 2160 e reduzidos com filtro suave. python junta.py [cycles|eevee]
import os,sys;import numpy as np;from PIL import Image,ImageFilter,ImageDraw;from scipy.ndimage import gaussian_filter
os.chdir(os.path.dirname(os.path.abspath(__file__)));M=(sys.argv+['cycles'])[1];W,H=2560,1440;K=W/1920
A=lambda f:Image.open(f).convert('RGBA');sobre=Image.alpha_composite
def gente(n,bl=0,tom=(1,1,1),veu=None):
    I=np.asarray(A(f'c_{n}.png')).astype(np.float32)/255;I=I.copy();I[...,:3]*=I[...,3:]                       # reduz com a cor ja multiplicada pela transparencia: borda limpa
    L=np.stack([np.asarray(Image.fromarray(I[...,c]).resize((W,H),Image.LANCZOS)) for c in range(4)],-1).clip(0,1)
    if bl:L=np.stack([gaussian_filter(L[...,c],bl) for c in range(4)],-1)
    a=L[...,3:];c=L[...,:3]/np.maximum(a,1e-4)*np.array(tom)
    if veu:c=c*(1-veu[1])+np.array(veu[0])/255*veu[1]
    return Image.fromarray((np.concatenate([c,a],-1).clip(0,1)*255+.5).astype(np.uint8),'RGBA')
def chao(b,L):      # sombra macia embaixo dos pes: (x, y, meia largura, altura, forca), em px de 1920
    for x,y,w,h,f in L:
        s=Image.new('L',(W,H),0);ImageDraw.Draw(s).ellipse([(x-w)*K,(y-h)*K,(x+w)*K,(y+h)*K],fill=f);b=sobre(b,Image.merge('RGBA',[Image.new('L',(W,H),v) for v in(58,26,40)]+[s.filter(ImageFilter.GaussianBlur(h*K*.55))]))
    return b
def reflexo(b,im,ys,f,larg=1):      # reflexo dos pes no piso encerado: espelha embaixo da linha y e some
    for x0,x1,y in ys:
        x0,x1,y=[int(v*K) for v in(x0,x1,y)];h=int(190*K);q=im.crop((x0,y-h,x1,y)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(5));a=np.asarray(q.split()[3]).astype(float)*np.linspace(f,0,h)[:,None]**1.2;q.putalpha(Image.fromarray(a.astype(np.uint8)));t=Image.new('RGBA',(W,H));t.paste(q,(x0,y));b=sobre(b,t)
    return b
b=A(f'f_{M}.png').resize((W,H));fr=A('m_maquina.png').resize((W,H));e=b.copy();e.putalpha(fr.split()[3])
pe=lambda X,d:(560+X*1350/d,520+.95*1350/d,1350/d)
# do mais longe ao mais perto; a maquina de bolas (d 4) entra no meio da fila: cobre quem esta atras dela e e coberta por quem esta na frente
Q=[('p6',-.80,9.6,3.0,.16),('p5',-.94,8.1,2.5,.13),('p4',-.80,6.9,2.0,.10),('p3',-.95,5.9,1.6,.08),('p2',-.80,4.95,1.1,.05),('maquina',0,4.5,0,0),('p1',-.98,4.0,.6,.03),('rival',.66,2.95,0,0),('stick',1.58,2.95,0,0)]
for n,X,d,bl,v in Q:
    if n=='maquina':b=sobre(b,e);continue
    x,y,k=pe(X,d);frente=d<3.5;g=gente(n,bl,(1,.985,.97) if frente else (.96,.90,.87),((214,160,120),v) if v else None)
    b=chao(b,[(x,y-k*.012,k*.25,k*.05,62),(x+k*.05,y-k*.004,k*.22,k*.03,150),(x-k*.09,y-k*.006,k*.085,k*.012,235),(x+k*.09,y-k*.006,k*.085,k*.012,235)]);b=reflexo(b,g,[(x-k*.36,x+k*.36,y-1)],.34 if frente else .18);b=sobre(b,g)
b.convert('RGB').save('quadro-boliche.png' if M=='cycles' else f'quadro-boliche-{M}.png')
