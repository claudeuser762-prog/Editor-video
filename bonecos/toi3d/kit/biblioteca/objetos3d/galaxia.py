# Galaxia espiral de pontos acesos, em um so objeto; r em metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=1.,c='#ffb8e6',b='#8fb8ff',semente=1,n=260,f=1.05):
    import bmesh;R0=random.Random(semente);B=bmesh.new();mats=[mat(c,0,.5,2,f),mat(b,0,.5,2,f),mat('#fff3d0',0,.5,2,f*1.6)];k=0
    def pt(x,y,z,q,m):
        g=bmesh.ops.create_icosphere(B,subdivisions=1,radius=q,matrix=T3((x,y,z)))
        for v in g['verts']:
            for a in v.link_faces:a.material_index=m;a.smooth=True
    for i in range(n):
        t=i/n;a=(i%2)*math.pi+t*4.4+R0.gauss(0,.16);d=r*(.12+.88*t)*(1+R0.gauss(0,.05));pt(d*math.cos(a),d*math.sin(a),R0.gauss(0,.02*r),r*R0.uniform(.010,.026)*(1.2-.5*t),R0.choice([0,0,1]) if t<.6 else R0.choice([0,1,1]))
    for i in range(16):pt(R0.gauss(0,.07*r),R0.gauss(0,.07*r),R0.gauss(0,.03*r),r*R0.uniform(.03,.07),2)
    e=bpy.data.meshes.new('galaxia');B.to_mesh(e);B.free();[e.materials.append(m) for m in mats];o=bpy.data.objects.new('galaxia',e);S.collection.objects.link(o)
