# Muro com pintura de discos e raios coloridos; frente em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=18):
    a0=marca()
    Y=12.4;cx(1.5,Y,0,larg,.3,3.0,mat('#2f8f9a',.13,.9,.5),0);cx(1.5,Y,3.0,larg+.2,.42,.14,mat('#e6dcc8',.08),.02);q=Y-.17
    def disco(x,z,r,c,k=0):cil(0,0,k*.006,r,.01,mat(c,.1,.9,1),40,M=deitado(x,q,z))
    for i,(x,z,r) in enumerate([(-2.6,1.4,1.25),(4.9,1.2,1.5),(7.6,1.9,1.0)]):
        for k,c in enumerate([['#ffc233','#f07a2e','#e2452f','#8b1f55'],['#ff9ab0','#e8577a','#7a3fb0','#ffc233'],['#fff1da','#7fd0b0','#2f6fb8','#ffc233']][i]):disco(x,z,r*(1-k*.24),c,k+1)
    for i in range(6):obj('raio',[(-.2+i*.62,q-.01,0),(.18+i*.62,q-.01,0),(.62+i*.62,q-.01,2.95),(.24+i*.62,q-.01,2.95)],[(0,1,2,3)],mat(['#ffc233','#e8577a','#fff1da'][i%3],.1))
    leva(a0,-1.5,-12.23,0)
