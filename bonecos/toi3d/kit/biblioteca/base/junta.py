# Montagem do quadro: sombra de contato, luz do lugar nos personagens (tom) e brilho de fogo ou lampada.
import numpy as np
from PIL import Image,ImageFilter,ImageChops,ImageDraw
A=lambda f:Image.open(f).convert('RGBA');op=Image.alpha_composite
def contato(im,L,cor=(44,18,82)):
    s=Image.new('L',im.size,0)
    for x,y,rx,ry,a in L:q=Image.new('L',im.size,0);ImageDraw.Draw(q).ellipse((x-rx,y-ry,x+rx,y+ry),fill=a);s=ImageChops.lighter(s,q.filter(ImageFilter.GaussianBlur(ry*.7)))
    c=Image.new('RGBA',im.size,cor+(255,));c.putalpha(s);return op(im,c)
def tom(im,mul,luz=None):   # luz do lugar; luz=(x,y,raio,cor,forca)
    a=np.asarray(im).astype(float);rgb=a[...,:3]*mul
    if luz:
        x,y,r,c,f=luz;Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]];g=np.exp(-((X-x)**2+(Y-y)**2)/(2*r*r))[...,None];rgb=a[...,:3]*(np.array(mul)*(1-g*f)+np.array(c)*g*f)
    a[...,:3]=rgb;return Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
def brilho(im,x,y,r,cor,f):
    a=np.asarray(im).astype(float)/255;Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]];g=(np.exp(-((X-x)**2+(Y-y)**2)/(2*r*r))*f)[...,None]*np.array(cor)/255;a[...,:3]=1-(1-a[...,:3])*(1-g);return Image.fromarray((a.clip(0,1)*255).astype(np.uint8),'RGBA')
