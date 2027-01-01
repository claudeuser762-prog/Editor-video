# Janela de caixilho com peitoril, moldura e vidro. Costas em y=0 (parede), base em z=0; l x a; luz = brilho do ceu no vidro
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from cenario import *
def criar(l=1.0,a=.95,nx=3,ny=3,c='#fbeed6',luz_=1.1):
    MO=pint(c,'Z',gasto=.7,var=.03,peca=.03);MX=pint(c,'X',gasto=.7,var=.03,peca=.03);luz_ and cx(0,.03,0,l,.01,a,mat('#bfe0ee',0,.2,2,luz_),0)      # luz_=0: vao aberto, mostra o que ha la fora
    [cx(s*l/2,.05,0,.03,.16,a,MO,0) for s in(-1,1)]
    for s in(-1,1):cx(s*(l/2+.04),-.02,-.02,.09,.08,a+.05,MO,.008)
    cx(0,-.02,a,l+.24,.10,.09,MX,.008);cx(0,-.05,-.07,l+.30,.18,.05,MX,.010)
    for i in range(1,nx):cx(-l/2+l*i/nx,.005,0,.028,.04,a,MO,.005)
    for i in range(1,ny):cx(0,.004,a*i/ny,l,.038,.028,MX,.005)
