"""fazer.py RECEITA MATERIAL SAIDA.mp4 [falas.txt] : monta um video novo com a edicao da receita e o SEU material.
MATERIAL: pasta com imagens e videos (ordem alfabetica = ordem dos planos). falas.txt: uma linha por vaga, em ingles."""
import sys,os,json,glob,subprocess,wave,numpy as np,cv2,multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
from ver import lufs,quadros,cortes,SR
import som
def cobre(im,w,h):
    H,W=im.shape[:2];k=max(w/W,h/H);n=cv2.resize(im,(max(w,round(W*k)),max(h,round(H*k))),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC);y,x=(n.shape[0]-h)//2,(n.shape[1]-w)//2;return n[y:y+h,x:x+w]
def folga(cv):  # quanto ampliar para a borda nunca aparecer
    for k in np.arange(1,2.2,.02):
        if all(k*s*np.cos(np.radians(abs(r)))/2-max(abs(x),abs(y))-abs(np.sin(np.radians(r)))>=.5 for s,x,y,r in cv):return float(k)
    return 2.2
def mexe(im,k,q):
    h,w=im.shape[:2];s,x,y,r=q;M=cv2.getRotationMatrix2D((w/2,h/2),-r,k*s);M[0,2]+=x*w;M[1,2]+=y*h;return cv2.warpAffine(im,M,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def tabela(X,alvo):  # leva a cor do material para a da referencia
    l=np.concatenate([cv2.cvtColor(cv2.resize(x,(96,96)),cv2.COLOR_BGR2LAB).reshape(-1,3) for x in X]).astype(np.float32);m,d=l.mean(0),l.std(0)+1e-3;am,ad=np.array(alvo['media']),np.array(alvo['desvio']);k=np.clip(ad/d,[.6,.5,.5],[1.25,1.6,1.6]);am[0]=m[0]+np.clip(am[0]-m[0],-70,38);f=np.array([.78,.62,.62]);i=np.arange(256)[:,None]
    return np.clip(i*(1-f)+((i-m)*k+am)*f,0,255).astype(np.uint8)
def pinta(im,T):l=cv2.cvtColor(im,cv2.COLOR_BGR2LAB);return cv2.cvtColor(cv2.LUT(l,T[None]),cv2.COLOR_LAB2BGR)
FT='/usr/share/fonts/opentype/inter/Inter-%s.otf'
def grupos(R,falas,D):  # grava a voz e devolve as legendas com o tempo de cada palavra
    A_=R['som'];V=A_['falas'];n=len(V);os.makedirs('audio',exist_ok=True)
    if len(falas)!=n:print(f'AVISO: {len(falas)} linhas de fala para {n} vagas; uso as {min(n,len(falas))} primeiras')
    hz=A_.get('voz_hz',0);v='af_heart' if hz>175 else 'am_puck' if hz>140 else 'am_fenrir';ppm=A_.get('palavras_por_min') or 160
    json.dump({'nar':[v,float(np.clip(ppm/215,.76,1.1)),1]},open('vozes.json','w'));open('roteiro.js','w').write('module.exports='+json.dumps([[f'f{i:03d}',[['nar',t]],{}] for i,t in enumerate(falas[:n])]))
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as x:o=list(x.map(lambda i:subprocess.run([sys.executable,A+'/../motor/voz.py',D,str(i),'4'],capture_output=True,text=True),range(4)))
    for q in o:
        if q.returncode:sys.exit(q.stderr[-900:])
        for l in q.stdout.split('\n'):
            if 'REVISAR' in l:print(l)
    pal={}
    for f in glob.glob('pal_*.json'):pal.update(json.load(open(f)))
    voz=np.zeros(int(R['dur']*SR)+SR);G=[];pp=max(1,round(R['legenda'].get('palavras_por_vez',3))) if R['legenda']['tem'] else 4;solta=0
    for i,t in enumerate(falas[:n]):
        w=wave.open(f'audio/f{i:03d}_0.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768;sr=w.getframerate();ini=max(V[i]['a'],solta);lim=(V[i+1]['a'] if i+1<n else R['dur'])-ini-.04;q=len(a)/sr;k=float(np.clip(q/max(.3,V[i]['z']-ini),.88,1.05)) if q/1.05<=lim else min(1.28,q/max(lim,.3))
        if len(a)/sr/k>lim+.25:print(f'AVISO: fala {i+1} e longa para a vaga ({len(a)/sr:.1f}s em {lim:.1f}s); encurte: {t}')
        b=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'atempo={k:.4f}','-ar',str(SR),'-f','f32le','-'],input=a.tobytes(),capture_output=True,check=True).stdout,np.float32);p=int(ini*SR);b=b[:len(voz)-p];voz[p:p+len(b)]+=b;solta=ini+len(b)/SR
        ts=[max(0,q[1])/k+ini for q in pal.get(f'f{i:03d}_0',[])];W=t.split();ts=np.interp(np.linspace(0,1,len(W)),np.linspace(0,1,len(ts)),ts) if len(ts)>1 else np.linspace(ini,solta,len(W)+1)[:-1];j=0
        while j<len(W):
            e=min(len(W),j+pp)
            for q in range(j,e):
                if W[q][-1] in '.!?,' and q+1>=j+max(1,pp-2):e=q+1;break
            if len(W)-e==1 and pp>1:e=len(W)
            G.append({'a':float(ts[j]),'z':float(ts[e] if e<len(W) else solta+.08),'w':[[W[q],float(ts[q])] for q in range(j,e)]});j=e
    for a,b in zip(G,G[1:]):a['z']=min(a['z'],b['a'])
    return voz[:int(R['dur']*SR)],G
_c={}
def legenda(im,g,t,L,W,H):  # desenha uma vez por palavra acesa e so mistura nos quadros
    at=[i for i,w in enumerate(g['w']) if w[1]<=t+.02];at=at[-1] if at else 0;ch=(g['a'],at if L['destaque'] else 0)
    if ch not in _c:
        sz=int(L['altura']*H*L.get('_k',.88));ws=[(w.upper() if L['maiusculas'] else w,i) for i,(w,_) in enumerate(g['w'])];mx=L['largura_max']*W*1.02
        while True:
            f=ImageFont.truetype(FT%('Black' if L['maiusculas'] else 'Bold'),sz);e=f.getlength(' ');li=[[]];x=0;tot=sum(f.getlength(w[0])+e for w in ws)-e;alvo=mx if L['linhas']<2 or len(ws)<3 or tot<mx*.45 else min(mx,tot*.62)
            for w in ws:
                l=f.getlength(w[0])
                if x and x+l>alvo and len(li)<max(2,L['linhas']):li.append([]);x=0
                li[-1].append((w,x,l));x+=l+e
            if (len(li)<=max(2,L['linhas']) and all(q[2]<=mx for q in sum(li,[]))) or sz<12:break
            sz=int(sz*.94)
        p=Image.new('RGBA',(W,H),(10,8,18,0));d=ImageDraw.Draw(p);al=sz*1.18;y=L['y']*H-al*len(li)/2+al/2
        for l in li:
            x0=W/2-(l[-1][1]+l[-1][2])/2
            for w,x,_ in l:d.text((x0+x,y),w[0],font=f,fill=tuple(L['destaque']) if L['destaque'] and w[1]==at else (255,255,255),anchor='lm',stroke_width=max(2,round(sz*(.11 if L['contorno'] else .05))),stroke_fill=(10,8,18))
            y+=al
        b=p.getbbox();q=np.asarray(p.crop(b)).astype(np.float32);_c.clear();_c[ch]=(b,q[:,:,2::-1],q[:,:,3:]/255)
    b,q,al=_c[ch];im=im.copy();r=im[b[1]:b[3],b[0]:b[2]];r[:]=(r*(1-al)+q*al).astype(np.uint8);return im
def abre(R,f,vez,s,n,bw,bh,fps):  # devolve a funcao que da o quadro j do material
    if f.lower().endswith(('.mp4','.mov','.webm','.mkv')):
        q=json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height:format=duration','-of','json',f],capture_output=True,text=True).stdout);vw,vh,vd=q['streams'][0]['width'],q['streams'][0]['height'],float(q['format']['duration']);k=min(1,max(bw/vw,bh/vh)*1.1);q=quadros(f,64,64,12,min(vd,60));c=[0]+[k/12 for k,_ in cortes(q,12)[0]]+[len(q)/12];T=[(u+(.09 if u else 0),z-(.09 if z<c[-1] else 0)) for u,z in zip(c,c[1:])]  # trechos sem corte dentro do material
        bons=[t for t in T if t[1]-t[0]>=s['d']] or [max(T,key=lambda t:t[1]-t[0])];u,z=bons[vez%len(bons)];sobra=z-u-s['d'];a=u+((vez//len(bons))*s['d']*1.3)%sobra if sobra>.05 else u;dur=min(s['d'],z-u)
        Q=quadros(f,round(vw*k/2)*2,round(vh*k/2)*2,fps,dur,a);return (lambda j:Q[min(int(j*len(Q)/n),len(Q)-1)]),True  # trecho curto passa mais devagar, nunca congela
    o=cv2.imread(f)
    if o is None:raise SystemExit('nao abri '+f)
    if vez:hh,ww=o.shape[:2];z=.78;ox,oy=[(0,0),(1,0),(0,1),(1,1)][vez%4];o=o[int(oy*(1-z)*hh):int((oy*(1-z)+z)*hh),int(ox*(1-z)*ww):int((ox*(1-z)+z)*ww)]
    return (lambda j:o),False
def plano(z):  # um plano inteiro, num arquivo proprio; varios ao mesmo tempo
    R,M,G,i,ini=z;cv2.setNumThreads(1);W,H,fps=R['w']//2*2,R['h']//2*2,R['fps'];luz={q[0]:q[1:] for q in R['luz']}
    def prepara(i):
        s=R['planos'][i];n=ini[i+1]-ini[i];x0,y0,x1,y1=s['janela'];bx=[round(x0*W),round(y0*H),round(x1*W),round(y1*H)];bw,bh=bx[2]-bx[0],bx[3]-bx[1];im,vid=abre(R,M[i%len(M)],i//len(M),s,n,bw,bh,fps);cv=np.array(s['curva'])
        if s['confianca']<.5:cv[:]=[1,0,0,0]
        cv[:,0]=np.clip(cv[:,0],.6,1.9);cv[:,1:3]=np.clip(cv[:,1:3],-.3,.3);k=folga(cv[::3]);T=tabela([im(0),im(n//2)],s['cor']);base=None if vid else pinta(cobre(im(0),bw,bh),T)
        def f(j):
            b=mexe(pinta(cobre(im(j),bw,bh),T) if vid else base,k,cv[min(len(cv)-1,j)])
            if s['fundo']=='cheio':return b
            if s['fundo']=='borrado':q=cv2.resize(cv2.GaussianBlur(cobre(b,96*W//max(W,H),96*H//max(W,H)),(0,0),3),(W,H),interpolation=cv2.INTER_LINEAR)
            else:q=np.zeros((H,W,3),np.uint8)
            q[bx[1]:bx[3],bx[0]:bx[2]]=b;return q
        return f,n
    f,n=prepara(i);kf=round(.25*fps);prev=None
    if R['planos'][i]['entra']=='fusao' and i:g,m=prepara(i-1);prev=g(m-1)
    sai=f'p{i:04d}.h264';P=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-threads','1','-crf','18','-bf','0','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sai],stdin=subprocess.PIPE)
    for j in range(n):
        q=f(j);fr=ini[i]+j
        if prev is not None and j<kf:a=(j+1)/(kf+1);q=cv2.addWeighted(prev,1-a,q,a,0)
        if fr in luz:t,a=luz[fr];q=cv2.addWeighted(q,1-a,np.full_like(q,255 if t=='branco' else 0),a,0)
        g=next((g for g in G if g['a']<=fr/fps<g['z']),None)
        if g and R['legenda']['tem']:q=legenda(q,g,fr/fps,R['legenda'],W,H)
        if R.get('barra'):
            B=R['barra'];a,z=round(B['y'][0]*H),round(B['y'][1]*H);z=max(z,a+3);q=q.copy();q[a:z,:round(W*min(1,(fr+1)/ini[-1]))]=B['cor'][::-1]
        P.stdin.write(np.ascontiguousarray(q).tobytes())
    P.stdin.close()
    if P.wait():raise SystemExit('ffmpeg falhou no plano '+str(i+1))
    return sai
def principal(rc,mat,sai,falas=None):
    rc,mat,sai=map(os.path.abspath,(rc,mat,sai));R=json.load(open(rc+'/receita.json'));D=os.path.abspath(A+'/../.deps');fl=[l.strip() for l in open(falas)] if falas else [];fl=[l for l in fl if l];ob=rc+'/obra';os.makedirs(ob,exist_ok=True);os.chdir(ob)
    W,H,fps=R['w']//2*2,R['h']//2*2,R['fps'];S=R['planos'];N=round(R['dur']*fps)
    M=sorted(f for f in glob.glob(mat+'/*') if f.lower().endswith(('.jpg','.jpeg','.png','.webp','.mp4','.mov','.webm','.mkv')))
    if not M:sys.exit('sem imagens nem videos na pasta de material')
    for i,s in enumerate(S[:len(M)]):  # avisa quando a imagem deitada seria cortada demais
        o=json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','json',M[i]],capture_output=True,text=True).stdout)['streams'][0];u=(s['janela'][2]-s['janela'][0])*W/((s['janela'][3]-s['janela'][1])*H);v=o['width']/o['height']
        if max(u/v,v/u)>1.9:print(f"AVISO: plano {i+1} pede imagem {'em pe' if u<1 else 'deitada'}; {os.path.basename(M[i])} perde {1-min(u/v,v/u):.0%}")
    if len(M)<len(S):print(f'AVISO: {len(M)} materiais para {len(S)} planos; alguns se repetem com outro recorte')
    open('falas.txt','w').write('\n'.join(fl));voz,G=grupos(R,fl,D) if fl and R['som'].get('falas') else (np.zeros(int(R['dur']*SR)),[])
    if not fl and R['som'].get('falas'):print('AVISO: sem falas.txt; o video sai sem narracao e sem legenda')
    # som
    X=R['som'];mix=voz*0;ref=0
    if X['tem']:
        tem_voz=np.abs(voz).max()>0
        if tem_voz:mix=mix+voz*10**((-20-lufs(voz))/20)
        base=-20 if tem_voz else -24;rel=(X['musica_lufs']-X['voz_lufs']) if X['falas'] else 0
        if rel>-26:
            m=som.musica(R['dur'],X['bpm'],*X['tom'],X.get('musica_curva'),X.get('bateria',0),X.get('batida_forca',0));g=np.clip(rel,-24,-5) if X['falas'] else 0;mix=mix+m*10**((base+g-lufs(m))/20)
        for e in X['efeitos']:
            if e['no_corte'] or e['forca']>.55:x=som.EF[e['som']]();x=x/np.abs(x).max();som.poe(mix,e['t'],x,.09*min(1.2,.5+e['forca']))
        alvo=float(np.clip(X['lufs']+3,-15.6,-14))-3  # medido em mono; o arquivo sai estereo (+3)

        for _ in range(5 if np.abs(mix).max()>0 else 0):mix=mix*10**((alvo-lufs(np.tanh(mix*1.05)/1.05*.95))/20)
    w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.repeat(np.clip(np.tanh(mix*1.05)/1.05*.95,-1,1),2)*32767).astype('<i2').tobytes());w.close()
    ini=[round(s['a']*fps) for s in S]+[N]
    with ProcessPoolExecutor(4,mp_context=mp.get_context('spawn')) as x:o=list(x.map(plano,[(R,M,G,i,ini) for i in range(len(S))]))
    with open('todos.h264','wb') as t:[t.write(open(f,'rb').read()) for f in o]
    subprocess.run(['ffmpeg','-v','error','-y','-r',str(fps),'-i','todos.h264','-i','mix.wav','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(N/fps),'-movflags','+faststart',sai],check=True);[os.remove(f) for f in o+['todos.h264']];print('pronto:',sai)
if __name__=='__main__':principal(*sys.argv[1:5])
