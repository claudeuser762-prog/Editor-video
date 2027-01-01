"""ler.py VIDEO PASTA [--autorizado "quem autorizou ou qual a licenca"] : transforma um video pronto em projeto de edicao editavel."""
import os,sys,glob,json,time,subprocess,argparse,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
import projeto as pj,cenas,textos,karaoke
def tempo(t,m):print(f'[{time.time()-t:5.0f} s] {m}',flush=True)
def movimento(F,cortes):
    """quanto a imagem andou entre dois quadros (0..1 da tela), para saber se um texto parado esta por cima da cena"""
    g=[cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(160,160)).astype(np.float32) for f in F[::3]];jan=cv2.createHanningWindow((160,160),cv2.CV_32F)
    def mov(a,z):
        c=[0]+cortes+[len(F)];i=max(q for q in c if q<=a+2);j=min(q for q in c if q>i);a,z=max(a,i),min(z,j-1)
        if z-a<6:return 0
        r=0
        for b in np.linspace(a,z,4).astype(int)[1:]:
            (x,y),cf=cv2.phaseCorrelate(g[a//3],g[min(len(g)-1,b//3)],jan);r=max(r,np.hypot(x,y)/160 if cf>.12 else 0)
        # zoom: compara o centro e as bordas
        p=cv2.goodFeaturesToTrack(g[a//3].astype(np.uint8),120,.01,5)
        if p is not None and len(p)>20:
            q,s,_=cv2.calcOpticalFlowPyrLK(g[a//3].astype(np.uint8),g[min(len(g)-1,z//3)].astype(np.uint8),p,None);k=s.ravel()==1
            if k.sum()>15:
                M,inl=cv2.estimateAffinePartial2D(p[k],q[k],ransacReprojThreshold=1.5)
                if M is not None and inl.mean()>.5:r=max(r,abs(np.hypot(M[0,0],M[1,0])-1)*.5)
        return r
    return mov
def main():
    ap=argparse.ArgumentParser();ap.add_argument('video');ap.add_argument('pasta');ap.add_argument('--autorizado',default='');ap.add_argument('--titulo',default='');ap.add_argument('--autor',default='');ap.add_argument('--link',default='');a=ap.parse_args();t=time.time();D=os.path.abspath(a.pasta);os.makedirs(D+'/midia',exist_ok=True)
    # um video por pasta: nunca mistura dois assuntos no mesmo projeto
    import hashlib;hv=hashlib.sha1(open(a.video,'rb').read()).hexdigest();fv=D+'/video.sha1'
    if os.path.exists(fv) and open(fv).read()!=hv:raise SystemExit('Esta pasta ja e de outro video. Use uma pasta nova para cada video.')
    open(fv,'w').write(hv)
    for m in glob.glob(D+'/midia/*'):os.remove(m)
    I=pj.ffprobe(a.video);v=[s for s in I['streams'] if s['codec_type']=='video'][0];x,y=map(int,v['avg_frame_rate'].split('/'));fps=x/max(y,1);fps=fps if 10<=fps<=61 else 30.
    for c in(24,25,30,50,60):
        if abs(fps-c)<.004:fps=c
    W,H=int(v['width']),int(v['height']);rot=next((abs(int(s.get('rotation',0))) for s in v.get('side_data_list',[]) if 'rotation' in s),0)
    if rot in(90,270):W,H=H,W
    k=min(1,1920/max(W,H));W,H=round(W*k/2)*2,round(H*k/2)*2;fonte=D+'/fonte.mp4'
    # copia de trabalho com quadros em tempo exato (a conta "quadro N" vale para o projeto inteiro)
    subprocess.run(['ffmpeg','-v','error','-y','-i',a.video,'-map','0:v:0','-map','0:a:0?','-vf',('setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709,' if v.get('color_space','unknown') in('unknown','unspecified') and max(W,H)>=1000 else '')+f'fps={fps},scale={W}:{H}:flags=lanczos+accurate_rnd,setsar=1','-c:v','libx264','-preset','veryfast','-crf','8','-g',str(round(fps)),'-bf','0','-pix_fmt','yuv420p','-c:a','pcm_s16le','-ar','44100','-ac','2','-f','mov',fonte],check=True)
    e=384/max(W,H);F=np.stack(list(pj.quadros(fonte,0,10**7,fps,round(W*e/2)*2,round(H*e/2)*2)));n=len(F);tempo(t,f'{n} quadros lidos ({W}x{H}, {fps:g} por segundo)');cv2.setNumThreads(4)
    C,L=cenas.acha_cortes(F,fps);cq=[c['q'] for c in C];tempo(t,f'{len(C)} trocas de cena: '+', '.join(f"{c['tipo']} {c['q']}" for c in C))
    import pickle;js=D+'/som.json';so=None if os.path.exists(js) else subprocess.Popen([sys.executable,A+'/som_faixas.py',fonte,D,str(n/fps),json.dumps([c/fps for c in cq])],stderr=subprocess.DEVNULL);gu=D+'/lido.pkl'
    if not os.path.exists(gu):pickle.dump(textos.le_todos(fonte,W,H,fps,n,F)[0],open(gu,'wb'))
    R=pickle.load(open(gu,'rb'));tempo(t,f'{len(R)} leituras de texto');
    if so and so.wait():raise SystemExit('a separacao do som falhou')
    so=json.load(open(js));tempo(t,f"som: {len(so['faixas'])} faixas, {sum(len(f['s'].split()) for f in so['falas'])} palavras faladas")
    if os.path.exists(D+'/limpo.mp4'):os.remove(D+'/limpo.mp4')
    T=textos.trilhas(R,fps);KA=karaoke.le(fonte,W,H,fps,n,F,so['falas'])
    if KA:  # legenda com caixa na palavra falada: as leituras soltas da mesma faixa nao entram de novo
        tempo(t,f'{len(KA)} frases de legenda com caixa na palavra falada');y0,y1=min(k['cx'][1] for k in KA),max(k['cx'][3] for k in KA);oc=np.zeros(n+1,bool)
        for k in KA:oc[max(0,k['ini']-12):k['fim']+12]=1
        T=[z for z in T if not(y0<=np.median([(c[1]+c[3])/2 for _,c in z['cx']])<=y1 and oc[z['prim']:z['ult']+1].mean()>.3)]
    TX=textos.monta(T,fonte,W,H,fps,n,C,movimento(F,cq),so['falas']);TX,fica=textos.separa_bons(fonte,W,H,fps,TX);TX=sorted(KA+TX,key=lambda i:i['ini']);tempo(t,f'{len(TX)} textos por cima da imagem viram camada editavel; {len(fica)} ficam na cena, como no original');del F
    if TX:textos.limpa_fundo(fonte,D,W,H,fps,n,cq,TX);tempo(t,'fundo limpo atras dos textos')
    ed=textos.editaveis(fonte,D,W,H,fps,n,cq,fica);tempo(t,f'{len(ed)//2} textos da cena tambem podem ser mudados no editor')
    # cenas em paralelo
    b=[{'q':0,'de':0,'ate':0,'tipo':'inicio'}]+C+[{'q':n,'de':n,'ate':n,'tipo':'fim'}];J=[]
    for i in range(len(b)-1):
        p,s=b[i],b[i+1];ini,fim=p['de'],s['ate'];ea,ez=p['ate'],max(p['ate']+1,s['de']);J.append((fonte,D,W,H,fps,i,ini,fim,ea,ez,[{'ini':x['ini'],'fim':x['fim'],'cx':x['cx']} for x in TX if x['ini']<fim and x['fim']>ini]))
    ord_=sorted(J,key=lambda z:-(z[7]-z[6]))
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as ex:S={r['indice']:r for r in ex.map(cenas.cena,ord_)}
    S=[S[i] for i in range(len(J))];tempo(t,f"{len(S)} cenas: "+', '.join(f"{sum(s['info']['modo']==m for s in S)} {m}" for m in('cenario','video','preto') if any(s['info']['modo']==m for s in S))+f", {sum(len(s['elementos']) for s in S)} elementos")
    # fusoes: a cena de cima entra com a opacidade medida
    P={'app':'reconstrucao','v':1,'w':W,'h':H,'fps':fps,'n':n,'origem':{'arquivo':os.path.basename(a.video),'titulo':a.titulo,'autor':a.autor,'link':a.link,'autorizado':a.autorizado},'cortes':C,'trilhas':[{'id':'cenas','nome':'Cenas','itens':[i for s in S for i in s['itens']]},{'id':'elementos','nome':'Elementos','itens':[i for s in S for i in s['elementos']]},{'id':'efeitos','nome':'Efeitos','itens':[i for s in S for i in s['efeitos']]},{'id':'textos','nome':'Textos','itens':TX}],'audio':so['faixas'],'falas':so['falas'],'analise':{'som':so['analise'],'textos_na_cena':fica,'textos_editaveis':ed,'cenas':[{**s['info'],'ini':s['ini'],'fim':s['fim']} for s in S]},'correcoes':[]}
    for i,c in enumerate(C):
        if c['tipo']=='fusao':
            it=S[i+1]['itens'][0];de,ate=c['de'],c['ate'];it['kf']['opacidade']=[[de,0],[ate,1]]
    pj.salva(P,D);tempo(t,'projeto montado')
if __name__=='__main__':main()
