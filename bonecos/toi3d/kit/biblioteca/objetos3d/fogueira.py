# Pedras e lenha; a chama e o desenho 2D objetos2d/fogo.mjs; acesa=True poe a luz
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(acesa=False):
    MD=mat('#8a5a3e',.17,.85,5)
    for i in range(12):a=i*.5236;bola(.52*math.cos(a),.46*math.sin(a),.05,random.uniform(.11,.15),mat(random.choice(['#8f8a9c','#a39cab','#77728a']),.12),.75)
    for i in range(5):a=i*1.256;R=Matrix.Translation((.3*math.cos(a),.26*math.sin(a),.05))@Matrix.Rotation(a+math.pi,4,'Z')@Matrix.Rotation(math.radians(58),4,'Y');cil(0,0,0,.055,.6,MD,12,M=R)
    if acesa:luz('POINT',(0,0,.45),150,'#ff9a45',.22);luz('POINT',(0,0,1.1),45,'#ffb060',.3)
