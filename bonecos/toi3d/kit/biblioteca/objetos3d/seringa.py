# Seringa deitada, agulha para a direita; cheio de 0 a 1; rotulo opcional
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f9bff',cheio=1,rotulo=None):
    R=lambda x,r,l,m,r2=None:cil(0,0,0,r,l,m,28,r2,T3((x,0,.06))@Rt(90,'Y'));V=mat('#e6eef8',0,.2);B=mat('#fffaf0',.03,.6)
    if cheio>.03:R(-.02,.052,.38*cheio+.0,mat(c,0,.3,2,.55))
    for a in(-.2,-.1,0,.1,.2,.3):cil(0,0,0,.057,.006,V,28,None,T3((a+.06,0,.06))@Rt(90,'Y'))
    cx(.1,.05,.0,.6,.012,.115,V,.004);cx(.1,0,.0,.6,.1,.012,V,.004);R(.38,.057,.03,B);R(.41,.025,.05,B);R(.46,.007,.26,mat('#8f8ca8',0,.3));R(-.22,.062,.03,B)
    p=-.05 if cheio>.5 else .3;R(p,.05,.03,mat('#2b2745',0,.6));R(p-.42,.018,.42,B);R(p-.45,.06,.03,B)
    if rotulo:cx(.1,-.058,.0,.36,.008,.12,mat('#fffaf0',0,.8),0);texto(rotulo,(.1,-.068,.06),.085,mat('#e2452f',0,.7))
