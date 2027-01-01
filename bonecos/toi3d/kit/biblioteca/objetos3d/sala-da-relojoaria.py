# Sala com piso de tabuas, lambri verde e vigas; centro na frente, parede do fundo em y=5,4
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(parede='#e9bd84',lambri='#4f8a7a'):
    PA=mat(parede,.1,.95,.8);Y=5.4;W2=mat('#8f5238',.18,.7,2)
    for i in range(-9,10):
        for j in range(6):cx(i*.42,j*1.1+.5+(i%2)*.5,-.05,.41,1.09,.05,mat(random.choice(['#a5603c','#b5704a','#96553a']),.16,.6,3),.005)
    cx(0,Y+.1,0,9,.2,3.4,PA,0);cx(0,Y-.02,0,9,.08,1.0,mat(lambri,.1,.7,1.5),0);cx(0,Y-.06,.98,9,.1,.07,W2,.01);[cx(-4+i*.4,Y-.07,.02,.03,.02,.94,mat('#3f7568',.05),0) for i in range(21)]
    cx(-3.3,2.6,0,.2,7,3.4,PA,0);cx(0,2.4,3.0,9,7,.1,mat('#d9a878',.05),0);[cx(0,y,2.82,9,.2,.2,W2,.02) for y in(2.4,4.2)]
