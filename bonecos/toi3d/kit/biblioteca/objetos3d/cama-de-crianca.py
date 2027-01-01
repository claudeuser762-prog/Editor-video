# Cama de crianca com colcha; cabeceira em x negativo; colchao a .42 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#4a78b8',m='#c98545'):
    M=mat(m,.12,.6,3);cx(0,0,.14,1.9,.92,.16,M,.02);[cx(s*.96,0,0,.08,1,.95 if s<0 else .6,M,.03) for s in(-1,1)];cx(0,0,.3,1.82,.86,.14,mat('#fff6ea',.04,.9),.05);cx(.24,0,.33,1.36,.92,.15,mat(c,.08,.9,2),.06);cx(-.38,0,.36,.16,.93,.135,mat('#fff1da',.05,.9),.05);cx(-.7,0,.42,.38,.6,.12,mat('#ffffff',.04,.9),.06)
