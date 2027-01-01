# Alga comprida e ondulada
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(h=3.4,c='#3fae6a',fase=0):
    P=[];n=14
    for i in range(n+1):t=i/n;w=.13*(1-t*.8);s=.35*math.sin(t*5+fase);P+=[(s-w,0,h*t),(s+w,0,h*t)]
    obj('alga',P,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(n)],mat(c,.12)).modifiers.new('s','SOLIDIFY').thickness=.03
