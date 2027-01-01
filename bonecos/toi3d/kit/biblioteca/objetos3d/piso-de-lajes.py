# Piso de lajes de pedra do cais
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=10,fundo=12,tons=('#d8c4a4','#cfb795','#dfcdb0','#c9b199','#d3bda0','#c4a98c')):
    G={t:([],[]) for t in tons};y=0;l=0
    while y<fundo:
        p=.46 if y<15 else 1.3;x=-larg/2-(l%2)*.45-random.random()*.2
        while x<larg/2:
            w=random.uniform(.5,.95)*(1 if y<15 else 2);x0=max(x,-larg/2);x1=x+w-.012
            if x1-x0>.08:
                V,F=G[random.choice(tons)];n=len(V);z=random.uniform(-.008,.004);y0,y1=y+.006,y+p-.006;e=.008
                V+=[(x0,y0,-.05),(x1,y0,-.05),(x1,y1,-.05),(x0,y1,-.05),(x0+e,y0+e,z),(x1-e,y0+e,z),(x1-e,y1-e,z),(x0+e,y1-e,z)];F+=[tuple(n+i for i in f) for f in CF]
            x+=w
        y+=p;l+=1
    for t,(V,F) in G.items():obj('laje',V,F,mat(t,.09,.85,2.2))
    cx(0,fundo/2,-.2,larg,fundo,.188,mat('#9a8478'),0)
