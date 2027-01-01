# Caixa branca com arbusto
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    cx(0,0,0,.7,.6,.55,mat('#f4efe6',.05),.03)
    for i in range(16):a=random.random()*6.28;q=random.uniform(0,.38);bola(q*math.cos(a),q*math.sin(a)*.8,.68+random.uniform(0,.5),random.uniform(.13,.24),mat(random.choice(['#4f9a3a','#6bb344','#3f7a45']),.13),s=2)
