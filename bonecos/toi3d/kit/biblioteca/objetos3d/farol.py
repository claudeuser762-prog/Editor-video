# Farol listrado sobre base de pedra
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e2452f',c2='#fff4e2',andares=5):
    cil(0,0,-1.2,3.6,2.6,mat('#a3948c',.2),20,2.9);z=1.2
    for i in range(andares):cil(0,0,z,1.25-.11*i,2.0,mat(c if i%2 else c2,.04),28,1.25-.11*(i+1));z+=2.0
    cil(0,0,z,1.1,.25,mat('#3a3560'),28);cil(0,0,z+.25,.55,1.1,mat('#ffe08a',0,.4,3,.5),20);cil(0,0,z+1.3,.8,.8,mat(c,.04),28,.05)
