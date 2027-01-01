# Asfalto com faixas; reta para o fundo (+y)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(comp=60,w=6):
    f=lambda a,b,y0,y1,z,m:obj('faixa',[(a,y0,z),(b,y0,z),(b,y1,z),(a,y1,z)],[(0,1,2,3)],m);h=w/2
    f(-h,h,0,comp,.012,mat('#8f8a9c',.09,.9,.5));y=1
    for s in(-1,1):f(*sorted((s*(h-.05),s*(h+.35))),0,comp,.008,mat('#c99a63',.1));f(*sorted((s*(h-.38),s*(h-.25))),0,comp,.02,mat('#f4eee0',.05))
    while y<comp-2:f(-.08,.08,y,y+1.7,.02,mat('#ffc233',.05));y+=3.8
