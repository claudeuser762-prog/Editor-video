# Pista de boliche de madeira encerada, reta para o fundo: frente em y=0, aproximacao ate y=falta, canaletas, setas e dez pinos; l = comprimento
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def verniz(m):
    b=m.node_tree.nodes['Principled BSDF'];b.inputs['Specular IOR Level'].default_value=.5;b.inputs['Coat Weight'].default_value=.55;b.inputs['Coat Roughness'].default_value=.045;return m
def criar(l=14.,falta=4.6,larg=1.06,pinos=True,semente=3):
    r=random.Random(semente);T=['#d99a55','#cf8d49','#e0a663','#c98544','#d69a5c'];n=9;b=larg/n
    for i in range(n):
        x=-larg/2+(i+.5)*b;y=r.uniform(-1.6,0)
        while y<l:
            q=r.uniform(1.5,2.6);y1=min(y+q,l);y0=max(y,0)
            if y1>y0:cx(x,(y0+y1)/2,-.05,b-.0018,y1-y0-.002,.05,verniz(mat(r.choice(T),.05,.16,1.2)),.0008,None,'tabua')
            y=y+q
    for s in(-1,1):
        cx(s*(larg/2+.07),falta/2,-.05,.142,falta,.05,verniz(mat('#b9733c',.11,.16,1.6)),.002);cx(s*(larg/2+.07),(falta+l)/2,-.10,.13,l-falta,.03,mat('#4a3a63',.06,.5),0);cx(s*(larg/2+.145),(falta+l)/2,-.05,.03,l-falta,.075,mat('#8f3f5a',.08,.35),.01)
    cx(0,falta,.0008,larg,.035,.001,mat('#2b2a66',0,.3),0)
    for i in range(-3,4):
        x=i*b;y=falta+1.7+(.45-abs(i)*.15);tri([(x-.022,y),(x+.022,y),(x,y+.26)],.0008,.0018,mat('#7d1838',0,.3))
        if i%2:cil(x,falta*.52,.0008,.018,.001,mat('#7d1838',0,.3),14)
    if pinos:
        from lib3d import por
        for j in range(4):
            for i in range(j+1):por('pino',(i-j/2)*.27,l-1.25+j*.235,0)
