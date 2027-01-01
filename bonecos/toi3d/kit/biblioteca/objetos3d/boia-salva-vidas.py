# Boia salva-vidas com faixas e corda presa em volta. Encostada na parede: costas em y=0, centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(R=.27,r=.075,c='#d8402f',c2='#fbeed6'):
    n=96;mm=20;V=[];F=[]
    for i in range(n):
        a=2*math.pi*i/n;fx=(i%24)<9;q_=r*(1.035 if fx else 1)
        for j in range(mm):b=2*math.pi*j/mm;q=R+q_*math.cos(b);V.append((q*math.cos(a),-r+q_*math.sin(b)*.9,q*math.sin(a)))
    F=[(i*mm+j,((i+1)%n)*mm+j,((i+1)%n)*mm+(j+1)%mm,i*mm+(j+1)%mm) for i in range(n) for j in range(mm)]
    o=obj('boia',V,F,[pint(c2,None,var=.03,rug=.55,oc=.4),pint(c,None,var=.03,rug=.5,oc=.4)],0,True)
    for i,p in enumerate(o.data.polygons):p.material_index=1 if (i//mm)%24<9 else 0
    C=pint('#e3c591',None,var=.04,rug=.85)
    for k in range(4):      # corda bamba entre as faixas
        a0=2*math.pi*(k*24+4.5)/n;P=[]
        for i in range(9):t=i/8;a=a0+t*math.pi/2;q=R+r+.012+.030*math.sin(math.pi*t);P.append((q*math.cos(a),-r,q*math.sin(a)-.018*math.sin(math.pi*t)))
        fio(P,.010,C)
