# Monte de pedacos de parede quebrada
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(n=26,raio=1.0,semente=2):
    r=random.Random(semente);C=[mat('#c9653f',.16,.9,3),mat('#f1e4d2',.06,.95),mat('#4fa79f',.08,.9)]
    for i in range(n):
        a=r.uniform(0,6.28);d=raio*r.random()**.6;s=r.uniform(.05,.2)*(1.2-d/raio*.7);cx(0,0,-s*.35,s*1.4,s,s*.7,r.choice(C),.01,T3((d*math.cos(a),d*math.sin(a),s*.42))@Rt(r.uniform(0,360),'Z')@Rt(r.uniform(-28,28),'X'))
