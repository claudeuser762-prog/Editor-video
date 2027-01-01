# TRILHA DA GAIVOTA: so efeitos e ambiente (sem voz, sem musica). python gaivota/som/trilha.py
# Fontes: gravacoes reais da biblioteca (rec), ar e farelo por codigo, e sons proprios em som/gerados/ (opcionais: sem o arquivo, entra uma gravacao parecida; o grito da gaivota fica mudo).
import sys,os,subprocess;AQV=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(AQV,'..','..','biblioteca','som'))
from som import *
from scipy.io import wavfile
D=[3.2,2.7,1.8,3.2,2.8,3.1,2.5,2.7,4.1,5.0];Q=np.cumsum([0]+[round(d*24) for d in D])/24;FIM=Q[-1];c=lambda n,t=0:Q[n-1]+t
F=Mesa(FIM);A=Mesa(FIM);p=F.poe;_g={}
SUB={'asas':('pomboVoa',.9),'derrapa':('raspaSola',.8),'bote':('tapaPlastico',.8),'peixe':('corpoAgua',1.2)}
tem=lambda n:os.path.exists(os.path.join(AQV,'gerados',n+'.mp3'))
def le(n):
    if not tem(n):return original('piscina-648767')      # ambiente: agua
    if n not in _g:_g[n]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.join(AQV,'gerados',n+'.mp3'),'-f','f32le','-ac','1','-ar',str(R),'-'],capture_output=True).stdout,np.float32).astype(float)
    return _g[n]
def g_(n,a,e,t0,v=1.,agudo=None,grave=70):      # recorte [a,e] de um som pronto; t0 = instante do contato dentro do arquivo
    if not tem(n):
        s=SUB.get(n.rstrip('0123456789'));return (rec(s[0],s[1]*v,dur=e-a,agudo=agudo) if s else (np.zeros(64),0))
    x=fil(le(n)[int(a*R):int(e*R)].copy(),'highpass',grave);x=fil(x,'lowpass',agudo) if agudo else x;x=vel(x,v);k=min(int(.02*R),len(x)//4);x[:k]*=np.linspace(0,1,k);k=min(int(.12*R),len(x)//3);x[-k:]*=np.linspace(1,0,k)**1.5
    return x/(np.abs(x).max()+1e-9),(t0-a)/v
batida=[('asas0',.28,.72,.45),('asas0',1.90,2.32,2.02),('asas1',.30,.78,.46),('asas1',1.32,1.85,1.45),('asas1',2.42,2.95,2.55)]
def asa(t,db,pan=0,i=0,v=1.):n,a,e,k=batida[i%5];p(g_(n,a,e,k,v),t,db,pan,.12)
def pouso(t0,dur,db,pan,i=0,chao='passoPiso'):   # ultimas batidas antes do toque, patas, asa fechando
    for j in range(3):asa(t0+dur*(.08+.4*j),db-5+2*j,pan,i+j,1.+.04*j)
    p(rec(chao,1.7,agudo=5000),t0+dur+.01,db-7,pan);p(rec(chao,1.9,agudo=5000),t0+dur+.09,db-11,pan);p(rec('pano',1.3),t0+dur+.3,db-9,pan)
# 1 passeio: tenis na pedra (2 passos por ciclo do andar)
for i in range(6):p(rec('passoTenis'),c(1,.18+i*.56),-15,-.05-.06*i,.1)
p(rec('roupaMexe'),c(1,.5),-27,-.1);p(rec('roupaMexe'),c(1,1.8),-28,-.2);p(g_('grito1',.02,.5,.12,.92,3800),c(1,2.35),-25,-.7,.5)
# 2 vai morder e para
p(rec('pano'),c(2,.25),-22,.2);p(rec('roupaMexe'),c(2,.5),-22,.2);p(rec('raspaSola',1.3),c(2,1.02),-25,0);p(rec('pano',1.2),c(2,1.3),-26,-.1)
# 3 so o porto; um estalo de pata no ferro quando ela inclina a cabeca
p(rec('pano',1.6),c(3,.62),-23,-.1);p(rec('canecaPousa',1.5,agudo=3000),c(3,.7),-29,-.1)
# 4 pousa, encara; ele ergue e esconde; ela pula; ele foge
pouso(c(4),.42,-9,-.55,0);p(rec('roupaMexe',1.1),c(4,.86),-14,.25);p(rec('pano'),c(4,1.62),-15,.25)
p(rec('pano',1.5),c(4,2.03),-13,-.4);p(rec('passoPiso',1.7,agudo=5000),c(4,2.31),-15,-.4);p(rec('passoPiso',1.9,agudo=5000),c(4,2.38),-18,-.4);p(g_('grito0',.1,.62,.2),c(4,2.42),-9,-.4,.3)
p(rec('raspaSola',.9),c(4,2.62),-11,.1)
for i in range(3):p(rec('passoCorre',1.05),c(4,2.7+i*.17),-11,.2+.2*i,.08)
# 5 corrida: passos no ritmo do desenho, roupa, ar; asas calmas passando
for i in range(int(2.8/.176)):p(rec('passoCorre',1.+.03*(i%3)),c(5,.05+i*.176),-10-(i%2),-.05,.06)
for i in range(7):p(rec('roupaMexe',1.1),c(5,.1+i*.4),-22,0)
x=ar(2.8,420,700,8);p(x*np.minimum(1,np.arange(len(x))/(.3*R))*np.minimum(1,(len(x)-np.arange(len(x)))/(.15*R)),c(5),-24,0,.02)
for i in range(6):t=.2+i*.448;asa(c(5,t),-15+4*np.exp(-((t-1.5)/.7)**2),-.6+.24*i,i,.86)
# 6 derrapa, folego (o ar), alivio, ela pousa na cabeca
for i in range(3):p(rec('passoCorre',1.),c(6,.06+i*.18),-10,-.5+.15*i,.06)
p(g_('derrapa0',.25,1.35,.40),c(6,.60),-9,-.1);p(rec('pano',.9),c(6,.72),-14,0);graos(F,c(6,.7),.6,18,-27,.1,4)
for i in range(3):
    x=ar(.24,900,600,20+i)*np.hanning(int(.24*R))[:len(ar(.24,900,600,20+i))];p(x,c(6,1.0+i*.24),-23-i*2,0,.05)
x=ar(.6,700,320,31);p(x*np.hanning(len(x)),c(6,1.72),-23,0,.05)
pouso(c(6,2.0),.5,-8,0,1,'tapaPlastico');p(rec('edredom',1.4),c(6,2.51),-12,0)
# 7 silencio, inclina, bote, leva tudo
p(rec('pano',1.3),c(7,.4),-19,.1);p(rec('passoPiso',2.,agudo=4200),c(7,.55),-24,0)
x=ar(.12,800,1900,41);p(x*np.linspace(0,1,len(x))**2,c(7,.95),-17,.1)
p(g_('bote1',.66,1.1,.755),c(7,1.07),-3,.15,.1);p(rec('corpoAgua',1.5),c(7,1.09),-17,.15);p(rec('pisadaFolhas',1.6),c(7,1.10),-16,.15)
for i in range(4):asa(c(7,1.46+i*.27),-7-3*i,.1+.18*i,i,1.)
p(g_('grito3',0,.42,.03,1.05,5000),c(7,2.08),-15,.7,.45)
# 8 sozinho: quase nada; a casquinha vira, uma gota
p(rec('pano'),c(8,.5),-21,.1);p(rec('roupaMexe',.9),c(8,1.1),-20,.15);p(rec('pingo',1.1),c(8,1.94),-13,.15,.3)
x=ar(.75,520,260,33);p(x*np.hanning(len(x)),c(8,2.0),-23,0,.05)
# 9 fim de tarde: agua embaixo dos pes; ela volta e entrega
for t,d in((.15,-20),(1.9,-23),(3.4,-22)):p(rec('aguaMexe',.9),c(9,t),d,-.2,.3)
pouso(c(9,.75),.75,-9,.4,2);p(rec('pano',.9),c(9,1.3),-24,-.1)
p(g_('peixe0',.90,1.45,.965),c(9,2.62),-6,.2,.12);p(rec('pisadaFolhas',1.7,agudo=5200),c(9,2.63),-15,.2);p(rec('corpoAgua',1.8),c(9,2.62),-21,.2)
# 10 as outras chegam
for i,(t,pn) in enumerate(((1.25,-.5),(1.85,.55),(2.25,-.75),(2.6,.75))):pouso(c(10,t),.45,-11,pn,i)
p(rec('roupaMexe',1.1),c(10,3.42),-11,0);p(rec('pano'),c(10,3.6),-16,0);p(rec('aguaMexe',.85),c(10,.4),-21,-.2,.3);p(rec('aguaMexe',.9),c(10,3.5),-20,.2,.3);p(g_('grito1',.05,.5,.12,.97),c(10,4.35),-13,.5,.35)
# ambiente: o porto; mais quieto e com agua mais perto no fim da tarde
def amb(x,a,t0,t1,db,lp=None,fd=.35):
    n=int((t1-t0+fd)*R);y=np.tile(x,3)[int(a*R):int(a*R)+n].copy();y=fil(y,'highpass',60);y=fil(y,'lowpass',lp) if lp else y;y/=np.sqrt((y**2).mean())*8;k=int(fd*R);y[:k]*=np.sin(np.linspace(0,np.pi/2,k));y[-k:]*=np.cos(np.linspace(0,np.pi/2,k));A.poe(y,max(0,t0-fd/2),db,0,.0)
amb(le('porto0'),1,0,c(5),-9);amb(le('porto1'),3,c(5),c(6),-13,3000);amb(le('porto0'),2.5,c(6),c(9),-10);amb(le('porto1'),8,c(9),FIM,-8,5200,.8)
n=int(FIM*R);ef=(F.x+sala(F.env,.45,4200,sem=2)*.8)[:,:n];am=A.x[:,:n]
rms=lambda x:np.sqrt((x**2).mean());h=np.hanning(int(.06*R));ev=np.sqrt(np.convolve((ef**2).max(0),h/h.sum(),'same'));P=np.percentile(ev,99.5);ev=np.maximum(ev,P*.004);ef*=(ev/P)**-.3
ef/=np.percentile(np.abs(ef).max(0),99.8);am*=10**(-25/20)/rms(am)*.5;mx=ef*.6+am;k=int(.35*R);mx[:,-k:]*=np.cos(np.linspace(0,np.pi/2,k))
def limita(x,teto=.84):
    from scipy.ndimage import maximum_filter1d,uniform_filter1d
    k=int(.004*R);return x*uniform_filter1d(np.minimum(1,teto/(maximum_filter1d(np.abs(x).max(0),2*k)+1e-9)),k)
def grava(nm,x):wavfile.write(os.path.join(AQV,nm),R,(np.clip(x,-1,1).T*32767).astype(np.int16))
def lufs(nm):s=subprocess.run(['ffmpeg','-hide_banner','-i',os.path.join(AQV,nm),'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;s=s[s.rfind('Summary'):];return float(re.search(r'I:\s+(-?[\d.]+)',s)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',s)[1])
g=1.
for _ in range(3):grava('tudo.wav',limita(mx*g));g*=10**((-16-lufs('tudo.wav')[0])/20)
grava('tudo.wav',limita(mx*g));print('LUFS, pico:',lufs('tudo.wav'),'dura',n/R)
db=lambda x:round(20*np.log10(rms(x*g)+1e-9),1)
for k in range(1,11):s=slice(int(c(k)*R),int(Q[k]*R));print('plano',k,'efeitos',db(ef[:,s]*.6),'ambiente',db(am[:,s]))
