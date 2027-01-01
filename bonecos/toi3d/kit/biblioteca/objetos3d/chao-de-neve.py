# Chao de neve com montinhos nas laterais
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=50,fundo=45,caminho=4):
    N=40;V=[];F=[]
    for j in range(N+1):
        for i in range(N+1):x=(i/N-.5)*larg;y=.5+(j/N)**1.8*fundo;V.append((x,y,-.02+(0 if abs(x)<caminho and y<12 else .16*math.sin(x*.8+y)*math.cos(y*.5))))
    obj('neve',V,[(j*(N+1)+i,j*(N+1)+i+1,(j+1)*(N+1)+i+1,(j+1)*(N+1)+i) for j in range(N) for i in range(N)],mat('#dfe2f2',.07,.9,.5),0,True)
