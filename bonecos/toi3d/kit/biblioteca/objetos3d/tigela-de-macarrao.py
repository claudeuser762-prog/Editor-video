# Tigela de macarrao com ovo e palitinhos
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2fb0a8'):
    cil(0,0,0,.085,.13,mat(c,.05,.3),36,.17);cil(0,0,.115,.155,.02,mat('#ffd98a',.1),36)
    for i in range(26):a=i*2.4;r=.13*math.sqrt(i/26);bola(r*math.cos(a),r*math.sin(a),.145,.03,mat('#ffe08a',.06),.6,s=2)
    bola(-.05,-.06,.16,.05,mat('#fff6e6',0),.6);bola(-.05,-.07,.18,.024,mat('#ff9a2e',0),.7);cil(.07,0,.13,.045,.04,mat('#ff7f9a',0),20);[cil(0,0,0,.008,.34,mat('#8a3a2e',0),8,M=T3((.04+k*.03,.04,.13))@Rt(38,'Y')) for k in(0,1)]
