import json,glob,shutil,collections
B=collections.defaultdict(list)
for f in glob.glob('c_*.jl'):
    for x in open(f):
        x=json.loads(x);n=x[0][3:7]
        if x[1] and not(n in('g4_0','f2_0') and f!='c_x.jl'):B[n].append(x)
for n,v in B.items():
    v.sort(key=lambda x:-(x[2]+(.03 if x[0][8]=='0' else 0)));shutil.copy(v[0][0],f'/home/user/filme_en/audio/{n}.wav')
shutil.copy('at/h6_0_5.wav','/home/user/filme_en/audio/h6_0.wav');print(len(B)+1)
