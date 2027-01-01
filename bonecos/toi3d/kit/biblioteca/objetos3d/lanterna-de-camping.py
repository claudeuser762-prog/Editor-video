# Lanterna de camping acesa
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(acesa=True):
    c=mat('#4a8a7a',.05,.4);cil(0,0,0,.16,.05,c,24);cil(0,0,.05,.11,.3,mat('#ffe09a',0,.4,3,1.4 if acesa else 0),24);cil(0,0,.35,.17,.08,c,24,.08)
    if acesa:luz('POINT',(0,-.2,.3),10,'#ffd08a',.12)
