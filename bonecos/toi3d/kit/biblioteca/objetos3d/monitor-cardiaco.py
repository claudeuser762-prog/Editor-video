# Monitor de batimentos em pedestal; apito = cor da linha
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#5fe0a0'):
    F=mat('#b9b6cc',.05,.35);cil(0,0,.03,.03,1.15,F,12);[cx(0,0,.02,.5,.06,.04,F,.01,Rt(a,'Z')) for a in(0,90)];cx(0,0,1.15,.56,.18,.42,mat('#fffaf0',.05,.7),.04);cx(0,-.095,1.2,.46,.012,.3,mat('#20304f',0,.4),.01)
    P=[(-.2,0),(-.09,0),(-.05,.05),(-.015,-.06),(.03,.1),(.07,-.03),(.1,0),(.2,0)];m=mat(c,0,.5,2,1.6)
    for (a,b),(d,e) in zip(P,P[1:]):q=math.hypot(d-a,e-b);cx(0,0,-.006,q+.01,.006,.013,m,0,T3(((a+d)/2,-.105,1.35+(b+e)/2))@Rt(-math.degrees(math.atan2(e-b,d-a)),'Y'))
