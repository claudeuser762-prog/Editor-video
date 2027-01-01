# Castelo inteiro visto de fora, numa colina de pedra: torreao com portao, torres de telhado pontudo, janelas acesas e bandeiras; base em z=0, frente em -y, uns 5,5 m de altura
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor='#8a2438',ouro='#e0a63c',telhado_='#4a3a8a',luzes=3.):
    p=mat('#cbbbd8',.12,.85,1.);q=mat('#a896c0',.10,.9,1.);o=mat(ouro,.06,.35);a=mat(cor,.1,.9,2);t=mat(telhado_,.12,.75,1.5);j=mat('#ffd98a',0,.5,2,luzes);V=lambda x,y,z,k=1:T3((x,y,z))@Rt(90,'X')@Matrix.Scale(k,4)
    AR=[(-.09,0),(.09,0),(.09,.20),(.05,.29),(0,.33),(-.05,.29),(-.09,.20)]
    def torre(x,y,r,h,tl,b=True,n=2):
        cil(x,y,0,r*1.12,.22,q,20,r*1.02);cil(x,y,.2,r,h-.2,p,20);cil(x,y,h-.03,r*1.06,.17,q,20,r*1.20);cil(x,y,h+.14,r*1.26,tl,t,20,.012);bola(x,y,h+.14+tl,.045,o,s=2)
        if b:cil(x,y,h+.14+tl,.012,.36,o,6);tri([(0,.18),(.30,.27),(0,.36)],0,.012,a,0,V(x,y,h+.14+tl))
        for i in range(n):tri(AR,0,.02,j,0,V(x,y-r-.004,h-.55-.62*i,min(1,r/.34)))
    def muro(x0,x1,y,h,d=.3):
        cx((x0+x1)/2,y,0,x1-x0,d,h,p,.02);n=max(2,int((x1-x0)/.26))
        for i in range(n):
            if i%2==0:cx(x0+(i+.5)*(x1-x0)/n,y-d*.25,h-.01,(x1-x0)/n*.96,d*.55,.16,q,.015)
    muro(-2.5,-.62,-1.0,1.05);muro(.62,2.5,-1.0,1.05);cx(0,-1.0,0,1.3,.52,1.55,p,.03);[cx(-.54+i*.27,-1.18,1.54,.17,.2,.16,q,.015) for i in range(5)]
    tri([(-.32,0),(.32,0),(.32,.62),(.20,.90),(0,1.02),(-.20,.90),(-.32,.62)],0,.03,mat('#33205a',.05,.9),0,V(0,-1.255,0));tri([(-.40,0),(.40,0),(.40,.64),(.25,.98),(0,1.12),(-.25,.98),(-.40,.64)],0,.02,o,0,V(0,-1.25,0))
    cx(0,.25,0,2.0,1.5,2.5,p,.03);[cx(-.88+i*.22,-.46,2.49,.15,.18,.17,q,.015) for i in range(9)]
    for x in(-.62,.62):tri(AR,0,.02,j,0,V(x,-.505,1.72,1.35))
    tri([(-.26,1.02),(0,.86),(.26,1.02),(.26,2.0),(-.26,2.0)],0,.03,a,0,V(0,-.51,.28));tri([(-.15,1.34),(.15,1.34),(.19,1.58),(.075,1.48),(0,1.64),(-.075,1.48),(-.19,1.58)],.031,.045,o,0,V(0,-.51,.32))
    torre(0,.55,.62,3.7,1.5,n=3);torre(-1.12,.05,.36,2.95,1.05);torre(1.12,.05,.36,2.6,1.0);torre(-2.5,-1.0,.40,1.65,.85);torre(2.5,-1.0,.40,1.65,.85);torre(-1.75,.9,.34,2.25,.95,False);torre(1.8,.9,.30,3.15,1.0,True)
