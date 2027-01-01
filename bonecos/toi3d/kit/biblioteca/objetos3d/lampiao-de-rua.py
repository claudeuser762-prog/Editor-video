# Lampiao de rua antigo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#23403f',aceso=.25):
    I=mat(c,.05,.45);cil(0,0,0,.13,.35,I,16,.08);cil(0,0,.3,.05,2.9,I,14,.045);cx(0,0,3.2,.3,.3,.42,mat('#ffe9ae',0,.3,3,aceso),.02);cil(0,0,3.62,.27,.22,I,4,.03);cil(0,0,3.15,.2,.06,I,4)
