# Remo de madeira em pe: pa pintada para baixo, punho para cima. Pa em z=0, comprimento L, frente em -y
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(L=1.9,c='#d8402f',c2='#fbeed6'):
    MD=pint('#c08a50','Z',peca=.04);torno(0,0,0,[(.012,.30),(.021,.62),(.022,L-.24),(.017,L-.20),(.017,L-.02),(.012,L),(0,L)],MD,20);torno(0,0,0,[(.024,L*.60),(.027,L*.61),(.027,L*.70),(.024,L*.71)],mat('#5a3a4a',.05,.6),20)
    V=[];F=[];n=26
    for i in range(n+1):
        t=i/n;w=.082*min(1,(t/.10))**.5*(1-.72*max(0,(t-.45)/.55)**1.5);z=t*.62
        for x in(-1,-.5,0,.5,1):e=.006+.013*(1-abs(x))*(.3+t);V+=[(x*w,-e,z),(x*w,e,z)]
    for i in range(n):
        for j in range(4):k=i*10+j*2;F+=[(k,k+2,k+12,k+10),(k+3,k+1,k+11,k+13)]
        k=i*10;F+=[(k+1,k,k+10,k+11),(k+8,k+9,k+19,k+18)]
    o=obj('pa',V,F,[pint(c,'Z',gasto=0,var=.04),pint(c2,'Z',var=.03),MD],0,True)
    for p in o.data.polygons:z=p.center.z;p.material_index=0 if z<.30 else 1 if z<.37 else 2
