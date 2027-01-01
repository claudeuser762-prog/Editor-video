# Luminaria de mesa articulada, acesa; a lampada fica em (.2,-.05,.36)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e2452f',acesa=True):
    m=mat(c,.05,.4);cil(0,0,0,.09,.025,m,24,.08);cil(0,0,.02,.012,.24,mat('#5a5f86',0,.4),10);M=T3((0,0,.25))@Rt(58,'Y');cil(0,0,0,.012,.2,mat('#5a5f86',0,.4),10,M=M);cil(.2,-.02,.32,.1,.1,m,24,.045);bola(.2,-.02,.325,.05,mat('#ffe9b0',0,.5,2,1.6 if acesa else 0))
