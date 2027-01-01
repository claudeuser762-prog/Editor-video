# Banco ou obstaculo de concreto pintado
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=2.6,c='#e8553f',c2='#ffc233'):cx(0,0,0,larg,.7,.4,mat(c,.09),.03);cx(0,0,.4,larg+.1,.8,.06,mat(c2,.05,.5),.02)
