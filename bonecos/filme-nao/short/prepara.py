import subprocess,os,json,wave
B='/home/user/nao/'
P=json.load(open(B+'palavras.json'))
ids='a1 a2 a4 a6 g3 m3 m4 m5 m7 m9'.split()
for f in os.listdir(B+'audio'):
    if f.endswith('.wav') and f[:2] in ids and f!='a6_0.wav' and not os.path.lexists('s1/audio/'+f):os.symlink(B+'audio/'+f,'s1/audio/'+f)
# a6: so a terceira frase
w=[q for q in P['a6_0']];q0=[q for p,q in w if p.lower().startswith("you're") or p.lower().startswith('youre')][-1]-.06
r=wave.open(B+'audio/a6_0.wav');sr=r.getframerate();r.readframes(int(q0*sr));x=r.readframes(10**9);o=wave.open('s1/audio/a6_0.wav','w');o.setparams(r.getparams());o.writeframes(x);o.close()
P['a6_0']=[[p,round(max(0,q-q0),2)] for p,q in w if q>=q0];json.dump(P,open('s1/palavras.json','w'))
O={'a1':{'pre':.12,'pos':.25,'gap':.2},'a2':{'pre':.25,'pos':.45},'a4':{'pre':.1,'pos':.5},'a6':{'pre':.15,'pos':.6},'g3':{'pre':.25,'pos':1,'gap':.6,'sfx':[[-.95,'baque']]},'m3':{'mus':'tensa','pre':.2,'pos':1.05,'sfx':[[-1,'plim2']]},'m4':{'pre':.45,'pos':.75},'m5':{'min':4.3,'sfx':[[.05,'baque'],[.2,'vento'],[1.2,'plim2'],[2,'piano'],[3.4,'cabra']]},'m7':{'mus':'silencio','pre':.2,'pos':.5,'gap':.35},'m9':{'pre':.2,'pos':.95,'gap':.55}}
T={'a6':"You're just missing one word."}
open('s1/roteiro.js','w').write('const R=Object.fromEntries(require("%sroteiro.js").map(x=>[x[0],x]));const O=%s,T=%s;module.exports=%s.map(i=>[i,T[i]?[["nar",T[i]]]:R[i][1],{...R[i][2],...(O[i]||{})}]);'%(B,json.dumps(O),json.dumps(T),json.dumps(ids)))
s=''.join(open(B+f).read()+'\n' for f in('base.js','gente.js','mundo.js','d1.js','pecas.js','d2a.js','d2b.js','d3.js'))
def Q(a,b,n=1):
    global s
    assert s.count(a)>=1 and (n==0 or s.count(a)==n),(a,s.count(a));s=s.replace(a,b)
Q("const K=window.__K||1,W=1280,H=720","const Qz=window.__K||1,VW=1080*Qz,VH=1920*Qz;let K=1,J={x:0,y:0,w:720,h:1280};const W=1280,H=720")
Q("cv.width=W*K;cv.height=H*K","cv.width=VW;cv.height=VH")
Q("R.setPixelRatio(K);R.setSize(W,H)","R.setPixelRatio(1);R.setSize(VW,VH)")
Q("return[(q.x+1)*W/2,(1-q.y)*H/2]","return[J.x+(q.x+1)*J.w/2,J.y+(1-q.y)*J.h/2]")
Q("c.drawImage(R.domElement,0,0,W,H)","c.drawImage(R.domElement,J.x,J.y,J.w,J.h)",0)
Q("c.drawImage(R.domElement,-mg+sx,-mg*.5625+sy,W+mg*2,H+mg*1.125)","c.drawImage(R.domElement,J.x-mg+sx,J.y-mg*1.778+sy,J.w+mg*2,J.h+mg*3.556)")
Q("c.setTransform(K,0,0,K,0,0)","c.setTransform(K,0,0,K,-J.x*K,-J.y*K)",0)
Q("fillRect(0,0,W,H)","fillRect(J.x-30,J.y-30,J.w+60,J.h+60)",0)
Q("c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.68)","c.createRadialGradient(J.x+J.w/2,J.y+J.h/2,J.h*.34,J.x+J.w/2,J.y+J.h/2,J.h*.66)")
Q("cam.lookAt(ax,ay,0);","cam.lookAt(ax,ay,0);cam.setViewOffset(W,H,J.x,J.y,J.w,J.h);")
Q("c.translate(46,62);c.scale(k,k)","c.translate(360,176);c.scale(k,k)")
Q("const p=new Path2D();p.roundRect(0,-34,w1+w2","c.translate(-(w1+w2)/2,0);const p=new Path2D();p.roundRect(0,-34,w1+w2")
Q("if(E.pos)E.pos();","if(E.pos){c.save();const z=ZP[P0.id];if(z){c.translate(z[0],z[1]);c.scale(z[2],z[2])}E.pos();c.restore()}")
Q("c.fillRect(-60,-60,W+120,H+120)","c.fillRect(J.x-60,J.y-60,J.w+120,J.h+120)")
Q("c.createLinearGradient(0,0,0,H*h)","c.createLinearGradient(0,J.y*.45,0,H*h)")
Q("h=5.2,z=-2.6)=>{const m=M(cor);","h=5.2,z=-2.6)=>{h+=9;const m=M(cor);")
Q("const f=box(12,.1,10,M(c1),0,-.05,1.5)","const f=box(16,.1,20,M(c1),0,-.05,6)")
Q("for(let i=0;i<14;i++)box(11.4,.012","for(let i=0;i<28;i++)box(14,.012")
Q("for(let i=0;i<5;i++){const x=((i*330+t*9)%1600)-160,y=70+(i*97)%190","for(let i=0;i<10;i++){const x=((i*330+(i>4?170:0)+t*9)%1600)-160,y=(i>4?-420:70)+(i*97)%(i>4?400:190)")
Q("P.rect(-20,-20,W+40,H+40)","P.rect(-20,-900,W+40,H+1800)")
Q("1160 800 Z`,'#ef6f7e'","1160 1700 L120 1700 Z`,'#ef6f7e'");Q("Q636 620 640 760`","Q636 620 640 1300`")
i=s.index("window.quadro=");s=s[:i]
i=s.index("const idx=TP.sh");s=s[:i]
cam=open('/home/user/shorts/camada.js').read();cam=cam.replace("TT=s.t+q*s.d;SHx=s;","TT=s.t+q*s.d;SH=s;").replace("let SHx;","").replace("u=t-s.t;J=vista(s)","u=t-s.t;J=vista(s);SH=s")
if os.path.exists('capav.js'):cam=cam[:cam.index('window.capa=')]+open('capav.js').read()
open('v.js','w').write(s+cam)
subprocess.run('npx esbuild v.js --bundle --minify-whitespace --outfile=v.min.js --log-level=error',shell=True,check=True)
