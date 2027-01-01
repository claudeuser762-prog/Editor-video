# Bolsa de viagem cilindrica
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#c98a4e'):
    R=Matrix.Translation((-.33,0,.17))@Matrix.Rotation(math.pi/2,4,'Y');cil(0,0,0,.17,.66,mat(c,.12),28,M=R);[cx(q,0,0,.05,.36,.345,mat('#7a4a35',.08),.01) for q in(-.15,.15)]
