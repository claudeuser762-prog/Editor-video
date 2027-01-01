# Abrigo de ponto de onibus com banco e cartaz
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=2.71):
    TE=mat('#2f8f86',.09);x0,x1,yb=-w/2,w/2,.45
    for x in(x0,x1):
        for yy in(yb-.9,yb+.1):cx(x,yy,0,.1,.1,2.3,TE,.01)
    cx(0,yb+.1,.9,w,.05,1.25,mat('#efe3cc',.08),.01);cx(0,yb-.45,2.3,w+.5,1.6,.12,mat('#e8553f',.08),.03);cx(0,yb-.45,2.42,w+.3,1.4,.05,mat('#fff1da',.05),.02)
    cx(0,yb-.15,.45,w-.3,.42,.07,mat('#b9814e',.14,.8,4),.015);[cx(x,yb-.15,0,.08,.3,.46,TE,.01) for x in(x0+.4,x1-.4)]
    cx(x0+.75,yb+.05,1.1,.75,.03,.85,mat('#ffc233',.06),.01);[cx(x0+.75,yb+.03,1.25+.17*i,.55,.02,.06,mat('#5a3a5a',0),.004) for i in range(4)]
