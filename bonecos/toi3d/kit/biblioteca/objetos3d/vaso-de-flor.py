# Vaso com folhagem e flores
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def vaso(x,y,k,c,fl):
    cil(x,y,0,.2*k,.42*k,mat(c,.08),24,.27*k)
    for i in range(26):
        a=random.random()*6.28;q=random.uniform(0,.3)*k;bola(x+q*math.cos(a),y+q*math.sin(a),(.5+random.uniform(0,.34))*k,random.uniform(.07,.14)*k,mat(random.choice(['#4f9a3a','#6bb344','#3f7a45',fl]),.1),s=2)
def criar(c='#2f8f86',flor='#ff6a4a'):vaso(0,0,1,c,flor)
