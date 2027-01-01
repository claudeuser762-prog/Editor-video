# Coral; tipo 0 = galhos, 1 = bolas, 2 = tubos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def coral(x,y,k,c0,t):
    m=mat(c0,.12,.8,3)
    if t==0:
        def ramo(p,d,l,r,n):
            q=p+d*l;R=T3(p)@d.to_track_quat('Z','Y').to_matrix().to_4x4();cil(0,0,0,r,l,m,10,r*.75,M=R);bola(*q,r*.8,m,s=2)
            if n:[ramo(q,(d+Vector((U(-.7,.7),U(-.4,.4),U(0,.4)))).normalized(),l*.75,r*.75,n-1) for _ in range(3)]
        ramo(Vector((x,y,.3)),Vector((0,0,1)),.55*k,.1*k,3)
    elif t==1:[bola(x+U(-.6,.6)*k,y+U(-.3,.3)*k,.4+U(0,.4)*k,U(.22,.42)*k,m,.8) for _ in range(8)]
    else:
        for i in range(7):a=x+U(-.5,.5)*k;h=U(.6,1.3)*k;cil(a,y+U(-.3,.3),.25,.09*k,h,m,14,.15*k);cil(a,y,.25+h,.1*k,.01,mat('#5a1a5a'),14)
def criar(tipo=0,c='#ff6a5a',k=1):coral(0,0,k,c,tipo)
