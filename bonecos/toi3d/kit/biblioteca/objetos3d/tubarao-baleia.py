# Tubarao-baleia pintado, 6,6 m, virado para a esquerda; centro em z=0
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#3f62b0'):
    def corpo(M,esc,P,cs,n=28,k=22):
        V=[];Fc=[]
        for j in range(k+1):
            t=j/k;r=P(t)
            for i in range(n):a=6.283*i/n;V.append((esc*(t-.5),r*math.cos(a)*1.0,r*math.sin(a)*.82))
        Fc=[(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(k) for i in range(n)]+[tuple(range(n)),tuple(range(k*n+n-1,k*n-1,-1))];o=obj('corpo',V,Fc,cs,0,True,M)
        for p in o.data.polygons:p.material_index=1 if p.center.z<-.32*P(min(1,max(0,p.center.x/esc+.5))) else 0
        return o
    M=Matrix.Identity(4);E=6.6;pf=lambda t:.86*min(1,(t+.02)/.16)**.45*(1-max(0,t-.3)/.7)**.8+.05
    G1=mat(c,.09,.7,1);G2=mat('#e6ecfa',.04,.7);corpo(M,E,pf,[G1,G2])
    lat=lambda P,m,g=.07:setattr(obj('nad',P,[tuple(range(len(P)))],m,0,False,M).modifiers.new('s','SOLIDIFY'),'thickness',g)
    a=marca();lat([(E*.44,0,0),(E*.60,0,1.35),(E*.545,0,.1),(E*.575,0,-.75)],G1);junta('cauda',(E*.44,0,0),'Z',(-30,30),a);lat([(.4,0,.55),(1.35,0,1.2),(1.3,0,.42)],G1);a=marca();lat([(-1.7,-.7,-.25),(-.75,-.72,-.25),(-.1,-2.0,-1.05),(-.55,-2.05,-1.1)],G1,.1);junta('nadadeira',(-1.2,-.7,-.25),'X',(-25,25),a)
    for i in range(90):
        t=U(.06,.86);a=math.radians(U(178,232));r=pf(t);bola(0,0,0,1,mat('#9fbdec',0),s=2).matrix_world=M@T3((E*(t-.5),r*1.0*math.cos(a)*.985 if 0 else -abs(r*math.cos(a))*.975,abs(r*math.sin(a))*.80 if a>math.pi else r*math.sin(a)*.8))@Matrix.Diagonal((U(.05,.085),.035,.05,1))
    for i in range(5):cx(-1.72+i*.13,-.79+.0*i,-.18,.03,.05,.42,mat('#2a3f80'),.01,M)
    bola(0,0,0,1,mat('#ffffff',0),s=3).matrix_world=M@T3((-2.75,-.62,-.02))@Matrix.Scale(.12,4);bola(0,0,0,1,mat('#1d1248',0,.3),s=3).matrix_world=M@T3((-2.78,-.70,-.02))@Matrix.Scale(.085,4)
    cx(-3.12,-.0,-.34,.3,1.0,.05,mat('#2a2f70'),.02,M)
