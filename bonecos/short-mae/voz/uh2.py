import numpy as np,soundfile as sf,os;from fala import *
os.makedirs('uh2',exist_ok=True);k=abre(2);st=k.get_voice_style('am_puck')
def f(p,v):
    a,sr=k.create(p,voice=st,speed=v,is_phonemes=True,trim=False);q=np.where(abs(a)>.02*abs(a).max())[0];a=a[q[0]:q[-1]+1].copy();n=int(.012*sr);a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n);return a/abs(a).max(),sr
def pit(a,r):return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
j=0
for p1 in("ˈʌ!","ˈʌ."):
  for p2 in("ˈO.","ˈO!"):
    for r1,r2 in((1.12,.94),(1.05,.9)):
        a,sr=f(p1,1.15);b,_=f(p2,.95);x=np.concatenate([pit(a,r1)[:int(.17*sr)]*.9,np.zeros(int(.07*sr)),pit(b,r2),np.zeros(int(.15*sr))]);m=int(.02*sr);e=min(len(pit(a,r1)),int(.17*sr));x[e-m:e]*=np.linspace(1,0,m)
        sf.write(f'uh2/j1_0_{j}.wav',(x*.85).astype(np.float32),sr);print(j,p1,p2,r1,round(len(x)/sr,2));j+=1
