# Mesa de estudo com gavetas; tampo a .62 m; w em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=1.3,c='#d99a55'):
    M=mat(c,.12,.55,3);cx(0,0,.57,w,.6,.05,M,.015);cx(w/2-.2,.02,0,.36,.52,.57,M,.012);[(cx(w/2-.2,-.25,.05+i*.175,.3,.02,.15,mat('#e8b06a',.1,.6,3),.01),bola(w/2-.2,-.275,.125+i*.175,.018,mat('#5a5f86',0))) for i in range(3)];cx(-w/2+.05,.02,0,.06,.52,.57,M,.012)
