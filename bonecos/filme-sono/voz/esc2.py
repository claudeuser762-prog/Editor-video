import json,glob,shutil,collections,subprocess
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("/home/user/sono/roteiro.js")))'],capture_output=True,text=True).stdout)
F={f'{id}_{i}':t for id,l,o in R for i,(w,t) in enumerate(l)};B=collections.defaultdict(list)
for pri,g in((0,'w0_*.jl'),(1,'w1_*.jl'),(2,'w2_*.jl'),(3,'w3_*.jl'),(4,'w4_*.jl')):
    for f in sorted(glob.glob(g)):
        for x in open(f):
            x=json.loads(x);n=x[0].split('/')[-1][:4]
            if x[3]==F[n]:B[n].append((x[1],pri==4,pri>0,x[2],x))
P={}
for n in F:
    v=sorted(B[n],key=lambda x:x[:4]);ok,_,_,_,x=v[-1]
    if not ok:print('revisar',n,x[3],'|',x[4])
    shutil.copy('tk2/'+x[0].split('/')[-1],f'/home/user/sono/audio/{n}.wav');P[n]=x[5]
json.dump(P,open('/home/user/sono/palavras.json','w'));print(len(P))
