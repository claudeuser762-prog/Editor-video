# Armarios de escola: fileira de n portas; frente em y=0; 1.75 m de altura
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=6,c='#3f8fc0',c2='#e8a23a'):
    for i in range(n):
        x=(i-(n-1)/2)*.42;m=mat(c if i%3!=1 else c2,.05,.45);cx(x,.2,.08,.41,.4,1.7,mat('#33426f',.05),0);cx(x,-.005,.1,.385,.03,1.66,m,.012);[cx(x,-.026,1.5-k*.06,.2,.012,.018,mat('#2b2f5a',0),0) for k in range(3)];cx(x+.13,-.035,.92,.035,.03,.13,mat('#dfe4f0',0,.3),.008)
    cx(0,.2,0,n*.42,.42,.08,mat('#33305a',0),0);cx(0,.2,1.78,n*.42+.03,.44,.05,mat(c,.05,.45),.01)
