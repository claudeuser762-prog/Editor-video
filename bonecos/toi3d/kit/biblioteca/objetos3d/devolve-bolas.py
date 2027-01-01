# Maquina que devolve as bolas de boliche: corpo arredondado, boca de saida, trilhos, aro e grelha; quatro bolas em cima; tampo a .55 m. Frente em -y
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def macio(x,y,z,w,d,h,m,b,seg=7):
    o=cx(x,y,z,w,d,h,m,b);o.modifiers[0].segments=seg
    for p in o.data.polygons:p.use_smooth=True
    o.modifiers.new('n','WEIGHTED_NORMAL');return o
def furos(x,y,z,R,g=0,h=.55,frente=(0,-1)):      # dois dedos e o polegar, virados para a frente e um pouco para cima
    d=Vector((frente[0]+math.sin(g)*.6,frente[1],h)).normalized();u=d.cross(Vector((0,0,1))).normalized();v=u.cross(d)
    for a,b,q in((-.17,.10,.085),(.17,.10,.085),(0,-.24,.10)):
        n=(d+u*a+v*b).normalized();cil(0,0,0,R*q,.0015,mat('#17102a',0,.9),18,M=T3(Vector((x,y,z))+n*(R*1.0-.0002))@n.to_track_quat('Z','Y').to_matrix().to_4x4())
def criar(c='#2fa39a'):
    m=mat(c,.03,.26);CR=mat('#fff1da',.03,.32);ES=mat('#2a2048',.03,.5);AC=metal('#b9bfd0',.22,.85);AM=mat('#f2a93b',.03,.3)
    macio(0,0,.0,.56,.90,.07,ES,.02);macio(0,0,.05,.66,1.0,.38,m,.10);macio(0,0,.20,.668,1.008,.05,CR,.02);macio(0,0,.42,.78,1.12,.10,CR,.05);macio(0,0,.505,.70,1.04,.022,AC,.010);macio(0,0,.512,.62,.96,.022,ES,.010)
    for s in(-1,1):
        for q in(-1,1):fio([(s*.155+q*.062,-.46,.55),(s*.155+q*.062,-.40,.555),(s*.155+q*.062,.34,.555)],.012,AC)
    macio(0,.40,.50,.60,.24,.25,m,.09);macio(0,.285,.53,.44,.03,.17,ES,.03);macio(0,.40,.735,.40,.14,.022,CR,.010)
    macio(0,-.502,.27,.34,.02,.10,ES,.008);[cx(0,-.514,.285+i*.022,.29,.010,.009,AC,.003) for i in range(4)];cil(0,0,0,.028,.02,AM,24,M=T3((.23,-.496,.32))@Rt(90,'X'))
    for x,y,k,g in((-.155,-.32,'#e84f8a',.3),(.155,-.24,'#ffc233',-.5),(-.155,-.04,'#2f8fd0',.8),(.155,.05,'#8a4fd0',.1)):
        q=mat(k,.05,.10,4);q.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.5;bola(x,y,.675,.115,q,1,s=5);furos(x,y,.675,.115,g,.75)
