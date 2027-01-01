# Panela grande de cozinha
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#a9a4cc'):cil(0,0,0,.25,.3,mat(c,.05,.25),36);a=marca();cil(0,0,.29,.262,.02,mat('#d9d5f0',0,.25),36);junta('tampa',(0,.26,.29),'X',(-80,0),a);[cil(0,0,-.03,.05,.06,mat('#2a1550',.05,.5),14,M=T3((s*.28,0,.18))@Rt(90,'X')) for s in(-1,1)]
