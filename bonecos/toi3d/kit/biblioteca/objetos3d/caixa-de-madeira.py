# Caixa de ripas com cantoneiras, alcas e pregos. Base em z=0, 0,66 x 0,46 x 0,38; dentro = 'lona' | None
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(w=.66,d=.46,h=.38,c='#c08a50',dentro=None):
    MX=pint(c,'X',gasto=.6,peca=.09);MY=pint(c,'Y',gasto=.6,peca=.09);MZ=pint('#a9743f','Z',gasto=.5);PG=metal('#6a5a66',.5,.5);n=3;a=h/n
    for i in range(n):
        for s in(-1,1):
            cx(0,s*(d/2-.010),i*a+.006,w,.020,a-.016,MX,.004);cx(s*(w/2-.012),0,i*a+.006,.020,d-.042,a-.016,MY,.004)
            for q in(-1,1):prego(q*(w/2-.035),s*(d/2)-(.0 if s<0 else .006),i*a+a/2,.007,PG)
    for s in(-1,1):
        for q in(-1,1):cx(s*(w/2-.045),q*(d/2-.034),.01,.045,.028,h-.02,MZ,.004)
    cx(0,0,.012,w-.05,d-.05,.02,MY,0)
    if dentro=='lona':
        L=pint('#6f8f86',None,var=.05,rug=.9);n=26;V=[(-w*.45+w*.9*i/n,-d*.42+d*.84*j/n,h*.80+.035*math.sin(i*.9+j*.35)*math.cos(j*.6-i*.2)+.03*math.sin(j*.45)) for j in range(n+1) for i in range(n+1)];obj('lona',V,[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)],L,0,True)
