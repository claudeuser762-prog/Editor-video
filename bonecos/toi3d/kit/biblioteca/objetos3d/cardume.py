# Cardume de peixinhos em volta do centro (x,y,z)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=34,c1='#bfe0f4',c2='#7fb0e0'):
    for i in range(n):a=U(0,6.28);r=U(0,1);por('peixe',2.6*r*math.cos(a),U(-1,1),r*math.sin(a),k=U(.4,.54),c1=c1,c2=c2)
