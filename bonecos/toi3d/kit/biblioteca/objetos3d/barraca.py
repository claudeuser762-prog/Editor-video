# Barraca de lona com entrada aberta; luz=True acende por dentro
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#f0902e',aba='#e2703a',luz_dentro=True):
    w,h,l=1.55,1.95,2.6;MD=mat('#8a5a3e',.17,.85,5);V=[(-w,0,0),(w,0,0),(0,0,h),(-w,l,0),(w,l,0),(0,l,h)];o=obj('b',V,[(0,2,5,3),(1,4,5,2),(3,5,4)],mat(c,.09,.9,1.5));o.modifiers.new('s','SOLIDIFY').thickness=.03
    for s in(-1,1):obj('aba',[(s*w,-.01,0),(0,-.01,h),(s*.42,-.22,0)],[(0,1,2)],mat(aba,.09));cx(s*(w+.35),-.1,0,.05,.05,.12,MD,0)
    obj('dentro',[(-w*.9,.6,0),(w*.9,.6,0),(0,.6,h*.95)],[(0,1,2)],mat('#ffcf7a',.05,.9,3,.35 if luz_dentro else 0));cil(0,-.02,h-.02,.03,.2,MD,8)
    if luz_dentro:luz('POINT',(0,.35,.7),14,'#ffc070',.2)
