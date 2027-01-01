# Onibus por dentro, visto da frente para o fundo: bancos duplos em x=+-.72, fila j em y=1.1+1.05j (4 filas), banco do fundo em y=5.5; assento a .42 m; motorista em (-.72,-.35). n filas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
from cenario import torno
def criar(n=4):
    P=mat('#6f7fa8',.05,.6);C=mat('#fff1da',.05,.7);B=mat('#2f8f86',.06,.5);Y=mat('#ffc233',0,.35);AS=mat('#e2603f',.06,.7);AZ=mat('#4a63b0',.06,.7);y1=6.05;W=1.36
    cx(0,2.4,-.08,2*W,7.4,.08,P,0);cx(0,2.4,0,.62,7.2,.012,mat('#8f9cc4',.05,.5),0);cx(0,2.4,2.2,2*W+.1,7.4,.08,C,0);cx(0,2.4,2.17,.34,6.8,.05,mat('#fffbe8',0,.5,2,1.5),.02)
    for s in(-1,1):
        cx(s*W,2.4,0,.08,7.4,.85,B,0);cx(s*(W-.03),2.4,.8,.08,7.4,.07,C,.01);cx(s*W,2.4,1.75,.08,7.4,.46,C,0)
        for y in(-1.2,.55,1.6,2.65,3.7,4.75,6.):cx(s*W,y,.85,.09,.13,.92,C,.02)
        fio=cil(0,0,0,.022,6.6,Y,12,None,Matrix.Translation((s*.42,5.7,2.02))@Matrix.Rotation(math.pi/2,4,'X'))
        for y in(.9,1.7,2.5,3.3,4.1,4.9):cx(s*.42,y,1.82,.03,.05,.2,mat('#33306f',0),0);torno(s*.42,y,1.70,[(.05,0),(.065,.01),(.065,.03),(.05,.04),(.05,0)],mat('#fff6ea',0,.4))
        for j in range(n):
            y=1.1+1.05*j
            for q in(-1,1):x=s*.80+q*.235;cx(x,y,.34,.44,.44,.1,AS,.04);cx(x,y+.22,.4,.44,.09,.66,AZ,.05);cx(x,y+.17,.86,.34,.05,.16,AS,.03)
            cx(s*.8,y,0,.1,.3,.34,P,.01);cil(s*.36,y+.2,0,.02,2.15,Y,12)
    for i in range(5):x=-1.04+i*.52;cx(x,5.5,.34,.49,.46,.12,AS,.04);cx(x,5.76,.42,.49,.1,.68,AZ,.05)
    cx(0,5.55,0,2.6,.4,.34,P,0);cx(0,y1,0,2*W+.1,.08,1.05,B,0);cx(0,y1,1.85,2*W+.1,.08,.4,C,0);[cx(s*1.15,y1,1.05,.42,.08,.82,C,.02) for s in(-1,1)]
