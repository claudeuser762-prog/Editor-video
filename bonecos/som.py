import numpy as np,wave,json,subprocess
SR=48000;FPS=25
def rd(n):
    w=wave.open(f'audio/{n}.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;sr=w.getframerate()
    k=np.where(np.abs(a)>.02)[0];a=a[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)]
    return np.interp(np.arange(int(len(a)*SR/sr))/SR,np.arange(len(a))/sr,a)
V={n:rd(n) for n in['nar1','nar2','jorge','voce']}
T={};t=.25
T['nar1']=t;c1=t+len(V['nar1'])/SR+.2
T['nar2']=c1+.12;c2=T['nar2']+len(V['nar2'])/SR+.35
T['jorge']=c2+.12;c3=T['jorge']+len(V['jorge'])/SR+.2
c4=c3+1.05
T['voce']=c4+.45;end=T['voce']+len(V['voce'])/SR+.9
c=[0,c1,c2,c3,c4,end];N=int(end*SR);mix=np.zeros(N);voz=np.zeros(N);env={}
for n,a in V.items():
    a=a/np.sqrt(np.mean(a[np.abs(a)>.03]**2))*.13;i=int(T[n]*SR);voz[i:i+len(a)]+=a[:N-i]
    s=np.zeros(N);s[i:i+len(a)]=a[:N-i];h=SR//FPS
    e=np.array([np.sqrt(np.mean(s[k*h:(k+1)*h]**2)) if len(s[k*h:(k+1)*h]) else 0 for k in range(int(end*FPS)+2)]);env[n]=[round(float(x),3) for x in np.clip(e/.2,0,1)]
json.dump({'cuts':c,'T':T,'env':env,'end':end},open('tempo.json','w'))
rng=np.random.default_rng(3)
def add(t,a,g):
    i=int(t*SR);
    if i<N: mix[i:i+len(a)]+=(a*g)[:N-i]
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def whoosh(d=.28):
    x=rng.normal(size=int(d*SR));return (lp(x,2500)-lp(x,500))*np.sin(np.linspace(0,np.pi,len(x)))**2
def creak(d=.6,f=150):
    k=np.arange(int(d*SR))/SR;fr=f+50*np.sin(k*7)+18*np.sin(k*31);p=np.cumsum(fr)/SR;s=sum(np.sin(2*np.pi*p*m)/m for m in(1,2.76,4.1,5.4));return s*np.sin(np.pi*k/d)**.7*(.6+.4*np.sign(np.sin(k*170)))
def pluck(f,d=.45):
    k=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*f*k)+.4*np.sin(4*np.pi*f*k)+.15*np.sin(6*np.pi*f*k))*np.exp(-k*9)*np.minimum(1,k*300)
def pop():
    k=np.arange(int(.09*SR))/SR;return np.sin(2*np.pi*(420+3500*k)*k)*np.exp(-k*35)
mix+=lp(rng.normal(size=N),350)*.012
for x in c[1:4]:add(x-.12,whoosh(),.16)
add(.35,pop(),.22);add(.6,creak(),.03);add(2.2,creak(.7,130),.025);add(c4+.15,creak(.8,120),.03)
mel=[(0,196),(1,293.7),(2,246.9),(3,293.7),(4,174.6),(5,261.6),(6,220),(7,261.6)];b=.29
q=0
while q*b<c3-.05:
    f=mel[q%8][1];add(q*b,pluck(f),.045)
    if q%8 in(3,7):add(q*b,pluck(f*2,.25),.025)
    q+=1
for j,f in enumerate((392,370,349,330)):add(c4+1.55+j*.13,pluck(f,.4),.05)
m=mix+voz;m=np.tanh(m*1.5)/1.5;m*=.89/np.abs(m).max()
w=wave.open('audio/mix.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
print([round(x,2) for x in c],T)
