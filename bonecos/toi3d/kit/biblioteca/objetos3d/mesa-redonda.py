# Mesa redonda de praca com toalha; r = raio; tampo a .6 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=.62,c='#fff1da'):
    cil(0,0,0,.3,.05,mat('#5a5f86',.05),28);cil(0,0,.05,.05,.5,mat('#5a5f86',.05),14);cil(0,0,.555,r,.045,mat(c,.05,.7,3),40);cil(0,0,.45,r*1.0,.11,mat('#e2603f',.05,.8),40,r*1.01)
