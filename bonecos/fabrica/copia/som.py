"""musica e efeitos proprios, no mesmo ritmo, tom e volume da referencia (nada do audio original e usado)"""
import numpy as np
SR=44100;rng=np.random.default_rng(5)
K=lambda d:np.arange(int(d*SR))/SR
def lp(x,f):X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
nz=lambda d:rng.normal(size=int(d*SR))
def sw(a,b,d):k=K(d);return np.sin(2*np.pi*(a*k+(b-a)*k*k/2/d))
H=lambda n:440*2**((n-69)/12)
EF={'baque':lambda:sw(120,42,.5)*np.exp(-K(.5)*8)+lp(nz(.5),500)*np.exp(-K(.5)*18)*1.5,'vup':lambda:(lp(nz(.38),3200)-lp(nz(.38),450))*np.sin(np.pi*K(.38)/.38)**2*2,'clique':lambda:(lambda h:h-lp(h,1800))(nz(.06))*np.exp(-K(.06)*90),
'pop':lambda:sw(420,950,.1)*np.exp(-K(.1)*28),'ding':lambda:sum(np.sin(2*np.pi*f*K(.9))*np.exp(-K(.9)*(4+i*3))/(i+1) for i,f in enumerate((1319,2637,3960)))}
def poe(m,t,x,g):
    i=int(t*SR);x=x[:max(0,len(m)-i)];m[i:i+len(x)]+=x*g
def musica(d,bpm,tom,modo,curva,bateria,forca):
    m=np.zeros(int(d*SR)+SR*3);b=60/bpm
    while b<.4:b*=2
    while b>.95:b/=2
    R=48+tom if tom<7 else 36+tom;es=(0,2,3,5,7,8,10) if modo=='menor' else (0,2,4,5,7,9,11);gr=(0,5,2,6) if modo=='menor' else (0,4,5,3);n=lambda i:R+12*(i//7)+es[i%7];t=0;c=0
    while t<d:
        g=gr[c%4];ac=[n(g+q) for q in(0,2,4)];du=4*b
        for x in ac:
            k=K(du+.5);poe(m,t,sum(np.sin(2*np.pi*H(x+12)*z*k+i) for i,z in enumerate((.997,1,1.004)))*np.minimum(1,k/.4)*np.minimum(1,(du+.5-k)/.5),.05)
        for q in range(4):
            if q in(0,2):k=K(b*1.6);poe(m,t+q*b,np.tanh(1.5*np.sin(2*np.pi*H(ac[0]-12)*k))*np.exp(-k*2.6)*np.minimum(1,k*200),.2)
            for z in(0,.5):k=K(1.1);nn=ac[(q*2+int(z*2)+c)%3]+24;poe(m,t+(q+z)*b,(np.sin(2*np.pi*H(nn)*k)+.3*np.sin(4*np.pi*H(nn)*k))*np.exp(-k*6)*np.minimum(1,k*400),.055)
            if bateria>.35 and forca>.15:
                if q in(0,2):poe(m,t+q*b,sw(130,45,.3)*np.exp(-K(.3)*13),.32*bateria+.1)
                else:poe(m,t+q*b,lp(nz(.18),5000)*np.exp(-K(.18)*26),.09*bateria+.03)
                for z in(0,.5):h=nz(.05);poe(m,t+(q+z)*b,(h-lp(h,6000))*np.exp(-K(.05)*90),.05)
        t+=du;c+=1
    m=m[:int(d*SR)];q=np.array(curva or [1]);return m*np.interp(np.arange(len(m))/SR,np.arange(len(q))*.5+.25,np.clip(q,0,1.6))
