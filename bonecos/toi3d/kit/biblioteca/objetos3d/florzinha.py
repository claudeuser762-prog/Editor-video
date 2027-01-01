# Flor pequena do campo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#ff8fb0'):[bola(.035*math.cos(a*1.257),.035*math.sin(a*1.257),.05,.026,mat(c,0),.5,s=2) for a in range(5)];bola(0,0,.06,.02,mat('#e8932e',0),s=2);cil(0,0,0,.005,.05,mat('#5a8f3a',0),6)
