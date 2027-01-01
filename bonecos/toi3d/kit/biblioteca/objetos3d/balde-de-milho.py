# Balde azul cheio de milho
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#5a78b8'):cil(0,0,0,.17,.32,mat(c,.06,.4),32,.22);cil(0,0,.322,.19,.012,mat('#ffd98a',.1),32);[bola(.15*math.sqrt(i/50)*math.cos(i*2.4),.15*math.sqrt(i/50)*math.sin(i*2.4),.335,.017,mat('#ffc233',0),s=1) for i in range(50)]
