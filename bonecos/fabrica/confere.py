#!/usr/bin/env python3
"""Conferencia automatica: python3 confere.py PASTA. Sai com erro se algo reprovar."""
import sys,json,re,subprocess,glob,os,numpy as np
P=os.path.abspath(sys.argv[1]);TX=json.load(open(P+'/textos.json'));V=f"{P}/entrega/{TX['arquivo']}.mp4";T=json.load(open(P+'/.obra/tempo.json'))
HZ=TX.get('formato')=='horizontal';FIN=[x for f in glob.glob(P+'/.obra/final_*.json') for x in json.load(open(f))];FALA=any(z['l'] for z in T['sh'])
R=[]
def c(nome,ok,info,grave=True):R.append((ok,grave));print(f"{'ok     ' if ok else 'REPROVA' if grave else 'aviso  '} {nome}: {info}")
j=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-of','json',V],capture_output=True,text=True,check=True).stdout)['streams']
v=[s for s in j if s['codec_type']=='video'][0];a=[s for s in j if s['codec_type']=='audio'];d=float(v['duration'])
c('tamanho',(v['width'],v['height'])==(1920,1080) if HZ else (1080,1920),f"{v['width']}x{v['height']}");c('tem som',len(a)==1,len(a))
if HZ:c('duracao',d>=180 or TX.get('teste'),f'{d/60:.1f} min (alvo 8 ou mais)');c('duracao no alvo',d>=480,f'{d/60:.1f} min',False)
else:c('duracao',15<=d<=59,f'{d:.1f}s');c('duracao no alvo',22<=d<=(45 if FALA else 35),f'{d:.1f}s',False)
if FALA:
    ruim=[x for x in FIN if not x[1]];c('fala entendida no som final',len(FIN)>0 and len(ruim)<=max(1,len(FIN)*.08),f'{len(FIN)-len(ruim)} de {len(FIN)}'+''.join(f'\n          {x[0]}: "{x[2]}" ouvido "{x[3]}"' for x in ruim))
o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',V,'-af','ebur128=peak=true:framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
L=float(re.findall(r'I:\s+(-?[\d.]+)',o)[-1]);pk=float(re.findall(r'Peak:\s+(-?[\d.]+)',o)[-1]);c('volume',-17<=L<=-14,f'{L} LUFS');c('pico',pk<=-1,f'{pk} dBFS')
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','8000','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2')/32768
db=np.array([20*np.log10(np.sqrt((x[i:i+4000]**2).mean())+1e-6) for i in range(0,len(x)-4000,2000)])
b=[f'{i*.25:.2f}s ({q:.0f} dB)' for i,q in enumerate(db[:60]) if q<(-38 if HZ else -30)];c('sem buraco de som ate 15 s',not b,' '.join(b[:6]) or 'nenhum')
W,H,F=108,192,5;q=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',f'fps={F},scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout,np.uint8).reshape(-1,H,W,3)@np.array([.2126,.7152,.0722])
m=q.mean((1,2));s=q.std((1,2));c('primeiro quadro nitido',m[0]>40 and s[0]>=30,f'brilho {m[0]:.0f}, contraste {s[0]:.0f}')
def seg(z,mn):
    r=[];i=0
    while i<len(z):
        k=i
        while k<len(z) and z[k]:k+=1
        if (k-i)/F>=mn:r.append(f'{i/F:.1f}-{k/F:.1f}s')
        i=max(k,i+1)
    return r
e=seg(m<30,.4);c('sem trecho preto',not e,e or 'nenhum');e=seg(s<18,.6);c('sem trecho lavado',not e,e or 'nenhum')
e=seg(np.abs(np.diff(q[:-2],axis=0)).mean((1,2))<.25,1.5);c('sem trecho parado',not e,e or 'nenhum')
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ritmo
pr=[z for z in ritmo.medir(V,P+'/.obra/tempo.json') if z[3]>=(1.5 if HZ else .5)];c('sem pausa na imagem',not pr,' '.join(f'{z[0]} ({z[3]}s quase parado)' for z in pr) or 'nenhuma')
D=[z['d'] for z in T['sh']];HZ or c('segunda cena ate 4 s',D[0]<=4,f'{D[0]}s');c('nenhum plano longo',max(D)<=(9 if HZ else 5.5),f'maior {max(D)}s',False)
c('titulo curto e sem hashtag',len(TX['title'])<=60 and '#' not in TX['title'],f"{len(TX['title'])} letras")
f=[z for z in R if not z[0] and z[1]];print(f"\n{'APROVADO na parte tecnica' if not f else str(len(f))+' item(ns) reprovado(s)'}. Falta olhar: entrega/conferir-video.jpg e entrega/conferir-capa.jpg");sys.exit(1 if f else 0)
