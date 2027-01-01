# COMPASSO, a maquina que le receitas: base, coluna, nucleo aceso e braco que gira. Juntas: braco (Z), botao (Y, 0 a 270), agulha (Y). alerta=True acende a luz vermelha
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(nucleo='#6fe6ff',alerta=False,forca=1.05):
    es=mat('#3f3a6e',.08,.5);la=mat('#d9903f',.1,.35);cl=mat('#8a90b4',.06,.4)
    cil(0,0,0,1.05,.14,es,48,1.0);cil(0,0,.14,.86,.1,cl,48,.82)
    for i in range(24):a=i*math.pi/12;cx(0,0,0,.05,.09,.012,mat('#ffd98a',0,.5,2,1.5),0,T3((.94*math.cos(a),.94*math.sin(a),.141))@Rt(i*15+90,'Z'))
    cil(0,0,.24,.3,1.05,es,32,.2);[cil(0,0,.5+i*.26,.31-.03*i,.05,la,32) for i in range(3)];cil(0,0,1.29,.27,.08,la,32,.24)
    cx(0,-.62,.24,.72,.34,.46,cl,.04);cx(0,-.80,.3,.6,.02,.34,es,.01);cil(0,0,0,.075,.02,mat('#fff6e0',0),28,M=T3((-.17,-.812,.5))@Rt(90,'X'))
    a=marca();cx(0,0,0,.012,.012,.06,mat('#e2452f',0),0,T3((-.17,-.84,.5)));junta('agulha',(-.17,-.84,.5),'Y',(-70,70),a)
    a=marca();cil(0,0,0,.085,.06,mat('#e2452f',.05,.4),24,.07,M=T3((.13,-.812,.5))@Rt(90,'X'));cx(.13,-.885,.52,.016,.02,.055,mat('#fff6e0',0),0);junta('botao',(.13,-.83,.5),'Y',(0,270),a)
    [cx(.02+i*.05,-.812,.36,.035,.01,.05,mat(h,0,.5,2,1.1),0) for i,h in enumerate(['#6fe06a','#ffd24a','#ff9a3a','#ff4a3a'])]
    bola(0,0,1.62,.235,mat(nucleo,0,.4,2,forca));[cil(0,0,0,.27,.03,la,40,M=T3((0,0,1.62))@Rt(g,'Y')@T3((0,0,-.015))) for g in()]
    for k in range(4):
        for j in range(9):
            t=-60+j*15;a=math.radians(t);b=math.radians(k*90+45);cx(0,0,0,.05,.03,.085,la,.008,T3((.29*math.cos(a)*math.cos(b),.29*math.cos(a)*math.sin(b),1.62+.29*math.sin(a)))@Rt(k*90+45,'Z')@Rt(-t,'Y'))
    cil(0,0,1.88,.1,.1,la,24,.07)
    a=marca();cil(0,0,1.96,.12,.07,es,24);cx(.62,0,1.965,1.5,.11,.075,la,.02);cx(-.42,0,1.965,.5,.11,.075,la,.02);cx(-.66,0,1.9,.24,.26,.2,es,.04);cil(1.3,0,1.45,.035,.52,cl,16);cil(1.3,0,1.30,.03,.17,la,16,.09);bola(1.3,0,1.29,.06,mat(nucleo,0,.4,2,forca*1.6));junta('braco',(0,0,1.9),'Z',(0,0),a)
    cil(.52,-.45,.24,.05,.05,es,16);bola(.52,-.45,.33,.075,mat('#ff3a2a' if alerta else '#7a2a3a',0,.3,2,1.5 if alerta else 0))
