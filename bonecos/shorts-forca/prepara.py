import subprocess,os,json,sys
B='/home/user/filme_en/'
# --- roteiros
S={1:'g1 a1 a2 a3 b1 b2 b3 b4 c1 c2 c3 c4 d1 d2 d3 d4 e1 e2 e3 e4 e5 f1',2:'f1 f3 h1 h2 h3 h4 h5 h6 h7 i1 i2 i3 i4 j1 j2 j3 j4 j5 j6 j7',3:'k1 k2 k3 l1 l2 l3 l4 m1 m2 m3 m4 n1 n2 n3 o1',4:'g1 a1 b1 c1 c2 f1 h1 h3 j2 j5 j6 k1 k3 l1 l4 m1 m2 n2 n3'}
OP={(1,'f1'):{'pos':.7},(2,'f1'):{'mus':'comica'},(2,'j7'):{'min':2.6},(3,'o1'):{'pos':.7},(4,'f1'):{'pos':.5},(4,'j2'):{'mus':'triste','pre':.4},(4,'l4'):{'pos':1.4},(4,'m2'):{'pre':.7,'pos':.75},(4,'n2'):{'mus':'espaco','pre':.35}}
for n,l in S.items():
    d=f's{n}';os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+'/audio'):
        os.makedirs(d+'/audio')
        for f in os.listdir(B+'audio'):
            if f[0] in 'abcdefghijklmno' and f[1].isdigit():os.symlink(B+'audio/'+f,f'{d}/audio/{f}')
    open(d+'/roteiro.js','w').write('const R=Object.fromEntries(require("%sroteiro.js").map(x=>[x[0],x]));const O=%s;module.exports=%s.map(i=>[i,R[i][1],{...R[i][2],...(O[i]||{})}]);'%(B,json.dumps({i:o for (m,i),o in OP.items() if m==n}),json.dumps(l.split())))
# --- motor vertical
s=''.join(open(B+f).read()+'\n' for f in('base.js','gente.js','mundo.js','arte.js','direcao.js'))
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
Q("const x=rr()*W,y=rr()*H","const x=J.x+rr()*J.w,y=J.y+rr()*J.h")
Q("c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.68)","c.createRadialGradient(J.x+J.w/2,J.y+J.h/2,J.h*.34,J.x+J.w/2,J.y+J.h/2,J.h*.66)")
Q("c.arc(rr()*W,rr()*H,1+rr()*2.2,0,7)","c.arc(J.x+rr()*J.w,J.y+rr()*J.h,1+rr()*2.2,0,7)")
Q("cam.rotation.set(0,0,0);cam.updateProjectionMatrix()","cam.rotation.set(0,0,0);cam.setViewOffset(W,H,J.x,J.y,J.w,J.h);cam.updateProjectionMatrix()")
Q("cam.lookAt(ax,ay,0);","cam.lookAt(ax,ay,0);cam.setViewOffset(W,H,J.x,J.y,J.w,J.h);")
Q("c.translate(46,62);c.scale(k,k)","c.translate(360,176);c.scale(k,k)")
Q("const p=new Path2D();p.roundRect(0,-34,w1+w2","c.translate(-(w1+w2)/2,0);const p=new Path2D();p.roundRect(0,-34,w1+w2")
Q("if(E.pos)E.pos();","if(E.pos){c.save();const z=ZP[P0.id];if(z){c.translate(z[0],z[1]);c.scale(z[2],z[2])}E.pos();c.restore()}")
Q("fim=u>3.9","fim=false");Q("c.fillRect(-60,-60,W+120,H+120)","c.fillRect(J.x-60,J.y-60,J.w+120,J.h+120)")
Q("c.createLinearGradient(0,0,0,H*h)","c.createLinearGradient(0,J.y*.45,0,H*h)")
Q("h=5.2,z=-2.6)=>{const m=M(cor);","h=5.2,z=-2.6)=>{h+=9;const m=M(cor);")
Q("const f=box(12,.1,10,M(c1),0,-.05,1.5)","const f=box(16,.1,20,M(c1),0,-.05,6)")
Q("for(let i=0;i<14;i++)box(11.4,.012","for(let i=0;i<28;i++)box(14,.012")
Q("for(let i=0;i<5;i++){const x=((i*330+t*9)%1600)-160,y=70+(i*97)%190","for(let i=0;i<10;i++){const x=((i*330+(i>4?170:0)+t*9)%1600)-160,y=(i>4?-420:70)+(i*97)%(i>4?400:190)")
Q("brilho(-4,-136,190+sn(t*4)*14,.95)","brilho(-4,-136,105+sn(t*4)*8,.95)")
i=s.index("o1:{set:'rua',cam:q=>");j=s.index("},blur:3.5",i);s=s[:i]+"o1:{set:'rua',cam:Z(33,-.15,1.75,6.9,6.5)"+s[j+1:]
i=s.index("window.quadro=");s=s[:i]
open('vert.js','w').write(s+open('camada.js').read())
subprocess.run('npx esbuild vert.js --bundle --minify-whitespace --outfile=vert.min.js --log-level=error',shell=True,check=True)
