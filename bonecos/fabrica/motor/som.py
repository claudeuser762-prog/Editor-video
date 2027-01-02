import re,os,sys
_U='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();_D='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(p):
    m=re.match(r'^\$?(\d+)',p)
    if not m:return p.split('-')[0]
    n=int(m[1])
    if 1000<n<2000 and n%1000:n//=100;return _U[n]
    while n>=1000:n//=1000
    return _U[n] if n<20 else _D[n//10] if n<100 else _U[n//100]
import numpy as np,wave,json,subprocess
SR=48000;FPS=25
TX_=json.load(open('textos.json')) if os.path.exists('textos.json') else {}
PAUSA=float(TX_.get('pausa') or 0)  # silencio maximo entre uma fala e a proxima; plano com 'respira' ou 'min' fica como esta
def folga(i):  # silencio que sobra depois da ultima fala do plano i
    o=R[i][2];return o.get('pos',.55)+.32
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro")))'],capture_output=True,text=True).stdout)
TOM={}
def rd(n,w):
    f=wave.open(f'audio/{n}.wav');a=np.frombuffer(f.readframes(f.getnframes()),np.int16)/32768.;sr=f.getframerate()*TOM.get(w,1)
    k=np.where(np.abs(a)>.008)[0];OFF[n]=max(0,k[0]-int(.04*sr))/sr;a=a[max(0,k[0]-int(.04*sr)):k[-1]+int(.14*sr)].copy()
    f=int(.03*sr);a[-f:]*=np.linspace(1,0,f);a[:f//3]*=np.linspace(0,1,f//3)
    n=int(len(a)*SR/sr);X=np.fft.rfft(a);Y=np.zeros(n//2+1,complex);q=min(len(X),len(Y));Y[:q]=X[:q];a=np.fft.irfft(Y,n)*n/len(a)
    return a/np.sqrt(np.mean(a[np.abs(a)>.03]**2))*.13
def tel(a):
    X=np.fft.rfft(a);q=np.fft.rfftfreq(len(a),1/SR);X*=1/(1+(320/np.maximum(q,1))**6)/(1+(q/3300)**8);y=np.fft.irfft(X,len(a));return np.tanh(y/np.abs(y).max()*1.8)*.2
import os
PAL=json.load(open('palavras.json')) if os.path.exists('palavras.json') else {}
OFF={}
t=0;sh=[];falas=[];mus=[];fx=[];amb=[]
for ip,(id,l,o) in enumerate(R):
    ini=t;u=o.get('pre',.25);L=[];pal={}
    for i,(w,tx) in enumerate(l):
        a=rd(f'{id}_{i}',w);L.append([w,round(u,3),round(len(a)/SR,3)]);falas.append((t+u,tel(a) if w in('fone','chefe') else a,w,tx))
        for p,q in PAL.get(f'{id}_{i}',[]):
            p=re.sub(r'[^a-z]','',num(p.lower()));m=p;j=2
            while m in pal:m=f'{p}#{j}';j+=1
            pal[m]=round(u+max(0,q-OFF[f'{id}_{i}']),2)
        gp=o.get('gap',.35);u+=len(a)/SR+gp
    sobra=folga(ip);px=R[ip+1] if ip+1<len(R) else None
    if PAUSA and l and px and px[1] and not(o.get('respira') or o.get('min')):sobra=min(sobra,max(.2,PAUSA-px[2].get('pre',.25)))
    d=max(u-gp+sobra if l else 0,o.get('min',0));d=round(d*FPS)/FPS
    for n in ([o['amb']] if isinstance(o.get('amb'),str) else o.get('amb',[])):amb.append([ini,d,n])
    if 'mus' in o:mus.append([ini,o['mus']])
    for x,n in o.get('sfx',[]):
        if isinstance(x,str):
            if x[1:] not in pal:print('sem palavra',id,x,list(pal));continue
            x=pal[x[1:]]
        fx.append((ini+(x if x>=0 else d+x),n))
    sh.append({'id':id,'t':round(ini,3),'d':d,'l':L,'w':pal});t+=d
end=t;N=int(end*SR);voz=np.zeros(N+SR);mix=np.zeros(N+SR*3);env={}
for i,a,w,tx in falas:
    k=int(i*SR);voz[k:k+len(a)]+=a
    e=env.setdefault(w,np.zeros(int(end*FPS)+3));h=SR//FPS
    s=np.zeros(((len(a)+k%h)//h+1)*h);s[k%h:k%h+len(a)]=a;v=np.sqrt((s.reshape(-1,h)**2).mean(1));e[k//h:k//h+len(v)]=np.maximum(e[k//h:k//h+len(v)],v)
np.save('audio/voz.npy',voz[:N].astype(np.float32))
json.dump({'sh':sh,'end':end,'fx':len(fx)+len(amb),'env':{w:[round(float(x),2) for x in np.clip(e/.2,0,1)] for w,e in env.items()}},open('tempo.json','w'))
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
import functools
@functools.lru_cache(None)
def nota(f,d,q='pluck'):
    k=K(d)
    if q=='pluck':return (np.sin(2*np.pi*f*k)+.4*np.sin(4*np.pi*f*k)+.15*np.sin(6*np.pi*f*k))*np.exp(-k*8)*np.minimum(1,k*300)
    if q=='piano':return sum(np.sin(2*np.pi*f*m*(1+.0004*m*m)*k)*np.exp(-k*(1.6+m*.9))/m**1.5 for m in range(1,7))*np.minimum(1,k*200)
    if q=='pad':return sum(np.sin(2*np.pi*f*g*k+i)+.3*np.sin(4*np.pi*f*g*k) for i,g in enumerate((.997,1,1.003)))/3*np.minimum(1,k/.6)*np.minimum(1,(d-k)/.6)
    if q=='baixo':return np.tanh(1.6*np.sin(2*np.pi*f*k))*np.exp(-k*4)*np.minimum(1,k*200)
def ovo():
    n=nz(.25);k=K(.25);return (n-lp(n,1200))*np.exp(-k*60)+lp(nz(.25),500)*2.5*np.exp(-((k-.08)/.05)**2)
SF={'clique':lambda:(np.concatenate([(lambda h:h-lp(h,1500))(nz(.05))*np.exp(-K(.05)*120),np.zeros(int(.05*SR)),(lambda h:h-lp(h,900))(nz(.07))*np.exp(-K(.07)*80)])*1.3,.3),'flash':lambda:((lambda x:x-lp(x,1800))(nz(.5))*np.exp(-K(.5)*9)*np.minimum(1,K(.5)*200),.05),'papel':lambda:((lambda x:lp(x,5200)-lp(x,900))(nz(.28))*np.sin(np.linspace(0,np.pi,int(.28*SR)))**1.5*(1+.6*np.sin(2*np.pi*31*K(.28))),.16),'cai':lambda:(lp(nz(.12),900)*3*np.exp(-K(.12)*45),.2),'gota':lambda:(np.sin(2*np.pi*659*K(1.1))*np.exp(-K(1.1)*4)+.4*np.sin(2*np.pi*1318*K(1.1))*np.exp(-K(1.1)*7),.09),'sala':lambda:(lp(nz(3.4),260)*2.2*np.sin(np.linspace(0,np.pi,int(3.4*SR)))**.5,.05),'dentes':lambda:(np.concatenate([np.concatenate([(np.sin(2*np.pi*2100*K(.018))+np.sin(2*np.pi*3300*K(.018)))*np.exp(-K(.018)*230)*(.6+.4*((i*7)%5)/4),np.zeros(int(.044*SR))]) for i in range(15)]),.05),'neve':lambda:(lp(nz(2.6),520)*3*np.sin(np.linspace(0,np.pi,int(2.6*SR)))**.8*(1+.5*np.sin(2*np.pi*.9*K(2.6))),.075),'pano':lambda:((lp(nz(.4),1600)-lp(nz(.4),200))*np.sin(np.linspace(0,np.pi,int(.4*SR)))**1.4,.2),'panela':lambda:(sum(np.pad(sum(np.sin(2*np.pi*f*K(.42))*np.exp(-K(.42)*z)*g for f,z,g in((780,11,1),(1490,14,.7),(2310,18,.55),(3870,26,.35)))+(lambda h:h-lp(h,2500))(nz(.42))*np.exp(-K(.42)*90),(int(i*.19*SR),int((3-i)*.19*SR))) for i in range(4)),.055),'trovao':lambda:(lp(nz(1.1),160)*9*np.exp(-K(1.1)*3.2)*np.minimum(1,K(1.1)*60),.2),'vup':lambda:((lambda x:lp(x,2500)-lp(x,500))(nz(.3))*np.sin(np.linspace(0,np.pi,int(.3*SR)))**2,.15),'pop':lambda:(sweep(420,900,.09)*np.exp(-K(.09)*30),.2),
'range':lambda:(range_(),.028),'plim':lambda:(np.concatenate([nota(660,.13),nota(523,.5)]),.07),'plim2':lambda:(sum(np.pad(nota(f,1.2,'piano'),(int(i*.11*SR),int((3-i)*.11*SR))) for i,f in enumerate((523,659,784,1047))),.07),
'claque':lambda:(nz(.07)*np.exp(-K(.07)*70)+sweep(900,300,.07)*.6,.2),'baque':lambda:(sweep(120,45,.4)*np.exp(-K(.4)*10)+lp(nz(.4),400)*np.exp(-K(.4)*16),.35),'vidro':lambda:(vidro(),.22),
'sobe':lambda:(sweep(180,1100,1.5)*np.linspace(.2,1,int(1.5*SR)),.03),'vento':lambda:((lambda x:lp(x,1400)-lp(x,250))(nz(1.1))*np.sin(np.linspace(0,np.pi,int(1.1*SR))),.4),
'estrela':lambda:(sum(np.pad(np.sin(2*np.pi*f*K(1.1))*np.exp(-K(1.1)*3.5),(int(i*.07*SR),int((7-i)*.07*SR))) for i,f in enumerate((1568,1760,2093,2349,2637,3136,3520,4186))),.022),'grilo':lambda:(np.sin(2*np.pi*4300*K(1.6))*np.clip(np.sin(2*np.pi*22*K(1.6)),0,1)*(np.sin(2*np.pi*1.9*K(1.6))>.1)*np.sin(np.pi*K(1.6)/1.6),.018),'tique':lambda:(np.concatenate([np.concatenate([np.sin(2*np.pi*f*K(.03))*np.exp(-K(.03)*160),np.zeros(int(.47*SR))]) for f in(2400,1900,2400,1900)]),.1),'ronco':lambda:(np.concatenate([lp(nz(.75),420)*4*np.sin(np.linspace(0,np.pi,int(.75*SR)))**2*(.55+.45*np.sign(np.sin(2*np.pi*34*K(.75)))),lp(nz(.75),900)*np.sin(np.linspace(0,np.pi,int(.75*SR)))**2]),.09),'volta':lambda:(sweep(900,140,.9)*np.sin(np.linspace(0,np.pi,int(.9*SR))),.05),'martelo':lambda:(np.concatenate([(lp(nz(.1),2600)*2+np.sin(2*np.pi*310*K(.1)))*np.exp(-K(.1)*55) if j%2==0 else np.zeros(int(.16*SR)) for j in range(6)]),.16),'bocejo':lambda:(np.sin(2*np.pi*np.cumsum(300-95*(K(1.7)/1.7)**1.3+45*np.sin(np.pi*K(1.7)/1.7))/SR)*np.sin(np.linspace(0,np.pi,int(1.7*SR)))**1.2+lp(nz(1.7),900)*.5*np.sin(np.linspace(0,np.pi,int(1.7*SR))),.05),'violao':lambda:(np.concatenate([sum(np.pad(nota(f*d,.33),(int(i*.012*SR),int((5-i)*.012*SR))) for i,f in enumerate((82,110,147,196,233,330))) for d in(1,1.06,.94,1.12)]),.055),'baleia':lambda:(np.sin(2*np.pi*np.cumsum(170+70*np.sin(K(1.4)*3.2)+4*np.sin(K(1.4)*34))/SR)*np.sin(np.pi*K(1.4)/1.4),.05),'ovo':lambda:(ovo(),.25)}

H=lambda n:440*2**((n-69)/12)
def bee(f=330,d=.62):
    k=K(d);p=np.cumsum(f*(1+.05*np.sin(2*np.pi*9.5*k)-.12*k/d))/SR;x=sum(np.sin(2*np.pi*p*m)/m**.8*np.exp(-((m*f-1100)/900)**2) for m in range(1,12));return x*(.55+.45*np.sin(2*np.pi*9.5*k))*np.minimum(1,k/.04)*np.minimum(1,(d-k)/.12)
def seq(ls,d):
    o=np.zeros(int(d*SR))
    for t,x,g in ls:i=int(t*SR);x=x[:len(o)-i];o[i:i+len(x)]+=x*g
    return o
def fil(d,a,b):n=nz(d);return lp(n,b)-lp(n,a)
SF.update({'piano':lambda:(seq([(0,nota(H(n),1.6,'piano'),1) for n in(38,41,45,50,51,56)]+[(0,sweep(110,45,.35)*np.exp(-K(.35)*10),2)],1.6),.09),'cabra':lambda:(bee(),.075),
'passos':lambda:(seq([(i*.19,(fil(.07,200,1500)*2.2+sweep(260,120,.07))*np.exp(-K(.07)*50),1) for i in range(6)],1.3),.14),'risca':lambda:(seq([(i*.14,fil(.12,2200,6500)*np.sin(np.pi*K(.12)/.12),1) for i in range(7)],1.1),.11),
'mastiga':lambda:(seq([(i*.2,fil(.13,500,3200)*np.exp(-K(.13)*24)*(1+.8*np.sign(np.sin(2*np.pi*60*K(.13)))),1) for i in range(4)],.9),.2),
'fone':lambda:(seq([(i*.5+j*.045,np.sin(2*np.pi*(1320 if j%2 else 1050)*K(.045))*np.sin(np.pi*K(.045)/.045)**.5,1) for i in range(2) for j in range(7)],1),.045),
'porta':lambda:(seq([(0,sweep(130,50,.3)*np.exp(-K(.3)*13),1),(0,fil(.2,100,900)*np.exp(-K(.2)*22),2)],.35),.3),'ding':lambda:(seq([(0,np.sin(2*np.pi*988*K(1.2))*np.exp(-K(1.2)*4),1),(.28,np.sin(2*np.pi*784*K(.9))*np.exp(-K(.9)*4),1)],1.3),.07),
'campainha':lambda:(seq([(0,np.sin(2*np.pi*784*K(1.2))*np.exp(-K(1.2)*4),1),(.38,np.sin(2*np.pi*622*K(1.2))*np.exp(-K(1.2)*3.4),1)],1.7),.08),
'motor':lambda:(lp(nz(3.),260)*4*np.minimum(1,K(3.)/.5)*np.minimum(1,(3.-K(3.))/.7),.12),'jornal':lambda:(seq([(i*.14,sum(nota(H(n),.6,'baixo')+.4*nota(H(n+12),.6,'pluck') for n in v),1) for i,v in enumerate(((50,57),(50,57),(50,57),(55,62),(57,64,69)))],1.4),.05),
'tremor':lambda:(lp(nz(2.),140)*6*np.sin(np.pi*K(2.)/2.)*(1+.5*np.sin(2*np.pi*7*K(2.))),.16),'gluglu':lambda:(seq([(i*.13,sweep(260+60*(i%3),620+80*(i%2),.1)*np.sin(np.pi*K(.1)/.1),1) for i in range(6)],.95),.07),
'gole':lambda:(seq([(i*.34,sweep(420,170,.16)*np.sin(np.pi*K(.16)/.16),1) for i in range(3)],1.1),.12),'grade':lambda:(sum(np.sin(2*np.pi*f*K(.8))*np.exp(-K(.8)*e) for f,e in((410,7),(973,9),(1530,12),(2210,16)))+np.pad(fil(.1,400,5000)*2,(0,int(.8*SR)-int(.1*SR))),.05),
'chuva':lambda:(fil(3.6,900,7000)*np.minimum(1,K(3.6)/.6)*np.minimum(1,(3.6-K(3.6))/.6),.045)})
def trim(d=.5,f=2350):  # um toque de sineta de bicicleta
    k=K(d);return sum(np.sin(2*np.pi*f*m*k)*np.exp(-k*(5+m*3))/m for m in(1,1.52,2.41))*(.62+.38*np.sin(2*np.pi*27*k))*np.minimum(1,k*900)
SF.update({'sineta':lambda:(seq([(0,trim(),1),(.2,trim(.7),1)],1.),.075),'corrente':lambda:(seq([(i*.085,fil(.03,1800,6000)*np.exp(-K(.03)*120),1+.4*(i%2)) for i in range(28)],2.5),.1),
'estica':lambda:(np.sin(2*np.pi*np.cumsum(170+190*K(.45)/.45)/SR)*np.exp(-K(.45)*5)*(1+.4*np.sin(2*np.pi*43*K(.45))),.13),'folhas':lambda:(fil(.9,900,7500)*np.exp(-K(.9)*4.5)*(1+.7*np.sin(2*np.pi*19*K(.9))),.3),
'asas':lambda:(np.sign(np.sin(2*np.pi*np.cumsum(185+16*np.sin(K(1.6)*9))/SR))*np.sin(np.pi*K(1.6)/1.6)*.3,.06),
 'ganso':lambda:(sum(np.sin(2*np.pi*m*np.cumsum(430+90*np.sin(np.pi*K(.34)/.34)+40*np.sin(K(.34)*190))/SR)/m**.7 for m in(1,2,3,4,5))*np.sin(np.pi*K(.34)/.34)**.5,.05),
 'buzina':lambda:(sum(np.sin(2*np.pi*f*m*K(.95))/m for f in(349,440) for m in(1,2,3))*np.minimum(1,np.minimum(K(.95)*40,(.95-K(.95))*9)),.07),
 'coracao_':lambda:(seq([(0,sweep(70,42,.16)*np.exp(-K(.16)*14),1),(.24,sweep(62,40,.18)*np.exp(-K(.18)*13),.8)],.6),.55),
 'rolar':lambda:((lp(nz(2.6),900)-lp(nz(2.6),150))*np.sin(np.pi*K(2.6)/2.6)**.35*(1+.25*np.sin(2*np.pi*6*K(2.6))),.11),'grito':lambda:(np.sin(2*np.pi*np.cumsum(620+260*np.sin(K(.8)*4)+25*np.sin(K(.8)*60))/SR)*np.sin(np.pi*K(.8)/.8)**.6,.045)})
def trov(d=2.6):  # raio perto: estalo e ronco que some
    k=K(d);r=lp(nz(d),110)*7*np.exp(-k*1.5)*(1+.5*np.sin(2*np.pi*5.3*k)+.35*np.sin(2*np.pi*11*k));e=lp(nz(d),2500)*np.exp(-k*15)*1.6;return np.tanh(r+e)*np.minimum(1,k*400)*np.minimum(1,(d-k)/.4)
def ronco(d,f,am):k=K(d);p=np.cumsum(f*(1+.12*np.sin(2*np.pi*2.1*k)))/SR;return sum(np.sin(2*np.pi*p*m)/m for m in(1,2,3,5))*(.6+.4*np.sin(2*np.pi*am*k))*np.sin(np.pi*k/d)**.6
SF.update({'raio':lambda:(trov(),.34),'raiol':lambda:(lp(trov(2.2),320),.3),'rosna':lambda:(ronco(.8,74,27),.13),'ronrona':lambda:(ronco(1.1,92,22),.07),
'unhas':lambda:(seq([(i*.075,fil(.05,1500,6500)*np.exp(-K(.05)*90)+.5*sweep(520,260,.05)*np.exp(-K(.05)*80),1) for i in range(4)],.45),.2),
'range2':lambda:(np.sign(np.sin(2*np.pi*np.cumsum(95+70*np.sin(K(.7)*5))/SR))*np.sin(np.pi*K(.7)/.7)*(.5+.5*np.sin(2*np.pi*23*K(.7))),.045)})
def arquivo(n):  # procura na biblioteca do estilo e depois nos sons da fabrica
    import glob
    f=[x for d in(os.environ.get('GRAVACOES','gravacoes'),os.environ.get('SONS','sons')) for x in sorted(glob.glob(f'{d}/{n}-*.ogg')) if re.fullmatch(r'-\d+\.ogg',os.path.basename(x)[len(n):])]
    return f[0] if f else sys.exit('sem gravacao: '+n)
def le(f,t):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-t',str(t),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def gravada(n):  # 'k:porta-frente' ou 'k:corrida*.6': gravacao real, com o CONTATO no instante pedido
    n,_,v=n[2:].partition('*');a=le(arquivo(n),6);p=np.abs(a).max() or 1;k=max(0,int(np.argmax(np.abs(a)>.25*p))-int(.012*SR));a=a[k:k+int(3.2*SR)]/p;c=min(len(a),int(.25*SR));a[-c:]*=np.linspace(1,0,c);return a,.3*float(v or 1)
# fundo do lugar ('amb'): laco preso ao relogio do video, sem emenda entre planos seguidos, 16 dB abaixo da voz
am=[]
for a,d,n in amb:
    j=next((x for x in am if x[2]==n and abs(x[1]-a)<.02),None)
    if j:j[1]=a+d
    else:am.append([a,a+d,n])
for a,z,n in am:
    b,_,v=n.partition('*');c=le(arquivo(b),40);f=min(len(c)//4,SR)
    e=c[:-f].copy();e[:f]=e[:f]*np.sqrt(np.linspace(0,1,f))+c[-f:]*np.sqrt(np.linspace(1,0,f))  # o fim do laco entra por baixo do comeco
    i=int(a*SR);m_=int((z-a)*SR);y=e[(i+np.arange(m_))%len(e)]/np.sqrt((e**2).mean())*.0206*float(v or 1);q=min(m_//2,int(.25*SR));y[:q]*=np.linspace(0,1,q);y[-q:]*=np.linspace(1,0,q);add(a,y,1)
for x,n in fx:a,g=gravada(n) if n.startswith('k:') else SF[n]();add(x,a,g)
# ---- musica propria: valsa em 3/4. tema de duas notas (a palavra que falta) + resposta
def acord(f,d):  # sanfona
    k=K(d);v=1+.004*np.sin(2*np.pi*5.5*k);return sum(np.sin(2*np.pi*f*m*np.cumsum(v)/SR)/m**1.1*(1 if m%2 else .5) for m in range(1,8))*np.minimum(1,k/.05)*np.minimum(1,(d-k)/.08)*.5
def pizz(f,d=.5):k=K(d);return (np.sin(2*np.pi*f*k)+.5*np.sin(4*np.pi*f*k)*np.exp(-k*9)+.2*np.sin(6*np.pi*f*k)*np.exp(-k*20))*np.exp(-k*10)*np.minimum(1,k*500)
def marim(f,d=.9):k=K(d);return (np.sin(2*np.pi*f*k)*np.exp(-k*6)+.35*np.sin(2*np.pi*f*3.93*k)*np.exp(-k*22))*np.minimum(1,k*600)
def tuba(f,d=.5):k=K(d);return np.tanh(2*(np.sin(2*np.pi*f*k)+.4*np.sin(4*np.pi*f*k)))*np.exp(-k*3.5)*np.minimum(1,k*60)*np.minimum(1,(d-k)/.05)
def uke(f,d=1.):k=K(d);return sum(np.sin(2*np.pi*f*m*k)*np.exp(-k*(4+m*2.4))/m**1.2 for m in range(1,6))*np.minimum(1,k*500)
def assob(f,d):k=K(d);return np.sin(2*np.pi*np.cumsum(f*(1+.008*np.sin(2*np.pi*5.8*k)*np.minimum(1,k/.25)))/SR)*np.minimum(1,k/.05)*np.minimum(1,(d-k)/.1)
def orgao(f,d):k=K(d);return sum(np.sin(2*np.pi*f*m*k)/m for m in(1,2,3,4,6,8))*np.minimum(1,k/.06)*np.minimum(1,(d-k)/.15)*.6
def caixa(d=.09):h=nz(d);return (h-lp(h,1800))*np.exp(-K(d)*42)
for q in('acord','pizz','marim','tuba','uke','assob','orgao'):globals()[q]=functools.lru_cache(None)(globals()[q])
D_=[(50,(62,66,69)),(45,(61,64,67)),(47,(59,62,66)),(43,(59,62,67)),(50,(62,66,69)),(43,(59,62,67)),(45,(61,64,67)),(50,(62,66,69))]
DM=[(47,(59,62,66)),(43,(59,62,67)),(50,(62,66,69)),(45,(61,64,69))]
#        tempo, tempos por compasso, acordes
MO={'folga':(.40,4,[(45,(60,64,67,71)),(50,(60,65,69,72)),(43,(59,62,65,69)),(48,(59,64,67,71))]),'valsa':(.36,3,D_),'cabeca':(.40,3,D_),'marcha':(.30,4,D_),'calma':(.50,3,DM),'praia':(.34,4,[(50,(62,66,69)),(43,(59,62,67)),(45,(61,64,67)),(43,(59,62,67))]),'tensa':(.33,3,[(47,(59,62,66)),(46,(58,61,66)),(45,(57,61,64)),(46,(58,61,66))]),
'orgao':(.55,4,[(50,(62,66,69)),(43,(59,62,67)),(45,(61,64,69)),(50,(62,66,69))]),'triste':(.62,3,DM),'noite':(.58,3,[(47,(59,62,66)),(40,(55,59,64)),(43,(59,62,67)),(42,(58,61,66))]),'coracao':(.66,3,[(43,(59,62,67)),(50,(62,66,69)),(47,(59,62,66)),(45,(61,64,69))]),
'esperanca':(.44,3,[(43,(62,66,71)),(45,(61,64,69)),(50,(62,66,69)),(47,(62,66,71))]),'voo':(.36,3,[(43,(59,62,67)),(45,(61,64,69)),(47,(62,66,71)),(50,(62,66,74))])}
# cada video tem a sua musica: tom, andamento, ordem dos acordes e melodia saem do nome do arquivo
# (o YouTube cita canais com a mesma musica em muitos videos como producao em massa)
import random,hashlib
SEM=hashlib.sha1(str(TX_.get('musica') or TX_.get('arquivo','')).encode()).hexdigest();AZ=random.Random(SEM)
TRANS=AZ.choice([-4,-3,-2,-1,1,2,3,4]);AND=AZ.choice([.9,.94,.97,1.03,1.07,1.12]);H_=H;H=lambda n:H_(n+TRANS)
def progressao(ch):  # gira pares de acordes do mesmo tom e pode repetir o primeiro no fim
    c=list(ch);r=AZ.randrange(len(c));c=c[r:]+c[:r]
    if len(c)>3 and AZ.random()<.5:c[1],c[-2]=c[-2],c[1]
    return c
MO={q:(b*AND,nb,progressao(ch)) for q,(b,nb,ch) in MO.items()}
RIT=[[(0,2),(2,1)],[(0,1),(1,2)],[(0,1),(1,1),(2,1)],[(0,3)],[(0,1.5),(1.5,.5),(2,1)],[(.5,1),(1.5,1.5)]];CEL=AZ.sample(RIT,3);DES=[AZ.randrange(3) for _ in range(6)]
def melodia(ch):  # motivo de dois compassos sobre as notas do acorde, com resposta; ultimo compasso pousa
    L=[];ant=77
    for i in range(8):
        tr=ch[i%len(ch)][1];cel=[(0,3)] if i==7 else CEL[(0,1,0,2)[i%4]]
        for k,(o_,l) in enumerate(cel):
            ops=sorted((n+d for n in tr for d in(0,12,24) if 69<=n+d<=83),key=lambda n:abs(n-ant));n=ops[DES[(i%2*3+k)%6]%min(3,len(ops))];ant=n;L.append((i*3+o_,n,l))
    return L
json.dump({'semente':SEM[:10],'tom':TRANS,'andamento':AND,'melodia':[n+TRANS for _,n,_ in melodia(MO['valsa'][2])]},open('musica.json','w'))
mus.append([end,'']);m0=mix;mix=np.zeros(N+SR*6)
for (a,q),(z,_) in zip(mus,mus[1:]):
    if q=='silencio':continue
    b,nb,ch=MO[q];bar=nb*b;i=0
    def nt(t,x,g):
        if t<z-.1:add(t,x,g)
    while a+i*bar<z-.25:
        o=a+i*bar;ba,tr=ch[i%len(ch)];resto=min(bar+.3,max(.6,z-o))
        if q in('valsa','cabeca'):
            nt(o,(pizz(H(ba-12),.7) if q=='cabeca' else tuba(H(ba-12),.42)),.05 if q=='cabeca' else .035)
            for s in(1,2):
                for n in tr:nt(o+s*b,pizz(H(n)),.022)
            if q=='valsa' and i%16>=8:
                for n in tr[:2]:nt(o,acord(H(n),round(resto,2)),.006)
        elif q=='marcha':
            for s in(0,2):nt(o+s*b,tuba(H(ba-12-(5 if s else 0)),.3),.045)
            for s in(1,3):
                for n in tr:nt(o+s*b,pizz(H(n)),.024)
                nt(o+s*b,caixa(),.05)
            if i%4==3:
                for s in(2.5,3,3.25,3.5,3.75):nt(o+s*b,caixa(),.028)
            for s in range(4):nt(o+(s+.5)*b,caixa(.04),.016)
            if i%8>3:
                for s,j in((0,0),(1,1),(1.5,2),(2,2),(3,1)):nt(o+s*b,marim(H(tr[j]+12)),.036)
        elif q=='folga':  # bossa leve: baixo, violao em contratempo, marimba respondendo
            for s,n in((0,ba-12),(1.5,ba-5),(2,ba-5),(3.5,ba-12)):nt(o+s*b,pizz(H(n+(12 if n<34 else 0)),.6),.05)
            for s in((0,1.5,3) if i%2==0 else (.5,2,3.5)):
                for h,n in enumerate(tr):nt(o+s*b+h*.008,uke(H(n-(12 if h>1 else 0)),.6),.017)
            for s in range(8):nt(o+s*b/2,caixa(.035),.012 if s%2 else .02)
            for s,j,k in(((.5,3,12),(1,2,12),(2,3,12)) if i%4==0 else ((1.5,1,12),(2.5,2,12),(3,0,12)) if i%4==2 else ((3,3,12),) if i%4==1 else ((0,2,12),(.5,1,12))):nt(o+s*b,marim(H(tr[j]+k)),.034)
        elif q=='praia':
            for s,g in((0,1),(1,.6),(1.5,.8),(2.5,.8),(3,.6),(3.5,.5)):
                for h,n in enumerate(tr):nt(o+s*b+h*.012,uke(H(n+(0 if h else 12))),.026*g)
            nt(o,pizz(H(ba-12+12),.6),.04);nt(o+2*b,pizz(H(ba+7),.6),.03)
            for s,n,l in(((0,81,1.5),(2,78,1),(3,79,1)) if i%2==0 else ((0,83,1),(1,81,1),(2,78,2))):nt(o+s*b,assob(H(n),l*b),.013)
        elif q=='tensa':
            nt(o,tuba(H(ba-12),.5),.04)
            for s in range(6):nt(o+s*b/2,pizz(H(tr[(0,2,1,2,0,2)[s]]-12)),.036)
            nt(o,nota(H(tr[0]-12),resto,'pad'),.026)
        elif q=='orgao':
            for n in(ba,)+tr:nt(o,orgao(H(n),round(resto-.1,2)),.012)
            nt(o+2*b,orgao(H(tr[2]+12),round(min(2*b,max(.3,z-o-2*b)),2)),.012)
        else:  # calmas
            g={'calma':1,'triste':.95,'noite':.8,'coracao':1.05,'esperanca':1.1,'voo':1.2}[q]
            for n in tr:nt(o,nota(H(n-12),resto,'pad'),.02*g)
            nt(o,nota(H(ba-(0 if ba>45 else 0)),2.4,'piano'),.055*g)
            for s in range(1,2*nb):
                if q in('triste','noite','coracao') and s%2:continue
                nt(o+s*b/2,nota(H(tr[(s*2+i)%3]+(12 if s>3 and q!='noite' else 0)),2,'piano'),.036*g)
            if q in('esperanca','voo'):
                for s in(1,2):
                    for n in tr:nt(o+s*b,pizz(H(n)),.013)
                nt(o,acord(H(tr[1]),round(resto,2)),.006*(2 if q=='voo' else 1))
        i+=1
    # tema por cima (instrumento muda)
    if nb==3 and q not in('tensa','noite'):
        ini=8 if q in('valsa','cabeca') else 4;L=ini*bar;j=0
        while a+L<z-1:
            if j%2==0:
                for s,n,l in melodia(ch):
                    t0=a+L+s*b
                    if t0>z-.4:break
                    x=marim(H(n),1.1) if q in('valsa',) else assob(H(n),l*b*.95) if q=='cabeca' else nota(H(n),2.4,'piano')
                    nt(t0,x,{'valsa':.045,'cabeca':.012,'voo':.06}.get(q,.036))
            L+=8*bar;j+=1
ir=nz(1.4)*np.exp(-K(1.4)*4);X=len(mix)+len(ir);wet=np.fft.irfft(np.fft.rfft(mix,X)*np.fft.rfft(ir,X),X)[:len(mix)];mix+=wet/np.abs(wet).max()*np.abs(mix).max()*.22
e=np.convolve(np.abs(voz),np.ones(SR//5)/(SR//5),'same');duck=1-.45*np.clip(e/.04,0,1)
mus_=mix[:N]*duck[:N];mus_[-SR:]*=np.linspace(1,0,SR)
m=voz[:N]+m0[:N]+mus_;m=np.tanh(m*1.5)/1.5;m*=.89/np.abs(m).max()
w=wave.open('audio/mix.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
print('duração',round(end,1),'s,',len(sh),'planos')
