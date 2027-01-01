# Engrenagem deitada sobre a mesa
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=.075,c='#ffc233'):cil(0,0,0,r,.02,mat(c,.05,.35),24);[cx(r*1.05,0,0,r*.32,r*.26,.02,mat(c,.05,.35),0,Rt(a*36,'Z')) for a in range(10)];cil(0,0,.018,r*.35,.006,mat('#8a4a2e',0),16)
