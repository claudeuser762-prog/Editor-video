# Fundo de areia do aquario, com ondas; vidro em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    N=36;V=[(-22+44*i/N,.4+20*j/N,(.62 if j<2 else .4)+.05*j+(.05 if j<3 else .18)*math.sin(i*.7+j)*math.cos(j*.6)) for j in range(N+1) for i in range(N+1)];obj('areia',V,[(j*(N+1)+i,j*(N+1)+i+1,(j+1)*(N+1)+i+1,(j+1)*(N+1)+i) for j in range(N) for i in range(N)],mat('#d8c8a0',.1,.95,.8),0,True)
    cx(0,.55,-.2,44,.5,.78,mat('#d8c8a0',.1,.95,.8),.05)
