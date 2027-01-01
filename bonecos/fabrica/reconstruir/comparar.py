"""comparar.py PASTA [RESULTADO.mp4] : compara o original e o resultado em TODOS os quadros, e o som."""
import os,sys,json,csv,subprocess,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
import projeto as pj
K1,K2=(.01*255)**2,(.03*255)**2
def semelhanca(a,b,mapa=False):
    """SSIM do brilho (0 a 1) + erro medio de cor"""
    x,y=[cv2.cvtColor(q,cv2.COLOR_BGR2GRAY).astype(np.float32) for q in(a,b)];g=lambda q:cv2.GaussianBlur(q,(11,11),1.5);mx,my=g(x),g(y);sx,sy,sxy=g(x*x)-mx*mx,g(y*y)-my*my,g(x*y)-mx*my;m=((2*mx*my+K1)*(2*sxy+K2))/((mx*mx+my*my+K1)*(sx+sy+K2));e=cv2.absdiff(a,b)
    return (float(m.mean()),float(e.mean()),m,e) if mapa else (float(m.mean()),float(e.mean()))
def tam(P,lado=640):k=min(1,lado/max(P['w'],P['h']));return round(P['w']*k/2)*2,round(P['h']*k/2)*2
def _par(z):
    D,arq,a,b,fps,w,h=z;cv2.setNumThreads(1);return [(a+i,*semelhanca(x,y)) for i,(x,y) in enumerate(zip(pj.quadros(D+'/fonte.mp4',a,b,fps,w,h),pj.quadros(arq,a,b,fps,w,h)))]
def _txt(z):
    """quanto o desenho dos textos do resultado bate com o do original (1 = igual), so nos quadros em que ha texto em um dos dois"""
    D,arq,a,b,P,CX=z;cv2.setNumThreads(1);w,h=tam(P,960);o=[]
    for q,(f,l,r) in enumerate(zip(*(pj.quadros(v,a,b,P['fps'],w,h) for v in(D+'/fonte.mp4',D+'/limpo.mp4',arq))),a):
        for x0,y0,x1,y1 in CX:
            c=slice(int(y0*h),int(y1*h)+1),slice(int(x0*w),int(x1*w)+1);igu=(cv2.GaussianBlur(cv2.absdiff(f[c],r[c]),(3,3),0).max(2)>60).mean()<.004;u,v=[x[c].astype(np.float32)-l[c] for x in(f,r)];u[np.abs(u)<12]=0;v[np.abs(v)<12]=0;t=np.abs(u).sum()+np.abs(v).sum()
            if (cv2.GaussianBlur(np.maximum(np.abs(u),np.abs(v)).max(2),(3,3),0)>60).mean()<.004:continue  # so granulado da imagem, sem letra
            if t/u.size>5:n_=1-float(np.abs(u-v).sum()/t);o.append((q,max(n_,.9) if igu else n_))  # nenhum ponto visivelmente diferente = texto certo
    return o
def textos(D,arq,P):
    L=next((t['itens'] for t in P['trilhas'] if t['id']=='textos'),[])
    if not L or not os.path.exists(D+'/limpo.mp4'):return None
    G=[]
    for i in L:
        c=i['cx'];g=next((g for g in G if abs(g[1]-c[1])+abs(g[3]-c[3])<.04),None)
        if g:g[:]=[min(g[0],c[0]),min(g[1],c[1]),max(g[2],c[2]),max(g[3],c[3])]
        else:G.append(list(c))
    n=P['n'];p=max(30,n//8+1)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:o=sum(x.map(_txt,[(D,arq,a,min(n,a+p),P,G) for a in range(0,n,p)]),[])
    if not o:return None
    s=np.array([v for _,v in o]);r=[q for q,v in o if v<.35];return {'quantos':len(L),'desenho_igual':round(float(s.mean()),3),'quadros_com_texto':len({q for q,_ in o}),'quadros_com_texto_errado_ou_faltando':len(set(r)),'onde':sorted(set(r))[:12]}
def som(D,arq,dur):
    SR=22050;le=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-map','0:a:0?','-t',str(dur),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    a,b=le(D+'/fonte.mp4'),le(arq);n=min(len(a),len(b))
    if n<SR//2:return None
    a,b=a[:n],b[:n]
    if a.std()<1e-4:return {'igual':1. if b.std()<1e-3 else 0.,'atraso_ms':0,'erro_db':-99}
    m=min(n,SR*20);ac=np.r_[0,np.cumsum(a.astype(np.float64)**2)];i=int(np.argmax(ac[m:]-ac[:-m])) if n>m else 0;N=1<<int(np.ceil(np.log2(2*m)));c=np.fft.irfft(np.fft.rfft(a[i:i+m],N)*np.conj(np.fft.rfft(b[i:i+m],N)));k=int(np.argmax(c));k=k-N if k>N//2 else k;return {'igual':round(float(np.corrcoef(a,b)[0,1]),4),'atraso_ms':round(-1000*k/SR,1),'erro_db':round(float(10*np.log10(((a-b)**2).mean()/(a*a).mean()+1e-12)),1)}
def compara(D,arq,folha=True):
    P=json.load(open(D+'/projeto.json'));n,fps=P['n'],P['fps'];w,h=tam(P);p=max(30,n//12+1)
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:L=sum(x.map(_par,[(D,arq,a,min(n,a+p),fps,w,h) for a in range(0,n,p)]),[])
    s=np.array([l[1] for l in L]);e=np.array([l[2] for l in L]);csv.writer(open(D+'/comparacao.csv','w')).writerows([('quadro','segundo','semelhanca','erro_de_cor')]+[(q,round(q/fps,3),round(a,4),round(b,2)) for q,a,b in L])
    import cenas;k=384/max(P['w'],P['h']);F=np.stack(list(pj.quadros(arq,0,n,fps,round(P['w']*k/2)*2,round(P['h']*k/2)*2)));C2,_=cenas.acha_cortes(F,fps);c1=[c['q'] for c in P['cortes']];c2=[c['q'] for c in C2];par=[min((abs(a-b) for b in c2),default=999) for a in c1];ok=[d for d in par if d<=3]
    R={'quadros_comparados':len(L),'quadros_do_original':n,'semelhanca_media':round(float(s.mean()),4),'pior_quadro':[int(L[int(s.argmin())][0]),round(float(s.min()),4)],'quadros_acima_de_95':round(float((s>.95).mean()),4),'erro_de_cor_medio':round(float(e.mean()),2),'cortes':{'original':len(c1),'achados_no_resultado':len(ok),'diferenca_media_em_quadros':round(float(np.mean(ok)),2) if ok else None},'textos':textos(D,arq,P),'som':som(D,arq,n/fps),'duracao_igual':len(L)==n}
    if folha:
        q=sorted({*np.linspace(n*.04,n-2,5).astype(int).tolist(),*np.argsort(s)[:1].tolist()});tl=[];a_=240
        for i in q:a,b=[next(pj.quadros(f,i,i+1,fps,w,h)).copy() for f in(D+'/fonte.mp4',arq)];d=np.clip(cv2.absdiff(a,b).astype(int)*4,0,255).astype(np.uint8);t=np.vstack([a,b,d]) if w>=h else np.hstack([a,b,d]);cv2.putText(t,f'{i/fps:.1f}s {s[min(i,len(s)-1)]:.3f}',(6,20),0,.6,(0,255,255),2);tl.append(t)
        cv2.imwrite(D+'/comparacao.jpg',np.hstack(tl) if w>=h else np.vstack([np.hstack(tl[:3]),np.hstack(tl[3:]+[tl[0]*0]*(6-len(tl)))]))
    json.dump(R,open(D+'/comparacao.json','w'),indent=1,ensure_ascii=False);return R,s
if __name__=='__main__':D=os.path.abspath(sys.argv[1]);r,_=compara(D,sys.argv[2] if len(sys.argv)>2 else D+'/reconstruido.mp4');print(json.dumps(r,indent=1,ensure_ascii=False))
