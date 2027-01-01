# SOM POR CODIGO: recorta gravacoes reais (CC0), monta impactos em camadas, simula salas e toca instrumentos nota a nota.
# Gravacoes em gravacoes/ (origem e licenca em LICENCAS.md); recortes em recortes.json.
import numpy as np,subprocess,os,re,json
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
R=48000;AQ=os.path.dirname(os.path.abspath(__file__));GR=os.path.join(AQ,'gravacoes')
# recortes ja escolhidos: nome -> (arquivo, corte grave, borda, [[inicio, contato, fim]])
REC=json.load(open(os.path.join(AQ,'recortes.json')))
_a={}
def original(arq):
    if arq not in _a:
        d=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(GR,arq+'.ogg'),'-f','f32le','-ac','1','-ar',str(R),'-'],capture_output=True).stdout;_a[arq]=np.frombuffer(d,np.float32).astype(float)
    return _a[arq]
def fil(x,tipo,f,o=2):return sosfilt(butter(o,np.array(f)/(R/2) if not np.isscalar(f) else f/(R/2),tipo,output='sos'),x)
def vel(x,v):   # mais lento = objeto maior e mais grave
    if v==1:return x
    n=int(len(x)/v);return np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
_c={}
def rec(nome,v=1.,i=None,dur=None,grave=None,agudo=None):  # devolve (som, instante do contato), com pico 1
    arq,g,b,C=REC[nome];k=_c.get(nome,0);_c[nome]=k+1;a,t,e=C[(k if i is None else i)%len(C)];o=original(arq)
    if dur:e=min(a+dur*v,len(o)/R)
    x=o[int(a*R):int(e*R)].copy();x=fil(x,'highpass',grave or g);x=vel(x,v)
    if agudo:x=fil(x,'lowpass',agudo)
    n=max(8,min(int(b/v*R),len(x)//3));x[:n]*=np.linspace(0,1,n);n=max(n,int(.03*R));n=min(n,len(x)//2);x[-n:]*=np.linspace(1,0,n)**1.5
    return x/(np.abs(x).max()+1e-9),(t-a)/v
class Mesa:
    def __init__(s,dur):s.n=int((dur+3)*R);s.x=np.zeros((2,s.n));s.env=np.zeros((2,s.n))
    def poe(s,x,t,db=0,pan=0,sala=.15):     # t = instante do contato na linha do tempo
        c=0
        if isinstance(x,tuple):x,c=x
        i=int((t-c)*R);x=x[max(0,-i):];i=max(0,i);x=x[:max(0,s.n-i)];g=10**(db/20);p=(pan+1)*np.pi/4
        for q,w in((0,np.cos(p)*1.414),(1,np.sin(p)*1.414)):s.x[q,i:i+len(x)]+=x*g*w;s.env[q,i:i+len(x)]+=x*g*w*sala
def sala(x,t60=.6,brilho=4500,pre=.012,sem=1):           # reflexoes + cauda da sala, por convolucao
    r=np.random.default_rng(sem);n=int(t60*1.2*R);o=[]
    for q in range(2):
        h=r.standard_normal(n)*np.exp(-6.9*np.arange(n)/(t60*R));h=fil(h,'lowpass',brilho);h=fil(h,'highpass',180)
        for _ in range(7):h[int(r.uniform(.002,.03)*R)]+=r.choice([-1,1])*r.uniform(1,3)
        h/=np.sqrt((h**2).sum());h=np.concatenate([np.zeros(int(pre*R)),h]);o.append(fftconvolve(x[q],h)[:x.shape[1]])
    return np.array(o)
# ---- instrumentos ----
hz=lambda n:440*2**((n-69)/12)
def corda(n,dur=1.2,dureza=.5,abaf=.996,sem=0):          # corda beliscada (Karplus-Strong): pizzicato, violao
    f=hz(n);P=R/f;N=int(P);r=np.random.default_rng(sem+n);b=r.uniform(-1,1,N);b=fil(np.tile(b,3),'lowpass',min(900+6000*dureza,R/2.2))[N:2*N];L=int(dur*R);y=np.zeros(L);y[:N]=b*np.hanning(2*N)[:N]**.2
    from numba import njit
    return _ks(y,N,P-N,abaf)
try:
    from numba import njit
    @njit(cache=True)
    def _ks(y,N,fr,g):
        for i in range(N+1,len(y)):y[i]+=g*((1-fr)*.5*(y[i-N]+y[i-N-1])+fr*.5*(y[i-N-1]+(y[i-N-2] if i>N+1 else 0)))
        return y
except ImportError:
    def _ks(y,N,fr,g):
        for i in range(N+2,len(y),N-1):
            j=min(i+N-1,len(y));k=np.arange(i,j);y[k]+=g*((1-fr)*.5*(y[k-N]+y[k-N-1])+fr*.5*(y[k-N-1]+y[k-N-2]))
        return y
def corda(n,dur=1.2,dureza=.5,abaf=.996,sem=0):
    f=hz(n);P=R/f-.5;N=int(P);r=np.random.default_rng(sem*131+n);b=r.uniform(-1,1,N*4);b=fil(b,'lowpass',min(700+7000*dureza,R/2.2))[N:2*N];b-=b.mean();L=int(dur*R);y=np.zeros(L);y[:N]=b;y=_ks(y,N,P-N,abaf);y*=np.minimum(1,(L-np.arange(L))/(.06*R));return y/(np.abs(y).max()+1e-9)
def madeira(n,dur=.9,sem=0):                               # marimba: barra de madeira com os modos reais 1 : 3,93 : 9,5
    f=hz(n);t=np.arange(int(dur*R))/R;r=np.random.default_rng(sem);y=sum(a*np.sin(2*np.pi*f*q*t)*np.exp(-t*d) for q,a,d in((1,1,6+f/160),(3.93,.28,22),(9.5,.09,60)));k=r.standard_normal(len(t))*np.exp(-t*420)*.18;return y*np.minimum(1,t/.0015)+fil(k,'bandpass',(600,4200))
def arco(n,dur,forca=.6,sem=0,vib=5.3):                   # cordas de arco: varias vozes desafinadas, ataque lento
    t=np.arange(int(dur*R))/R;r=np.random.default_rng(sem+n);y=0
    for v in range(5):
        f=hz(n+r.uniform(-.07,.07));fa=np.cumsum(f*(1+.0035*np.sin(2*np.pi*(vib+r.uniform(-.5,.5))*t+r.uniform(0,6))*np.minimum(1,t/.5)))/R+r.random();y=y+sum(np.sin(2*np.pi*fa*h)/h**1.25 for h in range(1,13) if f*h<9000)
    y=fil(y,'lowpass',900+2600*forca);e=np.minimum(1,t/.16)*np.minimum(1,(dur-t)/.28);return y*e/5
def baixo(n,dur=.7,sem=0):y=corda(n,dur,.12,.993,sem);return fil(y,'lowpass',700)
def ar(dur,f0,f1,sem=0,q=1.2):                              # vento: ruido por filtro que se move devagar, sem assobio
    r=np.random.default_rng(sem);n=int(dur*R);x=r.standard_normal(n);B=1200;o=np.zeros(n+B*2);w=np.hanning(B*2)
    for i in range(0,n-B*2,B):
        k=i/n;f=f0+(f1-f0)*k;f*=1+.25*np.sin(i/R*1.7+sem)*np.sin(i/R*.6);S=np.fft.rfft(x[i:i+2*B]*w);h=np.fft.rfftfreq(2*B,1/R);S*=1/(1+((h-f)/(f/q))**2);o[i:i+2*B]+=np.fft.irfft(S)
    o=o[:n];return o/(np.abs(o).max()+1e-9)
# ---- acontecimentos montados em camadas ----
def quebra(M,t,db=0,pan=0,tam=1.,n=40,dur=1.4,sem=0):    # parede ou laje: estalo, corpo grave, pedacos caindo um a um
    r=np.random.default_rng(sem);s=tam
    for k,d,v in(('galhoParte',-2,.62),('arvoreEstala',-6,.5),('madeiraToca',-1,.42),('batePorta',-1,.3),('canecaPousa',-9,.4),('pisadaForte',-4,.45)):M.poe(rec(k,v/s),t+r.uniform(0,.03),db+d,pan)
    x,c=rec('batePorta',.16/s,agudo=260);M.poe((x,c),t+.01,db+2,pan*.5)
    for i in range(n):
        q=r.random()**1.5*dur;k=r.choice(['madeiraToca','canecaPousa','gravetoEstala','tapaPlastico','pisadaForte','batePorta']);M.poe(rec(k,r.uniform(.45,1.15)/s**.5,int(r.integers(9))),t+.12+q,db-9-13*q/dur-r.uniform(0,7),np.clip(pan+r.uniform(-.4,.4),-1,1),.3)
    M.poe(rec('papeisCaem',.42),t+.35,db-17,pan)
def graos(M,t,dur,n,db,pan=0,sem=0,v=(1.6,3.2)):       # poeira e farelo: muitos toques minimos
    r=np.random.default_rng(sem)
    for i in range(n):k=r.choice(['gravetoEstala','tique','dedoVidro','pombaAnda' if 'pombaAnda' in REC else 'pomboAnda']);M.poe(rec(k,r.uniform(*v),int(r.integers(9)),grave=900),t+r.random()**1.4*dur,db-r.uniform(0,12),np.clip(pan+r.uniform(-.3,.3),-1,1),.25)
