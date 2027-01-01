# Fio de lampadinhas entre dois pontos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(a=(-2,0,2.4),b=(2,0,2.4),n=22,cs=('#ffc04a','#ff6fa0','#5fd0ff'),r=.045,e=1.1,q=.5):
    A,B=Vector(a),Vector(b)
    for i in range(n+1):t=i/n;p=A.lerp(B,t);p.z-=q*4*t*(1-t);bola(*p,r,mat(cs[i%len(cs)],0,.5,2,e),s=2)
