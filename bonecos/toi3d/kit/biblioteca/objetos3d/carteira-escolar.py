# Carteira escolar com frente fechada e cadeira atras; tampo a .62 m; cor = plastico da cadeira; cadeira=False tira a cadeira
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor='#e8a23a',cadeira=True):
    me=mat('#5a5f86',.05,.5);cx(0,0,.58,.74,.46,.045,mat('#d99a55',.12,.5,3),.015)
    cx(0,-.2,.24,.66,.03,.34,mat('#c98545',.12,.6,3),.01);[cx(s*.32,y,0,.04,.04,.58,me,.008) for s in(-1,1) for y in(-.18,.18)]
    if cadeira:cadeirinha(cor)
def cadeirinha(cor):
    me=mat('#5a5f86',.05,.5);p=mat(cor,.06,.5);cx(0,.5,.38,.4,.38,.04,p,.015);cx(0,.7,.50,.4,.035,.17,p,.015);[cx(s*.17,y,0,.032,.032,.38 if y<.6 else .6,me,.006) for s in(-1,1) for y in(.34,.68)]
