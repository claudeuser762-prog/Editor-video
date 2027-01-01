# Predio simples da noite com janelas acesas; frente em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(larg=6,h=12,c='#4a2a8f',acesas=.62):
    cx(0,1.5,0,larg,3,h,mat(c,.1),0)
    for a in range(int(larg/.95)):
        for b in range(int(h/1.3)):
            if random.random()<acesas:cx(-larg/2+.6+a*.95,-.02,1+b*1.3,.5,.04,.75,mat(random.choice(['#ffc86a','#ff9a5a','#8a6ad0','#6ad0e0']),0,.6,2,random.choice([.5,1.0,1.4])),0)
