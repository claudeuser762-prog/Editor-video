# Cadeira de madeira com encosto, virada para -y; assento a .38 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor='#e2603f'):
    m=mat(cor,.08,.6,3);cx(0,0,.36,.44,.42,.05,m,.015);[cx(s*.19,y,0,.05,.05,.36 if y<0 else .95,m,.012) for s in(-1,1) for y in(-.17,.18)];[cx(0,.18,z,.36,.035,.09,m,.012) for z in(.6,.8)]
