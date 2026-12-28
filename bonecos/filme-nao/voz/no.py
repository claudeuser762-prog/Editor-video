import sys,numpy as np,soundfile as sf;from fala import *
k=abre(1);i=int(sys.argv[1]);n=0
print(fon('No.'),fon('No, sir.'),fon('Oh no.'))
for w,v in(('voce','am_puck'),('pai',{'am_michael':.55,'am_eric':.45})):
    for ph in('nˈO.','nˈO!','nˈoʊ.','nˌO.','nˈO,','nˈO…'):
        for s in(.7,.8,.9,1.0):
            n+=1
            if n%3!=i:continue
            st=v if isinstance(v,str) else sum(k.get_voice_style(a)*p for a,p in v.items())
            a,sr=k.create(ph,voice=st,speed=s,is_phonemes=True,trim=False);sf.write(f'no/{w}_{n}.wav',np.asarray(a,np.float32)/np.abs(a).max()*.85,sr);
            print(w,n,ph,s)
