# Rampa curva de skate, sobe para a esquerda
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#8f7fc4',w=3.8):
    n=14;P=[(-4,0)]+[(-2.3*math.sin(i/n*1.5),1.95*(1-math.cos(i/n*1.5))) for i in range(n+1)]+[(-4,1.82)]
    a=len(P);obj('rampa',[(x,0,z) for x,z in P]+[(x,w,z) for x,z in P],[tuple(range(a-1,-1,-1)),tuple(range(a,2*a))]+[(i,(i+1)%a,a+(i+1)%a,a+i) for i in range(a)],mat(c,.1,.8,.8));cil(0,0,0,.05,w,mat('#ffc233',0,.4),14,M=T3((-2.32,0,1.84))@Rt(-90,'X'))
