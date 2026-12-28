import numpy as np,soundfile as sf,os;from fala import *
os.makedirs('uh',exist_ok=True);k=abre(1)
for j,(p,v) in enumerate([("ˈʌʔˌoʊ.",.8),("ˈʌ ˌoʊ.",.75),("ˈʌ, ˌO.",.8),("ˈʌ… ˈO.",.8),(fon('Uh-oh.'),.75),(fon('Uh oh!'),.85)]):
    a,sr=k.create(p,voice=k.get_voice_style('am_puck'),speed=v,is_phonemes=True,trim=False);sf.write(f'uh/j1_0_{j}.wav',a/abs(a).max()*.85,sr);print(j,p,len(a)/sr)
