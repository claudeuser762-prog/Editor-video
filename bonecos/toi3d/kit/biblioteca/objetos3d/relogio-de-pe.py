# Relogio de pe com pendulo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#a5522f',h=10,m=10):
    G=mat(c,.16,.7,3);Y=.5;x=0;cx(x,Y-.3,0,.56,.4,.4,G,.02);cx(x,Y-.28,.4,.44,.32,1.15,G,.02);cx(x,Y-.45,.5,.3,.03,.95,mat('#2f2148'),.01);a=marca();cil(x,Y-.48,.75,.008,.7,mat('#ffc233',0),8);cil(0,0,0,.09,.03,mat('#ffc233',0,.3),28,M=deitado(x,Y-.47,.75));junta('pendulo',(x,Y-.48,1.45),'Y',(-9,9),a);cx(x,Y-.3,1.55,.6,.42,.62,G,.03);por('relogio-de-parede',x,Y-.53,1.86,k=.8,c='#ffc233',h=h,m=m);tri([(-.36,0),(.36,0),(0,.24)],-.2,.2,G,.02,T3((x,Y-.3,2.17))@Rt(90,'X'))
