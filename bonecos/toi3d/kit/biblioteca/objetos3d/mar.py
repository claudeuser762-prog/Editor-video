# Agua do mar com ondas leves; plano de 700 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(perto='#23a6b0',longe='#2f79c4'):
    mm=bpy.data.materials.new('mar');mm.use_nodes=True;N=mm.node_tree.nodes;K=mm.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=.22
    g=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');K.new(g.outputs['Position'],sp.inputs[0]);mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=8;mr.inputs[2].default_value=130;K.new(sp.outputs['Y'],mr.inputs[0])
    cr=N.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=cor(perto);cr.color_ramp.elements[1].color=cor(longe);K.new(mr.outputs[0],cr.inputs[0]);K.new(cr.outputs[0],b.inputs['Base Color'])
    mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.7,1.9,1);K.new(g.outputs['Position'],mp.inputs[0]);wv=N.new('ShaderNodeTexNoise');wv.inputs['Scale'].default_value=1.3;wv.inputs['Detail'].default_value=2.5;K.new(mp.outputs[0],wv.inputs[0]);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.45;bp.inputs['Distance'].default_value=.25;K.new(wv.outputs[0],bp.inputs['Height']);K.new(bp.outputs[0],b.inputs['Normal'])
    obj('mar',[(-350,-350,0),(350,-350,0),(350,350,0),(-350,350,0)],[(0,1,2,3)],mm)
