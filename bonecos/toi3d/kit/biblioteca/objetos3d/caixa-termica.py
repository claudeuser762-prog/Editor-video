# Caixa termica com tampa
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e8553f'):cx(0,0,0,.8,.5,.42,mat(c,.07),.04);a=marca();cx(0,0,.42,.84,.54,.1,mat('#fff1da',.05),.03);junta('tampa',(0,.27,.42),'X',(-110,0),a);cx(0,-.27,.28,.2,.03,.05,mat('#fff1da',0),.01)
