# Casa de vila com porta, venezianas e floreiras; com loja=(toldo, parede, porta) vira comercio com toldo
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
VD=mat('#5f93b5',0,.18);BR=mat('#fbf3e4',.05)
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
    cx(0,d/2,0,w,d,h,mat(c,.09,.9,.9),.03,M);cx(0,-.02,0,w+.03,.1,.5,mat('#cbb7a6'),.02,M);cx(0,-.03,h-.22,w+.1,.22,.2,BR,.02,M);telhado(M,w,d,h+.02,1.5,tel,c)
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
def criar(w=5.2,h=6.4,c='#e9a35c',ven='#2f8f86',loja=None,flor='#e8487c',tel='#c9582f'):
    casa(0,0,0,w,h,c,ven,loja=loja,flor=flor,tel=tel)
