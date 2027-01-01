# Casa simples para vila ao longe; o corpo desce 6 m para encaixar em morro
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=5,h=6,c='#f3dfbd',tel='#c9582f',fundo=6):
    M=Matrix.Identity(4);BR=mat('#fbf3e4',.05);cx(0,2.5,-fundo,w-.1,5,h+fundo,mat(c,.08,.9,.6),.03,M);telhado(M,w-.1,5,h,1.4,tel,c)
    for a in range(int(h//2.4)):
        for j in(-1,1):cx(j*w*.22,-.03,1.1+a*2.4,1.05,.1,1.35,BR,0,M);cx(j*w*.22,-.09,1.2+a*2.4,.75,.05,1.15,mat('#4c7894',0,.3),0,M)
