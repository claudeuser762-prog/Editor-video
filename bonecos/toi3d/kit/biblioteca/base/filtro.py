"""FILTRO: aproxima a cor do Eevee da cor do Cycles. Renderizar UM quadro do plano nos dois motores, aprender a cor e aplicar no plano todo (o filtro e fixo: nao pisca).
aprender: python filtro.py aprende eevee.png cycles.png saida.cube      aplicar: python filtro.py aplica entrada.png filtro.cube saida.png
No video: ffmpeg -i fundo.mp4 -vf lut3d=saida.cube ...  (o brilho macio fica so no aplica). Corrige cor e contraste; nao cria reflexo nem luz rebatida que faltem."""
import sys;import numpy as np;from PIL import Image;from scipy.ndimage import gaussian_filter,map_coordinates
N=33;le=lambda f:np.asarray(Image.open(f).convert('RGB')).astype(np.float32)/255
def base(c):r,g,b=c[...,0],c[...,1],c[...,2];return np.stack([np.ones_like(r),r,g,b,r*r,g*g,b*b,r*g,r*b,g*b],-1)
def aprende(e,c,saida,lam=.004):
    Q=lambda f:np.asarray(Image.open(f).convert('RGB').resize((320,180),Image.BOX)).astype(np.float64).reshape(-1,3)/255
    X,Y=Q(e),Q(c);w=np.ones(len(X))
    for _ in range(6):      # ignora aos poucos os pontos onde a luz mudou de lugar (sombra, reflexo)
        A=base(X)*w[:,None]**.5;M=np.linalg.solve(A.T@A+lam*len(X)*np.eye(10)*np.r_[.01,np.full(9,1.)],A.T@((Y-X)*w[:,None]**.5));w=1/(1+(np.abs(base(X)@M+X-Y).mean(1)/.06)**2)
    g=np.linspace(0,1,N);B,G,R=np.meshgrid(g,g,g,indexing='ij');P=np.stack([R,G,B],-1);L=(P+base(P)@M).clip(0,1)
    with open(saida,'w') as f:f.write(f'LUT_3D_SIZE {N}\n'+'\n'.join('%.5f %.5f %.5f'%tuple(v) for v in L.reshape(-1,3))+'\n')
def aplica(I,cubo,brilho=.10):
    L=np.loadtxt(cubo,skiprows=1).reshape(N,N,N,3).astype(np.float32);q=np.stack([I[...,2],I[...,1],I[...,0]])*(N-1)
    O=np.stack([map_coordinates(L[...,c],q,order=1,mode='nearest') for c in range(3)],-1)
    if brilho:      # luz forte espalha um pouco, como numa lente
        k=I.shape[1]/2560;z=np.clip((O.max(-1,keepdims=True)-.80)/.2,0,1)*O;O=1-(1-O)*(1-brilho*np.stack([gaussian_filter(z[...,c],26*k)*1.6 for c in range(3)],-1).clip(0,1))
    return O.clip(0,1)
if __name__=='__main__':
    a=sys.argv[2:]
    if sys.argv[1]=='aprende':aprende(*a[:3])
    else:Image.fromarray((aplica(le(a[0]),a[1])*255+.5).astype(np.uint8)).save(a[2])
