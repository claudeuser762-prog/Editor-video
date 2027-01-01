# Poste baixo de ferro para amarrar barco
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#3f3d63'):
    M=mat(c,.08,.45);cil(0,0,.05,.17,.06,M);cil(0,0,.1,.11,.36,M,24,.1);bola(0,0,.48,.16,M,.55)
