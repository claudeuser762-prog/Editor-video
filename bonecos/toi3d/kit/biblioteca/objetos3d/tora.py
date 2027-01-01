# Tora de madeira deitada, para sentar
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(l=1.5,r=.2):
    MD=mat('#8a5a3e',.17,.85,5);R=Matrix.Translation((-l/2,0,r))@Matrix.Rotation(math.pi/2,4,'Y');cil(0,0,0,r,l,MD,24,M=R);cil(0,0,-.012,r*.86,l+.024,mat('#e0b07a',.1,.8,8),24,M=R);cil(0,0,-.016,r*.45,l+.032,mat('#c08a5a',.1,.8,8),24,M=R)
