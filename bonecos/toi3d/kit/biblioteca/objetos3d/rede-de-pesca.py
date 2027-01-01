# Rede pendurada em dois ganchos, com boias. Costas em y=0, ganchos em z=0; l de largura, a de queda
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(l=1.0,a=1.0,cores=('#f2a93b','#d8402f','#fbeed6'),c='#7fa79f'):
    m=pint(c,None,var=.03,rug=.9,oc=.3);nx,nz=22,20
    def P(u,v):      # u,v 0..1
        q=u-.5;ba=.20*(1-(2*q)**2);w=l*(1-.28*v);return Vector((q*w+.02*math.sin(9*v+6*u),-.05-.05*math.sin(u*math.pi*5)*(.4+v)-.05*v,-ba-v*a*(1-.25*abs(2*q))))
    for i in range(-nz,nx+1):
        for s in(0,1):
            Q=[]
            for k in range(nz*2+1):
                u=(i+k/2)/nx if s==0 else 1-(i+k/2)/nx;v=k/(nz*2)
                if -.001<=u<=1.001:Q.append(P(u,v))
            if len(Q)>2:fio(Q,.0028,m,lados=1,liso=False)
    fio([P(i/24,0) for i in range(25)],.011,pint('#e3c591',None,var=.03));fio([P(i/24,1) for i in range(25)],.008,pint('#e3c591',None,var=.03))
    for i in range(7):p=P((i+.5)/7,0);torno(p.x,p.y-.02,p.z-.055,[(0,0),(.034,.02),(.042,.055),(.034,.09),(0,.11)],pint(cores[i%len(cores)],None,var=.03,rug=.5),24)
    for s in(-1,1):p=P(0 if s<0 else 1,0);cil(0,0,0,.010,.10,metal('#4c5068'),12,M=T3((p.x,.0,p.z+.01))@Rt(90,'X'))
