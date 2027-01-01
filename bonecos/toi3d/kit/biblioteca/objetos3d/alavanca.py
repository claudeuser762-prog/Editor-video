# Alavanca grande em pedestal; junta 'alavanca' (X, -40 = cima/ligada, 40 = baixo); placa = texto na frente
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(placa='',cor='#e2452f'):
    es=mat('#3f3a6e',.08,.5);cx(0,0,0,.6,.42,.12,es,.03);cx(0,0,.12,.46,.32,.62,mat('#8a90b4',.06,.4),.04);cx(0,-.165,.3 if placa else .2,.5 if placa else .3,.02,.2,mat('#fff1da',.03,.6),.01)
    if placa:texto(placa,(0,-.18,.40),.068,mat('#c9302a',0,.6))
    cx(0,0,.74,.1,.34,.05,mat('#241c4a',0),.01);a=marca();cil(0,0,.72,.032,.52,mat('#d5dbea',.03,.25),16);bola(0,0,1.28,.095,mat(cor,.04,.35));junta('alavanca',(0,0,.72),'X',(-45,45),a)
