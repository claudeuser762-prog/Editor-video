# Quarto de hospital 6,8 x 5,6 m, aberto na frente. Pecas soltas: tijolo* (parede direita que quebra), laje (pedaco do teto que cai), racha* (rachaduras)
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(parede='#f1e4d2',faixa='#4fa79f',tijolos=True,laje=True,racha=True):
    PA=mat(parede,.06,.95,.8);FX=mat(faixa,.08,.9,.8);BR=mat('#fff6ea',.04,.8);TJ=mat('#c9653f',.16,.9,3)
    for i in range(14):
        for j in range(12):cx(-3.5+i*.5+.25,-.4+j*.5+.25,-.06,.5,.5,.06,mat('#ded3e6' if (i+j)%2 else '#cfc2dc',.05,.5),0)
    def par(x,y,z,w,d,h):
        a,b=z,z+h                                          # faixa verde ate 1,05 m e friso branco
        if a<1.05:cx(x,y,a,w,d,min(b,1.05)-a,FX,0)
        if b>1.05:cx(x,y,max(a,1.05),w,d,b-max(a,1.05),PA,0)
    par(-3.5,2.7,0,.2,6.2,3.0)
    for x0,x1 in((-3.4,-2.6),(-1.0,3.4)):par((x0+x1)/2,5.7,0,x1-x0,.2,3)
    par(-1.8,5.7,0,1.6,.2,1.15);par(-1.8,5.7,2.45,1.6,.2,.55)
    for q in(-2.6,-1.8,-1.0):cx(q,5.6,1.12,.07,.12,1.36,BR,.01)
    for z in(1.1,1.78,2.42):cx(-1.8,5.6,z,1.7,.14,.07,BR,.01)
    cx(-1.8,5.52,1.05,1.86,.3,.06,BR,.015);cx(1.2,5.58,1.03,4.4,.05,.06,BR,.01);cx(-3.38,2.7,1.03,.05,5.8,.06,BR,.01)
    # parede direita: fixa em volta, solta no meio
    for a,b,z0,z1 in((-.4,1.5,0,3),(4.7,5.6,0,3),(1.5,4.7,0,.25),(1.5,4.7,2.65,3)):par(3.5,(a+b)/2,z0,.2,b-a,z1-z0)
    if tijolos:
        r=random.Random(3);ny,nz=7,6;G={(i,j):(1.5+3.2*i/ny+(0 if i in(0,ny) else r.uniform(-.11,.11)),.25+2.4*j/nz+(0 if j in(0,nz) else r.uniform(-.09,.09))) for i in range(ny+1) for j in range(nz+1)}
        for i in range(ny):
            for j in range(nz):
                q=[G[i,j],G[i+1,j],G[i+1,j+1],G[i,j+1]];c=(sum(a for a,_ in q)/4,sum(b for _,b in q)/4);V=[(s*.1,a-c[0],b-c[1]) for s in(-1,1) for a,b in q];o=obj('tijolo',V,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],[PA if c[1]>1.05 else FX,TJ]);o.location=(3.5,*c)
                for p in o.data.polygons:p.material_index=0 if p.index<2 else 1
    # teto com um pedaco solto
    T=mat('#f7efe4',.05,.95,.8)
    for a,b,c,d in((-3.6,.2,-.4,5.8),(2.9,3.6,-.4,5.8),(.2,2.9,-.4,2.2),(.2,2.9,4.6,5.8)):cx((a+b)/2,(c+d)/2,3,b-a,d-c,.16,T,0)
    if laje:
        L=[(.2,2.2),(1.0,2.13),(1.7,2.27),(2.9,2.2),(2.83,3.1),(2.96,3.8),(2.9,4.6),(2.0,4.53),(1.1,4.66),(.2,4.6),(.27,3.7),(.13,2.9)];o=tri([(a-1.55,b-3.4) for a,b in L],-.08,.08,[T,TJ]);o.name='laje';o.location=(1.55,3.4,3.08)
        for p in o.data.polygons:p.material_index=0 if p.index<2 else 1
    if racha:
        K=mat('#5a3f78',0,.9)
        for pts in([(3.38,2.9),(2.7,3.2),(2.2,2.9),(1.5,3.3),(.7,3.0),(-.2,3.4),(-1.1,3.1)],[(2.2,2.9),(1.9,2.2),(1.3,1.7),(1.1,.9)],[(1.5,3.3),(1.2,4.1),(.5,4.6),(.3,5.4)]):
            for (a,b),(c,d) in zip(pts,pts[1:]):
                n=Vector((d-b,a-c,0)).normalized()*.022;o=obj('racha',[(a-n.x,b-n.y,2.985),(a+n.x,b+n.y,2.985),(c+n.x*.6,d+n.y*.6,2.985),(c-n.x*.6,d-n.y*.6,2.985)],[(0,1,2,3)],K)
