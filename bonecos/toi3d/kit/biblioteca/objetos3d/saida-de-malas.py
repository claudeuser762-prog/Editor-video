# Caixa por onde a esteira sai, com tiras de borracha do lado esquerdo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f8f86'):
    cx(0,0,0,1.5,1.9,2.5,mat(c,.07),.04);b=-.76;cx(b,0,.42,.03,1.2,1.05,mat('#2b2745',0,.6),0);a0=marca();[cx(b-.03,-.5+i*.17,.5,.02,.15,.95,mat('#5a5570' if i%2 else '#474260',.06),.004) for i in range(7)];junta('tiras',(b,0,1.45),'Y',(-60,60),a0)
