# Estante alta com 112 frascos acesos (14 x 8); cheia = 0 a 1; vaga=[(coluna,prateleira),...] deixa esses lugares sem frasco
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(cheia=1.,cols=14,lin=8,semente=3,forca=1.0,vaga=()):
    m=mat('#7a4a5a',.12,.7,3);w=cols*.2+.16;hh=lin*.29+.1;cx(0,.17,0,w,.03,hh,mat('#3a2a56',.08,.8,2),0);[cx(s*w/2,.03,0,.07,.32,hh+.04,m,.012) for s in(-1,1)];r=random.Random(semente);C=['#7fe0ff','#ffd24a','#ff8a6a','#9af07a','#d59aff','#ff9ad0','#fff1b0']
    V=bpy.data.materials.new('vf');V.use_nodes=True;b=V.node_tree.nodes['Principled BSDF'];b.inputs['Alpha'].default_value=.18;b.inputs['Roughness'].default_value=.15;P={}
    for j in range(lin+1):
        cx(0,.03,j*.29,w,.32,.04,m,.008)
        if j==lin:break
        for i in range(cols):
            if r.random()>cheia:continue
            c=r.choice(C);k=(c,)
            if k not in P:
                a=[cil(0,0,0,.066,.15,V,14),cil(0,0,.15,.056,.034,mat('#c98a55',.05,.7),12),bola(0,0,.07,.046,mat(c,0,.5,2,forca),s=2)];P[k]=[(o.data,o.scale.copy(),o.location.copy()) for o in a];[bpy.data.objects.remove(o) for o in a]
            dx=[r.uniform(-.012,.012) for _ in P[k]]
            if (i,j) in vaga:continue
            for (d,s,l),e in zip(P[k],dx):o=bpy.data.objects.new('fr',d);S.collection.objects.link(o);o.scale=s;o.location=l+Vector((-w/2+.18+i*.2+e,0,j*.29+.04))
