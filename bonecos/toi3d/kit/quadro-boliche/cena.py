# Quadro do boliche: pista de boliche no fim da tarde. blender -b --factory-startup -P cena.py -- <cycles|eevee> [rapido]
import os,sys;AQE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(AQE,'..','biblioteca','base'))
from cenario import *
import eevee
def letra(*a):o=texto(*a);o.data.font=fonte_b('arialbd.ttf');o.data.extrude=.001;return o      # letra pequena: traco mais fino, para o miolo nao fechar
SAIDA[0]=AQE;LIMPO[0]=.4;MOTOR='eevee' if 'eevee' in sys.argv else 'cycles'
VP=560;camera(.95,520,1350,2.6,5.2);S.camera.data.shift_x=(960-VP)/1920      # ponto de fuga a esquerda, como no corredor da referencia
F=14.6;E_=-1.45;D_=2.55
# chao: passarela dos lados e duas pistas
from lib3d import por
for i in range(0,30):
    for j in range(3):cx(E_+.17+j*.335,i*.5+.25,-.05,.33,.494,.05,mat(('#c9b6d8','#b9a3cc')[(i+j)%2],.06,.14,2),.003)
por('pista-de-boliche',.40,.4,0,l=13.4,falta=4.4);por('pista-de-boliche',1.75,.4,0,l=13.4,falta=4.4,semente=8)
cx(1.075,7.3,-.05,.09,14.6,.052,mat('#7d1838',.1,.3),.006);cx(-.30,7.3,-.05,.09,14.6,.052,mat('#7d1838',.1,.3),.006);cx(2.48,7.3,-.05,.13,14.6,.052,mat('#7d1838',.1,.3),.006)
cx(.5,8.2,-.12,4.6,17,.06,mat('#5a2a38',0,.5),0);cx(-.395,7.3,-.02,.12,14.6,.026,metal('#c9b6a0',.35,.6),.006)
# parede direita: estante de bolas do chao ao alto
pe=pint('#f3e6d2',None,var=.02,rug=.9,peca=0,oc=.45)
cx(D_+.5,7.3,0,.1,14.6,3.3,pe,0)
for i in range(6):por('estante-de-bolas',D_-.03,1.55+i*2.24,0,giro=-90,n=6,linhas=5,semente=i+3,c=('#d8322f','#d8322f')[i%2])
cx(D_+.3,7.3,2.22,.5,14.6,.07,mat('#7d1838',.1,.6),.01)
def taca(x,y,z,k):      # trofeu: base, haste, taca e duas alcas
    O=metal('#e8b04a',.22,.85);M=T3((x,y,z))@Matrix.Scale(k,4);cx(0,0,0,.13,.13,.05,mat('#3a2f6a',.03,.4),.008,M);cx(0,0,.05,.10,.10,.03,mat('#3a2f6a',.03,.4),.006,M)
    torno(0,0,0,[(.045,.08),(.04,.09),(.014,.11),(.012,.17),(.022,.185),(.05,.21),(.075,.26),(.085,.34),(.09,.345),(.08,.34),(.06,.25),(0,.22)],O,32,M)
    for s_ in(-1,1):fio([(0,s_*.078,.325),(0,s_*.12,.325),(0,s_*.125,.27),(0,s_*.07,.245)],.008,O,M=M)
def bolsa(x,y,z,c,g=0):
    M=T3((x,y,z))@Rt(g,'Z');q=pint(c,None,var=.03,rug=.75,peca=0)
    for a,b,d,e,f,h_,m_ in((0,0,0,.24,.36,.23,q),(0,0,.105,.245,.365,.018,mat('#fff1da',.03,.5))):o=cx(a,b,d,e,f,h_,m_,min(.07,h_*.45),M);o.modifiers[0].segments=5
    fio([(-.02,-.10,.21),(-.02,-.09,.31),(-.02,.09,.31),(-.02,.10,.21)],.011,mat('#2a2048',.03,.6),M=M)
for x,y,z,k in((D_+.16,3.35,2.29,1.1),(D_+.16,3.72,2.29,.85),(D_+.16,6.9,2.29,1.1),(D_+.16,10.6,2.29,1.1)):taca(x,y,z,k)
for y,c,g in((4.75,'#2f7f86',6),(5.35,'#7d1838',-9),(8.6,'#e2a044',4)):bolsa(D_+.20,y,2.29,c,g)
for i in range(3):cx(D_+.2,7.75,2.29+i*.105,.21,.32-.01*i,.10,pint(('#cfa06a','#c8442f','#cfa06a')[i],None,var=.03),.006,T3((0,0,0)))
FXA=D_+.44      # faixas pintadas e cartazes na parede da direita
cx(FXA,7.3,2.62,.02,14.6,.10,pint('#7d1838','Y',var=.02,oc=.3),0);cx(FXA,7.3,2.745,.02,14.6,.045,pint('#2f8f8a','Y',var=.02,oc=.3),0);cx(FXA-.01,7.3,3.19,.06,14.6,.11,pint('#fff6e6','Y',var=.02,oc=.3),.02)
# parede esquerda com janelas altas
jb=mat('#fff1da',.05,.7);cx(E_-.08,7.3,0,.16,14.6,.82,pe,0);cx(E_-.08,7.3,2.55,.16,14.6,.75,pe,0);cx(E_+.02,7.3,.80,.24,14.6,.05,jb,.012);cx(E_+.012,7.3,0,.02,14.6,.13,mat('#7d1838'),.004)
# ripado turquesa embaixo das janelas, janelas com caixilho, vidro e peitoril
TQ=pint('#3f8f8c','Z',gasto=.4,var=.03,peca=.05,cru='#cfe0d2');cx(E_+.006,7.3,0,.02,14.6,.79,pint('#2c6a6c',None,var=.02),0)
for i in range(118):cx(E_+.024,.12+i*.123,.13,.024,.108,.62,TQ,.005)
cx(E_+.03,7.3,.745,.05,14.6,.04,jb,.008);cx(E_+.035,7.3,0,.03,14.6,.13,pint('#7d1838','Y',var=.02),.006)
VI=bpy.data.materials.new('vidro');VI.use_nodes=True;VI.surface_render_method='BLENDED';_n=VI.node_tree.nodes;_k=VI.node_tree.links;_t=_n.new('ShaderNodeBsdfTransparent');_g=_n.new('ShaderNodeBsdfGlossy');_g.inputs['Roughness'].default_value=.05;_m=_n.new('ShaderNodeMixShader');_m.inputs[0].default_value=.10;_k.new(_t.outputs[0],_m.inputs[1]);_k.new(_g.outputs[0],_m.inputs[2]);_k.new(_m.outputs[0],_n['Material Output'].inputs[0])
for i in range(8):
    y=.2+i*2.05;cx(E_-.08,y,.82,.16,.42,1.73,pe,0)
    if i==7:continue
    a,b=y+.21,y+1.84;c_=(a+b)/2
    for q in(a+.035,b-.035):cx(E_-.06,q,.85,.09,.07,1.70,jb,.010)
    for z in(.85,2.48):cx(E_-.06,c_,z,.09,b-a,.07,jb,.010)
    cx(E_-.06,c_,.85,.06,.045,1.70,jb,.006);cx(E_-.06,c_,1.86,.06,b-a,.04,jb,.006)
    for q in(-1,1):cx(E_+.012,c_+q*(b-a+.10)/2,.80,.03,.10,1.80,jb,.010)
    cx(E_+.012,c_,2.55,.04,b-a+.26,.11,jb,.012);cx(E_-.01,c_+.06,1.62,.03,.02,.10,metal('#c9a24a'),.004)
    v=cx(E_-.07,c_,.88,.004,b-a-.1,1.64,VI,0);v.visible_shadow=False
# fundo: maquina dos pinos com painel pintado
cx(.55,F+.9,0,6,.1,3.3,pe,0);AZ=mat('#23407f',.09,.7,1.4);cx(1.07,F-.35,.72,2.75,.12,1.28,AZ,.02);cx(1.07,F-.42,.68,2.8,.05,.07,mat('#ffc233',.05,.4),.01);cx(1.07,F-.42,1.97,2.8,.05,.07,mat('#ffc233',.05,.4),.01)
for a in(-1.38,0,1.38):cx(1.07+a,F-.3,0,.09,.6,.75,mat('#7d1838',.1,.5),.01)
cx(1.07,F+.55,0,2.8,.05,.75,mat('#2a1c4a',.05,.9),0)
for x,c in((.40,'#ff7a2e'),(1.75,'#2fb0a8')):
    por('pino',x,F-.47,.92,k=2.2);cil(0,0,0,.30,.012,mat('#fff1da',.02,.5),44,M=T3((x,F-.41,1.27))@Rt(90,'X'));cx(x,F-.47,.885,.34,.14,.035,mat('#ffc233',.03,.4),.008)
    for g in range(9):
        a=math.radians(20*g+10);cx(0,0,.33,.045,.012,.22,mat(c,.05,.5),0,T3((x,F-.418,1.27))@Rt(90-20*g-10,'Y'))
# porta de saida no fundo, a esquerda
cx(-.93,F+.84,0,.86,.05,2.05,jb,.012);cx(-.93,F+.81,0,.72,.04,1.96,pint('#3f8f8c','Z',var=.03),.010);cx(-.93,F+.785,1.10,.40,.02,.62,mat('#bfe0ee',0,.2,2,1.3),.01);cx(-.93,F+.78,.95,.60,.04,.05,metal('#c9b6a0'),.01);cx(-.93,F+.78,2.17,.50,.05,.20,mat('#2f9a5f',0,.4,2,.7),.015);letra('SAÍDA',(-.93,F+.75,2.27),.13,mat('#fff6e6',0,.5,2,.85))
cx(-.4,F+.835,0,2.3,.02,.13,pint('#7d1838','X',var=.02),.004);cx(1,F+.84,2.62,5,.02,.10,pint('#7d1838','X',var=.02,oc=.3),0);cx(1,F+.84,2.745,5,.02,.045,pint('#2f8f8a','X',var=.02,oc=.3),0)
luz('AREA',(1.07,F-.1,.68),26,'#fff0d0',2.4,(1.07,F+.2,0),.4)
# teto com placas e luminarias
te=pint('#f6f0e6',None,var=.02,rug=.95,peca=0,oc=.35);cx(.85,7.3,3.3,5.0,16.5,.1,te,0)
for i in range(26):cx(.85,i*.6,3.285,5.0,.018,.02,mat('#bfa9ae',0),0)
for i in range(8):cx(E_+.35+i*.6,7.3,3.285,.018,14.8,.02,mat('#bfa9ae',0),0)
for i in range(7):
    y=2.1+i*1.8;[cx(q,y,3.268,.64,.64,.03,pint('#fffaf0',None,var=.01),.006) for q in(-.35,1.45)];cx(-.35,y,3.262,.58,.58,.03,mat('#fff6e0',0,.5,2,1.3),.004);luz('AREA',(-.35,y,3.2),8,'#fff6ec',.55,(-.35,y,0))
    cx(1.45,y,3.262,.58,.58,.03,mat('#fff6e0',0,.5,2,1.3),.004);luz('AREA',(1.45,y,3.2),8,'#fff6ec',.55,(1.45,y,0))
# placares pendurados e a maquina que devolve as bolas
for x,N,V_ in((.40,('ANA','LEO','BIA'),('9 /','X','7 2')),(1.75,('RUI','EVA','TOM'),('X','8 /','6 3'))):
    y=7.6;cx(x,y,2.38,1.12,.10,.62,mat('#3a2f6a',.03,.35),.03);cx(x,y-.055,2.42,1.03,.02,.54,mat('#1d2a5a',0,.3,2,.5),.01);cx(x,y-.068,2.85,1.03,.01,.11,mat('#7d1838',0,.4,2,.8),0);letra('PISTA '+str(3 if x<1 else 4),(x,y-.078,2.905),.075,mat('#fff6e6',0,.5,2,.85))
    for i in range(3):
        z=2.775-i*.13;cx(x,y-.068,z-.068,1.0,.006,.005,mat('#7f9ad8',0,.5,2,.8),0);letra(N[i],(x-.36,y-.072,z),.075,mat('#fff6e6',0,.5,2,.85));letra(V_[i],(x-.02,y-.072,z),.075,mat('#7fe0c0',0,.5,2,.85));letra(str((128,164,97,142,155,110)[i+(3 if x>1 else 0)]),(x+.36,y-.072,z),.080,mat('#ffc233',0,.5,2,.85))
    for q in(-.18,.18):cx(x+q,y-.068,2.45,.005,.006,.39,mat('#7f9ad8',0,.5,2,.8),0)
    for a in(-.4,.4):cx(x+a,y,2.99,.025,.025,.3,metal('#7d8296'),0)
MAQ=por('devolve-bolas',-.20,4.0,0,giro=-8,k=.88)
# banco com sapatos de boliche, cortado pela borda do quadro
BM_=pint('#b9743f','Y',gasto=.4);[cx(-1.30+i*.105,3.05,.40,.095,1.15,.04,BM_,.008) for i in range(3)]
for y in(2.62,3.48):cx(-1.195,y,0,.30,.05,.40,metal('#4c5068',.45,.5),.01)
def sapato(x,y,z,c,g):
    M=T3((x,y,z))@Rt(g,'Z');cx(0,0,0,.085,.25,.022,mat('#f2e2c0',.03,.5),.010,M)
    for a,b,h_,m_ in((-.055,.13,.05,c),(.045,.15,.085,'#fff1da')):o=cx(0,a,.02,.078,b,h_,mat(m_,.03,.45),.030,M);o.modifiers[0].segments=5
for x,y,c,g in((-1.24,3.42,'#c8442f',8),(-1.13,3.40,'#c8442f',-4)):sapato(x,y,.44,c,g)
# la fora: gramado, cerca viva, arvores de copa cheia e casas
cx(-22,14,-.6,40,80,.3,mat('#8fc04a',.1,.95,.3),0);cx(-5.2,16,-.4,2.2,44,.12,pint('#cbb9b4',None,var=.04),0)
for i in range(26):bola(-3.4+.12*math.sin(i*2.3),1+i*.75,.10,.50,mat('#5f9f45',.12,.9,3),.9,s=3)
rr=random.Random(4)
for i in range(8):
    x,y=-7.2-(i%2)*1.8,3+i*4.2;cil(x,y,-.4,.14,2.2,pint('#8a5a3a','Z'),14,.10)
    for a in range(7):q=a*.9;bola(x+.75*math.cos(q)*(a>0),y+.75*math.sin(q)*(a>0),2.35+.45*(a%3)-.1*(a>0),.80+.12*rr.random(),mat(('#6fae4a','#5f9f45','#7dba52')[a%3],.12,.9,2),.88)
for i in range(6):por('casa',-13,4+i*7.2,-.4,giro=90,c=('#f0b27a','#e8d08a','#e89a8a','#a9c4e0','#f0d9b0','#d8a0a8')[i])
# sol baixo entrando pelas janelas e desenhando manchas compridas na madeira
sol(152,31,7.2,(1,.84,.64),.5);ceu('#d3bfe8',.62,[(0,'#f7e6c8'),(.25,'#bfe0f0'),(1,'#5fa8ea')])
redondas();luz('AREA',(-.8,-.6,2.5),30,'#f3f0ff',1.8,(1.0,4,.8));luz('AREA',(.2,3.4,2.75),46,'#f3f0ff',1.2,(.9,4.6,0));luz('AREA',(.4,6.6,2.3),34,'#f3f0ff',1.0,(1.2,8.5,0));luz('AREA',(.4,11,2.7),26,'#f6efff',1.4,(1,13,0))
# sombra dos personagens da frente (placas que so a luz enxerga)
for p,X,d in(('s_rival.png',.66,2.95),('s_stick.png',1.58,2.95)):px=560+X*1350/d;sombra(p,px,520+.95*1350/d,px-330,px+330,0,None,(X,d))
S.render.resolution_x=2560;S.render.resolution_y=1440
if MOTOR=='cycles':
    placa(S)
    S.render.engine='CYCLES';S.cycles.samples=32 if RAP else 256;S.cycles.use_denoising=True;S.cycles.max_bounces=8;S.cycles.sample_clamp_indirect=4;S.view_settings.view_transform='Standard';S.render.resolution_percentage=50 if RAP else 100
else:
    eevee.liga(S,24 if RAP else 64,50 if RAP else 100,2560,1440);S.eevee.shadow_pool_size='1024';eevee.sol(bpy.data.objects['sol'],.006)
if 'mascara' in sys.argv:      # recorte da maquina, que passa na frente da plateia
    for o in S.objects:o.hide_render=o.type!='CAMERA' and o not in MAQ
    S.render.film_transparent=True;S.cycles.samples=32;S.cycles.use_denoising=False;S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=os.path.join(AQE,'m_maquina.png');bpy.ops.render.render(write_still=True);sys.exit()
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGB';S.render.filepath=os.path.join(AQE,f'f_{MOTOR}.png')
import time;t=time.time();bpy.ops.render.render(write_still=True);print('TEMPO',MOTOR,round(time.time()-t,1),'s')
