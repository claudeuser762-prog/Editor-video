# Peixe listrado, virado para a direita; centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c1='#ff7a2e',c2='#fff6e6',k=.5):
    peixe(0,0,0,k,c1,c2)
def peixe(x,y,z,k,c1,c2,d=1,g=0):
    M=T3((x,y,z))@Rt(g,'Y')@Matrix.Scale(k,4)@Matrix.Scale(d,4,(1,0,0));A=mat(c1,.06,.5);B_=mat(c2,.05,.5)
    o=bola(0,0,0,1,A);o.matrix_world=M@Matrix.Diagonal((.5,.16,.33,1))
    for q in(-.12,.16):o=bola(0,0,0,1,B_);o.matrix_world=M@T3((q,0,0))@Matrix.Diagonal((.055,.172,.325 if q<0 else .3,1))
    a=marca();obj('nad',[(-.4,0,0),(-.78,0,.3),(-.68,0,0),(-.78,0,-.3)],[(0,1,2,3)],B_,0,False,M).modifiers.new('s','SOLIDIFY').thickness=.04;junta('cauda',tuple(M@Vector((-.4,0,0))),'Z',(-40,40),a)
    for P in([(-.2,0,.27),(.0,0,.52),(.2,0,.27)],[(-.1,0,-.28),(-.12,0,-.46),(.12,0,-.28)]):obj('nad',P,[tuple(range(len(P)))],B_,0,False,M).modifiers.new('s','SOLIDIFY').thickness=.04
    o=bola(0,0,0,1,mat('#ffffff',0));o.matrix_world=M@T3((.3,-.115,.07))@Matrix.Scale(.075,4);o=bola(0,0,0,1,mat('#1d1248',0));o.matrix_world=M@T3((.32,-.165,.07))@Matrix.Scale(.045,4)
