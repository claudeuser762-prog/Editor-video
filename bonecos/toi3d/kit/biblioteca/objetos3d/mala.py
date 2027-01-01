# Mala de viagem; faixa=1 tem duas cintas, faixa=0 tem frisos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=.72,h=.5,p=.3,c='#e8553f',c2='#7a3d5c',faixa=1):
    PR=mat('#2b2745',0,.6);cx(0,0,.05,w,p,h,mat(c,.07,.55),.05)
    if faixa:[cx(q*w*.28,0,.045,.07,p+.02,h+.012,mat(c2,.05),.01) for q in(-1,1)]
    else:[cx(0,-p/2-.005,.05+h*(.16+.17*i),w*.86,.02,.03,mat(c2,.05),.008) for i in range(5)]
    cx(0,0,h+.05,.26,.05,.07,PR,.015);[cil(q*w*.36,0,0,.045,.06,PR,14) for q in(-1,1)]
