# Poste de praca com globo de luz
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=4.2,c='#3f3d63'):cil(0,0,0,.05,h,mat(c,.05),12);cil(0,0,0,.12,.18,mat(c,.05),16,.08);bola(0,0,h+.1,.2,mat('#fff3d0',0,.4,2,.6))
