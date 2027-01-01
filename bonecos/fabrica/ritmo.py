"""Acha pausas: trechos em que a imagem quase nao muda ou o som cai. Uso: ritmo.py VIDEO tempo.json"""
import subprocess,sys,json,numpy as np
def medir(v,tempo):
    W,H=108,192;b=subprocess.run(['ffmpeg','-v','error','-i',v,'-vf',f'scale={W}:{H}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(b,np.uint8).reshape(-1,H,W).astype(float);m=np.r_[0,np.abs(np.diff(a,axis=0)).mean((1,2))]
    s=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',v,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    r=[]
    for z in json.load(open(tempo))['sh']:
        i,j=int(z['t']*25)+1,int((z['t']+z['d'])*25);x=m[i:j]
        # maior trecho seguido com movimento medio (janela de 0,4 s) abaixo de 0,8
        k=np.convolve(x,np.ones(10)/10,'same')<.8;g=c=0
        for q in k:c=c+1 if q else 0;g=max(g,c)
        y=s[int(z['t']*8000):int((z['t']+z['d'])*8000)];db=[20*np.log10(np.sqrt((y[n:n+2000]**2).mean())+1e-6) for n in range(0,len(y)-1999,1000)]
        r.append((z['id'],z['d'],round(float(x.mean()),2),round(g/25,2),round(min(db))))
    return r
if __name__=='__main__':
    print('plano  dur  movimento  parado(s)  som minimo')
    for x in medir(*sys.argv[1:3]):print('%-5s %5.2f %8.2f %8.2f %8d'%x)
