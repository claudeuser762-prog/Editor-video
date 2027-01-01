# Televisao antiga de tubo sobre movel baixo; tela em -y; antena em V. acesa = brilho da tela
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","base"))
from lib3d import *
def criar(c='#c9622f',acesa=0,tela='#8fd8ff',movel='#7a4a32'):
    M=mat(movel,.14,.7,2);C=mat(c,.08,.5);E=mat('#2b2745',.05,.5);cx(0,0,.08,1.25,.46,.42,M,.03);[cil(s*.52,y,0,.03,.1,E,10) for s in(-1,1) for y in(-.15,.15)];[cx(s*.3,-.235,.14,.54,.02,.3,mat('#94603f',.12,.7,2),.015) for s in(-1,1)];[bola(s*.07,-.255,.29,.02,mat('#ffc233',.05,.3),s=2) for s in(-1,1)]
    cx(0,0,.5,.92,.42,.66,C,.07);cx(0,.24,.58,.6,.22,.44,mat('#8a3f2a',.08,.6),.06);cx(-.09,-.215,.57,.64,.03,.52,E,.05);cx(-.09,-.232,.61,.56,.02,.44,mat(tela,0,.3,1,acesa) if acesa else mat('#3a3560',.04,.2),.06)
    [cil(.34,-.21,z,.04,.03,mat('#fff1da',.04,.5),18,M=deitado(.34,-.215,z)) for z in(.98,.86)];[cx(.34,-.215,.62+i*.03,.12,.01,.012,E,0) for i in range(5)]
    for s in(-1,1):fio([(0,0,1.16),(s*.28,.02,1.62)],.008,E);bola(s*.28,.02,1.62,.02,E,s=2)
