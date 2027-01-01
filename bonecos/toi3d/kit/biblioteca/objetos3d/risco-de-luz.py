# Risco aceso no ar, a passagem para outro universo; h = comprimento (.3 = regua); w = abertura no meio; em pe, centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=.34,w=.05,c='#bff4ff',borda='#5ad0ff'):
    for q,m,y in((1.9,mat(borda,0,.5,2,1.1),.004),(1,mat(c,0,.5,2,1.5),0)):
        n=14;P=[];r=random.Random(3)
        for i in range(n+1):t=i/n;P.append((w*q/2*math.sin(math.pi*t)*(1+r.uniform(-.25,.25)),(t-.5)*h*(1+.08*(q-1))))
        for i in range(n-1,0,-1):t=i/n;P.append((-w*q/2*math.sin(math.pi*t)*(1+r.uniform(-.25,.25)),(t-.5)*h*(1+.08*(q-1))))
        V=[(x+.18*w*math.sin(z/h*9),y,z) for x,z in P];obj('risco',V,[tuple(range(len(V)))],m)
