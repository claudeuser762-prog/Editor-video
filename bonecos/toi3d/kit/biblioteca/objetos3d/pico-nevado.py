# Montanha pontuda com neve; r e h em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=95,h=92,c='#8f93b8',neve='#eef0fb',s=.38):
    n=14;P=[(math.cos(6.283*i/n),math.sin(6.283*i/n),U(.8,1.2)) for i in range(n)];V=[];q=[(1,0),(.62,.36),(s,.62),(.16,.85),(0,1)]
    for a,z in q:V+=[(r*a*c0*w,r*a*s0*w,h*(z+(U(-.05,.05) if 0<z<1 else 0))) for c0,s0,w in P]
    o=obj('pico',V,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(4) for i in range(n)],[mat(c,.14,.95,.05),mat(neve,.04,.9,.05)])
    for p in o.data.polygons:p.material_index=1 if p.index//n>=2 or (p.index//n==1 and p.index%3==0) else 0
