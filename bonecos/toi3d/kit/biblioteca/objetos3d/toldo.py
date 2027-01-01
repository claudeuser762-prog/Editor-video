# Toldo listrado com barra em ondas; frente em y=0, desce ate z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=2.8,c1='#e2452f',c2='#fff1da',n=11,d=1.35,h=.42):
    x0,x1,y,z=-larg/2,larg/2,d,h+.2
    w=(x1-x0)/n
    for i in range(n):
        a=x0+i*w;m=mat(c1 if i%2 else c2,.07);obj('toldo',[(a,y,z),(a+w,y,z),(a+w,y-d,z-h),(a,y-d,z-h)],[(0,3,2,1)],m).modifiers.new('s','SOLIDIFY').thickness=.03
        cil(0,0,-.015,w/2,.03,m,20,M=deitado(a+w/2,y-d,z-h));cx(a+w/2,y-d-.012,z-h,w,.035,w*.62,m,0)
