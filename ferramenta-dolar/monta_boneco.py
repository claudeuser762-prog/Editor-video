"""Extrai do motor da fabrica so o desenho 2D dos personagens e grava boneco.js."""
import re,os
A=os.path.dirname(os.path.abspath(__file__));M=A+'/../bonecos/fabrica/motor/'
b=open(M+'base.js').read().split('\n');g=open(M+'gente.js').read();p=open(M+'pecas.js').read().split('\n');d=open(M+'d1.js').read().split('\n')
def pega(L,*n):
    o=[]
    for x in n:
        a=[l for l in L if l.startswith(f'const {x}=')]
        assert len(a)==1,(x,len(a));o.append(a[0])
    return o
s=["// GERADO por monta_boneco.py a partir de bonecos/fabrica/motor. Nao editar aqui.","let c=null;const OL=4.6,NV='#1c1440';",
"const lerp=(a,b,x)=>a+(b-a)*x,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},back=(a,b,x)=>{x=cl((x-a)/(b-a))-1;return 1+2.7*x*x*x+1.7*x*x};"]
s+=pega(b,'wob','forma','el','linha','membro','mao','olho','sobr','boca')+pega(p,'rr_','quad','vinc')+pega(d,'txt')+[g]
open(A+'/boneco.js','w').write('\n'.join(s)+'\n')
