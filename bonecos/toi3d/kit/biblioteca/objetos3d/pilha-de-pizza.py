# Torre de caixas de pizza, uma por cima da outra; cada caixa tem .05 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=20,semente=1):
    r=random.Random(semente)
    for i in range(n):
        M=T3((r.uniform(-.018,.018),r.uniform(-.018,.018),i*.05))@Rt(r.uniform(-7,7),'Z');cx(0,0,.002,.46,.46,.046,mat('#fff1da' if i%3 else '#f2dcb8',.05,.9),.008,M);cx(0,-.2315,.012,.3,.004,.024,mat('#e2452f',.04,.8),0,M)
    cil(0,0,n*.05,.15,.003,mat('#e2452f',.04,.8),28);cil(0,0,n*.05+.002,.11,.003,mat('#ffc233',.04,.8),28)
