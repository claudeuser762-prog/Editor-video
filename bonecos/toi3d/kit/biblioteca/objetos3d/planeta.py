# Planeta de brinquedo com mar, terra, gelo e nuvens; r em metros; quente = 0 a 1 (rocha acesa); luzes = cidades acesas; anel=True
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=1.,quente=0,luzes=0,anel=False,semente=1,mar='#3f9ad0',terra='#6cc06a',nuvens=9,sub=6):
    from mathutils import noise;R0=random.Random(semente);of=Vector((semente*7.3,semente*3.1,0));e=esf(sub).copy();M=[mat(mar,.06,.45,1.2/r),mat(terra,.10,.9,2/r),mat('#f0d59a',.05,.9),mat('#ffffff',.03,.8),mat('#8a7a9a',.1,.9,2/r)] if not quente else [mat('#4a2436',.14,.9,2/r),mat('#6a3040',.14,.9,2/r),mat('#ff7a1f',0,.6,2,1.0*quente),mat('#ffc04a',0,.6,2,1.25*quente),mat('#6a3040',.14,.9)]
    e.materials.clear();[e.materials.append(x) for x in M];H={}
    for v in e.vertices:
        d=v.co.normalized();n=noise.fractal(d*1.7+of,1.,2.,4);H[v.index]=n;v.co=d*r*(1+(.022+max(0,n-.32)*.12 if n>.06 else 0) if not quente else 1+.03*n)
    for p in e.polygons:
        n=sum(H[i] for i in p.vertices)/3;z=abs(p.center.normalized().z);p.use_smooth=True
        p.material_index=((3 if z>.9+.05*n else 0 if n<.06 else 2 if n<.10 else 4 if n>.42 else 1) if not quente else (3 if abs(n)<.022 else 2 if abs(n)<.055 else 0 if n<0 else 1))
    o=bpy.data.objects.new('planeta',e);S.collection.objects.link(o)
    for i in range(nuvens if not quente else 0):
        d=Vector((R0.gauss(0,1),R0.gauss(0,1),R0.gauss(0,.7))).normalized();t=d.orthogonal().normalized()
        for j in range(5):q=(d+t*(j-2)*.075+Vector((R0.uniform(-.03,.03),)*3)).normalized()*r*1.07;b=bola(*q,r*R0.uniform(.045,.075)*(1.2-abs(j-2)*.25),mat('#ffffff',0,1,3,.15),1,s=2)
    for i in range(luzes):
        for _ in range(40):
            d=Vector((R0.gauss(0,1),R0.gauss(0,1),R0.gauss(0,1))).normalized()
            if noise.fractal(d*1.7+of,1.,2.,4)>.1:break
        for j in range(R0.randint(4,9)):q=(d+Vector((R0.gauss(0,.045),R0.gauss(0,.045),R0.gauss(0,.045)))).normalized()*r*1.03;bola(*q,r*.0085,mat('#ffdf8a',0,.5,2,1.5),s=1)
    if anel:[tri([(r*q*math.cos(i*math.pi/36),r*q*math.sin(i*math.pi/36)) for i in range(72)],0,.001,mat(c,.05,.8)) for q,c in()];V=[(r*q*math.cos(i*math.pi/36),r*q*math.sin(i*math.pi/36),0) for q in(1.4,1.95) for i in range(72)];obj('anel',V,[(i,(i+1)%72,72+(i+1)%72,72+i) for i in range(72)],mat('#ffd79a',.12,.8,6/r))
