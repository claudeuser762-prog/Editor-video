# Telescopio em tripe, apontado para cima; ocular em (0,-.42,.92)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#c9563f',g=38):
    p=mat('#7a4636',.08);[cil(0,0,0,.028,1.02,p,10,.022,M=T3((.34*math.cos(a),.34*math.sin(a),0))@Matrix.Rotation(-.33,4,Vector((-math.sin(a),math.cos(a),0)))) for a in(-math.pi/2+.6,math.pi/2,-math.pi/2-.6)];M=T3((0,0,1.06))@Rt(-(90-g),'X');cil(0,0,-.55,.06,.3,mat('#3a3560',.04,.4),20,M=M);cil(0,0,-.28,.1,.62,mat(c,.06,.4),24,M=M);cil(0,0,.3,.115,.34,mat('#ffc233',.05,.4),24,M=M);cil(0,0,.62,.1,.03,mat('#bfe6ff',0,.2,2,.6),24,M=M);bola(0,0,1.02,.08,p)
