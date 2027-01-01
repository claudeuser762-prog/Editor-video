# BASE DO CENARIO 3D: formas, tinta pintada, camera, luz, ceu, sombra dos personagens e render.
# Roda dentro do Blender. Frente dos objetos = -y; metros; z = altura; base em z=0.
import bpy,math,random,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from maquina import fonte_b,placa
from mathutils import Vector,Matrix,Euler
from bpy_extras.object_utils import world_to_camera_view
AQ=os.path.dirname(os.path.abspath(__file__));random.seed(7)
RAP='rapido' in sys.argv
BIB=os.path.dirname(AQ)      # pasta biblioteca
SAIDA=[os.getcwd()]          # onde ficam os PNG dos personagens e os renders
LIMPO=[1.]                  # forca das manchas pintadas: 1 = natureza, .35 = lugar moderno e limpo
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
lin=lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def cor(h):h=h.lstrip('#');return tuple(lin(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
MT={}
def mat(h,var=.12,rug=.8,esc=2.,emi=0):
    # pintado: manchas grandes com desvio de cor (roxo no escuro, quente no claro) + pincelada fina
    var=round(var*LIMPO[0],4);k=(h,var,rug,esc,emi)
    if k in MT:return MT[k]
    m=bpy.data.materials.new(h);m.use_nodes=True;N=m.node_tree.nodes;K=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=rug;b.inputs['Specular IOR Level'].default_value=.2
    c=cor(h)
    if var:
        g=N.new('ShaderNodeNewGeometry');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=esc;n.inputs['Detail'].default_value=3;n.inputs['Distortion'].default_value=1.1;K.new(g.outputs['Position'],n.inputs['Vector'])
        r=N.new('ShaderNodeValToRGB');e=r.color_ramp;e.interpolation='EASE';q=1-2.6*var
        e.elements[0].position=.36;e.elements[0].color=(c[0]*q,c[1]*q*.96,min(1,c[2]*q+.012),1);e.elements[1].position=.66;e.elements[1].color=tuple(min(1,x*(1+1.5*var)) for x in c[:3])+(1,)
        for p,z in((.45,c),(.55,c)):x=e.elements.new(p);x.color=z
        K.new(n.outputs['Fac'],r.inputs[0]);w=N.new('ShaderNodeTexNoise');w.inputs['Scale'].default_value=esc*7;w.inputs['Detail'].default_value=2;K.new(g.outputs['Position'],w.inputs['Vector']);u=N.new('ShaderNodeMapRange');u.inputs[1].default_value=.35;u.inputs[2].default_value=.65;u.inputs[3].default_value=1-var*.7;u.inputs[4].default_value=1+var*.5;K.new(w.outputs['Fac'],u.inputs[0])
        v=N.new('ShaderNodeVectorMath');v.operation='SCALE';K.new(r.outputs[0],v.inputs[0]);K.new(u.outputs[0],v.inputs['Scale']);K.new(v.outputs[0],b.inputs['Base Color'])
    else:b.inputs['Base Color'].default_value=c
    if emi:b.inputs['Emission Color'].default_value=c;b.inputs['Emission Strength'].default_value=emi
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
def telhado(M,w,d,z,h,c='#c9582f',parede='#e9a35c'):
    # duas aguas e as empenas dos lados: a casa pode ser vista de qualquer angulo
    telha(M,w,d,z,h,c);telha(M@Matrix.Translation((0,d,0))@Matrix.Rotation(math.pi,4,'Z'),w,d,z,h,c)
    a,b=-w/2+.03,w/2-.03;return obj('empena',[(a,.03,z),(a,d-.03,z),(a,d/2,z+h),(b,.03,z),(b,d-.03,z),(b,d/2,z+h)],[(0,1,2),(3,5,4)],mat(parede,.09,.9,.9),0,False,M)
def morro(x,y,rx,ry,h,m,n=64):
    V=[];F=[];r=random.random()*9
    for j in range(17):
        t=j/16
        for i in range(n):
            a=2*math.pi*i/n;q=(1-t)*(1+.09*math.sin(a*5+r)+.05*math.sin(a*11+r*2));V.append((x+rx*q*math.cos(a),y+ry*q*math.sin(a),-1+h*(1-(1-t)**2)*(1+.05*math.sin(a*7+j))))
    F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(16) for i in range(n)];obj('morro',V,F,m,0,True)
def caixote(x,y,z,r,w=.62,h=.36,c='#c98d4e'):
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(r,4,'Z')
    for i in range(3):
        for s in(-1,1):cx(0,s*w*.36,i*h/3+.01,w,.03,h/3-.02,mat(c,.16,.85,6),.006,M);cx(s*w/2,0,i*h/3+.01,.03,w*.72,h/3-.02,mat(c,.16,.85,6),.006,M)
    cx(0,0,.02,w*.95,w*.68,h*.6,mat('#8a5a3a'),0,M);return M

def camera(H,hz,FP,foco,f=5.6):
    global CH,CF_,HZ;CH,CF_,HZ=H,FP,hz
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));S.collection.objects.link(cam);S.camera=cam;cam.location=(0,0,H);cam.rotation_euler=(math.pi/2,0,0);d=cam.data;d.sensor_width=36;d.lens=FP/1920*36;d.shift_y=(hz-540)/1920;d.clip_end=1500;d.dof.use_dof=True;d.dof.focus_distance=foco;d.dof.aperture_fstop=f
def chao(px,py):d=CH*CF_/(py-HZ);return((px-960)*d/CF_,d)
def em(px,d):return(px-960)*d/CF_
def sol(az,el,en,c=(1,.93,.82),ang=1.1):
    global dirsol;A,E=math.radians(az),math.radians(el);dirsol=Vector((math.cos(A)*math.cos(E),math.sin(A)*math.cos(E),math.sin(E)));o=bpy.data.objects.new('sol',bpy.data.lights.new('sol','SUN'));S.collection.objects.link(o);o.data.energy=en;o.data.angle=math.radians(ang);o.data.color=c;o.rotation_euler=dirsol.to_track_quat('Z','Y').to_euler()
def luz(tipo,p,en,c,tam=.3,alvo=None,tam2=None):
    l=bpy.data.lights.new('l',tipo);o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=p;l.energy=en;l.color=cor(c)[:3]
    if tipo=='AREA':
        l.size=tam
        if tam2:l.shape='RECTANGLE';l.size_y=tam2
        o.visible_camera=False
        if alvo:o.rotation_euler=(Vector(p)-Vector(alvo)).to_track_quat('Z','Y').to_euler()
    else:l.shadow_soft_size=tam
    return o
def ceu(amb,fa,pts):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree.nodes;K=w.node_tree.links;N.clear();ot=N.new('ShaderNodeOutputWorld');mx=N.new('ShaderNodeMixShader');lp=N.new('ShaderNodeLightPath');b1=N.new('ShaderNodeBackground');b2=N.new('ShaderNodeBackground');b1.inputs[0].default_value=cor(amb);b1.inputs[1].default_value=fa;tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');cr=N.new('ShaderNodeValToRGB');K.new(tc.outputs['Generated'],sp.inputs[0]);K.new(sp.outputs['Z'],cr.inputs[0]);e=cr.color_ramp.elements;e[0].position,e[0].color=pts[0][0],cor(pts[0][1]);e[1].position,e[1].color=pts[-1][0],cor(pts[-1][1])
    for p,c in pts[1:-1]:e.new(p).color=cor(c)
    K.new(cr.outputs[0],b2.inputs[0]);K.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);K.new(b1.outputs[0],mx.inputs[1]);K.new(b2.outputs[0],mx.inputs[2]);K.new(mx.outputs[0],ot.inputs[0])
def tri(P,z0,z1,m,bis=0,M=None):    # poligono extrudado
    n=len(P);return obj('ext',[(x,y,z0) for x,y in P]+[(x,y,z1) for x,y in P],[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m,bis,False,M)
def nuvem(x,y,z,k,c='#ffffff',e=.3):
    nv=mat(c,0,1,3,e)
    for i in range(13):t=random.uniform(-1,1);bola(x+t*34*k,y+random.uniform(-6,6),z+(1-abs(t))*random.uniform(0,13)*k,random.uniform(8,14)*k*(1.15-.6*abs(t)),nv,.8)
def texto(t,p,tam,m,rot=(math.pi/2,0,0)):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=tam;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.004;c.font=fonte_b('ariblk.ttf');o=bpy.data.objects.new('t',c);S.collection.objects.link(o);o.location=p;o.rotation_euler=rot;c.materials.append(m);return o
def render(nome,masc=None,am=128):
    S.render.engine='CYCLES';placa(S);S.cycles.samples=24 if RAP else am;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.render.resolution_x=1920;S.render.resolution_y=1080;S.render.resolution_percentage=100;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG';S.render.filepath=os.path.join(SAIDA[0],f'f_{nome}.png');bpy.ops.render.render(write_still=True)
    if masc:
        for o in S.objects:
            if o not in masc and o.type in('MESH','FONT'):o.hide_render=True
        S.render.film_transparent=True;S.cycles.samples=16;S.render.image_settings.color_mode='RGBA';S.render.filepath=os.path.join(SAIDA[0],f'm_{nome}.png');bpy.ops.render.render(write_still=True)
def sombra(png,px,py,x0,x1,topo,fonte=None,onde=None):   # onde=(x,y) em metros: quando os pes nao aparecem ou estao no ar
    X,Yy=onde or chao(px,py);d=Yy;im=bpy.data.images.load(os.path.join(SAIDA[0],png));m=bpy.data.materials.new('s'+png);m.use_nodes=True;N=m.node_tree.nodes;K=m.node_tree.links;t=N.new('ShaderNodeTexImage');t.image=im;tr=N.new('ShaderNodeBsdfTransparent');mi=N.new('ShaderNodeMixShader');df=N.new('ShaderNodeBsdfDiffuse')
    K.new(t.outputs['Alpha'],mi.inputs[0]);K.new(tr.outputs[0],mi.inputs[1]);K.new(df.outputs[0],mi.inputs[2]);K.new(mi.outputs[0],N['Material Output'].inputs[0])
    k=d/CF_;dd=dirsol if fonte is None else Vector(fonte)-Vector((X,d,0));ax=Vector((-dd.y,dd.x,0)).normalized();ax=-ax if ax.x<0 else ax;V=[];U=[]
    for qx,qy in((x0,py),(x1,py),(x1,topo),(x0,topo)):V.append(tuple(Vector((X,d,0))+ax*((qx-px)*k)+Vector((0,0,(py-qy)*k))));U.append((qx/1920,1-qy/1080))
    o=obj('sombra',V,[(0,1,2,3)],m);uv=o.data.uv_layers.new()
    for i,u in enumerate(U):uv.data[i].uv=u
    for q in('visible_camera','visible_diffuse','visible_glossy','visible_transmission'):setattr(o,q,False)

U=random.uniform;T3=Matrix.Translation;Rt=lambda g,e:Matrix.Rotation(math.radians(g),4,e)   # giro em graus
def deitado(x,y,z,g=0):return T3((x,y,z))@Rt(g,'Z')@Rt(90,'X')       # disco de frente para a camera

# JUNTAS 3D. Dentro de criar(): a=marca(); ...pecas...; junta('porta',(x,y,z),'Z',(0,120),a). Fora: pc=por('van'); gira(pc,'roda',90)
def marca():return set(S.objects)
def junta(nome,pivo,eixo,lim,desde,move=False):
    bpy.context.view_layer.update();e=bpy.data.objects.new('junta_'+nome,None);S.collection.objects.link(e);e.location=pivo;e.empty_display_size=.1;e['junta']=nome;e['eixo']='XYZ'.index(eixo);e['lim']=lim;e['move']=move;bpy.context.view_layer.update()
    for o in S.objects:
        if o not in desde and o is not e and o.parent is None:o.parent=e;o.matrix_parent_inverse=e.matrix_world.inverted()
    return e
def juntas(pecas):return {o['junta']:tuple(o['lim']) for o in pecas if 'junta' in o}
def gira(pecas,nome,v,quadro=None):      # graus (ou metros, se a junta desliza); quadro = grava a posicao naquele quadro
    J=[o for o in pecas if o.get('junta')==nome]
    if not J:raise KeyError(f'sem a junta {nome}; ha: {list(juntas(pecas))}')
    for o in J:
        a,b=o['lim'];q=max(a,min(b,v)) if a!=b else v;i=o['eixo'];o.rotation_mode='XYZ'
        if o['move']:o.delta_location[i]=q;c='delta_location'
        else:o.delta_rotation_euler[i]=math.radians(q);c='delta_rotation_euler'
        if quadro is not None:o.keyframe_insert(c,index=i,frame=quadro)
def anima(pecas,nome,f,n,fps=24):       # f(segundos) -> graus, em n quadros. anima(pc,'pendulo',lambda t:14*math.sin(t*3),48)
    for q in range(n):gira(pecas,nome,f(q/fps),q+1)
vento=lambda forca=3,vel=1.6,fase=0:(lambda t:forca*(math.sin(t*vel+fase)+.35*math.sin(t*vel*2.7+fase)))
def leva(desde,x,y,z):                  # muda de lugar tudo o que foi criado desde a marca
    bpy.context.view_layer.update()
    for o in S.objects:
        if o not in desde and o.parent is None:o.matrix_world=Matrix.Translation((x,y,z))@o.matrix_world
# objetos que balancam ou giram inteiros: nome -> (junta, pivo, eixo, limites)
INTEIRAS={'luminaria':('fio',(0,0,0),'Y',(-40,40)),'lanterna-de-papel':('fio',(0,0,.5),'Y',(-35,35)),'placa-suspensa':('cabo',(0,0,2.48),'X',(-20,20)),'engrenagem':('eixo',(0,0,0),'Z',(0,0)),'alga':('base',(0,0,0),'Y',(-25,25)),'capim':('base',(0,0,0),'Y',(-25,25)),'pinheiro':('base',(0,0,0),'Y',(-8,8)),'pinheiro-com-neve':('base',(0,0,0),'Y',(-8,8)),'guarda-sol':('base',(0,0,0),'Y',(-12,12)),'barco':('casco',(0,0,.2),'X',(-15,15)),'cone':('base',(.17,0,0),'Y',(0,82)),'lampiao-de-rua':('base',(0,0,0),'Y',(-4,4)),'coral':('base',(0,0,0),'Y',(-6,6)),'letreiro-de-neon':('suporte',(0,0,1),'Y',(-20,20))}

import importlib.util
_OB={}
NATUREZA={'pinheiro-com-neve','pico-nevado','ninho','caminho-de-pedras','coral','alga','rampa-de-skate','relogio-de-pe','chao-de-neve','areia-do-fundo','sala-da-relojoaria','estante-de-relogios','parede-com-janela','galinheiro','cerca-com-neve','muro-pintado','arvore','cacto','capim','caixote','casa','casa-de-fundo','estrada','fogueira','mesa-de-rocha','morro','pedra-e-moita','pinheiro','piso-de-lajes','planta-de-folhas','tora','barraca','farol'}
def por(nome,x=0,y=0,z=0,giro=0,k=1,mancha=None,**op):
    """Coloca um objeto da biblioteca: por('barraca', 1, 9, giro=10). Devolve a lista de pecas. giro em graus.
    mancha = forca da textura pintada: 1 na natureza e no que e velho, .4 no que e novo e limpo (padrao pelo objeto)."""
    if nome not in _OB:
        s=importlib.util.spec_from_file_location('ob_'+nome.replace('-','_'),os.path.join(BIB,'objetos3d',nome+'.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m);_OB[nome]=m
    antes=marca();velho=LIMPO[0];LIMPO[0]=mancha if mancha is not None else (.9 if nome in NATUREZA else .4);_OB[nome].criar(**op);LIMPO[0]=velho
    if nome in INTEIRAS:junta(*INTEIRAS[nome],antes)
    novos=[o for o in S.objects if o not in antes]
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(math.radians(giro),4,'Z')@Matrix.Scale(k,4)
    bpy.context.view_layer.update()
    for o in novos:
        if o.parent is None:o.matrix_world=M@o.matrix_world
    bpy.context.view_layer.update()
    return novos
