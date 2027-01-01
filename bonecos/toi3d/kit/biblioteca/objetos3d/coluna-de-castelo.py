# Coluna de salao de castelo com estandarte de coroa e tocha acesa; frente em -y
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=6.,cor='#8a2438',ouro='#e0a63c',estandarte=True,tocha=True):
    p=mat('#b9a8d2',.12,.85,1.2);q=mat('#8f7fb4',.10,.9,1.2);o=mat(ouro,.06,.35);a=mat(cor,.10,.95,3);V=T3((0,-.40,0))@Rt(90,'X')
    cx(0,0,0,1.04,1.04,.30,q,.04);cx(0,0,.30,.88,.88,.16,p,.04);cil(0,0,.46,.33,h-1.0,p,20)
    [cil(.31*math.cos(k*math.pi/2+math.pi/4),.31*math.sin(k*math.pi/2+math.pi/4),.46,.11,h-1.0,p,12) for k in range(4)]
    cil(0,0,h*.36,.45,.12,q,24);cil(0,0,h-.62,.40,.34,q,24,.60);cx(0,0,h-.28,1.1,1.1,.28,p,.04)
    if estandarte:
        t=h-1.05;cil(0,0,-.46,.028,.92,o,10,None,T3((0,-.42,t))@Rt(90,'Y'));tri([(-.36,t-2.2),(0,t-2.62),(.36,t-2.2),(.36,t),(-.36,t)],0,.03,a,0,V);tri([(-.36,t-2.2),(0,t-2.62),(.36,t-2.2),(.36,t-2.07),(0,t-2.48),(-.36,t-2.07)],.031,.045,o,0,V)
        y=t-1.15;tri([(-.20,y-.16),(.20,y-.16),(.25,y+.16),(.10,y+.03),(0,y+.24),(-.10,y+.03),(-.25,y+.16)],.031,.045,o,0,V)
    if tocha:
        z=1.75;cx(0,-.46,z-.05,.10,.16,.08,o,.01);cil(0,-.56,z-.22,.04,.36,mat('#5a3a3a',.1),10,.075);l=mat('#ff7a1e',0,.5,2,1.5);m=mat('#ffd24a',0,.5,2,1.5)
        for x,y,r,b,c,k in((0,-.56,.115,z+.22,l,.36),(0,-.655,.062,z+.18,m,.20)):bola(x,y,b,r,c,s=3);cil(x,y,b+r*.42,r*.90,k,c,16,.004)
