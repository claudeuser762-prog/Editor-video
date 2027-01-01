# Pinheiro de quatro andares
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=5,c='#3f8a72',tr='#5a3a35'):
    cil(0,0,-.4,.05*h,.35*h,mat(tr),10)
    for i in range(4):cil(0,0,h*(.16+.2*i),h*(.27-.055*i),h*.33,mat(c,.16,.9,1.2),14,.01)
