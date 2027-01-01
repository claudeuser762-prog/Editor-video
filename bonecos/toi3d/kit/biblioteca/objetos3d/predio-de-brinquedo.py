# Predio colorido de cantos macios com janelas; w, d, h em metros; noite=True acende janelas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=3.,d=3.,h=7.,c='#e8a08a',noite=False,semente=1):
    r=random.Random(semente);cx(0,0,0,w,d,h,mat(c,.07,.8,.8),.12);cx(0,0,h,w*1.05,d*1.05,.18,mat('#fff1da',.05,.8),.05);cx(w*.2,0,h+.15,w*.3,d*.3,.6,mat(c,.07,.8,.8),.05);ap=mat('#8fc4e0',.03,.3) if not noite else mat('#5a4a8a',0,.4);ac=mat('#ffd98a',0,.5,2,2.4 if noite else .3)
    n=max(2,int(w/.85));L=int((h-.9)/1.05)
    for j in range(L):
        for i in range(n):
            x=(i+.5)/n*w*.88-w*.44;m=ac if r.random()<(.62 if noite else .12) else ap;cx(x,-d/2,.95+j*1.05,.44,.04,.6,m,0);cx(x,-d/2-.03,.89+j*1.05,.54,.08,.06,mat('#fff6ea',.02),0)
            for s in(-1,1):cx(s*w/2,(i+.5)/n*d*.88-d*.44,.95+j*1.05,.04,.44,.6,m,0)
    cx(0,-d/2,0,.8,.06,.8,mat('#7a4a6a',.05),.02)
