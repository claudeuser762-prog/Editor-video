# Trono de rei: encosto altissimo em pontas, almofada, bracos largos; virado para -y, assento a .44 m; coroa dourada no alto
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor='#8a2438',ouro='#e0a63c',pedra='#5b4a86',alto=3.0):
    p=mat(pedra,.10,.8,1.2);q=mat('#463a6e',.10,.85,1.2);o=mat(ouro,.06,.32);a=mat(cor,.10,.95,3);V=T3((0,.36,0))@Rt(90,'X')
    cx(0,.02,0,1.7,1.10,.16,q,.03);cx(0,0,.16,1.24,.86,.20,p,.03);cx(0,-.05,.36,.80,.74,.09,a,.035);cx(0,-.43,.25,1.0,.03,.05,o,.01)
    # encosto: laminas de alturas diferentes, a do meio mais alta
    for i,(x,w,h) in enumerate(((0,.62,alto),(-.44,.26,alto*.80),(.44,.26,alto*.80),(-.70,.24,alto*.62),(.70,.24,alto*.62))):
        g=.16-.02*i;tri([(x-w/2,.16),(x+w/2,.16),(x+w/2,h-.42*w/.4),(x,h),(x-w/2,h-.42*w/.4)],0,g,q if i in(1,2) else p,.025,V)
        bola(x,.30,h+.03,.055 if i else .085,o,s=3)
    tri([(-.23,.5),(.23,.5),(.23,1.72),(0,2.02),(-.23,1.72)],.165,.215,a,.02,V);tri([(-.28,.46),(.28,.46),(.28,1.74),(0,2.10),(-.28,1.74)],.15,.185,o,.012,V)
    tri([(-.17,2.20),(.17,2.20),(.21,2.46),(.09,2.35),(0,2.52),(-.09,2.35),(-.21,2.46)],.15,.20,o,.01,V)
    for s in(-1,1):cx(s*.52,-.04,.16,.20,.88,.42,p,.035);cx(s*.52,-.05,.58,.27,.94,.06,o,.02);bola(s*.52,-.50,.61,.085,o,s=3);cx(s*.52,-.49,.24,.12,.02,.26,a,.01)
