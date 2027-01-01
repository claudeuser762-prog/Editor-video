# Parede lateral direita com janela aberta para o sol; face interna em x=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(parede='#e9bd84'):
    a0=marca();PA=mat(parede,.1,.95,.8)
    XD=2.45;[cx(XD+.1,(a+b)/2,0,.2,b-a,3.4,PA,0) for a,b in((-.8,1.6),(3.3,3.8),(5.1,5.6))];[(cx(XD+.1,(a+b)/2,0,.2,b-a,.95,PA,0),cx(XD+.1,(a+b)/2,2.55,.2,b-a,.9,PA,0)) for a,b in((1.6,3.3),(3.8,5.1))]
    for y in(3.84,4.45,5.06):cx(XD,y,.95,.09,.08,1.6,mat('#fff1da',.05),.01)
    for z in(.93,1.75,2.5):cx(XD-.02,4.45,z,.13,1.3,.08,mat('#fff1da',.05),.01)
    leva(a0,-2.45,0,0)
