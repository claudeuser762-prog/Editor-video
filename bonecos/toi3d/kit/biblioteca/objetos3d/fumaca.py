# Coluna de fumaca em bolas; base em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#c4c0dc',n=16):
    for i in range(n):bola(U(-.12,.14)+i*.03,0,.05+i*.075,U(.08,.12)+i*.009,mat(c,0,1,2,.12),s=3)
