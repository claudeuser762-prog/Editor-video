import json,os,wave,shutil
B='/home/user/sono/';P=json.load(open(B+'palavras.json'))
def liga(a,b):
    d='s1/audio/'+b+'.wav'
    if not os.path.lexists(d):os.symlink(B+'audio/'+a+'.wav',d)
    P[b]=P[a]
ids='a4 b6 d4 d5 d7 e6 e7 i3 i4 i5 i6 j5 j8 k6 m2 m3'.split()
for f in os.listdir(B+'audio'):
    if f.endswith('.wav') and f[:2] in ids and f!='a4_0.wav':liga(f[:-4],f[:-4])
liga('d6_0','d7_0')
w=P['a4_0'];print(w);q0=.535
r=wave.open(B+'audio/a4_0.wav');sr=r.getframerate();r.readframes(int(q0*sr));x=r.readframes(10**9);o=wave.open('s1/audio/a4_0.wav','w');o.setparams(r.getparams());o.writeframes(x);o.close()
P['a4_0']=[[p,round(max(0,q-q0),2)] for p,q in w if q>=.46]
json.dump(P,open('s1/palavras.json','w'))
O={'a4':{'mus':'noite','pre':.26,'pos':.45,'sfx':[[.08,'baque']]},'b6':{'mus':'sonho','pre':.35,'pos':.5,'sfx':[[-.5,'estrela']]},'d4':{'mus':'montagem','pre':.15,'pos':.3},'d5':{'pre':.15,'pos':.55,'gap':.35},
'd7':{'pre':.15,'pos':1.05,'sfx':[[0,'vup'],[3.1,'baleia'],[4.4,'baleia']]},'e6':{'mus':'ternura','pre':.2,'pos':.35},'e7':{'pre':.2,'pos':.5},'i3':{'mus':'comica','pre':.15,'pos':.3},'i4':{'pre':.25,'pos':.45},'i5':{'pre':.25,'pos':.7},'i6':{'pre':.2,'pos':.9},
'j5':{'mus':'sonho','pre':.2,'pos':.35},'j8':{'pre':.4,'pos':.9,'sfx':[[-.8,'plim2']]},'k6':{'pre':.2,'pos':.6},'m2':{'mus':'comica','pre':.2,'pos':.4},'m3':{'pre':.2,'pos':.45}}
L={'a4':[['nar',"You haven't slept in two hundred days."]],'d7':[['nar','Night thirty-five. You speak Spanish, French, and a little bit of whale.']],'i4':[['bia',"It's two in the morning."]]}
open('s1/roteiro.js','w').write('const R=Object.fromEntries(require("%sroteiro.js").map(x=>[x[0],x]));const O=%s,L=%s;module.exports=%s.map(i=>[i,L[i]||R[i][1],{...R[i][2],...(O[i]||{})}]);'%(B,json.dumps(O),json.dumps(L),json.dumps(ids)))
