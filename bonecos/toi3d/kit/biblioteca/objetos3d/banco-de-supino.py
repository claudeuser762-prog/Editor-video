# Banco de supino com suporte da barra. Pe do banco para a frente (-y), cabeca para tras (+y); h = altura do assento; barra apoiada nos ganchos em z = gancho, y = ys-.09
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def almofada(x,y,z,w,d,h,c):
    o=cx(x,y,z,w,d,h,mat(c,.10,.42),.045);o.modifiers[0].segments=6
    for p in o.data.polygons:p.use_smooth=True
    n=o.modifiers.new('n','WEIGHTED_NORMAL');return o
def criar(h=.30,comp=1.42,larg=.34,xs=.53,ys=.42,alto=1.95,gancho=1.02,ferro='#4e6a5c',estofo='#c9283f',placa='500',placaz=1.27):
    F=mat(ferro,.10,.5);F2=mat('#3a4f48',.08,.6);AM=mat('#ffb02e',.05,.45)
    almofada(0,0,h-.085,larg,comp,.085,estofo);cx(0,0,h-.105,larg*.86,comp*.96,.022,mat('#3a2440',.05,.6),.004)
    for y in(-comp*.36,comp*.36):cx(0,y,.05,.07,.07,h-.15,F,.008);cx(0,y,0,.46,.08,.05,F,.010)
    cx(0,0,.09,.05,comp*.72,.05,F,.008);cx(0,ys+.0,.0,xs*2+.08,.08,.05,F,.010)
    for s in(-1,1):
        X=s*xs;cx(X,ys,.0,.075,.075,alto,F,.008);cx(X,ys,.0,.09,.72,.05,F,.010)
        cx(0,0,0,.05,.05,.46,F,.006,T3((X,ys+.30,.04))@Rt(38,'X'))
        for i in range(12):cil(0,0,0,.011,.004,F2,12,M=T3((X,ys-.037,.35+i*.115))@Rt(90,'X'))
        cx(X,ys-.075,gancho-.05,.085,.09,.03,AM,.006);cx(X,ys-.115,gancho-.05,.085,.016,.075,AM,.005);cx(X,ys-.045,gancho-.05,.095,.016,.16,AM,.005)
    if placa:
        L=2*xs+.13;z=placaz;cx(0,ys-.055,z,L,.03,.40,mat('#a8683a',.18,.75,5),.012);cx(0,ys-.072,z+.03,L-.06,.012,.34,mat('#fff1da',.05,.7),.008)
        texto(placa,(-.13,ys-.082,z+.20),.38,mat('#2c1a4a',0,.7));texto('KG',(.355,ys-.082,z+.150),.19,mat('#e2452f',0,.6))
        for s in(-1,1):
            for q in(.075,.325):cil(0,0,0,.014,.014,mat('#8a8fa6',0,.3),14,M=T3((s*xs,ys-.078,z+q))@Rt(90,'X'))
    CO=mat('#7a1430',.05,.5)      # costura do estofado e pes de borracha
    for s in(-1,1):cx(s*larg*.40,0,h-.001,.006,comp*.93,.003,CO,0);[cx(s*xs,ys+q,0,.105,.06,.022,mat('#2b2338',0,.8),.006) for q in(-.34,.34)]
