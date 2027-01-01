# Maquina de lavar de porta redonda; cor = painel; roupa=True mostra roupas no vidro
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e8553f',roupa=True,tampa=False):
    Y=.42;BR=mat('#efe9dd',.05,.5);CZ=mat('#b9b6c2',.05,.4);cx(0,Y-.42,.02,.92,.8,1.02,BR,.04);cx(0,Y-.83,.86,.86,.03,.13,mat(c,.04),.012)
    for q in(-.3,-.16):cil(0,0,0,.038,.05,CZ,18,M=Matrix.Translation((q,Y-.84,.925))@Matrix.Rotation(math.pi/2,4,'X'))
    cx(.2,Y-.85,.89,.24,.02,.07,mat('#23235a',0,.3),.008);cil(0,0,0,.29,.012,mat('#23235a',.05,.6),40,M=Matrix.Translation((0,Y-.822,.46))@Matrix.Rotation(math.pi/2,4,'X'));a=marca();R=Matrix.Translation((0,Y-.82,.46))@Matrix.Rotation(math.pi/2,4,'X');cil(0,0,0,.32,.06,CZ,40,.30,M=R);cil(0,0,.045,.25,.03,mat('#2c4a7c',.12,.12,4),40,M=R);junta('porta',(-.33,Y-.83,.46),'Z',(-125,0),a);a=marca()
    if roupa:
        for b_ in range(7):t=random.random()*6.28;q=random.uniform(.02,.15);bola(q*math.cos(t),Y-.895,.40+q*math.sin(t)*.7,random.uniform(.05,.085),mat(random.choice(['#e8577a','#fff1da','#ffc233','#7fc8e8','#e2452f']),.05),1)
    if roupa:junta('tambor',(0,Y-.89,.46),'Y',(0,0),a)
    if tampa:cx(0,Y-.42,1.035,.94,.82,.04,mat('#d8cfc4',.05),.01)
