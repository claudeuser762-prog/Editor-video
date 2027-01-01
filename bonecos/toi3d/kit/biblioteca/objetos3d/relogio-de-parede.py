# Relogio redondo de parede; h e m = horas e minutos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=3,m=0,c='#2f6f63'):
    X=Matrix.Rotation(math.pi/2,4,'X');cil(0,0,0,.27,.06,mat(c,.05),40,M=X);cil(0,0,.05,.23,.02,mat('#fff6e6',0),40,M=X)
    for nm,g,l,e in(('minuto',m/60,.17,.02),('hora',(h%12+m/60)/12,.12,.026)):a=marca();cx(0,-.08,-.01,e,.01,l,mat('#23235a',0),0,Matrix.Rotation(g*2*math.pi,4,'Y'));junta(nm,(0,-.08,0),'Y',(0,0),a)
