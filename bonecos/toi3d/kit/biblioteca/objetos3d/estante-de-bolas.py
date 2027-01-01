# Estante de bolas de boliche: colunas de nichos; frente em -y, encosta em y=.42; n = colunas, linhas = alturas; semente muda as cores
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
_s=importlib.util.spec_from_file_location('dv',os.path.join(BIB,'objetos3d','devolve-bolas.py'));_d=importlib.util.module_from_spec(_s);_s.loader.exec_module(_d)
def criar(n=6,linhas=5,c='#d8322f',semente=1,p=.42,vazios=.05):
    r=random.Random(semente);w=.36;h=.40;W=n*w;m=pint(c,None,var=.03,rug=.34,gasto=.35,cru='#f0a08a',peca=.03);e=pint('#7d1838',None,var=.03);C=['#ffc233','#2f8fd0','#3fae6a','#8a4fd0','#fff1da','#ff7a2e','#2fb0a8','#e84f8a','#2b2a66']
    cx(0,p-.02,0,W+.06,.04,linhas*h+.2,e,0);cx(0,p/2,0,W+.06,p,.12,m,.012);cx(0,p/2,.12+linhas*h,W+.06,p,.07,m,.015)
    for i in range(n+1):cx(-W/2+i*w,(p+.12)/2,.12,.026,p-.12,linhas*h,m,.008)
    ant=None
    for j in range(linhas):
        cx(0,p/2+.01,.12+j*h-.018,W,p-.02,.036,m,.008);cx(0,.012,.12+j*h+.018,W+.06,.024,.045,mat('#f3d9b0',.05,.5,3),.006)
        for i in range(n):
            if r.random()<vazios:continue
            ant=r.choice([k for k in C if k!=ant]);q=mat(ant,.05,.10,4);q.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.5
            x,z=-W/2+(i+.5)*w,.12+j*h+.018+.125;R=.125;bola(x,.155,z,R,q,1,'bola',5);g=r.uniform(-.7,.7)
            _d.furos(x,.155,z,R,g*1.3,r.uniform(.25,.7),(-.55,-1))
