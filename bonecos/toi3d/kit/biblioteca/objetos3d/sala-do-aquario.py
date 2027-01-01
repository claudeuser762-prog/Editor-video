# Sala do aquario: molduras do vidro e piso brilhante; vidro em y=8
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    AE=mat('#23306e',.08,.6);yv=8.0;a0=marca()
    cx(0,yv,0,26,.35,.42,mat('#2a3a80',.08,.5),.03);cx(0,yv-.2,.42,26,.1,.06,mat('#5a8ae0',0,.4,2,.7),.01);cx(0,yv,6.0,26,.4,1.5,AE,0);[cx(x,yv,.4,.26,.42,5.7,AE,.03) for x in(-6.2,-2.05,2.05,6.2)]
    for i in range(-9,10):
        for j in range(9):cx(i*1.0,j*1.0-.3,-.05,.992,.992,.05,mat('#3a4a92' if (i+j)%2 else '#32417f',.06,.16),.003)
    for s in(-1,1):cx(s*7.4,4,0,.5,9,7,AE,0)
