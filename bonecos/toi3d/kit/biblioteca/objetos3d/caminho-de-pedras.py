# Caminho de pedras irregulares, reto para o fundo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(comp=5.6):
    for j in range(int(comp/.36)):
        for i in range(-3,4):
            x=i*.44+(j%2)*.22+U(-.03,.03);y=.2+j*.36+U(-.03,.03)
            if abs(x)<=1.12:tri([(x+(.2+U(-.015,.02))*math.cos(.785*(a+.5)),y+(.165+U(-.012,.018))*math.sin(.785*(a+.5))) for a in range(8)],-.1,U(-.012,.012),mat(random.choice(['#cfc2b8','#bdb0ae','#d8ccba','#b3a8b0']),.12,.9,3),.018)
    cx(0,comp/2,-.12,2.4,comp,.06,mat('#a88a6a',.16,.95,2),0)
