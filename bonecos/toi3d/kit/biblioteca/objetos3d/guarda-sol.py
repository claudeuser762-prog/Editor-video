# Guarda-sol listrado
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e2452f',c2='#fff4e2',R=.80,alt=2.0):
    n=32;cil(0,0,0,.03,alt+.5,mat('#e9dcc6'),16);V=[(0,0,alt+.5)]
    for q,z in [(.35,.42),(.7,.25),(1,0),(1,-.12)]:V+=[(R*q*math.cos(2*math.pi*(i+.5)/n),R*q*math.sin(2*math.pi*(i+.5)/n),alt+z) for i in range(n)]
    F=[(0,1+i,1+(i+1)%n) for i in range(n)]+[(1+j*n+i,1+(j+1)*n+i,1+(j+1)*n+(i+1)%n,1+j*n+(i+1)%n) for j in range(3) for i in range(n)]
    o=obj('gs',V,F,[mat(c,.05),mat(c2,.05)])
    for p in o.data.polygons:p.material_index=(p.index%n)//4%2
    o.modifiers.new('s','SOLIDIFY').thickness=.02;bola(0,0,alt+.53,.05,mat('#ffc233',0))
