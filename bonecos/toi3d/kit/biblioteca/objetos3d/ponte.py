# Ponte em arco sobre o rio, ao longo de x; w = comprimento
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=9.,l=2.2,c='#e07a5a'):
    n=16;V=[];h=lambda t:.35+1.25*math.sin(math.pi*t)
    for i in range(n):
        t=(i+.5)/n;x=-w/2+w*t;g=math.degrees(math.atan2(h((i+1)/n)-h(i/n),w/n));cx(0,0,0,w/n*1.12,l,.2,mat('#f3d9b0',.08,.8),.02,T3((x,0,h(t)-.2))@Rt(-g,'Y'))
        for s in(-1,1):cx(0,0,0,w/n*1.1,.1,.09,mat(c,.06),.02,T3((x,s*l/2,h(t)+.55))@Rt(-g,'Y'));cx(x,s*l/2,h(t)-.05,.1,.1,.62,mat(c,.06),.01)
    for s in(-1,1):
        for q in(.24,.76):cx(-w/2+w*q,s*l*.4,-1.2,.5,.3,h(q)+1.0,mat('#c9906a',.1),.04)
