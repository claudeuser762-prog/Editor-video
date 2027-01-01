# EXEMPLO: o quadro do aeroporto montado so com a biblioteca. Copiar esta pasta para comecar um quadro novo.
# 1) node gente.mjs   2) blender -b --factory-startup -P cena.py [-- rapido]   3) python junta.py
import os,sys;AQE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(AQE,'..','base'))
from lib3d import *
import lib3d as L
SAIDA[0]=AQE;LIMPO[0]=.35
camera(1.25,500,1750,4.9,5.0)      # altura do olho (m), linha do horizonte (px), distancia focal (px), foco (m), abertura
# sala: piso, janelas, teto
for i in range(-14,15):
    for j in range(0,26):cx(i*.8,j*.8+1,-.05,.794,.794,.05,mat('#cfccca' if (i*7+j*3)%5 else '#bfbbbd',.07,.35,.8),.004)
VI=mat('#3f6f8f',.05,.4);Y=13.5;cx(0,Y,0,24,.2,.5,mat('#4f7f8f',.07),.01);cx(0,Y,4.3,24,.3,1.4,mat('#e9e6de',.05,.9,.4),0);cx(0,Y,2.9,24,.12,.09,VI,.01);cx(0,8,5.55,26,14,.1,mat('#f1eee6',0),0)
for i in range(-6,7):cx(i*1.95,Y,.5,.12,.2,3.9,VI,.01)
# la fora
cx(0,300,-.6,2400,572,.3,mat('#a9a4b0',.07,.95,.15),0);cx(0,30,-.29,300,.6,.02,mat('#ffc233',0),0)
por('morro',-60,300,rx=150,ry=50,h=16,c='#8fb06a');por('morro',90,320,rx=150,ry=50,h=24,c='#7a9f74')
por('aviao',-2.5,33,-.6);por('torre-de-controle',17,60);por('nuvem',-120,520,72,k=.9);por('nuvem',80,520,95,k=.8)
# dentro
por('placa-suspensa',em(870,7.6),7.6,2.62);por('jardineira',em(1190,11.5),11.5);por('jardineira',em(620,12),12)
antes=set(S.objects)               # daqui para baixo entra na mascara: passa na frente dos personagens de tras
por('esteira-de-malas',-.85,5.15,l=8.3);por('saida-de-malas',em(1790,5.3)+.35,5.15)
por('mala',em(185,5.2),5.2,.47,giro=7);por('mala',em(1105,5.25),5.25,.47,giro=-6,w=.5,h=.68,p=.28,c='#5a78b8',c2='#2f3f86',faixa=0);por('mala',em(1500,5.15),5.15,.47,giro=5,w=.8,h=.52,p=.32,c='#7fae52',c2='#fff1da');por('bolsa-redonda',em(478,5.2),5.2,.47)
frente=set(S.objects)-antes
# luz
sol(-28,34,.1);luz('AREA',(0,6,5.4),260,'#fff2e0',9,(0,6,0));luz('AREA',(5.5,1.0,4.2),190,'#ffe6c4',1.6,(0,5.5,.4));luz('AREA',(0,-1.5,2.2),35,'#c4c4ff',4,(0,6,1))
s=bpy.data.objects['sol'];s.data.energy=3.2;s.rotation_euler=Vector((.5,.62,.62)).to_track_quat('Z','Y').to_euler();ceu('#b4c0ff',.75,[(0,'#e2f0f4'),(.12,'#a4d2f0'),(.4,'#5fa8ea'),(1,'#3f8fe0')])
render('cena',frente)
