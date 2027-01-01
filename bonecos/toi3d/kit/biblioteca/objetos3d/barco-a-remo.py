# Barco a remo de tabuas sobrepostas (casco trincado), com bancos, cavernas, quilha e borda de madeira. Proa em -y; quilha em z=0; 3 m
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(c='#d8402f',c2='#fbeed6',c3='#2b5c74',L=3.0,B=.66,A=.60,reparo=True):
    n=44;nf=7;meia=lambda t:B*max(0,math.sin(math.pi*(.5*(t**.62)+.0)))**.85*(1-.26*max(0,(t-.6)/.4)**2) if t>0 else 0      # t: 0 = proa, 1 = popa
    qui=lambda t:.26*max(0,1-t/.28)**2;bor=lambda t:A+.24*max(0,1-t/.75)**2+.05*max(0,(t-.7)/.3)**2
    def P(t,s,e=0):
        a=s*math.pi/2;b=meia(t);z0,z1=qui(t),bor(t);x=(b+e)*math.sin(a)**.80;z=z0+(z1-z0)*(1-math.cos(a)**1.05)-e*math.cos(a);return x,-L/2+L*t+.10*(1-s)*max(0,1-t/.2),z
    VM=pint(c,'Y',gasto=.7,var=.05,cru='#e9b79a',peca=.05,oc=.7);CR=pint(c2,'Y',gasto=.6,var=.04,peca=.03);AZ=pint(c3,'Y',gasto=.6);MD=pint('#b9824c','Y',gasto=.2,peca=.08);FU=pint('#d8b083','Y',peca=.03)
    for l in(-1,1):
        for j in range(nf):
            s0,s1=j/nf,(j+1.12)/nf;s1=min(s1,1);V=[];F=[]
            for i in range(n+1):
                t=.004+.996*i/n;a=P(t,s0,.020);b=P(t,s1,.004);d=P(t,s0,.0);V+=[(l*a[0],a[1],a[2]),(l*(a[0]+b[0])/2*1.012,(a[1]+b[1])/2,(a[2]+b[2])/2-.002),(l*b[0],b[1],b[2]),(l*a[0],a[1],a[2]),(l*d[0],d[1],d[2]+.004)]
            for i in range(n):
                k=i*5;q=k+5;F+=[(k,q,q+1,k+1),(k+1,q+1,q+2,k+2),(k+3,k+4,q+4,q+3)]
            if l<0:F=[f[::-1] for f in F]
            o=obj('tabua',V,F,CR if j==nf-1 else AZ if j<2 else VM,0,True)
            for i in range(3,n,4):
                a=P(.004+.996*i/n,s0+.03,.021);bola(l*a[0],a[1],a[2]+.012,.0065,metal('#b08a5a',.45,.5),1,s=1)
        # interior e borda
        V=[];F=[]
        for i in range(n+1):
            for s in range(9):q=P(.01+.99*i/n,s/8,-.012);V.append((l*max(0,q[0]),q[1],q[2]+.012))
        for i in range(n):
            for s in range(8):k=i*9+s;F.append((k,k+1,k+10,k+9))
        obj('dentro',V,F,pint('#c99a66','Y',peca=.03),0,True)
        fio([(l*P(.004+.996*i/22,1,.014)[0],P(.004+.996*i/22,1)[1],bor(.004+.996*i/22)+.004) for i in range(23)],.024,MD)
        for t in(.24,.36,.48,.60,.72,.84,.94):fio([(l*q[0],q[1],q[2]+.014) for q in(P(t,s/7,-.022) for s in range(8))],.012,MD)
        for t in(.42,.70):      # forquilha do remo
            q=P(t,1,.014);cil(l*q[0],q[1],q[2],.016,.05,metal('#5a6078'),14);fio([(l*q[0]-.045,q[1],q[2]+.13),(l*q[0]-.04,q[1],q[2]+.065),(l*q[0],q[1],q[2]+.045),(l*q[0]+.04,q[1],q[2]+.065),(l*q[0]+.045,q[1],q[2]+.13)],.008,metal('#5a6078'))
    fio([(0,P(t,0)[1]-.012,qui(t)-.012) for t in[i/20 for i in range(21)]],.026,MD)
    fio([(0,-L/2+.10,qui(0)),(0,-L/2+.03,bor(0)*.6+.08),(0,-L/2-.02,bor(0)+.07)],.034,MD)
    pop=[P(1,s/10) for s in range(11)];V=[(q[0],q[1]+.01,q[2]) for q in pop]+[(-q[0],q[1]+.01,q[2]) for q in pop[::-1]];n_=len(V);obj('popa',V+[(x,y+.04,z) for x,y,z in V],[tuple(range(n_)),tuple(range(2*n_-1,n_-1,-1))]+[(i,(i+1)%n_,n_+(i+1)%n_,n_+i) for i in range(n_)],MD,.006)
    for t in(.40,.66,.90):q=P(t,.80);cx(0,q[1],bor(t)-.17,2*meia(t)*.97,.22,.035,pint('#c58d55','X',gasto=.3),.008)
    if reparo:      # remendo de madeira crua, ainda sem tinta
        for l in(-1,1):
            V=[];F=[]
            for i in range(9):
                t=.44+.12*i/8;a=P(t,3.03/nf,.024);b=P(t,4.0/nf,.010);V+=[(l*a[0],a[1],a[2]),(l*b[0],b[1],b[2])]
            for i in range(8):k=2*i;F.append((k,k+2,k+3,k+1) if l>0 else (k,k+1,k+3,k+2))
            obj('remendo',V,F,FU,0,True)
