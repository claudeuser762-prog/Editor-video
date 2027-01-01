# Despertador de duas campainhas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e2452f',h=3,m=0):
    por('relogio-de-parede',0,-.012,.17,k=.6,c=c,h=h,m=m);cil(0,0,-.05,.155,.1,mat(c,.05,.4),40,M=deitado(0,.03,.17));[bola(s*.09,.03,.34,.052,mat('#ffc233',0,.35)) for s in(-1,1)];[cil(s*.09,.03,0,.014,.06,mat('#ffc233',0),8) for s in(-1,1)];cx(0,.03,.36,.1,.02,.02,mat('#2b2745'),.005)
