# Caixa de ferramentas com tampa que abre
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e2452f'):
    cx(0,0,0,.46,.24,.15,mat(c,.05,.35),.02);a=marca();cx(0,0,.15,.47,.25,.05,mat(c,.05,.35),.015);cx(0,0,.2,.3,.04,.08,mat('#2b2745',0,.6),.02);junta('tampa',(0,.12,.15),'X',(-110,0),a)
