# Cerca de madeira com neve em cima dos postes
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=9):
    MD=mat('#a5683c',.17,.8,4)
    for i in range(n):cx(i-(n-1)/2,0,0,.1,.1,.75,MD,.01);cx(i-(n-1)/2,0,.75,.17,.17,.07,mat('#dfe2f2',.07,.9,.5),.03)
    for z in(.3,.55):cx(0,0,z,n-.8,.05,.1,MD,.01)
