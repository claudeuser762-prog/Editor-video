"""Lado 3D da fabrica toi3d. Em fundos.py:
  from lugar import *
  def cozinha(): ...monta com cx(), por(), pint()...; return [objetos que passam na frente das pessoas]
  PLANOS={'a1':P('cozinha',pos=(x,y,z),alvo=(x,y,z),lente=35,foco=4,gente={'pai':(x,y,z)})}
  roda(globals())
Cada plano vira: b_ID.jpg (fundo), m_ID.png (frente recortada, se houver) e p_ID.json (onde cada pessoa pisa e o tamanho dela).
Chamada: blender -P fundos.py -- PASTA LARGURA ALTURA ESCALA% AMOSTRAS plano1,plano2"""
import sys,os,json
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kit','biblioteca');sys.path[:0]=[os.path.join(K,'base')]
import lib3d as L
from lib3d import *
from cenario import *
A_=sys.argv[sys.argv.index('--')+1:];OUT,LG,AL,ESC,AM=A_[0],*map(int,A_[1:5]);QUAIS=A_[5].split(',')
def P(lugar,pos,alvo,lente=35,foco=None,f=5.6,gente={},frente=True):return dict(lugar=lugar,pos=pos,alvo=alvo,lente=lente,foco=foco,f=f,gente=gente,frente=frente)
def boneco(x,y,z,h,giro):
    """volume que so a luz enxerga: da a sombra projetada da pessoa 2D"""
    m=mat('#888888',0);R=Matrix.Rotation(giro,3,'Z');s=[]
    for (px,py,pz),(a,b,c) in (((0,0,h*.84),(.25,.22,.24)),((0,0,h*.45),(.19,.14,h*.2)),((-.09,0,h*.15),(.07,.07,h*.17)),((.09,0,h*.15),(.07,.07,h*.17))):
        o=bola(0,0,0,1,m);o.scale=(a,b,c);o.location=Vector((x,y,z))+R@Vector((px,py,pz));o.visible_camera=False;o.visible_glossy=False;s.append(o)
    return s
def roda(g):
    PL=g['PLANOS'];os.makedirs(OUT,exist_ok=True);feito=None
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'))
    for id in sorted((q for q in QUAIS if q in PL),key=lambda q:PL[q]['lugar']):
        p=PL[id]
        if feito!=p['lugar']:
            if feito:sys.exit('um lugar por chamada')
            feito=p['lugar'];fr=set(g[feito]() or []);S.collection.objects.link(cam);S.camera=cam
        d=cam.data;d.sensor_fit='HORIZONTAL';d.sensor_width=36;d.lens=p['lente'];d.clip_start=.05;d.clip_end=1500;v=Vector(p['pos']);al=Vector(p['alvo']);cam.location=v;cam.rotation_euler=(v-al).to_track_quat('Z','Y').to_euler()
        d.dof.use_dof=True;d.dof.focus_distance=p['foco'] or (v-al).length;d.dof.aperture_fstop=p['f'];r=S.render;r.resolution_x,r.resolution_y,r.resolution_percentage=LG,AL,ESC
        bpy.context.view_layer.update();lado=cam.matrix_world.to_3x3()@Vector((1,0,0));giro=math.atan2(lado.y,lado.x);som=[];J={}
        for n,q in p['gente'].items():
            x,y,z=q[:3];h=q[3] if len(q)>3 else 1.3;som+=boneco(x,y,z,h,giro) if len(q)<5 or q[4] else [];a=world_to_camera_view(S,cam,Vector((x,y,z)));b=world_to_camera_view(S,cam,Vector((x,y,z))+lado)
            J[n]=[round(a.x*LG,2),round((1-a.y)*AL,2),round((b.x-a.x)*LG*h/520,5),round(a.z,3)]      # k: 520 unidades de desenho = h metros
        S.render.engine='CYCLES';placa(S);S.cycles.samples=AM;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.05;S.cycles.use_denoising=True;S.cycles.max_bounces=4;S.cycles.seed=1;S.view_settings.view_transform='Standard'
        r.film_transparent=False;r.image_settings.file_format='JPEG';r.image_settings.color_mode='RGB';r.image_settings.quality=94;r.filepath=f'{OUT}/b_{id}.jpg';bpy.ops.render.render(write_still=True)
        tem=bool(fr and p['frente'])
        if tem:
            esc=[o for o in S.objects if o.visible_camera and o.type in('MESH','FONT','CURVE') and o not in fr and not o.hide_render]
            for o in esc:o.visible_camera=False
            r.film_transparent=True;S.cycles.samples=max(8,AM//2);r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath=f'{OUT}/m_{id}.png';bpy.ops.render.render(write_still=True)
            for o in esc:o.visible_camera=True
            for o in som:o.visible_camera=False
        for o in som:bpy.data.objects.remove(o)
        json.dump({'frente':tem,'g':J},open(f'{OUT}/p_{id}.json','w'));open(f'{OUT}/{id}.ok','w').write(json.loads(os.environ.get('MARCAS','{}')).get(id,''));print('PLANO',id,flush=True)
