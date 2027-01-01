# Mesinha redonda de canto, tampo a .5 m, com caneca e dois livros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","base"))
from lib3d import *
def criar(c='#9a5f3c'):
    M=mat(c,.14,.6,2);cil(0,0,.46,.27,.04,M,32);[cil(.17*math.cos(a),.17*math.sin(a),0,.02,.47,M,10) for a in(.5,2.6,4.7)];cil(0,0,.18,.2,.025,M,28)
    cil(-.1,-.08,.5,.045,.1,mat('#fff1da',.05,.3),24,.05);cx(.1,.03,.5,.2,.15,.035,mat('#e2452f',.08,.7),.006);cx(.09,.04,.535,.18,.14,.03,mat('#2f8f9a',.08,.7),.006)
