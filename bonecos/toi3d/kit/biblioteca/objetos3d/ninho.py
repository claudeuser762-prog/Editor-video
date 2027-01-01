# Ninho de galhos com tres ovos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(ovos=3):
    for i in range(70):a=U(0,6.28);r=U(.2,.3);cil(0,0,-.17,.011,.34,mat(random.choice(['#d9a35c','#c98a3e','#eac27a']),.05),6,M=T3((r*math.cos(a),r*math.sin(a),.03+U(0,.11)))@Rt(math.degrees(a)+U(-15,15),'Z')@Rt(90+U(-12,12),'X'))
    cil(0,0,0,.24,.05,mat('#b5793a',.15),24);[bola(x,y,.12,.085,mat('#fff1da',.05,.5),1.25) for x,y in((-.08,.03),(.1,.06),(.02,-.1))[:ovos]]
