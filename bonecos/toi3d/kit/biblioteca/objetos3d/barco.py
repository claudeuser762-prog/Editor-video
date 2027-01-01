# Barco de pesca com cabine e mastro; linha da agua em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
VD=mat('#5f93b5',0,.18);BR=mat('#fbf3e4',.05)
def barco(x,y,rot,k,c,c2,cab=True):
    M=Matrix.Translation((x,y,0))@Matrix.Rotation(rot,4,'Z')@Matrix.Scale(k,4);V=[];n=14
    for j,(z,q) in enumerate([(-.2,.45),(.25,.82),(.62,1),(.8,1.03),(.8,.86),(.35,.7)]):
        for i in range(n+1):
            t=i/n*2-1;w=.82*(1-abs(t)**2.6)**.6*q if t>0 else .82*(1-(abs(t)*.93)**5)*q;V.append((t*2.3*(.86+.14*q),w,z+(.42*max(0,t)**2 if j>0 else 0)))
        for i in range(n,-1,-1):
            a=V[len(V)-1-2*(n-i)] ;V.append((a[0],-a[1],a[2]))
    m=2*(n+1);F=[(j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i) for j in range(5) for i in range(m)]+[tuple(5*m+i for i in range(m))]
    o=obj('barco',V,F,[mat(c,.06),mat(c2,.06),mat('#c08a55')],0,False,M)
    for i,p in enumerate(o.data.polygons):p.material_index=(1 if i//m in(2,3) else 0 if i//m<2 else 2)
    if cab:
        cx(-.55,0,.4,1.15,.95,1.15,mat('#fff4e2',.05),.03,M);cx(-.55,0,1.55,1.4,1.2,.09,mat(c2,.06),.02,M);cx(.05,0,.95,.04,.7,.42,VD,0,M)
        for s in(-1,1):cx(-.55,s*.485,.95,.75,.03,.42,VD,0,M)
    cil(.55,0,.4,.035,2.3,mat('#8a5a3a'),10,M=M)
def criar(c='#e2452f',c2='#fff4e2',cabine=True):barco(0,0,0,1,c,c2,cabine)
