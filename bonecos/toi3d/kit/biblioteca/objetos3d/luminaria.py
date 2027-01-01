# Luminaria de teto acesa; ponta do fio em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f8f86',aceso=True):
    cil(0,0,-.6,.012,.6,mat('#2b2745'),8);cil(0,0,-.77,.26,.18,mat(c,.05,.4),32,.06);bola(0,0,-.78,.07,mat('#fff0b0',0,.5,2,5 if aceso else 0))
    if aceso:luz('POINT',(0,-.1,-.9),28,'#ffc27a',.1)
