# Torre redonda com parapeito de ameias; topo em z=0; r = raio; desce h metros
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','base'))
from lib3d import *
def criar(r=4.2,h=30,c='#b3a3c9',abre=()):
    cil(0,0,-h,r*.92,h-.6,mat(c,.12,.9,.8),64,r*.9);cil(0,0,-.6,r*1.02,.6,mat('#d9cbe0',.10,.9,1),64);n=26
    for j,(q,k) in enumerate(((.33,6),(.66,14),(.95,20))):
        for i in range(k):a=2*math.pi*i/k;w=2*math.pi*r*q/k*.94;cx(0,0,0,w,r*.31,.03,mat(['#e9ddea','#d9cbe0','#e2d3e2'][(i*7+k)%3],.08,.8,1.5),.012,T3((r*(q-.15)*math.cos(a),r*(q-.15)*math.sin(a),.008*(2-j)+.004*(i%2)))@Rt(math.degrees(a)+90,'Z'))   # alturas diferentes: pedras sobrepostas na mesma altura viram triangulos cinza
    for i in range(n):
        g=360*i/n
        if any(a<=g<=b for a,b in abre):continue
        a=math.radians(g);w=2*math.pi*r/n;cx(0,0,0,w*1.02,.26,.42,mat(c,.10,.9,1),.03,T3((r*.97*math.cos(a),r*.97*math.sin(a),0))@Rt(g+90,'Z'))
        if i%2:cx(0,0,.42,w*.92,.3,.26,mat('#d9cbe0',.10,.9,1),.04,T3((r*.97*math.cos(a),r*.97*math.sin(a),0))@Rt(g+90,'Z'))
