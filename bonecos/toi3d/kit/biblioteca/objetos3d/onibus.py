# Onibus de cidade visto de lado, frente para a direita (+x), lado da camera em y=0; janelas vazadas para ver gente dentro (piso em z=.75); 8 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#f2b134',c2='#2f8f86',letreiro='TOWN LOOP'):
    A=mat(c,.05,.35);B=mat(c2,.05,.4);P=mat('#2b2745',0,.6);V=mat('#9fd4ea',0,.15);BR=mat('#fff6ea',.03,.6);L=8.;W=2.3
    cx(0,.05,.42,L,.1,.75,A,.04);cx(0,.05,.62,L,.12,.16,B,.02);cx(0,.05,2.15,L,.1,.55,A,.05);cx(0,W,.42,L,.1,2.28,A,.04);cx(0,W/2,2.62,L-.05,W,.16,BR,.08);cx(0,W/2,.62,L-.1,W-.1,.1,mat('#6a5a7a',0),0);cx(0,W-.08,1.2,L-.4,.03,.9,V,0)
    for x in(-3.92,-2.62,-1.32,-.02,1.28,2.58,3.92):cx(x,.05,1.1,.13,.1,1.1,A,.02)
    cx(1.93,-.01,.45,1.05,.05,1.66,B,.03);[cx(1.93+s*.25,-.035,.6,.4,.03,1.4,V,.02) for s in(-1,1)]
    for s in(-1,1):cx(s*3.98,W/2,.42,.1,W,2.25,A,.05)
    cx(4.03,W/2,1.15,.05,W*.85,1.05,V,.03);cx(-1.2,-.02,2.24,3.6,.06,.36,P,.03);texto(letreiro,(-1.2,-.06,2.42),.26,mat('#ffc04a',0,.5,2,1.6))
    for x in(-2.5,2.75+.35):cil(0,0,0,.44,.3,P,30,None,Matrix.Translation((x,.18,.44))@Matrix.Rotation(math.pi/2,4,'X'));cil(0,0,0,.2,.32,mat('#cfd6e6',0,.3),20,None,Matrix.Translation((x,.19,.44))@Matrix.Rotation(math.pi/2,4,'X'));cil(0,0,0,.4,.3,P,30,None,Matrix.Translation((x,W-.05,.44))@Matrix.Rotation(math.pi/2,4,'X'))
    bola(4.02,.35,.72,.1,mat('#fff3c0',0,.4,2,1.2));cx(-3.99,.3,.75,.08,.2,.14,mat('#e2452f',0,.4,2,.6),.02)
