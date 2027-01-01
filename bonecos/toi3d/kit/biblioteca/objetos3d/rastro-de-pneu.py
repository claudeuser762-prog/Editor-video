# Rastro de pneu na neve, duas trilhas para o fundo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(comp=4.2):
    for x in(-.86,.86):
        for i in range(int(comp/.07)):
            y=i*.07;q=x+.1*math.sin(i*.09);cx(q,y,-.0195,.25,.074,.02,mat('#c3c8e6',.05),0)
            for s_ in(-1,1):cx(0,0,0,.115,.016,.004,mat('#a9afd6',0),0,T3((q+s_*.055,y,0))@Rt(s_*28,'Z'))
