# Torradeira de metal com duas torradas; junta 'mola' (0 a .12 m) levanta as torradas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#cfd6e6'):
    m=mat(c,.04,.25);cx(0,0,.02,.36,.2,.22,m,.06);cx(0,0,0,.33,.18,.03,mat('#3a3560',0),.01);cx(.19,0,.13,.03,.05,.03,mat('#e2452f',0),.01);[cx(0,s*.045,.236,.26,.03,.008,mat('#2a2250',0),0) for s in(-1,1)]
    a=marca();[cx(0,s*.045,.12,.2,.022,.18,mat('#d98f45',.15,.8,8),.02) for s in(-1,1)];junta('mola',(0,0,0),'Z',(0,.12),a,True)
