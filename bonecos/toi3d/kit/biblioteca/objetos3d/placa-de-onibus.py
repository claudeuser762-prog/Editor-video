# Placa redonda de ponto de onibus
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f6fb8'):
    cil(0,0,0,.045,2.35,mat('#5f5a78',.05,.4),14);R=Matrix.Translation((0,-.05,2.45))@Matrix.Rotation(math.pi/2,4,'X');cil(0,0,0,.36,.05,mat(c,.04,.5),40,M=R);cx(0,-.115,2.34,.36,.02,.24,mat('#ffffff',0),.03);cx(0,-.13,2.44,.28,.02,.09,mat(c,0),.01);[cil(0,0,0,.04,.02,mat('#ffffff',0),16,M=Matrix.Translation((q,-.115,2.33))@Matrix.Rotation(math.pi/2,4,'X')) for q in(-.1,.1)]
