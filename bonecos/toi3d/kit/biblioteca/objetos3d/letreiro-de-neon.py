# Letreiro de neon com texto trocavel; base em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(t='SOPA',c='#3fe0e0'):cx(0,.1,0,1.5,.12,1.0,mat('#2a1050',0),.05);texto(t,(0,0,.5),.5,mat(c,0,.5,2,3.2))
