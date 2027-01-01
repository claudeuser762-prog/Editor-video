# Mesa com toalha xadrez que cai nos lados; tampo em z=.74
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(c='#5aa86a',c2='#2f7f5a',w=2.04,d=.8,z=.74):
    nx,ny=17,7;tx0,tx1,y0,y1=-w/2,w/2,0,d;dx=w/nx;dy=d/ny;cx(0,d/2,.2,w-.04,d-.04,z-.24,mat(c2),0)
    A=mat('#fff6e6',.05,.9);B=mat(c,.07,.9);C=mat(c2,.07,.9)
    cz=lambda i,j:A if(i%2==0 and j%2==0) else (C if i%2 and j%2 else B)
    for i in range(nx):
        for j in range(ny):cx(tx0+(i+.5)*dx,y0+(j+.5)*dy,z-.03,dx,dy,.03,cz(i,j),0)
        for j in range(4):cx(tx0+(i+.5)*dx,y0-.008-.012*math.sin(i*1.1),z-.03-(j+1)*dy,dx,.016,dy,cz(i,j+1),0)
    for j in range(ny):
        for k in range(4):[cx(xx,y0+(j+.5)*dy,z-.03-(k+1)*dy,.016,dy,dy,cz(j,k+1),0) for xx in(tx0-.008,tx1+.008)]
