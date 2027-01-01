# Barraca de rua com balcao, prateleiras cheias, cartazes, lampadas e toldo; balcao em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=3.0,c1='#e2452f',c2='#fff1da',acesa=True):
    a0=marca();PR=mat('#2a1550',.05,.5);BA=mat('#c42a3a',.08,.6);x0,x1=-larg/2,larg/2;yc=4.35;w=larg;c=0
    # fundo e estrutura da barraca
    cx(c,6.0,0,w,.1,3.0,mat('#7a1f5a',.08),0)
    for x in(x0+.05,x1-.3):cx(x,4.2,0,.11,.11,2.6,mat('#ffb52e',.06),.015);[bola(x,4.12,.95+i*.2,.036,mat('#fff0b0',0,.5,2,5),s=2) for i in range(9)]
    por('toldo',c-.01,5.2-1.35,2.55-.42-.2,larg=w+.22,c1=c1,c2=c2,n=11)
    # prateleiras com tigelas, potes e cartazes
    for z in(1.35,1.78):
        cx(c+.1,5.85,z,w-.3,.26,.04,mat('#ffb52e',.08),.01)
        for i in range(11):
            x=x0+.3+i*.24
            if z<1.5:cil(x,5.85,z+.04,.055,.1,mat(['#2fb0a8','#fff1da','#ff7a4a','#5a78d8'][i%4],.04,.4),20,.1);cil(x,5.85,z+.125,.088,.02,mat('#8b1f55',0),20)
            else:cil(x,5.85,z+.04,.075,.2,mat(['#ffc233','#e8577a','#7fd05a','#ff7a2e'][i%4],.05,.3),18);cil(x,5.85,z+.24,.06,.04,PR,16)
    for i in range(5):x=x0+.35+i*.5;cx(x,5.9,.98,.34,.02,.3,mat(['#ffc233','#fff1da','#ff8fb0','#7fe0d0','#ffc233'][i],.05,.7,2,.35),.005);[cx(x,5.885,1.04+k*.07,.24-.05*(k%2),.01,.025,PR,0) for k in range(3)]
    if acesa:luz('AREA',(c,5.1,2.3),70,'#ffc07a',1.6,(c,5.4,1),.8)
    cx(c,yc,0,w,.5,.9,BA,.02);cx(c,yc-.05,.9,w+.1,.66,.07,mat('#e8a04a',.13,.5,3),.02)
    for i in range(9):cx(x0+.18+i*(w-.3)/8,yc-.27,.1,(w-.3)/8-.05,.03,.68,mat('#e2452f' if i%2 else '#ffb52e',.07),.012)
    leva(a0,0,-4.35,0)
