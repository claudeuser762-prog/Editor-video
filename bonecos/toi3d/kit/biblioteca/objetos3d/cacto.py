# Cacto de dois bracos com flores
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=3,c='#5f9a4a',flor='#e8577a'):
    M=mat(c,.13,.8,3);r=.13*h**.6;cil(0,0,-.1,r,h,M,18);bola(0,0,h-.1,r,M)
    for s,z,l in((-1,.45,.32),(1,.58,.26)):a=h*z;b=r*.72;R=Matrix.Translation((0,0,a))@Matrix.Rotation(s*math.pi/2,4,'Y');cil(0,0,0,b,r*2.6,M,14,M=R);bola(s*r*2.6,0,a,b,M);cil(s*r*2.6,0,a,b,h*l,M,14);bola(s*r*2.6,0,a+h*l,b,M)
    for i in range(3):bola(random.uniform(-.6,.6)*r,-r*.5,h+.02,.05*h**.5,mat(flor,.05))
