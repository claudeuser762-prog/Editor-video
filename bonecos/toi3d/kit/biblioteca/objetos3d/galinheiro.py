# Galinheiro de madeira com telhado e portinha que abre
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#c4513a'):
    cx(0,.6,0,2.0,1.2,1.3,mat(c,.14,.8,3),.02);tri([(-1.12,0),(1.12,0),(0,.62)],-.72,.72,mat('#7a3f30',.12),.02,T3((0,.6,1.3))@Rt(90,'X'));cx(0,-.012,.12,.56,.03,.72,mat('#4a2a3e'),.01)
    a=marca();cx(0,-.05,.1,.62,.04,.76,mat('#fff1da',.08),.01);cx(0,-.075,.42,.5,.02,.08,mat(c,.08),.005);junta('porta',(-.31,-.05,.1),'Z',(-120,0),a)
    obj('rampa',[(-.22,-.75,0),(.22,-.75,0),(.22,-.06,.12),(-.22,-.06,.12)],[(0,1,2,3)],mat('#a5683c',.15)).modifiers.new('s','SOLIDIFY').thickness=.04
