# Placa amarela pendurada, com icone de mala; texto trocavel
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(t='BAGAGEM'):
    AM=mat('#ffc233',.04,.6);PR=mat('#2b2745',0,.6);cx(0,0,0,2.0,.1,.52,AM,.02);[cil(q,0,.48,.02,2,PR,8) for q in(-.8,.8)];cx(-.68,-.065,.09,.36,.02,.26,PR,.03);cx(-.68,-.07,.35,.15,.02,.06,PR,.01);cx(-.68,-.075,.345,.10,.03,.035,AM,0);texto(t,(.2,-.07,.26),.24,PR)
