# Frasco de vidro com uma receita acesa dentro; h = altura em metros; aceso = 0 a 1; rotulo = texto
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def vidro(h='#e4f4ff',a=.2):
    k='vidro%s%s'%(h,a)
    if k in bpy.data.materials:return bpy.data.materials[k]
    m=bpy.data.materials.new(k);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=cor(h);b.inputs['Alpha'].default_value=a;b.inputs['Roughness'].default_value=.12;return m
def criar(c='#7fe0ff',h=.2,aceso=1.,rotulo=''):
    r=h*.36;cil(0,0,0,r,h*.78,vidro(),20);cil(0,0,h*.78,r,h*.08,vidro(),20,r*.8);cil(0,0,h*.84,r*.86,h*.16,mat('#b5703f',.08,.7,6),18);bola(0,0,h*.36,r*.66,mat(c,0,.5,2,.25+.85*aceso),s=4);[cx(-r*.66,-r*.80,z,r*.09,.002,a,mat('#dff2ff',0,.3,2,.25),0) for z,a in((h*.50,h*.20),(h*.40,h*.06))] if not rotulo else None
    if rotulo:cil(0,0,h*.12,r*1.025,h*.32,mat('#fff6e0',.02,.8),40);t=texto(rotulo,(0,-r*1.03-.003,h*.24),r*.36,mat('#2c046a',0));t.data.extrude=0;t.data.font=fonte_b('segoeprb.ttf')
