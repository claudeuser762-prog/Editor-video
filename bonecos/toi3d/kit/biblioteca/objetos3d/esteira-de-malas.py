# Esteira de bagagem; largura l em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(l=5):
    PR=mat('#2b2745',0,.6);x=-l/2;cx(0,0,.08,l,1.0,.36,mat('#dcd6d2',.05,.4),.03);cx(0,0,0,l,.86,.1,PR,0);[cx(0,s,.40,l,.08,.09,mat('#a9a4b5',.04,.3),.02) for s in(-.52,.5)]
    a0=marca()
    while x<l/2-.1:cx(x+.12,0,.44,.225,.94,.03,mat('#4a465c',.08,.6),.006);x+=.24
    junta('correia',(0,0,.44),'X',(-.24,.24),a0,True);cx(0,-.505,.2,l,.02,.09,mat('#ffc233',.04),0)
