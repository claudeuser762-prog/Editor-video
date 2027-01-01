# fundo 3D -> corpo -> barra 3D -> maos e bracos. python junta.py <nome>
import os,sys;import numpy as np;from PIL import Image;from scipy.ndimage import gaussian_filter,shift
os.chdir(os.path.dirname(os.path.abspath(__file__)));N=sys.argv[1];FU=(sys.argv+['']*3)[3];      # FU = final do nome do fundo, ex.: _eevee
W,H=2560,1440
def le(f,tom=(1,1,1)):
    I=np.asarray(Image.open(f).convert('RGBA')).astype(np.float32)/255;I=I.copy();I[...,:3]*=I[...,3:]
    L=np.stack([np.asarray(Image.fromarray(I[...,c]).resize((W,H),Image.LANCZOS)) for c in range(4)],-1).clip(0,1);L[...,:3]*=tom;return L
F=np.asarray(Image.open(f'f_{N}{FU}.png').convert('RGB').resize((W,H),Image.LANCZOS)).astype(np.float32)/255;ma=le(f'm_{N}.png')[...,3:]
co,br=le(f'c_corpo_{N}.png',(1,.975,.95)),le(f'c_bracos_{N}.png',(1,.975,.95))
def sobre(b,l,s=None):
    c=l[...,:3]
    if s is not None:c=c*(1-s[...,None])+np.array([.10,.05,.16])*l[...,3:]*s[...,None]*.55
    return c+b*(1-l[...,3:])
K=float(sys.argv[2]) if len(sys.argv)>2 else 0      # 0 = barra perto do corpo
som=lambda a,dy,bl,f:gaussian_filter(shift(a,(dy,-dy*.25),order=1),bl)*f
cai=lambda dy,dx,bl,f:gaussian_filter(shift(co[...,3],(dy,dx),order=1),bl)*f
ct=(cai(5,-9,7,.48)+cai(-6,-26,22,.24)).clip(0,.6)[...,None];b=F*(1-ct)+F*np.array([.42,.26,.40])*ct;      # contato no banco
sb=np.zeros((H,W),np.float32)
b=sobre(b,co,np.clip(som(ma[...,0],26+70*K,7+16*K,.75-.45*K)+som(br[...,3],20+30*K,8,.45),0,.8))      # a barra e os bracos fazem sombra no corpo
b=b*(1-ma*som(br[...,3],10,5,.35)[...,None])                                                # sombra da mao na barra
b=F*ma*(1-som(br[...,3],10,5,.45)[...,None])+b*(1-ma);b=sobre(b,br)
Image.fromarray((b.clip(0,1)*255+.5).astype(np.uint8)).save(f'quadro-supino-{N}{FU}.png')
