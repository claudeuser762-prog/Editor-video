import sys,json,subprocess,soundfile as sf;from fala import *
P,N=map(int,sys.argv[1:3]);so=sys.argv[3:]
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("/home/user/mae/roteiro.js")))'],capture_output=True,text=True).stdout)
Q={'nar':('am_fenrir',.93,1),'voce':('am_puck',1.0,1),'mae':('af_bella',1.0,1),'bia':('af_heart',.98,1.13),
'pai':({'am_michael':.55,'am_eric':.45},.98,.97),'sol':({'bm_george':.6,'am_onyx':.4},.9,.86),'dona':('af_sarah',1.0,1.0),'homem':('am_liam',1.0,1.0),'fone':('af_nova',1.08,1.0),'aero':('af_jessica',1.0,1.0),'rep':('af_kore',1.05,1.0),'padre':('bm_george',.95,.95),'guarda':('am_onyx',1.0,1.0),'chefe':('am_echo',1.02,.95)}
F=[(f'{id}_{i}',w,t,o.get('v',1)) for id,l,o in R for i,(w,t) in enumerate(l)]
if so:F=[f for f in F if f[0] in so]
k=abre(1)
for n,w,t,vv in F[P::N]:
    v,s,tom=Q[w]
    for j,m in enumerate((1,.94,.87)):
        a,sr=fala(k,v,t,s*m*vv/tom);x=np.arange(0,len(a)-1,tom);a=np.interp(x,np.arange(len(a)),a).astype(np.float32)
        sf.write(f'tk/{n}_{j}.wav',a/np.abs(a).max()*.85,sr)
