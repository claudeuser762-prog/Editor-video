# Banco comprido sem encosto
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=2.3):cx(0,0,.4,w,.6,.12,mat('#e8a04a',.12,.5,3),.03);[cx(s*w*.37,0,0,.14,.5,.4,mat('#23235a'),.02) for s in(-1,1)]
