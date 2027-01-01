# Estante verde com 18 relogios de tres tipos; encosta na parede em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def relogio(x,y,z,r,c,h=None,m=None,g=0):
    por('relogio-de-parede',x,y,z,k=r/.27,h=h if h is not None else random.randint(1,12),m=m if m is not None else random.choice([0,10,20,35,50]),c=c)
def criar():
    a0=marca();Y=5.4;W2=mat('#8f5238',.18,.7,2)
    ax=-.15;cx(ax,Y-.2,1.0,2.7,.34,1.75,mat('#2f6f63',.1,.8,1.5),.02);cx(ax,Y-.36,1.06,2.54,.06,1.63,mat('#7a3f30',.12),0)
    for z in(1.06,1.62,2.17,2.7):cx(ax,Y-.42,z-.05,2.7,.3,.05,W2,.01)
    cs=['#e2452f','#ffc233','#2f8f86','#5a78b8','#e8577a','#fff1da','#7a3fb0','#e8853f']
    for j,z in enumerate((1.06,1.62,2.17)):
        for i in range(6):
            x=ax-1.12+i*.45;t=(i+j*2)%4;c0=cs[(i*3+j)%8]
            if t<2:cx(x,Y-.44,z,.2,.1,.04,W2,.01);relogio(x,Y-.46,z+.2,.16,c0)
            elif t==2:cx(x,Y-.44,z,.28,.14,.3,mat(c0,.08),.03);tri([(-.18,0),(.18,0),(0,.13)],-.08,.08,mat('#8f5238',.1),.01,T3((x,Y-.44,z+.29))@Rt(90,'X'));relogio(x,Y-.53,z+.16,.1,'#fff1da')
            else:relogio(x,Y-.46,z+.17,.145,c0);[bola(x+s*.09,Y-.46,z+.33,.05,mat('#ffc233',0,.4)) for s in(-1,1)];[cil(x+s*.08,Y-.46,z,.015,.06,mat('#ffc233',0),8) for s in(-1,1)]
    leva(a0,.15,-5.4,0)
