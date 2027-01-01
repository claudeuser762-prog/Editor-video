# Trono de pedra com almofada, virado para -y; assento a .42 m; cor = almofada; ouro = friso
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cor='#8a2f4a',ouro='#d9a03f',alto=1.75):
    p=mat('#cbbbd8',.10,.85,1.2);q=mat('#a896c0',.10,.9,1.2);o=mat(ouro,.06,.35)
    cx(0,0,0,.92,.74,.14,q,.03);cx(0,-.02,.14,.74,.62,.22,p,.03);cx(0,-.04,.36,.56,.52,.06,mat(cor,.10,.95,3),.025)
    cx(0,.30,.14,.82,.14,alto-.35,p,.04);cx(0,.215,.46,.54,.04,alto-.86,mat(cor,.10,.95,3),.02)
    [cx(s*.36,-.03,.36,.13,.60,.26,p,.03) for s in(-1,1)];[cx(s*.36,-.03,.62,.15,.63,.035,o,.012) for s in(-1,1)]
    [cx(s*.37,.30,alto-.23,.13,.17,.30,q,.03) for s in(-1,1)];[bola(s*.37,.30,alto+.13,.075,o,s=3) for s in(-1,1)];cx(0,.30,alto-.21,.62,.15,.16,p,.04);cx(0,.225,alto-.17,.46,.02,.05,o,.01)
