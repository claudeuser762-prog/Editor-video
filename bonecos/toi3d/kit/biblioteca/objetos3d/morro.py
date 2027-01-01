# Morro redondo; rx, ry e h em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(rx=58,ry=34,h=27,c='#7fae42'):morro(0,0,rx,ry,h,mat(c,.22,.95,.12))
