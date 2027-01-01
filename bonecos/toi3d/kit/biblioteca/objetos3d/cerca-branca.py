# Cerca branca de quintal
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=9):
    BR=mat('#f2ece2',.07)
    for i in range(n):cx((i-(n-1)/2)*.8,0,0,.1,.09,1.0,BR,.01)
    for z in(.35,.7):cx(0,-.03,z,n*.8,.05,.12,BR,.01)
