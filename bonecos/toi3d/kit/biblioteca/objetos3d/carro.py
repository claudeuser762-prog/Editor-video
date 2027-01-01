# Carro compacto de lado, frente para a direita (+x), janelas abertas para ver o motorista. Pecas longe* = lado de la
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#2f8fd0',c2='#fff1da'):
    C=mat(c,.05,.35);K=mat(c2,.04,.4);PR=mat('#2b2745',0,.6);CZ=mat('#b9b6cc',.05,.35)
    prof=[(-1.95,.34),(1.95,.34),(1.98,.62),(1.86,.82),(1.0,.93),(-1.7,.95),(-1.95,.8)];o=obj('corpo',[(a,s*.8,z) for s in(-1,1) for a,z in prof],[tuple(range(6,-1,-1))[::-1],tuple(range(7,14))[::-1]]+[(i,i+7,(i+1)%7+7,(i+1)%7) for i in range(7)],C,.09);o.data.polygons[0].flip();o.data.polygons[1].flip()
    cx(0,-.79,.52,3.9,.06,.07,K,.02);cx(-.38,0,1.52,1.55,1.42,.1,K,.045)
    def pilar(a,b,y,nome):
        d=Vector((b[0]-a[0],0,b[1]-a[1]));cx(0,0,0,.075,.07,d.length,K,.01,T3((a[0],y,a[1]))@Rt(math.degrees(math.atan2(d.x,d.z)),'Y'),nome)
    for y,nm in((-.7,'pilar'),(.7,'longe')):
        for a,b in(((.86,.9),(.36,1.56)),((-.3,.9),(-.3,1.56)),((-1.45,.9),(-1.12,1.56))):pilar(a,b,y,nm)
    cx(-.62,.1,.8,.14,.6,.62,mat('#8a4632'),.05,nome='longe_banco');cil(0,0,0,.17,.03,PR,24,M=T3((.42,-.2,1.03))@Rt(-62,'Y')).name='longe_volante'
    for s in(-1,1):
        for x in(-1.2,1.22):
            a=marca();R=T3((x,s*.74,.33))@Rt(90,'X');cil(0,0,-.12,.33,.24,PR,30,M=R);cil(0,0,.121 if s<0 else -.15,.19,.03,CZ,22,M=R);[cx(q,0,.15 if s<0 else -.156,.05,.05,.012,PR,0,R) for q in(-.1,.1)];junta('roda',(x,s*.74,.33),'Y',(0,0),a)
    cx(1.95,-.5,.62,.08,.26,.16,mat('#fff3c4',0,.2,2,.7),.03);cx(-1.95,-.5,.64,.06,.24,.14,mat('#e2452f',0,.4,2,.4),.02);cx(1.99,0,.36,.12,1.62,.13,CZ,.04);cx(-1.98,0,.36,.12,1.62,.13,CZ,.04);cx(.1,-.82,.78,.2,.03,.04,CZ,.01)
