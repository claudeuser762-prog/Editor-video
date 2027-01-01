# Amostra (.png) e arquivo do Blender (.blend) de cada objeto 3D.
# blender -b --factory-startup -P biblioteca/base/amostra3d.py -- <parte> <partes> [nome ...]   (sem nomes = todos)
import os,sys,json;AQ0=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,AQ0)
from lib3d import *
a=sys.argv[sys.argv.index('--')+1:];i,n=int(a[0]),int(a[1]);nomes=a[2:] or sorted(json.load(open(os.path.join(AQ0,'objetos3d.json'),encoding='utf8')))
placa(S)
S.render.engine='CYCLES';S.cycles.samples=48;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=640;S.view_settings.view_transform='Standard';S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA'
ceu('#a9b0ff',.55,[(0,'#d5ecf4'),(1,'#7ab2e0')]);w=S.world
for nome in nomes[i::n]:
    for o in list(S.objects):bpy.data.objects.remove(o)
    random.seed(7)
    try:pc=por(nome)
    except Exception as e:print('ERRO',nome,repr(e));continue
    bpy.context.view_layer.update();ms=[o for o in pc if o.type in('MESH','FONT','CURVE')]
    if nome in('mar','estrada','piso-de-lajes'):lo,hi=Vector((-4,0,-.1)),Vector((4,9,.6))
    else:
        v=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box];lo=Vector([min(p[k] for p in v) for k in range(3)]);hi=Vector([max(p[k] for p in v) for k in range(3)])
        if nome=='casa-de-fundo':lo.z=0
    bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BIB,'objetos3d',nome+'.blend'),copy=True,compress=True)
    c=(lo+hi)/2;r=(hi-lo).length/2;d=Vector((-.62 if nome=='saida-de-malas' else .42,-1,.34)).normalized();cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));S.collection.objects.link(cam);S.camera=cam;cam.data.lens=60;cam.data.clip_end=1e5;cam.location=c+d*r*3.55;cam.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    bpy.data.objects.remove(cam) if False else None
    sol(-50,42,4.6);S.render.filepath=os.path.join(BIB,'objetos3d',nome+'.png');bpy.ops.render.render(write_still=True);print('OK',nome,len(ms),[round(x,2) for x in (hi-lo)])
