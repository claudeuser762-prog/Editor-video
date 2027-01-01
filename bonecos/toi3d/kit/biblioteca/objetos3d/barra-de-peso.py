# Barra com anilhas em 3D, deitada no eixo X, centro da barra na origem. n = anilhas de cada lado (10 = 500 kg); livre = meia distancia livre; r = raio da anilha maior
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def torno(P,m,n=72,M=None,suave=False):      # solido girado em volta do eixo X. P = [(x,raio)]
    V=[(x,r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n)) for x,r in P for i in range(n)];k=len(P)
    F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(k-1) for i in range(n)]
    o=obj('torno',V,F,m,0,True,M);e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=math.radians(38);return o
def anilha(x,r,l,m,an,M=None,q=1):
    b=l*.26;torno([(x-l/2,r*.30),(x-l/2,r*.72),(x-l/2+l*.14,r*.75),(x-l/2+l*.14,r*.86),(x-l/2,r*.89),(x-l/2,r-b),(x-l/2+b*.3,r-b*.3),(x-l/2+b,r),(x+l/2-b,r),(x+l/2-b*.3,r-b*.3),(x+l/2,r-b),(x+l/2,r*.89),(x+l/2-l*.14,r*.86),(x+l/2-l*.14,r*.75),(x+l/2,r*.72),(x+l/2,r*.30)],m,M=M)
    torno([(x-l*.30,.0),(x-l*.30,r*.74),(x+l*.30,r*.74),(x+l*.30,.0)],mat('#2c2740',.08,.6),M=M)
    for s in(-1,1):      # anel pintado, cubo e raios nas duas faces
        torno([(x+s*(l/2-l*.13),r*.755),(x+s*(l/2-l*.02),r*.77),(x+s*(l/2-l*.02),r*.85),(x+s*(l/2-l*.13),r*.865)],an,M=M)
        for a in range(5):
            A=T3((x,0,0))@Rt(72*a+18,'X');cx(s*(l/2+.002),0,r*.30,.012,r*.13,r*.40,mat('#5d5672',.1,.5),.004,(M or Matrix())@A)
def criar(n=10,livre=.66,r=.30,l=.040,cor1='#3a3450',cor2='#4a4262',anel='#ffb02e',ponta='#ff6a2b',verga=.012):
    aco=mat('#cfd3e0',.03,.22);LA=mat(anel,.04,.4);C=[mat(cor1,.10,.5),mat(cor2,.10,.5)];fim=livre+.05+n*(l+.003)
    V=[];m=24;pts=[(-1+2*j/40)*(fim+.13) for j in range(41)];z=lambda x:-verga*(abs(x)/fim)**2
    for x in pts:V+=[(x,.0165*math.cos(2*math.pi*i/m),z(x)+.0165*math.sin(2*math.pi*i/m)) for i in range(m)]
    obj('barra',V,[(j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i) for j in range(40) for i in range(m)]+[tuple(range(m)),tuple(40*m+i for i in range(m))],aco,0,True)
    for s in(-1,1):
        for u in(.16,.42):torno([(s*(u),.0172),(s*(u),.0178),(s*(u+.16),.0178),(s*(u+.16),.0172)],mat('#9aa0b4',.05,.6),24,T3((0,0,z(u))))      # parte aspera, onde a mao segura
        torno([(s*(livre),.017),(s*(livre),.052),(s*(livre+.035),.052),(s*(livre+.035),.030),(s*(fim+.02),.028)],aco,40,T3((0,0,z(livre))))
        for i in range(n):
            R=r*(1 if i<n-3 else (.87,.73,.60)[i-n+3]);x=s*(livre+.05+l/2+i*(l+.003));anilha(x,R,l,C[i%2],LA if i>=n-3 or i==0 else C[(i+1)%2],T3((0,0,z(x))))
        x=s*(fim+.03);torno([(x-.022,.028),(x-.022,.062),(x+.022,.062),(x+.022,.028)],mat(ponta,.05,.45),40,T3((0,0,z(x))));cx(x,0,z(x)+.055,.018,.016,.06,mat('#fff1da',0,.5),.004)
