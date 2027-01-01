# Prateleiras de parede com latas, potes, caixas, livros e rolos. Costas em y=0, base em z=0; n = andares
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
CORES=('#d8402f','#2f7f86','#f2a93b','#fbeed6','#3f5f9a','#7da25a','#8a4a6a')
def lata(x,y,z,r,h,c,aberta=False):
    A=metal('#a9aebf',.35,.7);torno(x,y,z,[(0,0),(r,0),(r,h),(r*1.05,h),(r*1.05,h+.012),(r*.90,h+.012),(r*.90,h-.006 if not aberta else h-.03),(0,h-.006 if not aberta else h-.03)],A,30);torno(x,y,z,[(r*1.012,h*.14),(r*1.012,h*.86)],mat(c,.05,.5),30);torno(x,y,z,[(r*1.02,h*.36),(r*1.02,h*.62)],mat('#fbeed6',.03,.6),30)
def criar(l=1.4,n=2,passo=.36,fundo=.24,semente=2,c='#a86a3c'):
    r=random.Random(semente);MD=pint(c,'X',gasto=.5);FE=metal('#4c5068',.45,.6)
    for j in range(n):
        z=j*passo;cx(0,-fundo/2,z,l,fundo,.034,MD,.006)
        for s in(-1,1):X=s*(l/2-.16);cx(X,-.012,z-.17,.03,.012,.17,FE,.002);cx(X,-fundo*.42,z-.010,.03,fundo*.8,.010,FE,.002);cx(0,0,0,.022,.010,.215,FE,.002,T3((X,-.015,z-.16))@Rt(48,'X'))
        x=-l/2+.03;y=-fundo*.52;z+=.034
        while x<l/2-.10:
            t=r.random();cc=CORES[r.randrange(7)]
            if t<.40:R=r.uniform(.045,.070);h=r.uniform(.10,.17);lata(x+R,y+r.uniform(-.02,.02),z,R,h,cc);x+=2*R+.014
            elif t<.60:w=r.uniform(.15,.24);h=r.uniform(.11,.20);M=T3((x+w/2,y,z))@Rt(r.uniform(-5,5),'Z');cx(0,0,0,w,.17,h,pint('#cf9f68',None,var=.04),.006,M);cx(0,-.001,0,.045,.171,h+.001,mat('#e6c48f',.03,.5),.004,M);x+=w+.02
            elif t<.76:R=.038;h=.12;torno(x+R,y,z,[(0,0),(R,0),(R,h*.8),(R*.8,h)],mat(('#9fc7c0','#d9b06a')[r.randrange(2)],.04,.18),24);torno(x+R,y,z,[(R*.88,h),(R*.88,h+.025),(0,h+.025)],mat(cc,.03,.4),24);x+=2*R+.012
            elif t<.90:
                for _ in range(r.randrange(3,5)):w=r.uniform(.026,.042);h=r.uniform(.17,.225);cx(x+w/2,y+.01,z,w,.15,h,mat(CORES[r.randrange(7)],.05,.6),.004);x+=w+.003
                x+=.012
            else:R=.065;torno(0,0,0,[(.02,0),(R,0),(R,.03),(.03,.03),(.03,.10),(R,.10),(R,.13),(.02,.13)],MD,26,T3((x+R,y,z)));torno(x+R,y,z,[(R*.85,.031),(R*.85,.099)],pint('#e3c591',None),26);x+=2*R+.015
