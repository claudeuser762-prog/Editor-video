# Cerca branca com portao no meio; junta 'portao' abre (graus); frente em y=0; w metros de cada lado; cp = cor so da folha do portao
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=3.2,h=.95,c='#fff6ea',cp=None):
    B=mat(c,.05,.7);G=mat(cp,.05,.6) if cp else B
    def ripas(x0,x1,B=B):
        n=max(2,round((x1-x0)/.17));[(cx(x0+(i+.5)*(x1-x0)/n,0,.06,.11,.035,h-.06,B,.012),cx(x0+(i+.5)*(x1-x0)/n,0,h-.01,.075,.034,.05,B,.012)) for i in range(n)];[cx((x0+x1)/2,.03,z,x1-x0,.03,.08,B,.008) for z in(.25,.68)]
    ripas(-w-.55,-.58);ripas(.58,w+.55)
    for s in(-1,1):cx(s*.56,.01,0,.13,.13,h+.22,B,.02);bola(s*.56,.01,h+.29,.085,mat('#ffc233',0,.4))
    a=marca();ripas(-.47,.47,G);cx(.36,-.03,.62,.1,.04,.05,mat('#5a5f86',0,.3),.01);junta('portao',(-.49,0,.4),'Z',(-95,95),a)
