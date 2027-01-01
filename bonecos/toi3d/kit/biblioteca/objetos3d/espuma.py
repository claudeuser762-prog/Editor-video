# Monte de espuma escorrendo para a frente
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=80):
    for a in range(n):t=random.uniform(0,1);bola(random.uniform(-.42,.42)*(1.2-t*.5),-t*.5+random.uniform(-.08,.08),max(.05,.44-t*.42+random.uniform(-.05,.05)),random.uniform(.1,.17),mat('#f4f2ff',0,.5),1)
