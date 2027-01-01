# Lixeira verde de praca
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#3f9a5a'):cx(0,0,0,.55,.45,.75,mat(c,.08),.04);a=marca();cx(0,0,.75,.6,.5,.08,mat('#2f6f55',.06),.03);junta('tampa',(0,.25,.75),'X',(-95,0),a)
