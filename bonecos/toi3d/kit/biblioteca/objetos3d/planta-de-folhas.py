# Vaso com folhas compridas
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#c9582f'):
    cil(0,0,0,.2,.42,mat(c,.1),24,.27)
    a0=marca()
    for i in range(15):
        a=i*2.4;h=random.uniform(.5,.85);V=[]
        for t in range(6):u=t/5;w=.075*math.sin(math.pi*min(1,u*.9+.12));p=Vector((math.cos(a)*u*.42,math.sin(a)*u*.42,.4+h*u-.5*u*u*.7));n=Vector((-math.sin(a),math.cos(a),0))*w;V+=[tuple(p-n),tuple(p+n)]
        obj('folha',V,[(2*t,2*t+1,2*t+3,2*t+2) for t in range(5)],mat(['#4f9a3a','#3f7a45','#7fae3a'][i%3],.1),0,True)
    junta('folhas',(0,0,.42),'Y',(-12,12),a0)
