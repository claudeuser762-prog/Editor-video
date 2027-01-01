# Montanha de topo plano em camadas; r e h em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=24,h=34,sx=1.4):
    n=22;P=[(math.cos(2*math.pi*i/n)*random.uniform(.88,1.1)*sx,math.sin(2*math.pi*i/n)*random.uniform(.88,1.1)) for i in range(n)];z=-1
    for j,(q,dh,c) in enumerate([(1.28,.24,'#c9764a'),(1.05,.2,'#b5533f'),(1.0,.15,'#e09a5f'),(.96,.22,'#c4613f'),(.92,.1,'#eab077'),(.9,.11,'#b5533f')]):
        t=q-.06;V=[(a*r*q,b*r*q,z) for a,b in P]+[(a*r*(t if j else 1.06),b*r*(t if j else 1.06),z+h*dh) for a,b in P];obj('mesa',V,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n,2*n))],mat(c,.13,.95,.09));z+=h*dh
