# Quadro do supino: galpao de barcos no fim da tarde, supino de 500 kg. blender -b --factory-startup -P cena.py -- <k 0..1> <nome> [rapido] [mascara]
import os,sys,json,time;AQE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(AQE,'..','biblioteca','base'))
from cenario import *
SAIDA[0]=AQE;LIMPO[0]=.9;a_=sys.argv[sys.argv.index('--')+1:];KK=float(a_[0]);NOME=a_[1]
G=json.load(open(os.path.join(AQE,'medidas.json')));h=G['banco'];D0=G['barraD'];mix=lambda a,b:a+(b-a)*KK
camera(G['cam'][2],540,G['FP'],2.5,5.6);LD=6.3
cam=S.camera;cam.location=G['cam'];cam.rotation_euler=(Vector(G['alvo'])-Vector(G['cam'])).to_track_quat('-Z','Y').to_euler();cam.data.shift_y=0
# piso, parede do fundo com faixa de baixo mais escura, parede da direita com janela para o mar
XD=3.55
assoalho(-4.7,XD,-.4,LD,('#a9805f','#9f7656','#b48a67','#a57a58'),.215)
cx(0,3,-.10,12,9,.04,mat('#3a2438',0),0);cx(-1.66,LD+.16,-.1,10.56,.03,5,mat('#1f3440',0),0)
AZ=('#7ea6a2','#769e9b','#86ada7','#6f9896');BA=('#4f7d84','#48757d','#55848a')
tabuas(-6,XD,LD,.90,3.4,AZ,.205,semente=2,cru='#cdb595');tabuas(-6,XD,LD-.015,.10,.90,BA,.205,semente=5,cru='#cdb595')
RD=pint('#f1e2c8','X',gasto=.8,var=.04);RY=pint('#f1e2c8','Y',gasto=.8,var=.04);FX=pint('#e2a044','X',gasto=.6);FY=pint('#e2a044','Y',gasto=.6)
cx(-1.2,LD-.02,0,9.6,.05,.15,RD,.010);cx(-1.2,LD-.03,.90,9.6,.06,.065,FX,.010);cx(-1.2,LD-.02,.885,9.6,.09,.02,FX,.004)
PA=marca()
CD=('#b99b80','#b09277','#c3a68b');J0,J1,JZ,JA=4.30,5.50,1.12,.86      # janela
tabuas(-.6,J0,XD,.10,3.6,CD,.205,'-X',semente=7,cru='#dcc4a0');tabuas(J1,LD,XD,.10,3.6,CD,.205,'-X',semente=8,cru='#dcc4a0');tabuas(J0,J1,XD,.10,JZ,CD,.205,'-X',semente=9,cru='#dcc4a0');tabuas(J0,J1,XD,JZ+JA,3.6,CD,.205,'-X',semente=10,cru='#dcc4a0')
cx(XD+.08,3,0,.02,8,JZ,mat('#4a3040',0),0);cx(XD-.02,3,0,.05,8,.15,RY,.010);cx(XD-.03,3,.90,.06,8,.065,FY,.010)
for y_ in(3.75,5.92):cx(XD-.05,y_,0,.12,.13,3.6,pint('#8a5a3a','Z',gasto=.5),.012)
cx(XD+.05,LD-.15,0,.10,.46,3.6,pint('#b99b80','Z',var=.03),0);cx(XD-.03,LD-.03,0,.09,.09,3.6,pint('#8a5a3a','Z',gasto=.5),.010)      # canto fechado
por('janela-de-galpao',XD,(J0+J1)/2,JZ,giro=-90,l=J1-J0,a=JA,nx=3,ny=2,luz_=0)
bpy.context.view_layer.update()
for o in S.objects:
    if o not in PA:o.visible_shadow=False
# barco em reforma, em cima de dois cavaletes, com a proa virada para a camera; respingos, serragem e lata embaixo
BX,BY_,BG,BZ=-2.28,4.35,-34,.50
por('barco-a-remo',BX,BY_,BZ,giro=BG,c='#c8442f')
MB=T3((BX,BY_,0))@Rt(BG,'Z');MD=pint('#a8703f','Z',gasto=.4);MX=pint('#a8703f','X',gasto=.5)
for y in(-.62,.72):
    cx(0,y,BZ-.09,1.12,.10,.10,MX,.010,MB)
    for s in(-1,1):
        for q in(-1,1):cx(0,0,0,.065,.05,BZ-.06,MD,.006,MB@T3((s*.44,y+q*.17,0))@Rt(q*17,'X'))
        cx(s*.44,y,.17,.045,.30,.05,MD,.006,MB)
r=random.Random(9)
def pingo(x,y,R,c):n=28;f=r.random()*6;tri([(x+R*(1+.09*math.sin(3*a+f))*math.cos(a),y+R*(1+.09*math.sin(3*a+f))*math.sin(a)) for a in(2*math.pi*i/n for i in range(n))],.0006,.0016,mat(c,0,.35))
for i in range(26):pingo(-1.75+r.gauss(0,.42),3.35+r.gauss(0,.36),r.choice((.008,.012,.018,.03)),r.choice(('#c8442f','#c8442f','#2f7f86')))
SP=importlib.util.spec_from_file_location('prat',os.path.join(BIB,'objetos3d','prateleira-de-oficina.py'));PR=importlib.util.module_from_spec(SP);SP.loader.exec_module(PR)
PR.lata(-1.36,3.02,0,.085,.17,'#c8442f',True);PR.lata(-1.60,3.26,0,.07,.13,'#2f7f86');cil(-1.36,3.02,.143,.074,.004,mat('#c8442f',0,.15),30)
cx(0,0,0,.028,.012,.20,pint('#c58d55','X'),.005,T3((-1.36,3.02,.183))@Rt(24,'Z')@Rt(90,'Y')@T3((0,0,-.13)));cx(0,0,0,.045,.018,.055,metal('#a9aebf'),.003,T3((-1.36,3.02,.183))@Rt(24,'Z')@Rt(90,'Y')@T3((0,0,.07)))
# parede do fundo: prateleira, remos, painel de ferramentas, boias
por('prateleira-de-oficina',-2.55,LD,1.22,l=1.7,n=2,passo=.40,semente=4)
for x,g,c in((-1.36,2.2,'#c8442f'),(-1.13,-2.5,'#2f7f86')):
    por('remo',x,LD-.09,.02,giro=0,L=1.95,c=c)
cx(-1.245,LD-.05,1.36,.62,.06,.06,pint('#8a5a3a','X',gasto=.5),.008)
for x in(-1.36,-1.13):[cil(0,0,0,.010,.11,metal('#4c5068'),12,M=T3((x+s*.038,LD-.06,1.395))@Rt(90,'X')) for s in(-1,1)]
luz('AREA',(.0,2.3,2.35),7,'#ffe9d0',.7,(.05,LD-2.6,1.85),1.0)
for x,z,R in((1.62,1.42,.25),(2.20,1.26,.22)):
    por('boia-salva-vidas',x,LD-.015,z,R=R,r=.066,c='#c8442f');cil(0,0,0,.012,.10,metal('#4c5068'),12,M=T3((x,LD,z+R-.055))@Rt(90,'X'))
por('rede-de-pesca',2.92,LD-.02,1.98,l=.95,a=.80)
# cantos: barril com remendo, caixotes com boias de pesca, motor de popa, corda e caixa de ferramentas
por('barril',-.92,5.72,0,giro=20,R=.25,H=.70)
por('caixa-de-madeira',2.86,5.30,0,giro=12,dentro='lona');por('caixa-de-madeira',2.92,5.36,.385,giro=-9,k=.92)
for i,(dx,dy,c) in enumerate(((-.15,-.09,'#f2a93b'),(.03,-.11,'#c8442f'),(.18,-.05,'#fbeed6'),(-.09,.09,'#2f7f86'),(.11,.10,'#f2a93b'))):
    torno(0,0,0,[(0,-.07),(.045,-.05),(.066,0),(.045,.05),(0,.07)],pint(c,None,var=.03,rug=.45),28,T3((2.92+dx,5.36+dy,.77+.02*(i%2)))@Rt(40*i,'Z')@Rt(62,'X'));fio([(2.92+dx,5.36+dy-.05,.80),(2.92+dx+.03,5.36+dy-.09,.84),(2.92+dx+.05,5.36+dy-.05,.82)],.006,pint('#e3c591',None))
por('motor-de-popa',2.02,5.55,0,giro=24,k=.92)
por('rolo-de-corda',1.72,2.78,0,giro=205,R=.19)
por('caixa-de-ferramentas',2.05,3.95,0,giro=-24,k=.95,c='#c8442f');MC=T3((2.05,3.95,0))@Rt(-24,'Z')@Matrix.Scale(.95,4)
for s in(-1,1):cx(s*.14,-.127,.115,.045,.014,.062,metal('#b9bfd0'),.004,MC);cx(s*.14,-.137,.125,.026,.010,.026,metal('#7d8296'),.003,MC);cx(s*.135,0,.195,.022,.05,.055,metal('#7d8296'),.004,MC)
cx(0,-.122,.045,.17,.006,.045,mat('#f1e2c8',0,.5),.003,MC)
# banco e barra, no mesmo lugar em que o corpo foi desenhado
BY=G['BD'];por('banco-de-supino',0,BY,0,h=h,gancho=1.05,ys=D0+.42-BY,comp=G['compr'],larg=.50,alto=2.3,placaz=1.40)
antes=marca();por('barra-de-peso',0,mix(D0,D0+.08),mix(G['baixo'],G['alto']));BARRA=[o for o in S.objects if o not in antes]
# corpo invisivel, so para fazer sombra no banco e no chao
c0=mat('#1d1826',0);SO=[bola(0,D0+.33,h+.28,.27,c0),cx(0,D0-.13,h,.40,.52,.22,c0,.08)]
def tubo_(u,v,R_):
    u,v=Vector(u),Vector(v);d=v-u;SO.append(cil(0,0,0,R_,d.length,c0,16,M=T3(u)@d.to_track_quat('Z','Y').to_matrix().to_4x4()))
for s in(-1,1):
    tubo_((s*.072,D0-.47,h+.105),(s*.13,D0-.70,h+.36),.09);tubo_((s*.13,D0-.70,h+.36),(s*.145,D0-.90,h+.06),.075);SO.append(cx(s*.16,D0-1.0,h,.14,.26,.08,c0,.03))
    e=(s*mix(.515,.375),mix(D0+.02,D0+.07),mix(h+.075,h+.47));tubo_((s*.20,D0+.02,h+.22),e,.08);tubo_(e,(s*G['mao'],mix(D0,D0+.08),mix(G['baixo'],G['alto'])),.06)
for o in SO:
    for q in('visible_camera','visible_glossy','visible_diffuse'):setattr(o,q,False)
# la fora: mar, ceu e um farol (so aparecem pela janela)
cx(16,5,-1.0,24,60,.1,mat('#3f93ad',.10,.25,.3),0);cx(XD+1.2,5,-.2,1.6,14,.25,pint('#b9966e','X'),.01)
# luz: sol baixo entra pela porta da direita (fora do quadro) em faixas compridas; os bloqueadores sao invisiveis
sol(-28,33,5.6,(1,.80,.54),.55);ceu('#b9a8e0',.50,[(0,'#cfe6ee'),(.3,'#a9d6ea'),(1,'#5fa8ea')])
for y,l in((-1.35,1.7),(.62,.22),(1.75,.26),(3.05,.30),(5.55,1.1)):
    o=cx(5.0,y,0,.1,l,8,c0,0);invisivel(o)
o=cx(5.0,2.5,4.7,.1,10,4,c0,0);invisivel(o)
luz('AREA',(-2.4,1.0,3.3),30,'#ffd9b8',2.4,(-.6,4.4,.5));luz('AREA',(1.8,.2,3.0),34,'#ffe6cc',2.0,(0,3.2,.6));luz('AREA',(0,4.4,3.7),30,'#cdbcff',2.6,(0,5.9,.6));luz('AREA',(XD-.12,4.9,1.6),16,'#cfe8ff',1.0,(1.5,4.6,.6),.8)
S.render.resolution_x=2560;S.render.resolution_y=1440;S.render.resolution_percentage=50 if RAP else 100
placa(S)
S.render.engine='CYCLES';S.cycles.samples=40 if RAP else 256;S.cycles.use_denoising=True;S.cycles.max_bounces=8;S.cycles.sample_clamp_indirect=4;S.view_settings.view_transform='Standard'
if 'eevee' in a_:      # so o fundo, no outro motor: f_<nome>_eevee.png
    import eevee;eevee.liga(S,24 if RAP else 64,50 if RAP else 100,2560,1440);S.eevee.shadow_pool_size='1024';eevee.sol(bpy.data.objects['sol'],.006);S.render.image_settings.file_format='PNG';S.render.filepath=os.path.join(AQE,f'f_{NOME}_eevee.png');t=time.time();bpy.ops.render.render(write_still=True);print('TEMPO eevee',round(time.time()-t,1),'s');sys.exit()
I=S.render.image_settings;I.file_format='PNG';I.color_mode='RGB';t=time.time();S.render.filepath=os.path.join(AQE,f'f_{NOME}.png');bpy.ops.render.render(write_still=True)
for o in S.objects:o.hide_render=o.type!='CAMERA' and o not in BARRA
S.render.film_transparent=True;S.cycles.samples=32;S.cycles.use_denoising=False;I.color_mode='RGBA';S.render.filepath=os.path.join(AQE,f'm_{NOME}.png');bpy.ops.render.render(write_still=True);print('TEMPO',round(time.time()-t,1),'s')
