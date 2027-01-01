# Estrela de fogo macio com labaredas curtas; r em metros; f = brilho
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=1.,c='#ffd35a',b='#ff9a2e',f=1.0):
    bola(0,0,0,r,mat(c,0,.5,2,f),s=5);R0=random.Random(2)
    for i in range(26):
        d=Vector((R0.gauss(0,1),R0.gauss(0,1),R0.gauss(0,1))).normalized();bola(*(d*r*.86),r*R0.uniform(.17,.26),mat(b if i%2 else c,0,.5,2,f*.8),s=4)
