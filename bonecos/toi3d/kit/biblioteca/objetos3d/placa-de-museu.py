# Placa explicativa inclinada, em pedestal
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar():
    cx(0,0,0,.1,.1,1.0,mat('#23235a'),.01);M=T3((0,-.04,1.0))@Rt(-18,'X');cx(0,0,0,1.05,.07,.66,mat('#fff1da',.05,.6,2,.3),.03,M);cx(-.2,-.045,.12,.5,.02,.4,mat('#3f8fd8',0,.6,2,.4),.01,M);[cx(.3,-.045,.16+i*.12,.3,.02,.05,mat('#5a3a7a'),0,M) for i in range(3)]
