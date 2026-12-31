"""comparar.py RECEITA SAIDA.mp4 [REFERENCIA.mp4] : le o resultado com o mesmo olho da referencia e da nota item por item."""
import sys,os,json,subprocess,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ver import analisa,quadros
def junta(a,b,tol):
    b=list(b);k=0
    for x in a:
        q=[y for y in b if abs(x-y)<=tol]
        if q:b.remove(min(q,key=lambda y:abs(x-y)));k+=1
    return k
def parada(R,v):  # maior trecho quase sem movimento de cada plano (regra do canal: menos de 0,5 s)
    f=R['fps'];Q=quadros(v,108,192,f,R['dur']).mean(3);m=np.r_[0,np.abs(np.diff(Q,axis=0)).mean((1,2))];o=[]
    for i,s in enumerate(R['planos']):
        a=round(s['a']*f)+1;x=m[a:round((s['a']+s['d'])*f)];k=np.convolve(x,np.ones(round(.4*f))/round(.4*f),'same')[:len(x)]<.8*25/f;g=c=0
        for q in k:c=c+1 if q else 0;g=max(g,c)
        o.append((i+1,round(g/f,2),round(float(x.mean()),2) if len(x) else 0))
    return o
def nota(P,v,ref=None):
    A=json.load(open(P+'/receita.json'));B=analisa(v,P+'/obra/conferir',quiet=True);r=[];n=lambda k,x,t:r.append((k,round(100*max(0,min(1,x))),t))
    a,b=[s['a'] for s in A['planos'][1:]],[s['a'] for s in B['planos'][1:]];k=junta(a,b,2.2/A['fps']);n('cortes no mesmo quadro',2*k/max(1,len(a)+len(b)) if a or b else 1,f'{k} de {len(a)}; {len(b)-k} a mais')
    z=[];fu=[];co=[]
    for s in A['planos']:
        m=min(B['planos'],key=lambda q:abs(q['a']-s['a']))
        if abs(m['a']-s['a'])>.15:continue
        if s['confianca']>=.5:
            u,w=np.array(s['curva']),np.array(m['curva']);q=min(len(u),len(w))-1;e=abs(u[q,0]-w[q,0])+np.hypot(*(u[q,1:3]-w[q,1:3]));z.append(max(0,1-e/.12))
        fu.append(s['fundo']==m['fundo']);d=np.abs(np.array(s['cor']['media'])-m['cor']['media']);co.append(max(0,1-d.mean()/30))
    if z:n('movimento da camera',np.mean(z),f'{len(z)} planos medidos')
    if fu:n('enquadramento',np.mean(fu),f'{sum(fu)} de {len(fu)} planos');n('cor',np.mean(co),'media por plano')
    if A['luz']:n('claroes e escuros',2*junta([q[0] for q in A['luz']],[q[0] for q in B['luz']],2)/max(1,len(A['luz'])+len(B['luz'])),'quadro a quadro')
    if A.get('barra'):n('barra de progresso',1 if B.get('barra') else 0,'copiada' if B.get('barra') else 'faltou')
    L,M=A['legenda'],B['legenda']
    if L['tem']:
        if M['tem']:n('legenda',np.mean([max(0,1-abs(L['y']-M['y'])/.1),max(0,1-abs(L['altura']/M['altura']-1)/.5),L['maiusculas']==M['maiusculas'],bool(L['destaque'])==bool(M['destaque']),max(0,1-abs(L['palavras_por_vez']-M['palavras_por_vez'])/4)]),f"altura {L['y']:.0%} e {M['y']:.0%}; {L['palavras_por_vez']} e {M['palavras_por_vez']} palavras; letra {L['altura']:.1%} e {M['altura']:.1%}; {L['linhas']} e {M['linhas']} linhas")
        else:n('legenda',0,'faltou')
    X,Y=A['som'],B['som']
    if X['tem']:
        if not Y['tem']:n('som',0,'faltou')
        else:
            if X['falas']:
                f=np.zeros((2,int(A['dur']*10)+20))
                for i,s in enumerate((X,Y)):
                    for q in s['falas']:f[i,int(q['a']*10):int(q['z']*10)+1]=1
                n('momento das falas',(f.min(0).sum()/max(1,f.max(0).sum())),'tempo falado em comum');n('velocidade da fala',1-abs(Y['palavras_por_min']/max(1,X['palavras_por_min'])-1),f"{X['palavras_por_min']} e {Y['palavras_por_min']} palavras/min")
            t=P+'/obra/falas.txt';t=open(t).read() if os.path.exists(t) else ''
            if t:
                import re,difflib;q=lambda z:re.sub(r"[^a-z' ]",' ',z.lower()).split();a,b=q(t),q(' '.join(f['s'] for f in Y['falas']));n('voz entendida',difflib.SequenceMatcher(None,a,b).ratio(),f'{len(a)} palavras')
            if X['musica_lufs']-X['voz_lufs']>-26:n('equilibrio voz e musica',1-abs((X['musica_lufs']-X['voz_lufs'])-(Y['musica_lufs']-Y['voz_lufs']))/14,f"{X['musica_lufs']-X['voz_lufs']:.0f} e {Y['musica_lufs']-Y['voz_lufs']:.0f} dB")
    pr=parada(A,v);print('Maior pausa na imagem: %.2f s (plano %d)'%max((g,i) for i,g,_ in pr));[print(f'AVISO: plano {i} fica {g} s quase parado (movimento {q})') for i,g,q in pr if g>=.5]
    print('\nCOPIA DA EDICAO');[print(f"{q[1]:4d}%  {q[0]}: {q[2]}") for q in r];g=round(np.mean([q[1] for q in r]));print(f'{g:4d}%  TOTAL')
    h=300;w=round(h*A['w']/A['h']/2)*2
    if ref and os.path.exists(ref):
        X1,X2=[quadros(q,w,h,2,A['dur']) for q in(ref,v)];i=np.linspace(0,min(len(X1),len(X2))-1,10).astype(int);cv2.imwrite(P+'/lado-a-lado.jpg',np.vstack([np.hstack([X[j] for j in i]) for X in(X1,X2)]))
    json.dump(r,open(P+'/nota.json','w'),ensure_ascii=False);return g
if __name__=='__main__':nota(*sys.argv[1:4])
