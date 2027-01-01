# Lanterna redonda de papel, acesa; centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=.15,c='#ff4a2e',e=2.2,p=6):
    x=y=z=0
    bola(x,y,z,r,mat(c,0,.6,2,e),.92);[cil(x,y,z+s*r*.88-.02,r*.42,.05,mat('#5a1a3a'),16) for s in(-1,1)];[cil(x,y,z-r*.7+i*r*.35,r*math.sqrt(max(.05,1-((-.7+i*.35)/.92)**2))+.004,.012,mat('#a32a3a',0,.6,2,.5),24) for i in range(5)]
    if p:luz('POINT',(x,y-.25,z-r*1.3),p,c,.2)
