# Aviao de passageiros visto de lado; nariz para a esquerda
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#e8553f',motor='#2f8f86'):
    ax,ay,az=0,0,3.3;AV=mat('#fbf7ef',.03,.4);R=Matrix.Translation((ax-8,ay,az))@Matrix.Rotation(math.pi/2,4,'Y');cil(0,0,0,1.5,15,AV,40,M=R);o=bola(ax-8,ay,az,1.5,AV);o.scale=(2.6,1.5,1.5);R=Matrix.Translation((ax+7,ay,az))@Matrix.Rotation(math.pi/2,4,'Y');cil(0,0,0,1.5,5,AV,40,.35,M=R)
    cx(ax-.5,ay-1.42,az-.62,15.5,.2,.34,mat(c,.04),.02);[cx(ax-6.5+i*1.0,ay-1.47,az+.18,.4,.08,.5,mat('#3a5a8f',0,.2),.1) for i in range(13)];cx(ax-9.6,ay-1.1,az+.35,.9,.5,.45,mat('#3a5a8f',0,.2),.06)
    obj('cauda',[(ax+8.2,ay-.1,az+.8),(ax+11.8,ay-.1,az+.5),(ax+12.8,ay-.1,az+4.6),(ax+11.2,ay-.1,az+4.6)],[(0,1,2,3)],mat(c,.04)).modifiers.new('s','SOLIDIFY').thickness=.25
    obj('asa',[(ax-2,ay-1.2,az-.7),(ax+3,ay-1.2,az-.7),(ax+4.6,ay-9,az-.2),(ax+2.6,ay-9,az-.2)],[(0,1,2,3)],mat('#d9d5de',.04)).modifiers.new('s','SOLIDIFY').thickness=.25;R=Matrix.Translation((ax-1.2,ay-4,az-1.4))@Matrix.Rotation(math.pi/2,4,'Y');cil(0,0,0,.65,2.4,mat(motor,.04),28,.5,M=R)
    for q in(-6,2):cil(q,-.6,.35,.12,1.8,mat('#77728a',0),10);a=marca();R=Matrix.Translation((q,-.4,.35))@Matrix.Rotation(math.pi/2,4,'X');cil(0,0,0,.35,.3,mat('#2b2745',0,.7),20,M=R);junta('roda',(q,-.5,.35),'Y',(0,0),a)
