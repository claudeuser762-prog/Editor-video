# Prateleira de parede com sete caixas de sabao; encosta em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    Y=0;cx(0,Y-.18,0,2.6,.34,.05,mat('#b9814e',.14,.8,5),.01)
    for i in range(7):h=random.uniform(.24,.36);x=-1.05+i*.33;cx(x,Y-.18,.05,.22,.16,h,mat(['#e8553f','#ffc233','#2f8f86','#5a78b8','#e8577a','#fff1da','#7fae52'][i],.05),.012);cx(x,Y-.265,.05+h*.35,.14,.012,h*.35,mat('#fff6e6',0),.004)
