# Corda grossa enrolada no chao, com a ponta solta. Base em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def corda(P,r,c='#dcb980'):      # tres fios torcidos seguindo os pontos
    m=pint(c,None,var=.03,rug=.9,oc=.7,peca=.02);P=[Vector(p) for p in P]
    for f in range(3):
        Q=[];comp=0
        for i,p in enumerate(P):
            t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();u=t.cross(Vector((0,0,1)));u=u.normalized() if u.length>.01 else Vector((1,0,0));v=u.cross(t);comp+=(p-P[i-1]).length if i else 0;a=comp/(r*7)*2*math.pi+f*2*math.pi/3;Q.append(p+(u*math.cos(a)+v*math.sin(a))*r*.52)
        fio(Q,r*.58,m,lados=3)
def criar(R=.22,r=.020,voltas=5.5,c='#dcb980'):
    P=[];n=int(voltas*64);g=random.Random(5)
    for i in range(n):
        t=i/64;v=int(t);a=2*math.pi*t;q=R*(1+.035*math.sin(a*1+v*2.1)+.02*math.sin(v*4+a*2))-.004*(v%2);P.append((q*math.cos(a),q*math.sin(a),r+t*r*1.75))
    x,y,z=P[0];S0=[]
    for i in range(70):t=i/70;S0.append((x+.10*math.sin(t*5)*(1-t)+(1-t)*.20,y-(1-t)*.62+.06*math.sin(t*9)*(1-t),r))
    corda(S0+P,r,c)
