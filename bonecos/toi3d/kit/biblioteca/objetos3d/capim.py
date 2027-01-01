# Tufo de capim
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor_='#6f9a5a'):
    for q in range(5):a=random.uniform(-.5,.5);b=random.uniform(.12,.26);obj('capim',[(q*.04,0,0),(q*.04+.025,0,0),(q*.04+a*b,0,b)],[(0,1,2)],mat(cor_,.1))
