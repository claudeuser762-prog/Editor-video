# Arvore de copa em bolas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def arvore(x,y,z,k,c):
    cil(x,y,z-.5,.16*k,2.2*k,mat('#7a4a35'),12,.1*k)
    m0=marca()
    for i in range(11):
        a=random.random()*6.28;q=random.uniform(.15,.95)*k;bola(x+q*math.cos(a),y+q*math.sin(a)*.8,z+(2.1+random.uniform(-.15,.95))*k,random.uniform(.5,.8)*k,mat(c,.16,.9,2.5),.9)
    junta('copa',(x,y,z+1.2*k),'Y',(-8,8),m0)
def criar(c='#5f9a34',k=1.4):arvore(0,0,0,k,c)
