# Armario branco com frascos coloridos; encosta em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    B=mat('#fffaf0',.05,.8);cx(0,-.17,0,1.3,.34,.95,mat('#ffc233',.06,.8),.03);cx(0,-.03,.95,1.3,.06,1.15,B,.01);[cx(s*.64,-.17,.95,.05,.3,1.15,B,.01) for s in(-1,1)];r=random.Random(5)
    for z in(.95,1.32,1.69,2.07):cx(0,-.17,z,1.3,.32,.04,B,.01)
    for z in(.99,1.36,1.73):
        for i in range(6):
            x=-.5+i*.2;h=r.uniform(.13,.22);c=r.choice(['#e8553f','#2f8f86','#5a78b8','#ff8fb0','#8a5fc0']);cil(x,-.18,z,.055,h,mat(c,.04,.5),18);cil(x,-.18,z+h,.035,.04,B,14)
    for s in(-1,1):cx(s*.31,-.345,.1,.58,.02,.75,mat('#f0a92a',.05,.8),.015);bola(s*.08,-.37,.5,.03,mat('#8a4632'),s=2)
