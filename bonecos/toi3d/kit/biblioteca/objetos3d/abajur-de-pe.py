# Abajur de pe com cupula; luz quente se aceso = forca
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","base"))
from lib3d import *
def criar(c='#f0b45a',h=1.55,aceso=26):
    P=mat('#4a2c3a',.08,.5);cil(0,0,0,.17,.04,P,28);cil(0,0,.04,.016,h-.12,P,10);cil(0,0,h-.18,.27,.32,mat(c,.05,.9,2,1.3 if aceso else 0),32,.17)
    if aceso:luz('POINT',(0,-.05,h-.25),aceso*.6,'#ffb765',.12);luz('POINT',(0,-.02,h+.22),aceso*.4,'#ffb765',.1)
