"""Liga o estilo toi3d na fabrica: copia o que precisa, renderiza so os fundos que mudaram."""
import os,sys,ast,json,hashlib,subprocess,glob
AQ=os.path.dirname(os.path.abspath(__file__));KIT=AQ+'/../kit/biblioteca';DESENHA=AQ+'/desenha.mjs'
os.environ['GRAVACOES']=os.path.abspath(KIT+'/som/gravacoes')
def prepara(P,W):
    if not os.path.exists(KIT+'/base/node_modules') or not os.path.exists(AQ+'/../../fabrica/.deps/blender/bin/python'):
        r=subprocess.run(['bash',AQ+'/instala.sh'])
        if r.returncode:sys.exit('a instalacao do 3D falhou')
    s=open(P+'/cenas.mjs').read();open(W+'/cenas.mjs','w').write(s.replace("'../../toi3d/","'"+os.path.abspath(AQ+'/..')+'/'))
    if not os.path.exists(W+'/vista.json'):open(W+'/vista.json','w').write('{"V":{},"ZP":{},"LEG":{}}')
def _planos(W):
    """uma impressao por plano: muda so quando mudam o lugar, a camera dele ou o que e comum"""
    s=open(W+'/fundos.py').read();a=ast.parse(s);PL=None;fu={};com=[]
    for n in a.body:
        if isinstance(n,ast.Assign) and getattr(n.targets[0],'id','')=='PLANOS':PL=n.value
        elif isinstance(n,ast.FunctionDef):fu[n.name]=ast.get_source_segment(s,n)
        else:com.append(ast.get_source_segment(s,n))
    R={};lugares={v.args[0].value for v in PL.values};geral=open(AQ+'/lugar.py').read()+''.join(com)
    def usa(f,ja):      # o corpo do lugar e tudo que ele chama
        if f in ja:return ''
        ja.add(f);return fu[f]+''.join(usa(g,ja) for g in fu if g!=f and g+'(' in fu[f])
    for k,v in zip(PL.keys,PL.values):R[k.value]=(v.args[0].value,hashlib.sha1((geral+usa(v.args[0].value,set())+ast.get_source_segment(s,v)).encode()).hexdigest()[:16])
    return R
def marca(W):return b''.join(open(f,'rb').read() for f in [W+'/cenas.mjs',W+'/fundos.py',DESENHA,AQ+'/familia.mjs'])
def fundos(W,FD,HZ,modo,ids,diz):
    R=_planos(W);O=f'{W}/{FD}';os.makedirs(O,exist_ok=True);q=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{cenas,capa}} from '{W}/cenas.mjs';console.log(JSON.stringify([Object.fromEntries(Object.entries(cenas).map(([k,c])=>[k,c.fundo??k])),capa?.fundo]))"],capture_output=True,text=True,check=True).stdout)
    falta=[i for i in ids if i not in q[0]]
    if falta:sys.exit('sem cena: '+', '.join(falta))
    P_={q[1]} if modo=='capa' else {q[0][i] for i in ids}|({q[1]} if q[1] else set())
    for i in P_:
        if i not in R:sys.exit(f'sem fundo: {i}')
    novo=lambda i:not(os.path.exists(f'{O}/{i}.ok') and open(f'{O}/{i}.ok').read()==R[i][1] and os.path.exists(f'{O}/p_{i}.json'))
    g={}
    for i in sorted(P_):
        if novo(i):g.setdefault(R[i][0],[]).append(i)
    # 70% no fundo: ele ja e levemente desfocado, e a pessoa 2D sai em tamanho cheio; comparado lado a lado, nao se ve diferenca
    E,A=(40,10) if modo=='prova' else (int(os.environ.get('ESCALA',70)),int(os.environ.get('AMOSTRAS',16)))
    def um(x):      # um lugar por processo; dois por vez usam melhor os 4 nucleos do que um so
        l,L=x;diz(f'cenario {l}: {len(L)} angulos');r=subprocess.run([AQ+'/blender','-b','-P',W+'/fundos.py','--',O,*(['2304','1296'] if HZ else ['1296','2304']),str(E),str(A),','.join(L)],capture_output=True,text=True,env={**os.environ,'PYTHONPATH':AQ,'MARCAS':json.dumps({i:R[i][1] for i in L})});return L,l,r
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(2) as x:
        for L,l,r in x.map(um,g.items()):
            for i in L:
                if f'PLANO {i}\n' not in r.stdout:sys.exit(f'FALHOU o cenario {l} ({i})\n{r.stdout[-800:]}\n{r.stderr[-2500:]}')
    return sum(map(len,g.values()))
