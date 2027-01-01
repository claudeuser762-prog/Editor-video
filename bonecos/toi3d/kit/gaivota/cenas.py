# CENAS DA GAIVOTA (Eevee): grava os fundos (b), a frente recortada (m) e onde cada personagem pisa (json).
# blender -b --factory-startup -P gaivota/cenas.py -- <planos 1,2,..|todos> [escala=100] [amostras=24] [pasta=fundo] [passo=1]
import sys,os,json;AG=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[AG,os.path.join(AG,'..','biblioteca','base')]
from cais import *
import eevee
from camera import Trilha,Zoom,pico,suave,freio,longa
sin,cos,pi=math.sin,math.cos,math.pi
a=sys.argv[sys.argv.index('--')+1:];ESC=int(a[1]) if len(a)>1 else 100;AM=int(a[2]) if len(a)>2 else 24;OUT=os.path.join(AG,'quadros',a[3] if len(a)>3 else 'fundo');PASSO=int(a[4]) if len(a)>4 else 1;os.makedirs(OUT,exist_ok=True)
FPS=24;cl=lambda x:max(0,min(1,x));sv=lambda x:(lambda x:x*x*(3-2*x))(cl(x));mix=lambda a,b,k:a+(b-a)*k;f_=lambda t,a,b,e=sv:e(cl((t-a)/(b-a)))
LG,AL=(2560,1440) if ESC>100 else (1920,1080);ESC=min(ESC,100);eevee.liga(S,AM,ESC,LG,AL);eevee.sol(sol);S.eevee.use_shadows=True
mar.scale=(1400,1600,1)      # a borda do mar aparecia na corrida
# o lado do mar so tinha agua: nuvens e uma ilha distante para a corrida
for x,yy,z,k in((-330,-60,62,1.),(-350,40,88,1.2),(-320,120,54,.9),(-360,190,100,1.1)):
    for i in range(13):t=random.uniform(-1,1);bola(x+random.uniform(-6,6),yy+t*34*k,z+(1-abs(t))*random.uniform(0,13)*k,random.uniform(8,14)*k*(1.15-.6*abs(t)),nv,.8)
morro(-230,70,40,90,26,mat('#86a763',.2,.95,.07));morro(-250,-60,40,70,17,mat('#7fae42',.2,.95,.07))
NUV=[o for o in S.objects if o.type=='MESH' and o.data.materials and o.data.materials[0]==nv]
def luz(az,el,cs,en,ceu,amb,fo):
    az,el=math.radians(az),math.radians(el);d=Vector((cos(az)*cos(el),sin(az)*cos(el),sin(el)));sol.rotation_euler=d.to_track_quat('Z','Y').to_euler();sol.data.color=cs;sol.data.energy=en
    for q,h in zip(sorted(cr.color_ramp.elements,key=lambda q:q.position),ceu):q.color=cor(h)
    b1.inputs[0].default_value=cor(amb);b1.inputs[1].default_value=fo
cr=[n for n in w.node_tree.nodes if n.type=='VALTORGB'][0]
DIA=((1,.93,.80),6.0,('#d5ecf4','#93c9ee','#3f8fe0'),'#b4a6e4',.46);TARDE=((1,.62,.36),5.4,('#ffd9a0','#ffb08a','#a678c0'),'#b592d8',.44)
# sombra dos personagens: volumes simples que so a luz enxerga
def proxy(tipo):
    m=mat('#888888',0)
    if tipo=='g':Q=[(bola(0,0,0,1,m),(-.02,0,.19),(.15,.09,.1)),(bola(0,0,0,1,m),(.08,0,.39),(.1,.1,.1)),(bola(0,0,0,1,m),(-.14,0,.22),(.14,.03,.03))]
    else:
        h=1.28 if tipo=='p' else 1.6;Q=[(bola(0,0,0,1,m),(0,0,h-.25),(.27,.24,.26)),(bola(0,0,0,1,m),(0,0,h*.44),(.2,.15,.25)),(bola(0,0,0,1,m),(-.09,0,h*.16),(.065,.065,h*.18)),(bola(0,0,0,1,m),(.09,0,h*.16),(.065,.065,h*.18)),(bola(0,0,0,1,m),(-.25,0,h*.47),(.06,.06,.17)),(bola(0,0,0,1,m),(.25,0,h*.47),(.06,.06,.17))]
    for o,p,s in Q:o.visible_camera=o.visible_glossy=False;o.scale=s
    return Q
PX={t:[proxy(t) for _ in range(n)] for t,n in(('p',1),('d',1),('g',6))}
# ---- planos: dura, cam(t)->(pos,alvo,lente), foco, gente nome:(tipo, f(t)->(x,y,z))
L_=lambda *P:(lambda t:P[min(len(P)-1,0)])
LX=(-2.72,8.2,.565)
def tr(*k):return tuple(Trilha(*x) if isinstance(x,tuple) else Trilha(x) for x in k)
def plano(D,pos,alvo,lente,gente,f=4.,luzes=None,foco='eu',frente=None):
    p,al=tr(*pos),tr(*alvo);z=Zoom(*lente);return dict(D=D,cam=lambda t:(Vector([q(t) for q in p]),Vector([q(t) for q in al]),z(t)),gente=gente,f=f,luz=luzes or (-38,39)+DIA,foco=foco,frente=frente)
def fixo(*p):return lambda t:p
SOL2=(-68,41)+DIA;SOLP=(196,17)+TARDE
corrida=lambda t:9.2+3.3*t
def pousa(p,t0,dur,de):return lambda t:tuple(mix(a+b,a,f_(t,t0,t0+dur,lambda x:1-(1-x)**2.2)) for a,b in zip(p,de))
def g4(t):
    q=pousa((-1.86,4.5,0),0,.42,(-.7,.5,.75))(t);h=f_(t,2.0,2.3);return(q[0]+.3*h,q[1],q[2]+.16*sin(pi*cl((t-2.0)/.3)))
def g7(t):
    s=f_(t,1.42,2.3,lambda x:x**1.7);return(-.84+1.5*s,20.62,1.265+1.0*s)
P={
1:plano(3.2,[(-.12,-.05),(-.25,.05,[(0,3.6,.55,longa)]),(1.2,)],[(-.05,-.04,[(.3,3,-.35,suave)]),(6,),(.98,)],(34,.01),{'eu':('p',lambda t:(.30-.372*t,4.6,0)),'dona':('d',fixo(1.0,5.95,0)),'g0':('g',fixo(*LX))},5.,frente=(carro,'dona')),
2:plano(2.7,[(-.62,-.02),(2.25,.03,[(1.15,.7,.22,pico)]),(1.12,)],[(-1.02,-.01,[(1.2,.8,-.14,suave)]),(4.6,),(1.0,)],(40,.012),{'eu':('p',fixo(-.88,4.6,0)),'g0':('g',fixo(*LX))},5.6),
3:plano(1.8,[(-2.32,-.03),(6.15,.05,[(0,2.4,.28,suave)]),(.92,)],[(-2.62,),(8.2,),(.80,)],(52,.02),{'g0':('g',fixo(*LX))},3.4,foco='g0'),
4:plano(3.2,[(-1.35,.03,[(1.8,1.2,.12,suave)]),(1.45,.04),(.98,)],[(-1.3,.02,[(2.3,.9,.25,suave)]),(4.6,),(.68,)],(35,.012),{'eu':('p',lambda t:(-.80+2.2*max(0,t-2.62)**1.35,4.6,0)),'g0':('g',g4)},5.),
5:plano(2.8,[(2.2,),(9.0,3.3,[(0,2.8,.55,suave)]),(1.0,-.02)],[(-1.,),(9.1,3.3,[(0,2.8,.5,suave)]),(.88,.02)],(31,.0,[(1.1,1.6,.92,suave)]),{'eu':('p',lambda t:(-1.,corrida(t),0)),'g0':('g',lambda t:(-1.45,corrida(t)-1.75+3.3*f_(t,.3,2.7),1.34+.06*sin(t*3)))},5.,SOL2),
6:plano(3.1,[(-.95,.02),(17.35,.04,[(1.9,1.1,.2,suave)]),(1.0,)],[(-1.05,.02,[(0,.8,.15,freio)]),(20.6,),(.74,.01,[(1.75,.9,.18,suave)])],(35,.01),{'eu':('p',lambda t:(-2.75+1.85*f_(t,0,.85,lambda x:1-(1-x)**1.7),20.6,0)),'g0':('g',pousa((-.90,20.62,1.265),2.0,.5,(-.9,.6,.8)))},5.,SOL2),
7:plano(2.5,[(-.8,.02),(18.25,.03,[(.85,.5,.2,pico)]),(1.2,)],[(-.80,.01,[(1.45,.9,.12,suave)]),(20.6,),(1.10,.0,[(1.12,.35,.10,suave)])],(32,.01),{'eu':('p',fixo(-.90,20.6,0)),'g0':('g',g7)},5.,SOL2),
8:plano(2.7,[(-1.25,.03),(18.4,.06),(1.12,)],[(-.86,-.01),(20.6,),(.90,-.02)],(44,.02),{'eu':('p',fixo(-.90,20.6,0))},5.,SOL2),
9:plano(4.1,[(-6.7,.06),(23.95,-.03),(.72,.01)],[(-3.,),(24.0,-.03),(.02,.0,[(1.3,2.2,.42,suave)])],(33,.0,[(1.4,2.2,1.38,suave)]),{'eu':('p',fixo(-3.02,24.25,.06)),'g0':('g',pousa((-2.98,23.55,.06),.75,.75,(.3,-1.7,1.1)))},4.,SOLP),
10:plano(5.0,[(-6.4,-.10,[(.9,3.4,-.6,longa)]),(23.9,-.01),(.76,.02)],[(-3.,),(23.9,.0,[(.9,3.2,-.22,longa)]),(.46,.0,[(.9,3.2,-.30,longa)])],(42,-.01,[(.9,3.2,.88,longa)]),{'eu':('p',fixo(-3.02,24.25,.06)),'g0':('g',fixo(-2.98,23.55,.06)),'g1':('g',pousa((-2.98,24.98,.06),1.25,.45,(.2,1.2,1.0))),'g2':('g',pousa((-2.72,23.0,.565),1.85,.45,(.2,-1.2,1.0))),'g3':('g',pousa((-2.98,25.5,.06),2.25,.45,(.2,1.1,1.0))),'g4':('g',pousa((-2.96,22.5,.06),2.6,.45,(.2,-1.1,1.0)))},4.,SOLP),
}
def main():
    MS=bpy.data.scenes.new('mascara');MS.render.engine='BLENDER_WORKBENCH';MS.render.film_transparent=True;MS.display.render_aa='8';MS.render.image_settings.file_format='PNG';MS.render.image_settings.color_mode='RGBA';MS.view_settings.view_transform='Standard';MS.render.resolution_x,MS.render.resolution_y,MS.render.resolution_percentage=LG,AL,ESC
    MS.collection.objects.link(cam);MS.camera=cam
    for o in carro:
        if o.type=='MESH':MS.collection.objects.link(o)
    d=cam.data;d.sensor_fit='HORIZONTAL';d.shift_y=0;d.clip_start=.05;q0=0
    for n,c in P.items():
        N=round(c['D']*FPS);ini=q0;q0+=N
        if a[0]!='todos' and str(n) not in a[0].split(','):continue
        luz(*c['luz']);d.dof.aperture_fstop=c['f'];dados={};us={'p':0,'d':0,'g':0};SO={}
        for tp in PX:
            for Q in PX[tp]:
                for o,_,_ in Q:o.hide_render=True
        for g,(tp,_) in c['gente'].items():
            SO[g]=PX[tp][us[tp]];us[tp]+=1
            for o,_,_ in SO[g]:o.hide_render=False
        for i in range(0,N,PASSO):
            t=i/FPS;p,al,l=c['cam'](t);b=.0035*(p-al).length;v=Vector((b*sin(t*1.9+n),b*.5*sin(t*1.3),b*.7*sin(t*2.6+1)));p=p+v*.5;al=al+v
            cam.location=p;cam.rotation_euler=(p-al).to_track_quat('Z','Y').to_euler();d.lens=l;bpy.context.view_layer.update()
            R=cam.matrix_world.to_3x3();lado=R@Vector((1,0,0));fr=R@Vector((0,0,-1));G={g:f(t) for g,(_,f) in c['gente'].items()};foco=(Vector(G[c['foco']])-p).dot(fr);d.dof.focus_distance=foco
            giro=math.atan2(lado.y,lado.x)
            for g,Q in SO.items():
                for o,q,_ in Q:o.location=Vector(G[g])+Matrix.Rotation(giro,3,'Z')@Vector(q)-(Vector((0,0,.52)) if n>8 and g=='eu' else Vector());o.rotation_euler=(0,0,giro)
            bpy.context.view_layer.update()
            e={'t':round(t,4),'foco':round(foco,3),'lente':round(l,2),'f':c['f'],'g':{}}
            for g,v in G.items():
                w1=world_to_camera_view(S,cam,Vector(v));w2=world_to_camera_view(S,cam,Vector(v)+lado);e['g'][g]=[round(w1.x*1920,2),round((1-w1.y)*1080,2),round((w2.x-w1.x)*1920*.0025,5),round(w1.z,3)]
            dados[ini+i]=e;S.render.filepath=f'{OUT}/b{ini+i:04d}.jpg';bpy.ops.render.render(write_still=True)
            if c['frente']:MS.render.filepath=f'{OUT}/m{ini+i:04d}.png';bpy.ops.render.render(write_still=True,scene='mascara')
        json.dump({'n':n,'q0':ini,'q1':q0,'D':c['D'],'q':dados},open(f'{OUT}/p{n:02d}.json','w'));print('PLANO',n,ini,q0,flush=True)
main()
