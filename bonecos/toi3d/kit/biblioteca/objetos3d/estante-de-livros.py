# Estante cheia de livros coloridos; w, h em metros; n = prateleiras
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(w=1.7,h=2.4,n=6,semente=1):
    m=mat('#8a4f36',.14,.7,3);r=random.Random(semente);cx(0,.32,0,w,.04,h,mat('#5a3238',.1,.8,2),0);[cx(s*w/2,.16,0,.06,.36,h,m,.01) for s in(-1,1)];C=['#e2603f','#e8a23a','#3f8f86','#4a6ab0','#a8425f','#fff1da','#7a5ab0','#5a9a5a']
    for i in range(n+1):
        z=i*(h-.05)/n;cx(0,.16,z,w,.34,.05,m,.01)
        if i==n:break
        x=-w/2+.06
        while x<w/2-.1:
            l=r.uniform(.045,.095);a=(h/n)*r.uniform(.6,.82)
            if r.random()<.93:cx(x+l/2,.14,z+.05,l*.94,.22,a,mat(r.choice(C),.08,.7,3),.006)
            x+=l
