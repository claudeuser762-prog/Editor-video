# Barril de aduelas com aros de ferro e tampa de tabuas. Base em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(R=.27,H=.76,c='#a8683a'):
    n=20;q=lambda t:R*(1+.15*math.sin(math.pi*t))
    for i in range(n):
        a=2*math.pi*(i+.5)/n;V=[];m_=9;w=math.pi/n*.975
        for j in range(m_):
            t=j/(m_-1)
            for e in(0,.028):
                for s in(-1,0,1):b=a+s*w;V.append(((q(t)-e)*math.cos(b),(q(t)-e)*math.sin(b),t*H))
        F=[]
        for j in range(m_-1):
            k=j*6;u=k+6;F+=[(k,k+1,u+1,u),(k+1,k+2,u+2,u+1),(k+4,k+3,u+3,u+4),(k+5,k+4,u+4,u+5),(k+2,k+5,u+5,u+2),(k+3,k,u,u+3)]
        k=(m_-1)*6;F+=[(k,k+1,k+4,k+3),(k+1,k+2,k+5,k+4),(1,0,3,4),(2,1,4,5)];obj('aduela',V,F,pint(c,'Z',gasto=.45,peca=.08),.004)
    FE=metal('#4a4f63',.42,.65)
    for t in(.09,.27,.73,.91):torno(0,0,0,[(q(t-.03)+.001,(t-.03)*H),(q(t-.03)+.009,(t-.03)*H),(q(t+.03)+.009,(t+.03)*H),(q(t+.03)+.001,(t+.03)*H)],FE,60);a=.4+t*3;bola((q(t)+.010)*math.cos(a),(q(t)+.010)*math.sin(a),t*H,.006,FE,1,s=2)
    r=R-.012
    for i in range(6):
        x=-r+(i+.5)*r/3;l=2*math.sqrt(max(.001,r*r-(abs(x)+r/8)**2))*.97;cx(x,0,H-.055,r/3-.004,l*.96,.02,pint('#9a6036','Y',peca=.07),.003)
