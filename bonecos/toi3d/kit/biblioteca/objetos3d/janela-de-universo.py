# Janela oval de luz no ar; o miolo e plano e recebe a imagem de outro mundo; w e h em metros, centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=1.9,h=1.3,c='#8fe8ff',miolo='#0e0b2a'):
    n=40;m=mat(c,0,.4,2,1.15);f=lambda a,q:(math.copysign(abs(math.cos(a))**.55,math.cos(a))*(w/2+q),math.copysign(abs(math.sin(a))**.55,math.sin(a))*(h/2+q))
    V=[];F=[]
    for q,y in((0,0),(.07,-.02),(.07,.05),(0,.05)):V+=[(*(lambda p:(p[0],y,p[1]))(f(2*math.pi*i/n,q)),) for i in range(n)]
    F=[(k*n+i,k*n+(i+1)%n,((k+1)%4)*n+(i+1)%n,((k+1)%4)*n+i) for k in range(4) for i in range(n)];obj('aro',V,F,m,0,True)
    obj('miolo',[(*(lambda p:(p[0],.03,p[1]))(f(2*math.pi*i/n,0)),) for i in range(n)],[tuple(range(n))],mat(miolo,0,.9,2,.4))
