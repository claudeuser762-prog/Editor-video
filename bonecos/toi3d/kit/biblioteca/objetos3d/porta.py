# Porta de casa com batente; folha de .95 m; macaneta em x=.33, y=-.1, z=.82 (peca solta macaneta*)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f8f86',macaneta=True):
    B=mat('#fff1da',.05,.8);C=mat(c,.09,.8,1.5);[cx(s*.55,0,0,.13,.2,2.22,B,.02) for s in(-1,1)];cx(0,-.01,2.12,1.27,.24,.14,B,.02);cx(0,.02,.01,.96,.09,2.1,C,.01)
    for z,h in((.2,.52),(1.05,.85)):[cx(s*.22,-.03,z,.34,.03,h,mat('#3fa79b',.08,.8,1.5),.02) for s in(-1,1)]
    cil(0,0,0,.05,.02,mat('#d98a2b',.04,.4),24,M=deitado(.36,-.03,.82))
    if macaneta:bola(.36,-.12,.82,.055,mat('#ffc233',.05,.3),nome='macaneta');cil(0,0,0,.02,.08,mat('#ffc233',.05,.3),14,M=deitado(.36,-.035,.82),nome='macaneta_eixo')
