# Relogio de mesa em forma de casinha
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#7a3fb0',h=8,m=0):cx(0,0,0,.28,.14,.3,mat(c,.08),.03);tri([(-.18,0),(.18,0),(0,.13)],-.08,.08,mat('#8f5238',.1),.01,T3((0,0,.29))@Rt(90,'X'));por('relogio-de-parede',0,-.09,.16,k=.37,c='#fff1da',h=h,m=m)
