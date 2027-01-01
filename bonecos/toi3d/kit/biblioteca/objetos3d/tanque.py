# Tanque de guerra de brinquedo, canhao para a direita; base em z=0, 4,2 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#7f9a4a',c2='#56703c'):
    C=mat(c,.12,.8,1.4);D=mat(c2,.12,.8,1.4);P=mat('#2f2b45',.05,.8);Z=mat('#a7a3bd',.05,.5)
    cx(0,0,.45,3.7,1.7,.6,C,.1);cx(0,0,.32,3.2,1.2,.2,D,.05);cx(-.1,0,1.03,2.0,1.4,.56,D,.16);cil(-.3,-.1,1.58,.32,.1,C,24);cil(0,0,0,.115,2.4,C,20,None,T3((.8,0,1.32))@Rt(90,'Y')).name='canhao';cil(0,0,0,.17,.3,D,20,None,T3((3.0,0,1.32))@Rt(90,'Y')).name='canhao'
    st=[(math.cos(math.radians(90+72*i))*(.24 if 1 else 0),math.sin(math.radians(90+72*i))*.24) for i in range(5)];pt=[]
    for i in range(5):a=math.radians(90+72*i);b=math.radians(126+72*i);pt+=[(.24*math.cos(a),.24*math.sin(a)),(.1*math.cos(b),.1*math.sin(b))]
    tri(pt,0,.02,mat('#fff1da',0,.8),0,T3((-.1,-.705,1.31))@Rt(90,'X'))
    for s in(-1,1):
        cx(0,s*.92,.0,4.0,.44,.74,P,.3)
        for i in range(5):
            R=T3((-1.36+i*.68,s*.92,.37))@Rt(90,'X');cil(0,0,-.24,.25,.48,Z,24,M=R);cil(0,0,-.255,.09,.51,D,16,M=R)
        for i in range(17):cx(-1.72+i*.215,s*.92,-.03,.11,.46,.05,P,.01);cx(-1.72+i*.215,s*.92,.72,.11,.46,.05,P,.01)
