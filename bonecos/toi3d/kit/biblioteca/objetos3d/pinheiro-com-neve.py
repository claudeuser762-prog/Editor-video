# Pinheiro com neve nos andares
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=4.5,c='#2f7a62'):
    por('pinheiro',h=h,c=c,mancha=.7)
    for i in range(4):r=h*(.27-.055*i);z=h*(.16+.2*i);cil(0,0,z+h*.33*.42,r*.60,h*.33*.60,mat('#dfe2f2',.07,.9,.5),14,.01)
