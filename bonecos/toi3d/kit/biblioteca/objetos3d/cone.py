# Cone de transito; deitado=True para derrubado
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(deitado=False):
    M=T3((0,0,.13))@Rt(82,'Y') if deitado else T3((0,0,.03));cil(0,0,0,.14,.42,mat('#ff7a2e',.05),24,.03,M=M);cil(0,0,.14,.105,.1,mat('#fff6e6',0),24,.08,M=M);cx(0,0,-.03,.34,.34,.03,mat('#e2452f',.05),.01,M)
