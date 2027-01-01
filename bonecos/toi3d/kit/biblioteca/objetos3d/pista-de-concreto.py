# Chao de placas de concreto; frente em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=10,fundo=5):
    CO=mat('#b3aebc',.08,.9,.7)
    for i in range(larg):
        for j in range(fundo):cx((i-larg/2+.5)*1.9,j*1.9+.95,-.1,1.88,1.88,.1,CO,.006)
