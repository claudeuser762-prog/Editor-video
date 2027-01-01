# Agua em camadas, clara em cima e escura embaixo, sem depender de luz; vidro em y=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(dist=0):
    def degrade(y,pts,alfa=None):
        m=bpy.data.materials.new('agua');m.use_nodes=True;N=m.node_tree.nodes;K=m.node_tree.links;N.clear();g=N.new('ShaderNodeNewGeometry');s=N.new('ShaderNodeSeparateXYZ');K.new(g.outputs['Position'],s.inputs[0]);mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;mr.inputs[2].default_value=11;K.new(s.outputs['Z'],mr.inputs[0]);cr=N.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position,e[0].color=pts[0][0],cor(pts[0][1]);e[1].position,e[1].color=pts[-1][0],cor(pts[-1][1]);[setattr(e.new(p),'color',cor(c)) for p,c in pts[1:-1]];K.new(mr.outputs[0],cr.inputs[0]);em_=N.new('ShaderNodeEmission');K.new(cr.outputs[0],em_.inputs[0]);o=N.new('ShaderNodeOutputMaterial')
        if alfa:t=N.new('ShaderNodeBsdfTransparent');x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=alfa;K.new(t.outputs[0],x.inputs[1]);K.new(em_.outputs[0],x.inputs[2]);K.new(x.outputs[0],o.inputs[0])
        else:K.new(em_.outputs[0],o.inputs[0])
        a=obj('agua',[(-40,y,-1),(40,y,-1),(40,y,18),(-40,y,18)],[(0,1,2,3)],m);a.visible_shadow=False;a.visible_diffuse=False;return a
    PT=[(0,'#124f9e'),(.35,'#1f7fd0'),(.7,'#3fb4e6'),(1,'#a0ecf4')];degrade(22+dist,PT)
    for y in(12,6,2.5):degrade(y+dist,PT,.24)
