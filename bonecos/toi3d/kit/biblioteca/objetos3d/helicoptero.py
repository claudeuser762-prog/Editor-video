# Helicoptero de reportagem, nariz para a direita (+x); junta 'helice' gira (graus); origem no meio do corpo; farol no nariz
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#3f6fd0',c2='#fff1da',t='NEWS'):
    A=mat(c,.05,.35);B=mat(c2,.04,.4);V=mat('#8fd0ee',0,.12);P=mat('#33305a',0,.5);b=bola(0,0,0,1.,A,s=4);b.scale=(1.5,.95,.95);g=bola(.62,0,.1,1.,V,s=4);g.scale=(.98,.86,.76)
    cx(.55,-.02,-.86,.09,1.72,1.7,A,.03);cil(0,0,0,.34,3.1,A,20,.13,Matrix.Translation((-.9,0,.15))@Matrix.Rotation(-math.pi/2,4,'Y'));cx(-3.9,0,.05,.5,.08,1.05,B,.04);cil(0,0,0,.42,.03,P,20,None,Matrix.Translation((-3.95,-.1,.5))@Matrix.Rotation(math.pi/2,4,'X'))
    for s in(-1,1):cil(0,0,0,.05,2.6,P,12,None,Matrix.Translation((-1.2,s*.75,-1.3))@Matrix.Rotation(math.pi/2,4,'Y'));[cil(0,0,0,.035,.65,P,10,None,Matrix.Translation((x,s*.75,-1.3))@Matrix.Rotation(math.radians(s*14),4,'X')) for x in(-.6,.6)]
    texto(t,(-.62,-.985,.02),.40,mat('#fff6ea',0));cil(0,0,.85,.1,.45,P,14);bola(1.32,0,-.42,.17,mat('#fff6c8',0,.4,2,2.5))
    a=marca();cil(0,0,1.28,.16,.1,P,16);[cx(math.cos(k)*1.35,math.sin(k)*1.35,1.32,2.7,.17,.03,P,.01,None) if k==0 else cx(0,0,1.32,.17,5.4,.03,P,.01) for k in(0,1)];cx(-1.35,0,1.32,2.7,.17,.03,P,.01);junta('helice',(0,0,1.3),'Z',(0,0),a)
