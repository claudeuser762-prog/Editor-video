# Frente do hospital com janela aberta no meio, letreiro e cruz; janela em x=0, z=.75 a 2.45; parede em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(t='HOSPITAL',c='#f6ead9'):
    PA=mat(c,.08,.95,.7);FX=mat('#4fa79f',.08,.9,.8);BR=mat('#fffaf0',.04,.8);V=mat('#e2452f',.05,.6)
    for x0,x1,z0,z1 in((-7,-1.2,0,4.6),(1.2,7,0,4.6),(-1.2,1.2,0,.75),(-1.2,1.2,2.45,4.6)):cx((x0+x1)/2,-.1,z0,x1-x0,.2,z1-z0,PA,0)
    for x0,x1 in((-7,7),):cx(0,-.22,0,14,.06,.55,FX,0)
    cx(0,-.15,4.6,14.4,.5,.22,BR,.03)
    for x in(-1.24,1.24):cx(x,-.22,.7,.12,.14,1.8,BR,.015)
    for z in(.64,2.44):cx(0,-.24,z,2.7,.2,.11,BR,.015)
    cx(0,-.3,3.08,4.3,.12,.86,V,.04);texto(t,(0,-.37,3.5),.56,mat('#fffaf0',0,.7,2,.25))
    for x in(-3.1,3.1):
        cx(x,-.26,3.18,.7,.1,.7,BR,.03);cx(x,-.33,3.29,.16,.05,.48,V,0);cx(x,-.33,3.45,.48,.05,.16,V,0)
    for x in(-5,-2.9,2.9,5):
        cx(x,-.21,1.0,1.2,.05,1.3,mat('#7fb8dc',.05,.25),0);[cx(x+q,-.25,.95,.08,.08,1.4,BR,.01) for q in(-.6,0,.6)];[cx(x,-.25,z,1.3,.08,.08,BR,.01) for z in(.95,2.28)]
