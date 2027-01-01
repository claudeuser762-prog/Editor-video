# CENARIO CAPRICHADO: materiais com construcao (veio, borda gasta, canto escurecido) e pecas de parede. Usar no lugar de mat() em superficie grande.
# from cenario import *  (ja traz lib3d)
from lib3d import *
PT={}
def pint(h,grao=None,var=.05,rug=.72,gasto=0,cru='#d9b48a',oc=.6,esc=1.,relevo=.25,peca=.07):
    """Tinta ou madeira. grao='X'|'Y'|'Z' = veio nessa direcao. gasto 0..1 = quinas lascadas mostrando a cor cru (so Cycles).
    oc = quanto o canto escurece, puxando para o roxo. peca = diferenca de tom entre uma tabua e outra."""
    k=(h,grao,var,rug,gasto,cru,oc,esc,relevo,peca)
    if k in PT:return PT[k]
    m=bpy.data.materials.new('p'+h);m.use_nodes=True;N=m.node_tree.nodes;K=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Specular IOR Level'].default_value=.3
    def no(t,**e):
        n=N.new('ShaderNode'+t)
        for a,v in e.items():setattr(n,a,v)
        return n
    def conta(op,a,c=None,d=None):
        n=no('Math',operation=op)
        for i,v in enumerate((a,c,d)):
            if v is None:continue
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:K.new(v,n.inputs[i])
        return n.outputs[0]
    def ruido(e,det=2,dist=0,vet=None):
        n=no('TexNoise');n.inputs['Scale'].default_value=e;n.inputs['Detail'].default_value=det;n.inputs['Distortion'].default_value=dist;K.new(vet or pos,n.inputs['Vector']);return n.outputs['Fac']
    def faixa(s,a,c,d,e):
        n=no('MapRange');n.interpolation_type='SMOOTHSTEP';K.new(s,n.inputs[0])
        for i,v in enumerate((a,c,d,e)):n.inputs[i+1].default_value=v
        return n.outputs[0]
    def mistura(f,a,c,modo='MIX'):
        n=no('Mix',data_type='RGBA',blend_type=modo)
        for s,v in((n.inputs[0],f),(n.inputs[6],a),(n.inputs[7],c)):
            if isinstance(v,(int,float,tuple)):s.default_value=v
            else:K.new(v,s)
        return n.outputs[2]
    tc=no('TexCoord');inf=no('ObjectInfo');de=no('VectorMath',operation='ADD');esp=no('VectorMath',operation='SCALE');esp.inputs[0].default_value=(37,19,53);K.new(inf.outputs['Random'],esp.inputs['Scale']);K.new(tc.outputs['Object'],de.inputs[0]);K.new(esp.outputs[0],de.inputs[1]);pos=de.outputs[0]
    c=cor(h);esc_=tuple(x*y for x,y in zip(c[:3],(.60,.52,.72)))+(1,);cla=tuple(min(1,x*1.22+.012) for x in c[:3])+(1,)
    v=conta('ADD',conta('MULTIPLY',conta('SUBTRACT',inf.outputs['Random'],.5),2*peca*4),conta('MULTIPLY',conta('SUBTRACT',ruido(.9*esc),.5),var*22))      # -1..1: tom da peca + variacao larga e macia
    if grao:
        mp=no('Mapping');s=[26*esc]*3;s['XYZ'.index(grao)]=1.3*esc;mp.inputs['Scale'].default_value=s;K.new(pos,mp.inputs['Vector']);g=ruido(1,4,.6,mp.outputs[0]);v=conta('ADD',v,conta('MULTIPLY',conta('SUBTRACT',g,.5),1.5))
        bu=no('Bump');bu.inputs['Strength'].default_value=relevo;bu.inputs['Distance'].default_value=.004;K.new(g,bu.inputs['Height']);K.new(bu.outputs[0],b.inputs['Normal'])
    x=mistura(faixa(v,0,1,0,1),c,cla);x=mistura(faixa(v,0,-1,0,1),x,esc_)
    if gasto:
        bv=no('Bevel');bv.samples=6;bv.inputs['Radius'].default_value=.012;ge=no('NewGeometry');dt=no('VectorMath',operation='DOT_PRODUCT');K.new(bv.outputs[0],dt.inputs[0]);K.new(ge.outputs['Normal'],dt.inputs[1])
        q=conta('MULTIPLY',faixa(dt.outputs['Value'],.995,.90,0,1),faixa(ruido(9*esc,3),.62-.25*gasto,.70-.25*gasto,0,1));x=mistura(q,x,cor(cru))
    if oc:
        a=no('AmbientOcclusion');a.samples=8;a.inputs['Distance'].default_value=.32;x=mistura(faixa(a.outputs['AO'],1,.25,0,oc),x,tuple(q*w for q,w in zip(c[:3],(.34,.22,.46)))+(1,))
    K.new(x,b.inputs['Base Color']);rr=conta('ADD',rug-.06,conta('MULTIPLY',ruido(3*esc,2),.12));K.new(rr,b.inputs['Roughness']);PT[k]=m;return m
def metal(h='#8f93a8',rug=.32,m_=.75):
    m=bpy.data.materials.get('metal'+h) or bpy.data.materials.new('metal'+h);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=cor(h);b.inputs['Metallic'].default_value=m_;b.inputs['Roughness'].default_value=rug;return m
def fio(P,r,m,ciclo=False,liso=True,M=None,lados=4):      # cabo, corda, cano ou alca por pontos
    c=bpy.data.curves.new('fio','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=lados;s=c.splines.new('NURBS' if liso else 'POLY');s.points.add(len(P)-1)
    for p,q in zip(s.points,P):p.co=(*q,1)
    s.use_cyclic_u=ciclo;s.use_endpoint_u=not ciclo;s.order_u=min(4,len(P));s.resolution_u=6;c.materials.append(m);c.use_fill_caps=True;o=bpy.data.objects.new('fio',c);S.collection.objects.link(o)
    if M:o.matrix_world=M
    return o
def torno(x,y,z,perf,m,n=40,M=None):      # peca redonda por perfil [(raio,altura),...]
    V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z+h) for r,h in perf for i in range(n)];F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(perf)-1) for i in range(n)]
    o=obj('torno',V,F,m,0,True,M);a=o.modifiers.new('e','EDGE_SPLIT');a.split_angle=math.radians(38);return o
def prego(x,y,z,r=.008,m=None,eixo='-Y'):      # cabeca de prego ou parafuso
    M=T3((x,y,z))@(Rt(90,'X') if eixo=='-Y' else Rt(-90,'Y') if eixo=='-X' else Rt(0,'X'));return cil(0,0,0,r,r*.6,m or metal(),10,r*.75,M)
def tabuas(x0,x1,y,z0,z1,cores,larg=.20,lado='-Y',gasto=.5,semente=1,vigas=True,**op):
    """Parede de tabuas verticais com folga, desnivel, pregos e uma ou outra emenda. lado='-Y' olha para a camera; '-X' = parede da direita (x0,x1 viram y; y vira x)."""
    r=random.Random(semente);n=max(1,round((x1-x0)/larg));l=(x1-x0)/n
    for i in range(n):
        u=x0+(i+.5)*l;c=cores[r.randrange(len(cores))];f=r.uniform(0,.010);m=pint(c,'Z',gasto=gasto,**op);cortes=[z0,z1]
        if r.random()<.35:cortes.insert(1,z0+(z1-z0)*r.uniform(.3,.7))
        for a,b in zip(cortes,cortes[1:]):
            if lado=='-Y':cx(u,y+.02+f,a+.002,l-.008,.04,b-a-.004,m,.005)
            else:cx(y+.02+f,u,a+.002,.04,l-.008,b-a-.004,m,.005)
            for z in(a+.05,b-.05):
                for s in(-1,1):
                    if lado=='-Y':prego(u+s*l*.3,y+f,z,.0055,metal('#6a5a66',.6,.4))
                    else:prego(y+f,u+s*l*.3,z,.0055,metal('#6a5a66',.6,.4),'-X')
def assoalho(x0,x1,y0,y1,cores,larg=.19,semente=3,rug=.42,gasto=.35):
    r=random.Random(semente);n=round((x1-x0)/larg);l=(x1-x0)/n
    for i in range(n):
        y=y0-r.random()*1.4
        while y<y1:
            c=1.1+r.random()*1.5;a,b=max(y,y0),min(y+c,y1)
            if b-a>.05:cx(x0+(i+.5)*l,(a+b)/2,-.05+r.uniform(-.0015,.0015),l-.005,b-a-.005,.05,pint(cores[r.randrange(len(cores))],'Y',rug=rug,gasto=gasto,peca=.09),.004);[prego(x0+(i+.5)*l+s*l*.3,q,0,.005,metal('#6a5a66',.6,.4),'Z') for s in(-1,1) for q in(a+.04,b-.04)]
            y+=c
def invisivel(*o):      # so para barrar a luz
    for q in o:q.visible_camera=False;q.visible_glossy=False;q.visible_diffuse=False
def redondas():
    """Lente aberta estica as bolas perto da borda (viram ovos). Achata cada 'bola' (e os furos dela) na medida certa para sairem redondas. Chamar depois da camera."""
    bpy.context.view_layer.update();C=S.camera.matrix_world;c0=C.translation;f=(C.to_3x3()@Vector((0,0,-1))).normalized()
    B=[o for o in S.objects if o.type=='MESH' and o.name.split('.')[0]=='bola'];P=[(o,sum((o.matrix_world@Vector(v) for v in o.bound_box),Vector())/8,(o.matrix_world@Vector(o.bound_box[0])-o.matrix_world@Vector(o.bound_box[4])).length/2) for o in B]
    def aplica(o,M):W=o.matrix_world;o.data=o.data.copy();o.data.transform(W.inverted()@M@W)      # na malha: a matriz do objeto nao guarda esse achatamento
    L=[]
    for o,p,r in P:
        d=(p-c0).normalized();k=d.dot(f)
        if k<.2 or k>.995:continue
        u=(d/k-f);u=(u-d*u.dot(d)).normalized();E_=Matrix.Identity(3)
        for i in range(3):
            for j in range(3):E_[i][j]-=(1-k)*u[i]*u[j]
        M=T3(p)@E_.to_4x4()@T3(-p);L.append((p,r,M));aplica(o,M)
    for o in S.objects:
        if o.type!='MESH' or o in B or max(o.dimensions)>.06:continue
        q=sum((o.matrix_world@Vector(v) for v in o.bound_box),Vector())/8
        for p,r,M in L:
            if abs((q-p).length-r)<.012 and r>.08:aplica(o,M);break
