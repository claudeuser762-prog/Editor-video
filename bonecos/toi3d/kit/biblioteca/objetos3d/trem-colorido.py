# Trem de tres vagoes sobre trilho, ao longo de x; frente em +x
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=3,c='#e2452f'):
    for i in range(n):
        x=-i*2.5;m=mat([c,'#ffc233','#2f9a90'][i%3],.05,.5);cx(x,0,.28,2.3,1.0,1.15,m,.14);cx(x,0,1.4,2.36,1.06,.1,mat('#fff6ea',.03),.04);[cx(x-.72+j*.48,-.5,.78,.34,.04,.38,mat('#ffe9b8',0,.4,2,1.),.0) for j in range(4)];[cil(0,0,0,.18,.06,mat('#2a2250',0),18,M=T3((x+q,-.5,.18))@Rt(90,'X')) for q in(-.75,.75)]
    cx(1.18,0,.5,.12,.8,.5,mat('#ffe9b8',0,.4,2,1.5),.05);cx(-2.5,0,-.02,40,.9,.06,mat('#5a4a7a',.1),0)
