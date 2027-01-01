# Lousa verde com moldura e giz; w e h em metros; centro da base em z=0; riscos=True desenha contas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=3.2,h=1.25,riscos=True):
    cx(0,0,0,w+.12,.05,h+.12,mat('#c98545',.12,.6,3),.015);cx(0,-.03,.06,w,.02,h,mat('#2f6a58',.10,.9,1.5),0);cx(0,-.08,-.03,w*.7,.12,.03,mat('#c98545',.12,.6,3),.008)
    if riscos:
        g=mat('#eaf4ea',0,.9);r=random.Random(5)
        for i in range(5):
            x=-w*.42
            while x<w*.36:l=r.uniform(.05,.22);cx(x+l/2,-.045,h*.82-i*h*.15,l,.006,.022,g,0);x+=l+.06
