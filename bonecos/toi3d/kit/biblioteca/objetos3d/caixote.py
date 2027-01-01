# Caixote de madeira; fruta = cor das frutas ou None
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(fruta='#ff9a2e',c='#c98d4e'):
    M=caixote(0,0,0,0,c=c)
    if fruta:
        for i in range(14):p=M@Vector((random.uniform(-.24,.24),random.uniform(-.16,.16),.3+random.uniform(-.02,.05)));bola(*p,.062,mat(fruta,.06,.5),s=2)
