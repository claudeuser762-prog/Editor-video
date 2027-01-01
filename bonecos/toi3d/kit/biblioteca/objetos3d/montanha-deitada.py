# Montanha que cresceu de lado: cone de pedra com neve na ponta, base em x=0, ponta em +x
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=5.,h=13.,c='#a88ab8',semente=1):
    R0=random.Random(semente);n=30;V=[];F=[];J=22;M=Rt(90,'Y')
    for j in range(J+1):
        t=j/J
        for i in range(n):a=2*math.pi*i/n;q=r*(1-t)**.85*(1+.10*math.sin(a*4+semente)+.05*math.sin(a*9+j));V.append((q*math.cos(a),q*math.sin(a),h*t*(1+.02*math.sin(a*5))))
    F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(J) for i in range(n)];o=obj('md',V,F,[mat(c,.13,.95,.5),mat('#ffffff',.03,.9)],0,True,M)
    for k,p in enumerate(o.data.polygons):p.material_index=1 if (k//n+.5)/J>.70+.05*math.sin((k%n)*6.283/n*3+semente)+.03*math.sin((k%n)*6.283/n*7) else 0
