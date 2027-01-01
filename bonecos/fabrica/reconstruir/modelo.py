"""Um modelo para cada tipo de video.
  modelo.py aprende PASTA NOME            tira de uma reconstrucao so o jeito de editar (numeros), sem imagem, voz ou texto do original
  modelo.py usa NOME TEMA SAIDA           faz um video novo, de UM assunto, com esse modelo; sai editavel no editor
  modelo.py lista
TEMA e uma pasta com tema.json: {"assunto","titulo","planos":[{"imagem":"01.jpg","fala":"...","cartela":"...","foco":[x,y]}],"creditos":[...]}. Um plano por vaga do modelo.
Nunca mistura: a mesma imagem ou frase nao entra em dois assuntos, e cada saida usa um modelo so."""
import os,sys,re,glob,json,math,shutil,hashlib,subprocess,wave,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,A+'/../copia'];DEPS=os.path.abspath(A+'/../.deps');MODELOS=A+'/modelos'
import projeto as pj
SR=44100
curva=lambda k,p,a,b,n=25:[pj.valor(k,a+(b-1-a)*u,p) for u in np.linspace(0,1,n)]
def aprende(D,nome):
    P=json.load(open(D+'/projeto.json'));fps,W,H=P['fps'],P['w'],P['h'];T={t['id']:[i for i in t['itens'] if not i.get('oculto')] for t in P['trilhas']};C=P['cortes'];b=[{'q':0,'de':0,'ate':0,'tipo':'inicio'}]+C+[{'q':P['n'],'de':P['n'],'ate':P['n'],'tipo':'fim'}];L=[];an=P['analise'];som=an['som']
    pal=[]  # palavras faladas, com o tempo de cada uma por aproximacao dentro da frase
    for f in P['falas']:
        w=f['s'].split();pal+=[f['a']+(f['z']-f['a'])*(i+.5)/len(w) for i in range(len(w))]
    pal=np.array(pal)
    for i in range(len(b)-1):
        c=next(x for x in T['cenas'] if x['id']==f'c{i+1:03d}');a,z=c['ini'],c['fim'];K=c['kf'];p={'d':round((b[i+1]['q']-b[i]['q'])/fps,3),'tipo':'preto' if an['cenas'][i]['modo']=='preto' else c['tipo'],'entra':{'tipo':b[i]['tipo'],'d':round((b[i]['ate']-b[i]['de'])/fps,3)}}
        if c['tipo']=='imagem' and p['tipo']!='preto':
            e=np.array(curva(K.get('escala'),'escala',a,z));p['camera']={'zoom':np.round(e/e.min(),4).tolist(),'x':np.round(np.array(curva(K.get('x'),'x',a,z))-.5,4).tolist(),'y':np.round(np.array(curva(K.get('y'),'y',a,z))-.5,4).tolist(),'giro':np.round(curva(K.get('giro'),'giro',a,z),3).tolist()}
        if K.get('opacidade') and b[i]['tipo']=='fusao':p['entra']['curva']=np.round([pj.valor(K['opacidade'],q,'opacidade') for q in np.linspace(b[i]['de'],b[i]['ate'],9)],3).tolist()
        if K.get('borrao'):p['entra']['borrao']=round(max((v for q,v in K['borrao'] if q<=b[i]['ate']+2),default=0),4);p['sai_borrao']=round(max((v for q,v in K['borrao'] if q>=b[i+1]['de']-2),default=0),4)
        ef=[x for x in T['efeitos'] if x['id'].startswith(c['id']+'_')]
        if ef:p['efeitos']=[{'efeito':x['efeito'],'curva':[[round((q-a)/max(1,z-a),3),v] for q,v in x['kf']['forca']]} for x in ef]
        p['palavras']=int(((pal>=b[i]['q']/fps)&(pal<b[i+1]['q']/fps)).sum());p['textos']=sum(b[i]['q']<=t['ini']<b[i+1]['q'] for t in T['textos']+an.get('textos_na_cena',[]));L.append(p)
    # tomada unica e longa (alguem falando para a camera): vira planos de uns 4 s, trocando no fim das frases
    Z=[];a0=0
    for i,p in enumerate(L):
        a,z=b[i]['q']/fps,b[i+1]['q']/fps
        if p['tipo']!='video' or p['d']<9:Z.append(p);continue
        c=[a];cand=sorted({f['z']+.08 for f in P['falas'] if a<f['z']<z}|{t['fim']/fps for t in T['textos'] if a<t['fim']/fps<z and t.get('lido','')[-1:] in '.,!?'})
        while z-c[-1]>6.5:
            q=[x for x in cand if 2.8<=x-c[-1]<=6 and z-x>2.5];c.append(min(q,key=lambda x:abs(x-c[-1]-4.3)) if q else c[-1]+4.3)
        c.append(z)
        for j,(u,v) in enumerate(zip(c,c[1:])):Z.append({'d':round(v-u,3),'tipo':'video','entra':p['entra'] if j==0 else {'tipo':'corte','d':0},'dividido':True,'palavras':int(((pal>=u)&(pal<v)).sum()),'textos':0,**({'efeitos':p['efeitos']} if j==0 and p.get('efeitos') else {})})
    L=Z
    M={'nome':nome,'aprendido_de':{k:P['origem'][k] for k in('titulo','autor','link')},'w':W,'h':H,'fps':fps,'dur':round(P['n']/fps,2),'planos':L}
    tx=T['textos'];dur=sorted((t['fim']-t['ini'])/fps for t in tx)
    if len(tx)>=8 and pal.size and dur[len(dur)//2]<3:  # legenda que acompanha a fala
        g=max(({t['fonte'] for t in tx}),key=lambda f:sum(t['fonte']==f for t in tx));tt=[t for t in tx if t['fonte']==g];m=lambda k:float(np.median([t[k] for t in tt]));r=next((t for t in tt if t.get('caixa_palavra')),None) or next((t for t in tt if t.get('destaque')),tt[0]);ent=[]
        for u in range(6):ent.append([u,round(float(np.median([pj.valor(t['kf'].get('y'),t['ini']+u,'y')-t['kf']['y'][-1][1] for t in tt if t['fim']-t['ini']>7] or [0])),5),round(float(np.median([pj.valor(t['kf'].get('opacidade'),t['ini']+u,'opacidade') for t in tt if t['fim']-t['ini']>7] or [1])),3)])
        M['legenda']={**{k:r[k] for k in('fonte','peso','cor','destaque','contorno','cor_contorno','sombra','caixa','caixa_palavra','futuro','vao') if r.get(k) is not None},'tam':round(m('tam')/H,5),'estica':round(m('estica'),3),'y':round(float(np.median([t['kf']['y'][-1][1] for t in tt])),4),'palavras':round(float(np.mean([len(t['palavras']) for t in tt])),2),'maiusculas':sum(t['lido'].upper()==t['lido'] for t in tt)>.8*len(tt),'entrada':ent,'largura':round(float(max(t['cx'][2]-t['cx'][0] for t in tt)),3)}
    c=[t for t in tx if 'legenda' not in M]
    if c or an.get('textos_na_cena'):
        r=max(c,key=lambda t:t['tam'],default=None);M['cartela']={**({k:r[k] for k in('fonte','peso','cor','contorno','cor_contorno','estica') if r.get(k) is not None} if r else {'fonte':'Montserrat','peso':800,'cor':[255,255,255],'contorno':0}),'tam':round(r['tam']/H,5) if r else .088,'y':round(r['kf']['y'][-1][1],4) if r else .5}
    if som.get('tem'):M['som']={k:som[k] for k in('lufs','voz_lufs','musica_lufs','palavras_por_min','voz_hz','bpm','batida_forca','tom','musica_curva','bateria') if k in som};M['som']['efeitos']=[{'plano':int(np.searchsorted([x['q']/fps for x in b[1:-1]],e['t']+.05)),'som':e['som'],'forca':e['forca']} for e in som.get('efeitos',[]) if e['no_corte']]
    os.makedirs(MODELOS,exist_ok=True);json.dump(M,open(f'{MODELOS}/{nome}.json','w'),indent=1,ensure_ascii=False);return M
# ---------- usar ----------
def folga(C):  # quanto a imagem precisa sobrar para a borda nunca aparecer
    for f in np.arange(1,2.6,.01):
        if all(f*s/2*math.cos(math.radians(abs(g)))-max(abs(x),abs(y))-abs(math.sin(math.radians(g)))*.9>=.501 for s,x,y,g in C):return float(f)
    return 2.6
def confere(tema,nome,W):
    """um video, um assunto: nada repetido de outro tema"""
    if not tema.get('assunto'):raise SystemExit('tema.json sem "assunto": cada video fala de uma coisa so.')
    arq=os.path.join(W,'usados.json');U=json.load(open(arq)) if os.path.exists(arq) else {};me=[]
    for p in tema['planos']:
        for k in('imagem','fala','cartela'):
            v=p.get(k)
            if not v:continue
            h=hashlib.sha1(open(os.path.join(tema['_d'],v),'rb').read() if k=='imagem' else re.sub(r'\W','',v.lower()).encode()).hexdigest()
            if U.get(h,tema['assunto'])!=tema['assunto']:raise SystemExit(f"Mistura de assuntos: {v[:60]!r} ja foi usado no video sobre {U[h]!r}.")
            me.append(h)
    U.update({h:tema['assunto'] for h in me});return arq,U
def voz(falas,M,ob):
    S=M.get('som',{});os.makedirs(ob+'/audio',exist_ok=True);hz=S.get('voz_hz') or 150;v='af_heart' if hz>175 else 'am_puck' if hz>140 else 'am_fenrir';ppm=S.get('palavras_por_min') or 165
    json.dump({'nar':[v,float(np.clip(ppm/205,.8,1.08)),1]},open(ob+'/vozes.json','w'));R=json.dumps([[f'f{i:03d}',[['nar',t]],{}] for i,t in enumerate(falas)])
    if not os.path.exists(ob+'/roteiro.js') or open(ob+'/roteiro.js').read()!='module.exports='+R or not os.path.exists(ob+'/voz.ok'):
        for f in glob.glob(ob+'/audio/*')+glob.glob(ob+'/pal_*.json')+glob.glob(ob+'/voz.ok'):os.remove(f)
        open(ob+'/roteiro.js','w').write('module.exports='+R);n=min(4,len(falas))
        with ThreadPoolExecutor(4) as x:o=list(x.map(lambda i:subprocess.run([sys.executable,A+'/../motor/voz.py',DEPS,str(i),str(n)],capture_output=True,text=True,cwd=ob),range(n)))
        for q in o:
            if q.returncode:raise SystemExit(q.stderr[-900:])
            for l in q.stdout.split('\n'):
                if 'REVISAR' in l:print(l)
        open(ob+'/voz.ok','w').write('1')
    pal={};[pal.update(json.load(open(f))) for f in glob.glob(ob+'/pal_*.json')];o=[]
    for i,t in enumerate(falas):
        w=wave.open(f'{ob}/audio/f{i:03d}_0.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768;sr=w.getframerate();a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar',str(SR),'-f','f32le','-'],input=a.tobytes(),capture_output=True,check=True).stdout,np.float32)
        W=t.split();ts=[max(0,q[1]) for q in pal.get(f'f{i:03d}_0',[])];ts=np.interp(np.linspace(0,1,len(W)),np.linspace(0,1,len(ts)),ts) if len(ts)>1 else np.linspace(0,len(a)/SR,len(W)+1)[:-1];o.append((a,W,list(map(float,ts))))
    return o
def usa(nome,td,D):
    import som,ver;M=json.load(open(f'{MODELOS}/{nome}.json'));td,D=map(os.path.abspath,(td,D));tema=json.load(open(td+'/tema.json'));tema['_d']=td;fps,W,H=M['fps'],M['w'],M['h'];V=[p for p in M['planos'] if p['tipo']!='preto'];Q=tema['planos']
    if len(Q)!=len(V):raise SystemExit(f'O modelo "{nome}" tem {len(V)} planos e o tema tem {len(Q)}. Palavras por plano no modelo: {[p["palavras"] for p in V]}')
    reg,U=confere(tema,nome,MODELOS);ob=D+'/obra';os.makedirs(ob,exist_ok=True);os.makedirs(D+'/midia',exist_ok=True);os.makedirs(D+'/som',exist_ok=True);tf=[i for i,q in enumerate(Q) if q.get('fala')];F=dict(zip(tf,voz([Q[i]['fala'] for i in tf],M,ob) if tf else []))
    # tempo: o do modelo, esticado so o que a fala precisar
    pl=[];j=0;t=0
    for p in M['planos']:
        e=p['entra'];d=p['d'];q=None
        if p['tipo']!='preto':
            q=j;j+=1
            if q in F:d=max(d if len(F)<len(V)*.5 else min(d,len(F[q][0])/SR+.5),len(F[q][0])/SR+.22);  # plano narrado segue a fala
            if d>p['d']*1.45 and d>4:print(f'AVISO: plano {q+1} ficou com {d:.1f}s (no modelo, {p["d"]:.1f}s); encurte a fala')
        pl.append((p,q,t,t+round(d*fps)));t+=round(d*fps)
    n=t;itens=[];efs=[];cortes=[];zs=[max(c['zoom'])/min(c['zoom'])-1 for c in(p.get('camera') for p in V) if c and max(c['zoom'])>1.01];pz=float(np.clip(np.median(zs) if zs else .08,.05,.16));k=0
    for i,(p,q,a,b) in enumerate(pl):
        e=p['entra'];m=round(e['d']*fps/2) if e['tipo']=='fusao' else 0;prox=pl[i+1][0]['entra'] if i+1<len(pl) else {'tipo':'fim','d':0};m2=round(prox['d']*fps/2) if prox['tipo']=='fusao' else 0;ini,fim=max(0,a-m),min(n,b+m2);id_=f'c{i+1:03d}'
        if i:cortes.append({'q':a,'tipo':e['tipo'],'de':ini,'ate':min(n,a+m)})
        if q is None:
            cv2.imwrite(D+'/midia/preto.png',np.zeros((8,8,3),np.uint8));itens.append({'id':id_,'tipo':'imagem','ini':ini,'fim':fim,'arq':'midia/preto.png','w':W,'h':H,'kf':{}});continue
        c=p.get('camera');u=np.linspace(0,1,25);parada=c and max(c['zoom'])-1<.01 and np.ptp(c['x'])<.01 and np.ptp(c['y'])<.01
        if not c or parada:  # filmagem no modelo: camera calma, no passo medido nas outras cenas, sem repetir a direcao
            s=1+float(np.clip(max(pz,.04*(b-a)/fps),.08,.24))*(u if k%2==0 else 1-u);lado=(1,-1,0)[k%3];C=np.stack([s,lado*.04*(u-.5),(0,.025,-.025)[k%3]*(u-.5),u*0],1);k+=1
        else:C=np.stack([c['zoom'],np.array(c['x'])-np.mean(c['x'])*(abs(np.mean(c['x']))<.02),c['y'],c['giro']],1)
        f=folga(C);im=cv2.imread(os.path.join(td,Q[q]['imagem']))
        if im is None:raise SystemExit('nao abri '+Q[q]['imagem'])
        w,h=round(W*f/2)*2,round(H*f/2)*2;fx,fy=Q[q].get('foco',[.5,.42]);r=max(w/im.shape[1],h/im.shape[0])/Q[q].get('aproxima',1.) if Q[q].get('aproxima',1)<1 else max(w/im.shape[1],h/im.shape[0])*Q[q].get('aproxima',1.);z=cv2.resize(im,(max(w,round(im.shape[1]*r)),max(h,round(im.shape[0]*r))),interpolation=cv2.INTER_AREA if r<1 else cv2.INTER_CUBIC);x0=int(np.clip(fx*z.shape[1]-w/2,0,z.shape[1]-w));y0=int(np.clip(fy*z.shape[0]-h/2,0,z.shape[0]-h));cv2.imwrite(f'{D}/midia/{id_}.jpg',z[y0:y0+h,x0:x0+w],[1,93])
        if r>2.2:print(f'AVISO: imagem do plano {q+1} e pequena e foi ampliada {r:.1f} vezes')
        J=fim-ini;v=lambda col:np.interp(np.linspace(0,1,J),u,C[:,col]);K={'escala':pj.simplifica(v(0),ini,.0008),'x':pj.simplifica(.5+v(1),ini,.0004),'y':pj.simplifica(.5+v(2),ini,.0004),'giro':pj.simplifica(v(3),ini,.02),'ganho':[[ini,1]],'opacidade':[[ini,1]]}
        if m:cv_=e.get('curva') or np.linspace(0,1,9).tolist();K['opacidade']=[[int(ini+x*2*m),float(y)] for x,y in zip(np.linspace(0,1,len(cv_)),cv_)];K['opacidade'][0][1]=0;K['opacidade'][-1][1]=1
        bo=[]
        if m and e.get('borrao'):bo+=[[ini,e['borrao']],[ini+2*m,0]]
        if m2 and p.get('sai_borrao'):bo+=[[fim-2*m2,0],[fim-1,p['sai_borrao']]]
        if bo:K['borrao']=bo
        if e['tipo']=='preto' or prox['tipo']=='preto' or p.get('entra',{}).get('tipo')=='inicio' and M['planos'][0]['tipo']=='preto':
            dd=min(round(.35*fps),J//3);fo=([[ini,1],[ini+dd,0]] if e['tipo']=='preto' else [[ini,0]])+([[fim-1-dd,0],[fim-1,1]] if prox['tipo']=='preto' else []);efs.append({'id':id_+'_escuro','tipo':'efeito','efeito':'escuro','ini':ini,'fim':fim,'kf':{'forca':fo}})
        for x in p.get('efeitos',[]):
            if x['efeito']=='claro' and max(y for _,y in x['curva'])>.25:efs.append({'id':id_+'_claro','tipo':'efeito','efeito':'claro','ini':ini,'fim':fim,'kf':{'forca':[[int(ini+g*J),y] for g,y in x['curva']]}})
        itens.append({'id':id_,'tipo':'imagem','ini':ini,'fim':fim,'arq':f'midia/{id_}.jpg','w':w,'h':h,'kf':K})
    # textos
    tx=[];mede=lambda it:pj.desenha_texto(it)[0].shape[1]-2*it['tam']*.45;L=M.get('legenda')
    if F and not L:L={'fonte':'Montserrat','peso':800,'cor':[255,255,255],'destaque':[255,210,63],'contorno':.12,'cor_contorno':[0,0,0],'tam':.036 if H>W else .055,'estica':1,'y':.76 if H>W else .88,'palavras':3 if H>W else 6,'maiusculas':False,'entrada':[],'largura':.86}  # regra do canal: video narrado tem legenda
    for i,(p,q,a,b) in enumerate(pl):
        if q is None:continue
        if q in F:
            _,ws,ts=F[q];g=[];x=0;base={k_:L[k_] for k_ in('fonte','peso','cor','destaque','contorno','cor_contorno','sombra','caixa','caixa_palavra','futuro','vao') if L.get(k_) is not None};base.update(tam=round(L['tam']*H,2),estica=L['estica'],entrelinha=1.2)
            alvo=max(1,round(L['palavras']+.4));lar=max(.62,min(.9,L['largura']))*W
            while x<len(ws):
                y=x+1
                while y<len(ws) and y-x<alvo and ws[y-1][-1] not in '.!?,;:' and mede({**base,'palavras':[{'s':w_.upper() if L['maiusculas'] else w_} for w_ in ws[x:y+1]],'linhas':[y+1-x]})<=lar:y+=1
                g.append((x,y));x=y
            for o,(x,y) in enumerate(g):
                s=a+3+round(ts[x]*fps);f_=a+3+round(ts[g[o+1][0]]*fps) if o+1<len(g) else min(b-1,a+3+round(len(F[q][0])/SR*fps)+4);f_=max(s+2,f_);P_=[{'s':ws[j_].upper() if L['maiusculas'] else ws[j_],'acende':s if j_==x else a+3+round(ts[j_]*fps),'apaga':f_ if j_==y-1 else a+3+round(ts[j_+1]*fps)} for j_ in range(x,y)];it={**base,'palavras':P_,'linhas':[y-x],'id':f't{len(tx)+1:03d}','tipo':'texto','usar':'texto','ini':s,'fim':f_};yy=L['y'];en=[e_ for e_ in L['entrada'] if e_[0]<f_-s] or [[0,0,1]];it['kf']={'x':[[s,.5]],'y':[[s+e_[0],yy+e_[1]] for e_ in en],'opacidade':[[s+e_[0],e_[2]] for e_ in en],'escala':[[s,1]],'giro':[[s,0]]};tx.append(it)
        if Q[q].get('cartela'):
            C_=M.get('cartela') or {'fonte':'Montserrat','peso':700,'cor':[255,255,255],'contorno':0,'tam':.055,'y':.5};ws=Q[q]['cartela'].split();s,f_=a+round(.2*fps),b-round(.15*fps);it={k_:v_ for k_,v_ in C_.items() if k_ not in('y','tam')};it.update(tam=C_['tam']*H*Q[q].get('cartela_tam',1),entrelinha=1.25,palavras=[{'s':w_} for w_ in ws],linhas=[len(ws)],id=f't{len(tx)+1:03d}',tipo='texto',usar='texto',ini=s,fim=f_)
            it.setdefault('sombra',{'cor':[0,0,0],'op':.75,'borra':.16,'dx':0,'dy':.04})
            if mede(it)>W*.84 and len(ws)>1:h_=min(range(1,len(ws)),key=lambda h_:abs(len(' '.join(ws[:h_]))-len(' '.join(ws[h_:]))));it['linhas']=[h_,len(ws)-h_]
            while mede(it)>W*.86:it['tam']*=.95
            dd=min(round(.3*fps),(f_-s)//3);y=Q[q].get('cartela_y',C_['y'])-(it['tam']*.6/H if len(it['linhas'])>1 else 0);it['kf']={'x':[[s,.5]],'y':[[s,y]],'escala':[[s,1.0],[f_-1,1.05]],'opacidade':[[s,0],[s+dd,1],[f_-1-dd,1],[f_-1,0]],'giro':[[s,0]]};tx.append(it)
    # som: voz, musica e efeitos proprios, no ritmo e no volume do modelo
    S=M.get('som') or {'lufs':-16,'voz_lufs':-18,'musica_lufs':-34,'bpm':92,'tom':[2,'maior'],'bateria':.1,'batida_forca':.1};dur=n/fps;N=int(dur*SR);fv=np.zeros(N,np.float32);falas=[]
    for i,(p,q,a,b) in enumerate(pl):
        if q in F:x=F[q][0];s=int((a+3)/fps*SR);x=x[:N-s];fv[s:s+len(x)]+=x;falas.append({'a':round(s/SR,2),'z':round((s+len(x))/SR,2),'s':Q[q]['fala']})
    tem=np.abs(fv).max()>0;mu=som.musica(dur,S['bpm'] or 92,*S['tom'],S.get('musica_curva') if not tem else None,S.get('bateria',0),S.get('batida_forca',0))[:N].astype(np.float32);ef=np.zeros(N)
    for i,(p,q,a,b) in enumerate(pl):
        for e in [e for e in S.get('efeitos',[]) if e['plano']==i][:1]:x=som.EF[e['som']]();som.poe(ef,a/fps,x/np.abs(x).max(),.1*min(1.2,.5+e['forca']))
    pouca=tem and sum(x_['z']-x_['a'] for x_ in falas)<.4*dur and S['musica_lufs']>S['voz_lufs']-8
    if pouca:  # trailer: musica forte, que abaixa so quando alguem fala
        on=np.zeros(N//441+1,np.float32)
        for x_ in falas:on[max(0,int((x_['a']-.25)*100)):int((x_['z']+.3)*100)]=1
        on=np.convolve(np.pad(on,20,'edge'),np.ones(41)/41,'valid');mu=mu*np.interp(np.arange(N),np.arange(len(on))*441,10**(-11*on/20)).astype(np.float32)
    A0=[('voz','Voz',fv*10**((-17-ver.lufs(fv))/20) if tem else None),('musica','Musica',mu*10**(((-17+float(np.clip(S['musica_lufs']-S['voz_lufs'],-20,-11)) if tem and not pouca else -18)-ver.lufs(mu))/20)),('efeitos','Efeitos',ef if np.abs(ef).max()>0 else None)];soma=sum(x for _,_,x in A0 if x is not None);g=10**((-17.2-ver.lufs(soma))/20);g=min(g,.93/np.abs(soma*1.).max()) if np.abs(soma).max()*g>1.6 else g;AU=[]
    # um limitador so para todas as faixas: a soma nunca estoura
    pk=np.abs(soma)*g;blo=441;env=np.array([pk[i:i+blo].max() for i in range(0,N,blo)]);red=np.minimum(1,.9/np.maximum(env,1e-6));red=np.minimum.reduce([np.roll(red,d) for d in range(-3,4)]);red=np.convolve(np.pad(red,4,'edge'),np.ones(9)/9,'valid');rg=np.interp(np.arange(N),np.arange(len(red))*blo+blo/2,red)*g
    for id_,no,x in A0:
        if x is None:continue
        y=(x*rg)[None].repeat(2,0);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-sample_fmt','s16','-c:a','flac',f'{D}/som/{id_}.flac'],input=np.ascontiguousarray(y.T,np.float32).tobytes(),check=True);AU.append({'id':id_,'nome':no,'arq':f'som/{id_}.flac','lufs':round(ver.lufs(y[0]),1),'kf':{'volume':[[0,1]]}})
    P={'app':'reconstrucao','v':1,'w':W,'h':H,'fps':fps,'n':n,'origem':{'arquivo':'','titulo':tema['titulo'],'autor':'','link':'','autorizado':'material proprio ou livre: '+'; '.join(tema.get('creditos',[])),'modelo':nome,'assunto':tema['assunto']},'cortes':cortes,'trilhas':[{'id':'cenas','nome':'Cenas','itens':itens},{'id':'elementos','nome':'Elementos','itens':[]},{'id':'efeitos','nome':'Efeitos','itens':efs},{'id':'textos','nome':'Textos','itens':tx}],'audio':AU,'falas':falas,'analise':{},'correcoes':[]}
    pj.salva(P,D);pj.renderiza(P,D,D+'/video.mp4');json.dump(U,open(reg,'w'),indent=0)
    for i in tx:L_,ox,oy=pj.desenha_texto(i);i['cx']=[round(float(v),4) for v in(max(0,.5-L_.shape[1]/2/W),max(0,i['kf']['y'][-1][1]-oy/H),min(1,.5+L_.shape[1]/2/W),min(1,i['kf']['y'][-1][1]+(L_.shape[0]-oy)/H))]
    pj.salva(P,D);import empacota;empacota.empacota(D,D+'/pacote.zip')
    # folha: um quadro no meio de cada plano
    T=[];k=300/max(W,H);w,h=round(W*k/2)*2,round(H*k/2)*2
    for p,q,a,b in pl:T.append(next(pj.quadros(D+'/video.mp4',(a+b)//2,(a+b)//2+1,fps,w,h)).copy())
    c=6 if H>W else 5;T+=[T[0]*0]*(-len(T)%c);cv2.imwrite(D+'/folha.jpg',np.vstack([np.hstack(T[i:i+c]) for i in range(0,len(T),c)]));print(f"pronto: {D}/video.mp4  {dur:.1f} s, {len(pl)} planos, assunto: {tema['assunto']}, modelo: {nome}");return P
if __name__=='__main__':
    a=sys.argv[1:]
    if a[:1]==['aprende']:m=aprende(os.path.abspath(a[1]),a[2]);print(f"modelo {a[2]}: {len(m['planos'])} planos, {m['dur']} s, legenda {'sim' if 'legenda' in m else 'nao'}, palavras por plano {[p['palavras'] for p in m['planos']]}")
    elif a[:1]==['usa']:usa(*a[1:4])
    else:
        for f in sorted(glob.glob(MODELOS+'/*.json')):
            if not f.endswith('usados.json'):m=json.load(open(f));print(m['nome'],'|',f"{m['w']}x{m['h']}",'|',m['dur'],'s |',len(m['planos']),'planos | aprendido de:',m['aprendido_de']['titulo'])
