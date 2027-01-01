# CAIS: o mundo 3D do curta, montado para qualquer camera.
import bpy,math,random,os,sys
from mathutils import Vector,Matrix,Euler
from bpy_extras.object_utils import world_to_camera_view
AQ=os.path.dirname(os.path.abspath(__file__));random.seed(7)
RAP='rapido' in sys.argv
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
lin=lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def cor(h):h=h.lstrip('#');return tuple(lin(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
MT={}
def mat(h,var=.10,rug=.75,esc=3.,emi=0):
    k=(h,var,rug,esc,emi)
    if k in MT:return MT[k]
    m=bpy.data.materials.new(h);m.use_nodes=True;N=m.node_tree.nodes;K=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=rug
    b.inputs['Specular IOR Level'].default_value=.25
    if var:
        g=N.new('ShaderNodeNewGeometry');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=esc;n.inputs['Detail'].default_value=4
        K.new(g.outputs['Position'],n.inputs['Vector']);r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=1-var*1.6;r.inputs[4].default_value=1+var
        K.new(n.outputs['Fac'],r.inputs[0]);v=N.new('ShaderNodeVectorMath');v.operation='SCALE';v.inputs[0].default_value=cor(h)[:3];K.new(r.outputs[0],v.inputs['Scale']);K.new(v.outputs[0],b.inputs['Base Color'])
    else:b.inputs['Base Color'].default_value=cor(h)
    if emi:b.inputs['Emission Color'].default_value=cor(h);b.inputs['Emission Strength'].default_value=emi
    MT[k]=m;return m
def obj(nome,V,F,m,bis=0,liso=False,M=None):
    d=bpy.data.meshes.new(nome);d.from_pydata(V,[],F);d.update();o=bpy.data.objects.new(nome,d);S.collection.objects.link(o)
    for x in(m if isinstance(m,list) else [m]):d.materials.append(x)
    if M:o.matrix_world=M
    if liso:
        for p in d.polygons:p.use_smooth=True
    if bis:
        b=o.modifiers.new('b','BEVEL');b.width=bis;b.segments=2;b.limit_method='ANGLE'
    return o
CF=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def cx(x,y,z,w,d,h,m,bis=.015,M=None,nome='cx'):   # centro x,y; base z
    V=[(x+a*w/2,y+b*d/2,z+c*h) for c in(0,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))];return obj(nome,V,CF,m,bis,False,M)
def cil(x,y,z,r,h,m,n=28,r2=None,M=None,nome='cil'):
    r2=r if r2 is None else r2;V=[(x+q*math.cos(2*math.pi*i/n),y+q*math.sin(2*math.pi*i/n),z+c) for q,c in((r,0),(r2,h)) for i in range(n)]
    F=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]
    o=obj(nome,V,F,m,0,False,M)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    return o
ESF={}
def esf(q):
    if q not in ESF:
        import bmesh;b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=q,radius=1);d=bpy.data.meshes.new('e');b.to_mesh(d);b.free()
        for p in d.polygons:p.use_smooth=True
        ESF[q]=d
    return ESF[q]
BM={}
def bola(x,y,z,r,m,sz=1,nome='bola',s=3):
    k=(s,m.name)
    if k not in BM:BM[k]=esf(s).copy();BM[k].materials.append(m)
    o=bpy.data.objects.new(nome,BM[k]);S.collection.objects.link(o);o.location=(x,y,z);o.scale=(r,r,r*sz);return o
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=s,radius=r,location=(x,y,z));o=bpy.context.object;o.scale.z=sz;o.data.materials.append(m);bpy.ops.object.shade_smooth();o.name=nome;return o
# ---- camera: horizonte em y=470
H=1.2;FP=1867.
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));S.collection.objects.link(cam);S.camera=cam;cam.location=(0,0,H);cam.rotation_euler=(math.pi/2,0,0)
cam.data.sensor_width=36;cam.data.lens=FP/1920*36;cam.data.shift_y=-70/1920;cam.data.clip_end=900
cam.data.dof.use_dof=True;cam.data.dof.focus_distance=4.9;cam.data.dof.aperture_fstop=5.0
def chao(px,py):d=H*FP/(py-470);return((px-960)*d/FP,d)
def em(px,d):return(px-960)*d/FP
# ---- cais: lajes
BORDA=-3.0;tons=['#d8c4a4','#cfb795','#dfcdb0','#c9b199','#d3bda0','#c4a98c'];y=1.2;L=0
G={t:([],[]) for t in tons}
while y<46:
    p=.46 if y<16 else 1.3;x=BORDA+.45-(L%2)*.45-random.random()*.2
    while x<7:
        w=random.uniform(.5,.95)*(1 if y<16 else 2);x0=max(x,BORDA+.42);x1=x+w-.012
        if x1-x0>.08:
            V,F=G[random.choice(tons)];n=len(V);z=random.uniform(-.008,.004);y0,y1=y+.006,y+p-.006;e=.008
            V+=[(x0,y0,-.05),(x1,y0,-.05),(x1,y1,-.05),(x0,y1,-.05),(x0+e,y0+e,z),(x1-e,y0+e,z),(x1-e,y1-e,z),(x0+e,y1-e,z)];F+=[tuple(n+i for i in f) for f in CF]
        x+=w
    y+=p;L+=1
for t,(V,F) in G.items():obj('laje',V,F,mat(t,.09,.85,2.2))
cx(2,23,-.2,10.8,46,.188,mat('#9a8478'),0)
y=1.2
while y<46:l=random.uniform(1.1,1.6);cx(BORDA+.2,y+l/2,-.9,.42,l-.02,.96,mat(random.choice(['#e6d8c0','#dccbb2','#e2d0b4']),.08),.03);y+=l
cx(BORDA+.02,23,-1.4,.3,46,1.3,mat('#8d7f86'),0)
# ---- mar
bpy.ops.mesh.primitive_plane_add(size=1);mar=bpy.context.object;mar.scale=(700,700,1);mar.location=(-150,340,-.95)
mm=bpy.data.materials.new('mar');mm.use_nodes=True;N=mm.node_tree.nodes;K=mm.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=.22
g=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');K.new(g.outputs['Position'],sp.inputs[0]);mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=8;mr.inputs[2].default_value=130;K.new(sp.outputs['Y'],mr.inputs[0])
cr=N.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=cor('#23a6b0');cr.color_ramp.elements[1].color=cor('#2f79c4');K.new(mr.outputs[0],cr.inputs[0]);K.new(cr.outputs[0],b.inputs['Base Color'])
mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.7,1.9,1);K.new(g.outputs['Position'],mp.inputs[0]);wv=N.new('ShaderNodeTexNoise');wv.inputs['Scale'].default_value=1.3;wv.inputs['Detail'].default_value=2.5;K.new(mp.outputs[0],wv.inputs[0]);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.45;bp.inputs['Distance'].default_value=.25;K.new(wv.outputs[0],bp.inputs['Height']);K.new(bp.outputs[0],b.inputs['Normal']);mar.data.materials.append(mm)
# ---- casas
VD=mat('#5f93b5',0,.18);BR=mat('#fbf3e4',.05)
def telha(M,w,d,z,h,c='#c9582f'):
    # agua inclinada para a rua, com fiadas de telha
    n=int(w/.26);V=[];F=[]
    for i in range(n):
        u=-w/2-.15+(w+.3)*(i+.5)/n;r=(w+.3)/n*.56
        for j in range(7):
            t0=j/7;k=len(V)
            for q in(0,1):
                t=t0+q*.155
                for a in range(6):
                    an=math.pi*a/5;V.append((u+r*math.cos(an),-.38+t*(d/2+.38),z+t*h+r*.75*math.sin(an)+(.035 if q==0 else 0)))
            F+=[(k+a,k+a+1,k+a+7,k+a+6) for a in range(5)]+[tuple(k+a for a in range(5,-1,-1))]
    o=obj('telha',V,F,mat(c,.2,.8,1.7),0,False,M);cx(0,d/4-.15,z-.1,w+.3,d/2+.3,.1,mat('#8a4632'),0,M);return o
def janela(M,u,z,w,h,ven,flor=None):
    cx(u,-.03,z-.08,w+.24,.14,h+.16,BR,.02,M);cx(u,-.105,z,w,.03,h,VD,0,M);cx(u,-.13,z,.05,.04,h,BR,.005,M);cx(u,-.13,z+h*.55,w,.04,.05,BR,.005,M);cx(u,-.12,z-.14,w+.4,.24,.07,mat('#e9dcc6'),.015,M)
    for s in(-1,1):
        cx(u+s*(w*.75+.1),-.07,z-.04,w*.5,.06,h+.08,mat(ven),.01,M)
        for j in range(int(h/.13)):cx(u+s*(w*.75+.1),-.105,z+.05+j*.13,w*.4,.03,.055,mat(ven),0,M)
    if flor:
        cx(u,-.27,z-.2,w+.1,.24,.2,mat('#b5532f'),.02,M)
        for j in range(16):
            p=M@Vector((u+random.uniform(-.5,.5)*(w+.1),-.27+random.uniform(-.13,.13),z+.04+random.uniform(0,.13)));bola(*p,random.uniform(.055,.1),mat(random.choice(['#4f9a3a','#6bb344',flor,flor]),.1),s=2)
def toldo(M,u,z,w,c1,c2='#fff4e2',pr=1.25):
    n=int(w/.3);V=[];F=[];X=[]
    for i in range(n+1):
        a=u-w/2+w*i/n;V+=[(a,-.05,z+.62),(a,-pr,z+.12),(a,-pr,z-.1)]
    for i in range(n):
        k=3*i;F+=[(k,k+1,k+4,k+3),(k+1,k+2,k+5,k+4)];X+=[i%2]*2
    o=obj('toldo',V,F,[mat(c1,.06),mat(c2,.06)],0,False,M)
    for p,x in zip(o.data.polygons,X):p.material_index=x
    o.modifiers.new('s','SOLIDIFY').thickness=.03
def casa(px,py,rot,w,h,c,ven,d=6,tel='#c9582f',loja=None,flor='#e8487c',base=0,and_=None):
    M=Matrix.Translation((px,py,base))@Matrix.Rotation(rot,4,'Z')      # fachada em -y local
    cx(0,d/2,0,w,d,h,mat(c,.09,.9,.9),.03,M);cx(0,-.02,0,w+.03,.1,.5,mat('#cbb7a6'),.02,M);cx(0,-.03,h-.22,w+.1,.22,.2,BR,.02,M);telha(M,w,d,h+.02,1.5,tel)
    nj=max(1,int(w/1.9));z0=0
    if loja:
        cx(0,-.03,.45,w*.86,.12,1.85,mat(loja[1]),.02,M);cx(-w*.17,-.1,.62,w*.44,.05,1.5,VD,0,M);cx(w*.27,-.1,.02,.95,.07,2.12,mat(loja[2]),.02,M);cx(w*.27,-.14,1.05,.65,.04,.85,VD,0,M)
        for j in range(3):cx(-w*.17+(j-1)*w*.147,-.14,.62,.06,.05,1.5,BR,.005,M)
        toldo(M,0,2.35,w*.92,loja[0])
    else:
        cx(-w*.24,-.05,0,1.15,.14,2.3,BR,.02,M);cx(-w*.24,-.12,.03,.92,.08,2.12,mat(ven),.02,M);janela(M,w*.2,1.0,.85,1.15,ven,flor)
    a=1
    while a*2.75+2.2<h+.5:
        for j in range(nj):janela(M,(j-(nj-1)/2)*w/nj,a*2.75+.75,.72,1.2,ven,flor if (a+j)%2 else None)
        a+=1
pal=[('#e9a35c','#2f8f86',None),('#f3dfbd','#c8553a',('#e2452f','#a53a2c','#6e2b2b')),('#d9705a','#f2e3c8',None),('#f0c05a','#3a76a8',('#2f8f86','#1f6f6c','#17504f')),('#e7b7a0','#4f7f58',None),('#efe3cc','#3a76a8',('#e8a020','#b8651f','#7a3d1c')),('#cf8a5a','#2f8f86',None),('#f1d08a','#c8553a',None)]
y=7.2
for i,(c,v,l) in enumerate(pal):
    w=[5.2,4.6,4.4,5,4.4,4.8,4.6,5][i];casa(4.3+(.35 if i%2 else 0),y+w/2,-math.pi/2,w,[6.4,7.4,5.9,8.2,6.6,7.6,6,8][i],c,v,loja=l,flor=['#e8487c','#ffb52e','#ff6a4a'][i%3]);y+=w+.04
# vila em degraus fechando o fundo, no morro
def morro(x,y,rx,ry,h,m,n=64):
    V=[];F=[];r=random.random()*9
    for j in range(17):
        t=j/16
        for i in range(n):
            a=2*math.pi*i/n;q=(1-t)*(1+.09*math.sin(a*5+r)+.05*math.sin(a*11+r*2));V.append((x+rx*q*math.cos(a),y+ry*q*math.sin(a),-1+h*(1-(1-t)**2)*(1+.05*math.sin(a*7+j))))
    F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(16) for i in range(n)];obj('morro',V,F,m,0,True)
morro(16,96,58,34,27,mat('#7fae42',.22,.95,.12));morro(-72,190,70,40,22,mat('#86a763',.2,.95,.07));morro(60,170,90,40,48,mat('#6f9f5e',.2,.95,.06))
cs=['#f3dfbd','#e9a35c','#d9705a','#f0c05a','#fbf0dc','#e7b7a0','#cf8a5a']
for fila,(yy,zz,xs) in enumerate([(50,0,(-3,33)),(63,4.6,(-9,40)),(72,9.6,(-6,44)),(80,14.6,(0,40))]):
    x=xs[0]
    while x<xs[1]:
        w=random.uniform(4,6.2);h=random.uniform(4.5,8);M=Matrix.Translation((x+w/2,yy+random.uniform(-.8,.8),zz-1.2));cx(0,2.5,-6,w-.1,5,h+6,mat(random.choice(cs),.08,.9,.6),.03,M);telha(M,w-.1,5,h,1.4,random.choice(['#c9582f','#b94f33','#d56a3a']))
        for a in range(int(h//2.4)):
            for j in(-1,1):
                cx(j*w*.22,-.03,1.1+a*2.4,1.05,.1,1.35,BR,0,M);cx(j*w*.22,-.09,1.2+a*2.4,.75,.05,1.15,mat('#4c7894',0,.3),0,M)
        x+=w+random.choice([0,0,1.6])
def arvore(x,y,z,k,c):
    cil(x,y,z-.5,.16*k,2.2*k,mat('#7a4a35'),12,.1*k)
    for i in range(11):
        a=random.random()*6.28;q=random.uniform(.15,.95)*k;bola(x+q*math.cos(a),y+q*math.sin(a)*.8,z+(2.1+random.uniform(-.15,.95))*k,random.uniform(.5,.8)*k,mat(c,.16,.9,2.5),.9)
for i in range(34):
    x=random.uniform(-26,46);yy=random.uniform(66,84);arvore(x,yy,max(0,27*(1-min(1,((x-16)/58)**2+((yy-96)/34)**2)**1)*.8-1),random.uniform(1.2,2),random.choice(['#5f9a34','#4b8a3b','#7fae3a','#3f7a45']))
# farol
FX,FY=-23.5,58;cil(FX,FY,-1.2,3.6,2.6,mat('#a3948c',.2),20,2.9);z=1.2
for i in range(5):cil(FX,FY,z,1.25-.11*i,2.0,mat('#e2452f' if i%2 else '#fff4e2',.04),28,1.25-.11*(i+1));z+=2.0
cil(FX,FY,z,1.1,.25,mat('#3a3560'),28);cil(FX,FY,z+.25,.55,1.1,mat('#ffe08a',0,.4,3,.5),20);cil(FX,FY,z+1.3,.8,.8,mat('#e2452f',.04),28,.05)
# barcos
def barco(x,y,rot,k,c,c2,cab=True):
    M=Matrix.Translation((x,y,-.95))@Matrix.Rotation(rot,4,'Z')@Matrix.Scale(k,4);V=[];n=14
    for j,(z,q) in enumerate([(-.2,.45),(.25,.82),(.62,1),(.8,1.03),(.8,.86),(.35,.7)]):
        for i in range(n+1):
            t=i/n*2-1;w=.82*(1-abs(t)**2.6)**.6*q if t>0 else .82*(1-(abs(t)*.93)**5)*q;V.append((t*2.3*(.86+.14*q),w,z+(.42*max(0,t)**2 if j>0 else 0)))
        for i in range(n,-1,-1):
            a=V[len(V)-1-2*(n-i)] ;V.append((a[0],-a[1],a[2]))
    m=2*(n+1);F=[(j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i) for j in range(5) for i in range(m)]+[tuple(5*m+i for i in range(m))]
    o=obj('barco',V,F,[mat(c,.06),mat(c2,.06),mat('#c08a55')],0,False,M)
    for i,p in enumerate(o.data.polygons):p.material_index=(1 if i//m in(2,3) else 0 if i//m<2 else 2)
    if cab:
        cx(-.55,0,.4,1.15,.95,1.15,mat('#fff4e2',.05),.03,M);cx(-.55,0,1.55,1.4,1.2,.09,mat(c2,.06),.02,M);cx(.05,0,.95,.04,.7,.42,VD,0,M)
        for s in(-1,1):cx(-.55,s*.485,.95,.75,.03,.42,VD,0,M)
    cil(.55,0,.4,.035,2.3,mat('#8a5a3a'),10,M=M)
barco(-5.0,8.6,1.35,1.0,'#e2452f','#fff4e2');barco(-5.3,14.5,1.7,1.15,'#2f6fb8','#ffc233');barco(-9.5,20,.4,1.1,'#fff4e2','#2f8f86');barco(-7.2,28,1.4,1.2,'#f0a030','#b8372a');barco(-17,40,.15,1.5,'#2f8f86','#fff4e2');barco(-13,60,2.9,1.5,'#d9705a','#fff4e2')
# postes de amarracao, corda, lampioes, barris
for yy in(8.2,12.5,17,23,30):
    x=BORDA+.28;M=mat('#3f3d63',.08,.45);cil(x,yy,.05,.17,.06,M);cil(x,yy,.1,.11,.36,M,24,.1);bola(x,yy,.48,.16,M,.55)
PX,PY=em(322,H*FP/(652-470)*.0+6.4),6.4
def caixote(x,y,z,r,w=.62,h=.36,c='#c98d4e'):
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(r,4,'Z')
    for i in range(3):
        for s in(-1,1):cx(0,s*w*.36,i*h/3+.01,w,.03,h/3-.02,mat(c,.16,.85,6),.006,M);cx(s*w/2,0,i*h/3+.01,.03,w*.72,h/3-.02,mat(c,.16,.85,6),.006,M)
    cx(0,0,.02,w*.95,w*.68,h*.6,mat('#8a5a3a'),0,M);return M
def laranjas(M,h=.3,c='#ff9a2e'):
    for i in range(14):p=M@Vector((random.uniform(-.24,.24),random.uniform(-.16,.16),h+random.uniform(-.02,.05)));bola(*p,.062,mat(c,.06,.5),s=2)
laranjas(caixote(2.55,6.6,0,.15));caixote(3.1,7.0,0,-.1);laranjas(caixote(3.05,6.95,.37,.1),c='#ffd23a')
for yy in(12.5,21,30):
    x=2.7;I=mat('#23403f',.05,.45);cil(x,yy,0,.13,.35,I,16,.08);cil(x,yy,.3,.05,2.9,I,14,.045);cx(x,yy,3.2,.3,.3,.42,mat('#ffe9ae',0,.3,3,.25),.02);cil(x,yy,3.62,.27,.22,I,4,.03);cil(x,yy,3.15,.2,.06,I,4)
def vaso(x,y,k,c,fl):
    cil(x,y,0,.2*k,.42*k,mat(c,.08),24,.27*k)
    for i in range(26):
        a=random.random()*6.28;q=random.uniform(0,.3)*k;bola(x+q*math.cos(a),y+q*math.sin(a),(.5+random.uniform(0,.34))*k,random.uniform(.07,.14)*k,mat(random.choice(['#4f9a3a','#6bb344','#3f7a45',fl]),.1),s=2)
vaso(3.35,8.6,1.2,'#2f8f86','#ff6a4a');vaso(3.4,13,1.2,'#b5532f','#e8487c');vaso(3.5,17.5,1.2,'#b5532f','#ffb52e')
# bandeirinhas entre o poste e a casa
for a,bb in(((2.7,12.5,3.7),(-2.7,16,3.2)),((4.2,9.5,4.4),(2.7,12.5,3.7))):
    A,B=Vector(a),Vector(bb);n=int((B-A).length/.42)
    for i in range(n):
        t=(i+.5)/n;p=A.lerp(B,t);p.z-=.55*4*t*(1-t)*.6;u=(B-A).normalized()*.15;obj('band',[tuple(p-u),tuple(p+u),tuple(p+Vector((0,0,-.36)))],[(0,1,2)],mat(['#e2452f','#ffc233','#2f8f86','#fff4e2','#e8487c'][i%5],0))
cil(-2.7,16,0,.05,3.3,mat('#8a5a3a'),12)
# ---- carrinho de sorvete (colecao propria, para passar na frente da dona)
antes=set(S.objects);D=5.15;X0,X1=em(1090,D),em(1556,D);CXm=(X0+X1)/2;W=X1-X0;TB=mat('#17a398',.04,.5);CR=mat('#fff4e2',.04,.5);AM=mat('#ffc233',.04,.5);VM=mat('#e8553f',.04,.5)
cx(CXm,D+.32,.2,W-.1,.6,.55,CR,.04);cx(CXm,D+.32,.75,W+.04,.72,.075,VM,.025);cx(CXm,D+.32,.17,W-.06,.64,.07,VM,.02);cx(CXm,D+.012,.3,W*.62,.03,.36,AM,.03)
for i in range(7):cx(CXm-W*.255+i*W*.085,D-.008,.34,.05,.02,.28,CR,.006) if 0 else None
# placa: tres picoles pintados
for i,c in enumerate(['#ff7fa8','#17a398','#8b4a2f']):
    x=CXm+(i-1)*.22;cx(x,D-.012,.40,.105,.03,.2,mat(c,0,.5),.035);cx(x,D-.012,.335,.028,.02,.07,mat('#e9c48a',0),.004)
for x in(X0+.24,X1-.24):
    R=Matrix.Translation((x,D-.03,.2))@Matrix.Rotation(math.pi/2,4,'X');cil(0,0,-.03,.2,.06,mat('#2b2745',.04,.6),36,M=R);cil(0,0,-.05,.15,.11,AM,36,M=R);cil(0,0,-.05,.045,.14,CR,20,M=R)
for i,c in enumerate(['#ff8fb0','#fff0d0','#8fdfae']):cil(CXm+.2+i*.19,D+.36,.825,.078,.1,mat('#c9c6dc',0,.3),24);bola(CXm+.2+i*.19,D+.36,.925,.066,mat(c,.03))
carro=set(S.objects)-antes
# guarda-sol
a2=set(S.objects);UX,UY,UZ=em(1508,D+.75),D+.72,2.0;cil(UX,UY,0,.03,2.5,mat('#e9dcc6'),16);n=32;R=.80;V=[(UX,UY,UZ+.5)];F=[];I=[]
for j,(q,z) in enumerate([(.35,.42),(.7,.25),(1,0),(1,-.12)]):V+=[(UX+R*q*math.cos(2*math.pi*(i+.5)/n),UY+R*q*math.sin(2*math.pi*(i+.5)/n),UZ+z) for i in range(n)]
F=[(0,1+i,1+(i+1)%n) for i in range(n)]+[(1+j*n+i,1+(j+1)*n+i,1+(j+1)*n+(i+1)%n,1+j*n+(i+1)%n) for j in range(3) for i in range(n)]
o=obj('gs',V,F,[mat('#e2452f',.05),mat('#fff4e2',.05)]);[setattr(p,'material_index',(p.index%n)//4%2) for p in o.data.polygons];o.modifiers.new('s','SOLIDIFY').thickness=.02;bola(UX,UY,UZ+.53,.05,mat('#ffc233',0))
# ---- nuvens
nv=mat('#ffffff',0,1,3,.34)
for x,yy,z,k in((-150,420,92,1.3),(-20,450,128,1.0),(-235,430,52,1.0),(75,440,118,.9)):
    for i in range(13):t=random.uniform(-1,1);bola(x+t*34*k,yy+random.uniform(-6,6),z+(1-abs(t))*random.uniform(0,13)*k,random.uniform(8,14)*k*(1.15-.6*abs(t)),nv,.8)
# ---- luz
AZ,EL=math.radians(-38),math.radians(39)     # sol a direita, um pouco atras da camera
dirsol=Vector((math.cos(AZ)*math.cos(EL),math.sin(AZ)*math.cos(EL),math.sin(EL)))
sol=bpy.data.objects.new('sol',bpy.data.lights.new('sol','SUN'));S.collection.objects.link(sol);sol.data.energy=6.0;sol.data.angle=math.radians(1.1);sol.data.color=(1,.93,.80);sol.rotation_euler=dirsol.to_track_quat('Z','Y').to_euler()
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree.nodes;K=w.node_tree.links;N.clear();ot=N.new('ShaderNodeOutputWorld');mx=N.new('ShaderNodeMixShader');lp=N.new('ShaderNodeLightPath');b1=N.new('ShaderNodeBackground');b2=N.new('ShaderNodeBackground');b1.inputs[0].default_value=cor('#a9a4f0');b1.inputs[1].default_value=.42
tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');cr=N.new('ShaderNodeValToRGB');K.new(tc.outputs['Generated'],sp.inputs[0]);K.new(sp.outputs['Z'],cr.inputs[0]);e=cr.color_ramp.elements;e[0].color=cor('#d5ecf4');e[1].position=.30;e[1].color=cor('#3f8fe0');e.new(.1).color=cor('#93c9ee')
K.new(cr.outputs[0],b2.inputs[0]);K.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);K.new(b1.outputs[0],mx.inputs[1]);K.new(b2.outputs[0],mx.inputs[2]);K.new(mx.outputs[0],ot.inputs[0])
