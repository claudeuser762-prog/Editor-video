# Fio de bandeirinhas entre dois pontos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(a=(-2,0,2.4),b=(2,0,2.4),cores=('#e2452f','#ffc233','#2f8f86','#fff4e2','#e8487c')):
    A,B=Vector(a),Vector(b);n=int((B-A).length/.42)
    for i in range(n):
        a0=marca();t=(i+.5)/n;p=A.lerp(B,t);p.z-=.55*4*t*(1-t)*.6;u=(B-A).normalized()*.15;obj('band',[tuple(p-u),tuple(p+u),tuple(p+Vector((0,0,-.36)))],[(0,1,2)],mat(cores[i%5],0));junta('bandeira',tuple(p),'X',(-50,50),a0)
