# Coluna de bolhas subindo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=14,h=5.2):[bola(U(-.14,.14),0,U(0,h),U(.02,.06),mat('#d8f6ff',0,.2,2,.8),s=2) for i in range(n)]
