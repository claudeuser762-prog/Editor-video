# Carrinho de sorvete com rodas, placa de picoles e potes
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(corpo='#fff4e2',tampo='#e8553f',placa='#ffc233',W=1.286):
    CR=mat(corpo,.04,.5);AM=mat(placa,.04,.5);VM=mat(tampo,.04,.5);D=-.32
    cx(0,D+.32,.2,W-.1,.6,.55,CR,.04);cx(0,D+.32,.75,W+.04,.72,.075,VM,.025);cx(0,D+.32,.17,W-.06,.64,.07,VM,.02);cx(0,D+.012,.3,W*.62,.03,.36,AM,.03)
    for i,c in enumerate(['#ff7fa8','#17a398','#8b4a2f']):x=(i-1)*.22;cx(x,D-.012,.40,.105,.03,.2,mat(c,0,.5),.035);cx(x,D-.012,.335,.028,.02,.07,mat('#e9c48a',0),.004)
    for x in(-W/2+.24,W/2-.24):a=marca();R=Matrix.Translation((x,D-.03,.2))@Matrix.Rotation(math.pi/2,4,'X');cil(0,0,-.03,.2,.06,mat('#2b2745',.04,.6),36,M=R);cil(0,0,-.05,.15,.11,AM,36,M=R);cil(0,0,-.05,.045,.14,CR,20,M=R);junta('roda',(x,D-.03,.2),'Y',(0,0),a)
    for i,c in enumerate(['#ff8fb0','#fff0d0','#8fdfae']):cil(.2+i*.19,D+.36,.825,.078,.1,mat('#c9c6dc',0,.3),24);bola(.2+i*.19,D+.36,.925,.066,mat(c,.03))
