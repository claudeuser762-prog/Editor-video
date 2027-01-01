"""Separa o som em faixas que, somadas, dao exatamente o original; acha falas (palavra por palavra), batida, tom e efeitos."""
import os,sys,json,subprocess,numpy as np
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','copia')]
import ver
SR=ver.SR
def grava(x,arq):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-sample_fmt','s16','-c:a','flac',arq],input=np.ascontiguousarray(x.T,np.float32).tobytes(),check=True)
def main(fonte,D,dur,cortes):
    import torch;from demucs.pretrained import get_model;from demucs.apply import apply_model
    x=ver.carrega(fonte,dur+1)[:,:int(round(dur*SR))]
    if x.shape[1]<SR//2 or np.abs(x).max()<1e-3:return {'faixas':[],'falas':[],'analise':{'tem':False}}
    torch.set_num_threads(4);m=get_model('htdemucs');m.eval();w=torch.tensor(np.array(x));r=w.mean(0);s=(w-r.mean())/(r.std()+1e-6)
    with torch.no_grad():o=(apply_model(m,s[None],split=True,overlap=.1,shifts=0)[0]*(r.std()+1e-6)+r.mean()).numpy()
    st=dict(zip(m.sources,o));f=[('voz','Voz',st['vocals']),('bateria','Batida e impactos',st['drums']),('baixo','Graves',st['bass']),('outros','Musica e ambiente',st['other'])];soma=sum(q[2] for q in f);f.append(('resto','Resto (fecha a soma)',x-soma));os.makedirs(D+'/som',exist_ok=True);L=[]
    for i,n,y in f:y=np.clip(y,-1,1);grava(y,f'{D}/som/{i}.flac');L.append({'id':i,'nome':n,'arq':f'som/{i}.flac','lufs':round(ver.lufs(y.mean(0)),1),'kf':{'volume':[[0,1]]}})
    ver.separa=lambda _:{k:v.mean(0) for k,v in st.items()};R=ver.som(fonte,dur,cortes);return {'faixas':L,'analise':{k:v for k,v in R.items() if k not in('falas',)},'falas':R.get('falas',[])}
if __name__=='__main__':f,D,d,c=sys.argv[1:5];json.dump(main(f,D,float(d),json.loads(c)),open(D+'/som.json','w'),ensure_ascii=False,default=float)
