"""empacota.py PASTA SAIDA.zip : junta projeto, midias, fontes e som num pacote que o editor abre (aba Reconstrucao).
Sem autorizacao registrada em origem.autorizado, sai a mesma montagem (cortes, camadas, keyframes, transicoes, tempos) com vagas no lugar das imagens, palavras-modelo no lugar dos textos e sem o som original."""
import os,sys,json,zipfile,subprocess,copy,tempfile,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
import projeto as pj
def vagas(P,tmp):
    P=copy.deepcopy(P);nv=0;arq={}
    for t in P['trilhas']:
        if t['id']=='elementos':t['itens']=[i for i in t['itens'] if i['tipo']=='imagem' and '_r' not in i['id'] and not i.get('na_cena')]  # remendos so servem para o material original
        t['itens']=[i for i in t['itens'] if not i.get('remendo')]
        for i in t['itens']:
            i.pop('lido',None)
            if i.pop('na_cena',None):i.pop('oculto',None)
            if i['tipo'] in('imagem','video'):
                nv+=1;w,h=max(16,int(i['w'])),max(16,int(i['h']));k=min(1,900/max(w,h));w,h=int(w*k),int(h*k);im=np.full((h,w,3),(70,62,56) if t['id']=='cenas' else (110,96,60),np.uint8);p=max(8,min(w,h)//8)
                for a in range(0,w,p):cv2.line(im,(a,0),(a,h),(88,78,70),1)
                for a in range(0,h,p):cv2.line(im,(0,a),(w,a),(88,78,70),1)
                e=min(w,h)/160;cv2.putText(im,str(nv),(int(w/2-18*e*len(str(nv))),int(h/2+18*e)),0,1.8*e,(235,235,235),max(1,int(4*e)),cv2.LINE_AA);n=f"midia/vaga{nv:03d}.jpg";os.makedirs(tmp+'/midia',exist_ok=True);cv2.imwrite(f'{tmp}/{n}',im,[1,88]);arq[n]=f'{tmp}/{n}';i.update(tipo='imagem',arq=n,vaga=True);i.pop('mascara',None);i.pop('de',None)
            if i['tipo']=='texto':
                for w_ in i['palavras']:w_['s']=('TEXTO' if w_['s'].isupper() else 'Texto')[:max(2,min(5,len(w_['s'])))]
    P['trilhas']=[t for t in P['trilhas'] if t['itens'] or t['id']!='retoques']
    for f in P.get('falas',[]):f.pop('s',None)
    P['audio']=[];P['origem']={'arquivo':'','titulo':'Montagem com vagas','autor':'','link':'','autorizado':''};return P,arq
def leve(z):
    a,s=z;subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-an','-c:v','libx264','-preset','fast','-crf','19','-g','24','-bf','0','-pix_fmt','yuv420p','-movflags','+faststart',s],check=True)
    return s if os.path.getsize(s)<os.path.getsize(a) else a
def empacota(D,sai):
    P=json.load(open(D+'/projeto.json'))
    with tempfile.TemporaryDirectory() as tmp:
        if P['origem'].get('autorizado'):
            its=[i for t in P['trilhas'] for i in t['itens']];arq={i[k]:D+'/'+i[k] for i in its for k in('arq','mascara') if i.get(k)};arq.update({a['arq']:D+'/'+a['arq'] for a in P['audio']})
            g=[k for k in arq if k.endswith('.mp4') and os.path.getsize(arq[k])>6e6]
            with ThreadPoolExecutor(2) as x:arq.update(zip(g,x.map(leve,[(arq[k],f'{tmp}/{j}.mp4') for j,k in enumerate(g)])))
        else:P,arq=vagas(P,tmp)
        for i in [i for t in P['trilhas'] for i in t['itens'] if i['tipo']=='texto']:
            f=pj.FONTES if isinstance(pj.FONTES,str) else A+'/../.deps/fontes'
            for n in(f"{i['fonte']}.ttf",f"{i['fonte']}-{i['peso']}.ttf"):
                if os.path.exists(f'{f}/{n}'):arq['fontes/'+n]=f'{f}/{n}'
        with zipfile.ZipFile(sai,'w',zipfile.ZIP_STORED) as z:
            z.writestr('projeto.json',json.dumps(P,ensure_ascii=False))
            for n,a in sorted(arq.items()):z.write(a,n)
    return sai
if __name__=='__main__':
    s=empacota(os.path.abspath(sys.argv[1]),sys.argv[2]);print(s,round(os.path.getsize(s)/1e6,1),'MB')
