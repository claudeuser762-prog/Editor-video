import subprocess
f=open('../vert.js').read();f=f[:f.index('// enquadramento vertical por plano')]
B='/home/user/sono/'
s=''.join(open(B+x).read()+'\n' for x in('base.js','gente.js','mundo.js','d1.js','d2.js','d3.js'))
a="const K=window.__K||1,W=1280,H=720";assert a in s
s=s.replace(a,"let K=1;const VW=1080,VH=1920,W=1280,H=720").replace("cv.width=W*K;cv.height=H*K","cv.width=VW;cv.height=VH")
c=open('comum.js').read()
open('b_forca.js','w').write(f+c+open('forca.js').read()+'window.pronto=1;');open('b_sono.js','w').write(s+c+open('sono.js').read()+'window.pronto=1;')
for n in('forca','sono'):subprocess.run(f'npx esbuild b_{n}.js --bundle --minify-whitespace --outfile={n}.min.js --log-level=error',shell=True,check=True)
