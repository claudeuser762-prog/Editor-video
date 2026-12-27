import numpy as np,wave,json,subprocess
SR=48000;FPS=25
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro")))'],capture_output=True,text=True).stdout)
TOM={}
def rd(n,w):
    f=wave.open(f'audio/{n}.wav');a=np.frombuffer(f.readframes(f.getnframes()),np.int16)/32768.;sr=f.getframerate()*TOM.get(w,1)
    k=np.where(np.abs(a)>.008)[0];a=a[max(0,k[0]-int(.04*sr)):k[-1]+int(.14*sr)].copy()
    f=int(.03*sr);a[-f:]*=np.linspace(1,0,f);a[:f//3]*=np.linspace(0,1,f//3)
    n=int(len(a)*SR/sr);X=np.fft.rfft(a);Y=np.zeros(n//2+1,complex);q=min(len(X),len(Y));Y[:q]=X[:q];a=np.fft.irfft(Y,n)*n/len(a)
    return a/np.sqrt(np.mean(a[np.abs(a)>.03]**2))*.13
t=0;sh=[];falas=[];mus=[];fx=[]
for id,l,o in R:
    ini=t;u=o.get('pre',.18);L=[]
    for i,(w,tx) in enumerate(l):
        a=rd(f'{id}_{i}',w);L.append([w,round(u,3),round(len(a)/SR,3)]);falas.append((t+u,a,w,tx));u+=len(a)/SR+.22
    d=max(u-.22+o.get('pos',.34) if l else 0,o.get('min',0));d=round(d*FPS)/FPS
    if 'mus' in o:mus.append([ini,o['mus']])
    for x,n in o.get('sfx',[]):fx.append((ini+(x if x>=0 else d+x),n))
    sh.append({'id':id,'t':round(ini,3),'d':d,'l':L});t+=d
end=t;N=int(end*SR);voz=np.zeros(N+SR);mix=np.zeros(N+SR*3);env={}
for i,a,w,tx in falas:
    k=int(i*SR);voz[k:k+len(a)]+=a
    e=env.setdefault(w,np.zeros(int(end*FPS)+3));h=SR//FPS
    s=np.zeros(((len(a)+k%h)//h+1)*h);s[k%h:k%h+len(a)]=a;v=np.sqrt((s.reshape(-1,h)**2).mean(1));e[k//h:k//h+len(v)]=np.maximum(e[k//h:k//h+len(v)],v)
np.save('audio/voz.npy',voz[:N].astype(np.float32))
json.dump({'sh':sh,'end':end,'env':{w:[round(float(x),2) for x in np.clip(e/.2,0,1)] for w,e in env.items()}},open('tempo.json','w'))
def ts(x):return '%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,x%1*1000)
open('legenda.srt','w').write('\n'.join(f'{i+1}\n{ts(a)} --> {ts(a+len(b)/SR)}\n{tx}\n' for i,(a,b,w,tx) in enumerate(falas)))
rng=np.random.default_rng(3)
def add(t,a,g):
    i=int(t*SR)
    if i<0:a=a[-i:];i=0
    if i<len(mix):a=a[:len(mix)-i];mix[i:i+len(a)]+=a*g
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
K=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:rng.normal(size=int(d*SR))
def sweep(f0,f1,d):k=K(d);return np.sin(2*np.pi*(f0*k+(f1-f0)*k*k/2/d))
def range_(d=.65,f=140):
    k=K(d);p=np.cumsum(f+50*np.sin(k*7)+18*np.sin(k*31))/SR;return sum(np.sin(2*np.pi*p*m)/m for m in(1,2.76,4.1,5.4))*np.sin(np.pi*k/d)**.7*(.6+.4*np.sign(np.sin(k*170)))
def vidro():
    s=np.zeros(int(.8*SR));k=K(.8)
    for _ in range(26):
        f=rng.uniform(2200,7500);o=int(rng.uniform(0,.22)**1.3*SR);s[o:]+=(np.sin(2*np.pi*f*k)*np.exp(-k*rng.uniform(14,40)))[:len(s)-o]*.16
    n=nz(.8);return s+(n-lp(n,3000))*np.exp(-k*45)*.5
def nota(f,d,q='pluck'):
    k=K(d)
    if q=='pluck':return (np.sin(2*np.pi*f*k)+.4*np.sin(4*np.pi*f*k)+.15*np.sin(6*np.pi*f*k))*np.exp(-k*8)*np.minimum(1,k*300)
    if q=='piano':return sum(np.sin(2*np.pi*f*m*(1+.0004*m*m)*k)*np.exp(-k*(1.6+m*.9))/m**1.5 for m in range(1,7))*np.minimum(1,k*200)
    if q=='pad':return sum(np.sin(2*np.pi*f*g*k+i)+.3*np.sin(4*np.pi*f*g*k) for i,g in enumerate((.997,1,1.003)))/3*np.minimum(1,k/.6)*np.minimum(1,(d-k)/.6)
    if q=='baixo':return np.tanh(1.6*np.sin(2*np.pi*f*k))*np.exp(-k*4)*np.minimum(1,k*200)
def ovo():
    n=nz(.25);k=K(.25);return (n-lp(n,1200))*np.exp(-k*60)+lp(nz(.25),500)*2.5*np.exp(-((k-.08)/.05)**2)
SF={'vup':lambda:((lambda x:lp(x,2500)-lp(x,500))(nz(.3))*np.sin(np.linspace(0,np.pi,int(.3*SR)))**2,.15),'pop':lambda:(sweep(420,900,.09)*np.exp(-K(.09)*30),.2),
'range':lambda:(range_(),.028),'plim':lambda:(np.concatenate([nota(660,.13),nota(523,.5)]),.07),'plim2':lambda:(sum(np.pad(nota(f,1.2,'piano'),(int(i*.11*SR),int((3-i)*.11*SR))) for i,f in enumerate((523,659,784,1047))),.07),
'claque':lambda:(nz(.07)*np.exp(-K(.07)*70)+sweep(900,300,.07)*.6,.2),'baque':lambda:(sweep(120,45,.4)*np.exp(-K(.4)*10)+lp(nz(.4),400)*np.exp(-K(.4)*16),.35),'vidro':lambda:(vidro(),.22),
'sobe':lambda:(sweep(180,1100,1.5)*np.linspace(.2,1,int(1.5*SR)),.03),'vento':lambda:((lambda x:lp(x,1400)-lp(x,250))(nz(1.1))*np.sin(np.linspace(0,np.pi,int(1.1*SR))),.4),
'baleia':lambda:(np.sin(2*np.pi*np.cumsum(170+70*np.sin(K(1.4)*3.2)+4*np.sin(K(1.4)*34))/SR)*np.sin(np.pi*K(1.4)/1.4),.05),'ovo':lambda:(ovo(),.25)}
for x,n in fx:a,g=SF[n]();add(x,a,g)
H=lambda n:440*2**((n-69)/12)
AC={'comica':(.27,[(48,(60,64,67)),(45,(57,60,64)),(41,(57,60,65)),(43,(59,62,67))]),'tensa':(.34,[(45,(57,60,64)),(41,(57,60,65)),(38,(57,62,65)),(40,(56,59,64))]),
'triste':(.62,[(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(43,(59,62,67))]),'esperanca':(.4,[(48,(64,67,72)),(43,(62,67,71)),(45,(64,69,72)),(41,(65,69,72))]),'espaco':(.5,[(41,(60,64,69)),(43,(59,62,67)),(45,(60,64,69)),(48,(64,67,71))])}
mus.append([end,'']);m0=mix;mix=np.zeros(N+SR*6);cl=lambda b:0
for (a,q),(z,_) in zip(mus,mus[1:]):
    b,ch=AC[q];i=0;bar=8*b
    while a+i*bar<z-.3:
        for bx,(ba,tr) in [(0,ch[i%4])]:
            o=a+i*bar;ok=lambda t:t<z-.12
            if q in('comica','tensa'):
                for s in range(8):
                    if not ok(o+s*b):break
                    n=(tr[0],tr[2],tr[1],tr[2])[s%4]
                    add(o+s*b,nota(H(n-(12 if q=='tensa' else 0)),.45),.05 if q=='comica' else .045)
                    if s%4==0:add(o+s*b,nota(H(ba-12*(q=='tensa')),.6,'baixo'),.05)
                    if q=='comica' and s%2:h=nz(.05);add(o+s*b,(h-lp(h,6000))*np.exp(-K(.05)*90),.03)
                    if q=='comica' and i%2 and s in(5,6,7):add(o+s*b,nota(H(tr[s-5]+12),.3),.028)
                if q=='tensa':add(o,nota(H(tr[0]-12),min(bar+.4,z-o),'pad'),.03)
            else:
                for n in tr:add(o,nota(H(n-12),min(bar+.5,max(.7,z-o)),'pad'),.022)
                for s in range(8):
                    if not ok(o+s*b):break
                    if q=='triste' and s%2:continue
                    add(o+s*b,nota(H((ba,tr[0],tr[1],tr[2])[s//2%4 if q=='triste' else s%4]+(12 if q!='triste' and s>3 else 0)),2,'piano'),.05)
        i+=1
ir=nz(1.4)*np.exp(-K(1.4)*4);X=len(mix)+len(ir);wet=np.fft.irfft(np.fft.rfft(mix,X)*np.fft.rfft(ir,X),X)[:len(mix)];mix+=wet/np.abs(wet).max()*np.abs(mix).max()*.22
e=np.convolve(np.abs(voz),np.ones(SR//5)/(SR//5),'same');duck=1-.45*np.clip(e/.04,0,1)
mus_=mix[:N]*duck[:N];mus_[-SR:]*=np.linspace(1,0,SR)
m=voz[:N]+m0[:N]+mus_;m=np.tanh(m*1.5)/1.5;m*=.89/np.abs(m).max()
w=wave.open('audio/mix.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
print('duração',round(end,1),'s,',len(sh),'planos')
