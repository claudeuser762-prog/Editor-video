# Carrinho de hospital com bandeja; tampo em z=.8
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#4fa79f'):
    F=mat('#b9b6cc',.05,.35);cx(0,.25,.76,.86,.5,.04,F,.012);cx(0,.25,.3,.82,.48,.03,F,.01);cx(0,.25,.33,.7,.4,.2,mat(c,.06,.7),.03)
    for a in(-.4,.4):
        for y in(.03,.47):cil(a,y,.06,.018,.72,F,10);bola(a,y,.05,.05,mat('#2b2745',0,.6),s=2)
    for y in(.0,.5):cx(0,y,.8,.88,.02,.035,F,.006)
    for a in(-.43,.43):cx(a,.25,.8,.02,.5,.035,F,.006)
