# Pino de boliche; base em z=0, .38 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#fff6ea',faixa='#e2452f'):
    P=[(.028,0),(.042,.03),(.058,.09),(.061,.13),(.052,.19),(.034,.245),(.025,.275),(.026,.30),(.033,.325),(.033,.35),(.022,.373),(0,.38)];n=20
    for (a,b,m) in((0,6,mat(c,.05,.25,3)),(6,7,mat(faixa,.05,.3,3)),(7,8,mat(c,.05,.25,3)),(8,11,mat(c,.05,.25,3))):
        Q=P[a:b+1];V=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for r,z in Q for i in range(n)];F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(Q)-1) for i in range(n)];obj('pino',V,F,m,0,True)
