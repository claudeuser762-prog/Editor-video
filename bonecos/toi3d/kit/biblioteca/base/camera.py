# CAMERA CONTINUA: movimentos que se somam e se sobrepoem, para a camera nunca parar nem parecer robo. Guia: CAMERA.md, na raiz.
# Aprendido em paullabs.github.io/historias-em-codigo/movimento.md. So usa Python puro: funciona no Blender e fora dele.
#   camx=Trilha(-.8,.02,[(0,2.0,1.6,pico),(1.3,2.2,-.5,suave)]);  zoom=Zoom(30,.01,[(1.2,1.8,1.4,pico)])      # 1.4 = 40% mais perto
#   def cam(t):return (camx(t),y,z),alvo,zoom(t),foco
# teste da propria ferramenta: python biblioteca/base/camera.py
import math
def bezier(x,x1,y1,x2,y2):
    if x<=0:return 0.
    if x>=1:return 1.
    a,b=0.,1.
    for _ in range(24):
        s=(a+b)/2
        if 3*(1-s)**2*s*x1+3*(1-s)*s*s*x2+s**3<x:a=s
        else:b=s
    s=(a+b)/2;return 3*(1-s)**2*s*y1+3*(1-s)*s*s*y2+s**3
pico=lambda x:bezier(x,.825,0,.15,1)        # padrao: troca de enquadramento
suave=lambda x:bezier(x,.695,0,.29,1)       # empurrao de camera, movimentos emendados
freio=lambda x:bezier(x,.35,0,0,1)          # entrada de objeto, palavra, numero
tardio=lambda x:bezier(x,1,0,.75,1)         # saida de cena
longa=lambda x:bezier(x,.37,0,.33,.98)      # deriva longa, fundo
def mola(x,passa=.03,voltas=1):             # camera: passa ate .03 e 1 volta; rosto e icone .08 a .14 e 2 ou 3; texto .04 a .06
    if x<=0:return 0.
    if x>=1:return 1.
    if x<.42:u=x/.42;return (1+passa)*(3*u*u-2*u**3)
    u=(x-.42)/.58;return 1+passa*math.cos(u*math.pi*(voltas+.5))*(1-u)**2.2
class Trilha:       # valor inicial, deriva por segundo, [(quando, dura, quanto, curva)]
    def __init__(s,comeca,deriva=0,movs=()):s.comeca,s.deriva,s.movs=comeca,deriva,list(movs)
    def __call__(s,t):return s.comeca+s.deriva*t+sum(q*c((t-w)/d) for w,d,q,c in s.movs)
class Zoom(Trilha): # lente: os movimentos multiplicam (soma no logaritmo); quanto = 1.4 aproxima 40%, .7 afasta
    def __init__(s,lente,deriva=0,movs=()):super().__init__(math.log(lente),deriva,[(w,d,math.log(q),c) for w,d,q,c in movs])
    def __call__(s,t):return math.exp(super().__call__(t))
def confere(f,dur,fps=24):
    """f(t) -> numero ou tupla. Devolve (avisos, menor vale em % entre dois picos de velocidade, segundos parados)."""
    P=[f(i/fps) for i in range(int(dur*fps)+1)];P=[p if isinstance(p,(tuple,list)) else (p,) for p in P]
    v=[math.dist(a,b)*fps for a,b in zip(P,P[1:])];m=max(v) or 1;A=[];vale=100
    K=[i for i in range(len(v)) if v[i]>.12*m and v[i]>=max(v[max(0,i-3):i+4])];K=[k for n,k in enumerate(K) if n==0 or k-K[n-1]>2]
    for a,b in zip(K,K[1:]):
        r=100*min(v[a:b+1])/min(v[a],v[b]);vale=min(vale,r)
        if r<10:A.append(f'quase para entre {a/fps:.2f} e {b/fps:.2f} s ({r:.0f}%)')
    par=mai=0
    for x in v:par=par+1 if x<.004*m else 0;mai=max(mai,par)
    if mai/fps>1:A.append(f'parada por {mai/fps:.2f} s')
    if max(v)-min(v)<.05*m:A.append('velocidade constante')
    return A,round(vale),round(mai/fps,2)
if __name__=='__main__':
    for c in(pico,suave,freio,tardio,longa,mola):assert c(0)==0 and c(1)==1 and abs(c(1e-6))<1e-2 and abs(c(.999999)-1)<1e-2,c
    assert abs(bezier(.5,.25,.25,.75,.75)-.5)<1e-6 and abs(mola(.4199)-mola(.4201))<1e-3
    assert abs(Zoom(30,0,[(0,1,1.5,pico),(1,1,1/1.5,pico)])(2)-30)<1e-9
    bom=Trilha(0,.04,[(0,2,3,pico),(1.1,2.2,-1.2,suave)]);boa=Trilha(0,.04,[(0,2,3,suave),(1.1,2.2,1.2,suave)]);ruim=Trilha(0,0,[(0,1.5,3,pico),(1.5,1.5,1.2,pico)]);robo=lambda t:t;morta=Trilha(0,0,[(0,1,3,pico)])
    print('emendada:',confere(boa,3.3));print('uma depois da outra:',confere(ruim,3));print('robo:',confere(robo,3));print('para no fim:',confere(morta,3))
    assert not confere(boa,3.3)[0] and confere(ruim,3)[0] and confere(robo,3)[0] and confere(morta,3)[0];print('tudo certo')
