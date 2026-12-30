#!/usr/bin/env python3
"""Fabrica de shorts sem fala.
  python3 fazer.py PASTA prova   folha de cenas rapida (olhar antes de renderizar)
  python3 fazer.py PASTA capa    so a capa
  python3 fazer.py PASTA         tudo: som, quadros, capa, video e conferencia
PASTA tem: roteiro.js, f.js (cenas), capa.js, vista.json, textos.json. O resultado sai em PASTA/entrega."""
import sys,os,json,re,shutil,subprocess,glob,time
from concurrent.futures import ThreadPoolExecutor
AQUI=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(sys.argv[1]);MODO=sys.argv[2] if len(sys.argv)>2 else 'tudo'
W=P+'/.obra';OUT=P+'/entrega';FPS=25;NCAPA=8;T0=time.time()
def sh(cmd,**k):
    r=subprocess.run(cmd,cwd=k.pop('cwd',W),capture_output=True,text=True,**k)
    if r.returncode:sys.exit(f'FALHOU: {cmd if isinstance(cmd,str) else " ".join(cmd)}\n{r.stdout[-1500:]}\n{r.stderr[-1500:]}')
    return r.stdout+r.stderr
def diz(m):print(f'[{time.time()-T0:4.0f}s] {m}',flush=True)
def erros(o):
    e=[l for l in o.split('\n') if 'ERRO' in l or l.startswith('quadro ')]
    if e:sys.exit('ERRO NAS CENAS:\n'+'\n'.join(e[:12]))
for f in('roteiro.js','f.js','capa.js','vista.json','textos.json'):
    if not os.path.exists(f'{P}/{f}'):sys.exit('falta '+f)
TX=json.load(open(P+'/textos.json'))
# 1. dependencias (uma vez)
D=AQUI+'/.deps'
if not os.path.exists(D+'/node_modules/three'):
    os.makedirs(D,exist_ok=True);open(D+'/package.json','w').write('{"private":true}');diz('instalando three e esbuild');sh('npm i --silent --no-audit --no-fund three@0.188.0 esbuild@0.28.2',shell=True,cwd=D)
# 2. obra
os.makedirs(W,exist_ok=True);os.makedirs(OUT,exist_ok=True)
for a in glob.glob(AQUI+'/motor/*')+[f for f in glob.glob(P+'/*') if os.path.isfile(f)]:shutil.copy(a,W)
if not os.path.lexists(W+'/node_modules'):os.symlink(D+'/node_modules',W+'/node_modules')
for d in('audio','s1','ft'):os.makedirs(f'{W}/{d}',exist_ok=True)
# 3. som
if not os.path.exists(W+'/palavras.json'):open(W+'/palavras.json','w').write('{}')
sh(['python3','som.py']);shutil.copy(W+'/tempo.json',W+'/s1/');open(W+'/s1/leg.json','w').write('[]')
T=json.load(open(W+'/tempo.json'));N=round(T['end']*FPS);diz(f"som pronto: {T['end']:.1f}s, {len(T['sh'])} planos, {N} quadros")
# 4. cenas
def monta():
    o=sh(['python3','prepara.py']);f=[l for l in o.split('\n') if 'FALTA' in l and not re.search('P.rect|1160|Q636',l)]
    if f:sys.exit('motor mudou:\n'+'\n'.join(f))
monta()
if os.path.exists(W+'/fotos_gera.js') and not os.path.exists(W+'/fotos.pronto'):
    erros(sh(['node','fotos_gera.js']));sh(['python3','fotos_cola.py']);monta();open(W+'/fotos.pronto','w').write('')
def rs(d,l,k='1'):
    o=sh(['node','rs.js','1',d,l,k],env={**os.environ,'BUN':'v.min.js'});erros(o)
CAPJ="""const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.setContent('<body></body>');await p.addScriptTag({content:`window.__K=2;window.__T=${fs.readFileSync('s1/tempo.json')};window.__L=[];`});await p.addScriptTag({path:'v.min.js'});await p.waitForFunction('window.pronto',{timeout:20000});fs.writeFileSync('capa.png',Buffer.from((await p.evaluate(()=>window.capa())).slice(22),'base64'));await b.close()})()"""
def capa():
    open(W+'/capa_run.js','w').write(CAPJ);erros(sh(['node','capa_run.js']))
    from PIL import Image
    a=Image.open(W+'/capa.png').convert('RGB');a.save(OUT+'/cover-youtube.jpg',quality=93);a.resize((1080,1920),Image.LANCZOS).save(OUT+'/cover-tiktok.jpg',quality=94)
    # como aparece no celular: inteira, 3:4 central e corte medido do TikTok
    m=Image.new('RGB',(660,360),'#fff');m.paste(a.resize((200,356)),(0,2))
    for i,(y0,y1) in enumerate(((480,3360),(316,3196))):m.paste(a.crop((0,y0,2160,y1)).resize((200,267)),(220+i*220,2))
    m.save(OUT+'/conferir-capa.jpg',quality=92)
if MODO=='capa':capa();diz('capa: olhe entrega/conferir-capa.jpg');sys.exit()
if MODO=='prova':
    shutil.rmtree(W+'/pv',ignore_errors=True);ids=[s['id'] for s in T['sh']];L=[f'{i}@{q}' for i in ids for q in(.06,.45,.92)]
    with ThreadPoolExecutor(3) as x:list(x.map(lambda i:rs('pv',','.join(L[i::3]),'.4'),range(3)))
    sh(['python3','folha.py','pv','prova.jpg','9','200']);shutil.copy(W+'/prova.jpg',OUT+'/conferir-cenas.jpg');diz('prova: olhe entrega/conferir-cenas.jpg');sys.exit()
# 5. quadros: so aproveita os prontos se nada mudou
import hashlib
h=hashlib.sha1(open(W+'/v.min.js','rb').read()+open(W+'/vista.json','rb').read()+open(W+'/tempo.json','rb').read()).hexdigest()
if not os.path.exists(W+'/qs.sha') or open(W+'/qs.sha').read()!=h:shutil.rmtree(W+'/qs',ignore_errors=True);open(W+'/qs.sha','w').write(h)
P3=[(N*i//3,N*(i+1)//3) for i in range(3)]
with ThreadPoolExecutor(4) as x:
    fc=x.submit(capa);list(x.map(lambda r:rs('qs',f'{r[0]}:{r[1]}'),P3));fc.result()
n=len(glob.glob(W+'/qs/*.jpg'))
if n!=N:sys.exit(f'faltam quadros: {n} de {N}')
diz('quadros e capa prontos')
# 6. volume
def lufs(f):return float(re.findall(r'I:\s+(-?[\d.]+)',sh(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=framelog=quiet','-f','null','-']))[-1])
g=12.
for _ in range(3):
    sh(['ffmpeg','-v','error','-y','-i','audio/mix.wav','-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.75:attack=1:release=50:level=disabled,aresample=48000','-ar','48000','-ac','2','audio/final.wav']);g=round(g-15.3-lufs('audio/final.wav'),2)
# 7. video: capa nos ultimos quadros, para escolher no celular
os.makedirs(W+'/qf',exist_ok=True)
for f in glob.glob(W+'/qf/*'):os.unlink(f)
for i in range(N):os.symlink(OUT+'/cover-tiktok.jpg' if i>=N-NCAPA else f'{W}/qs/{i:05d}.jpg',f'{W}/qf/{i:05d}.jpg')
V=f"{OUT}/{TX['arquivo']}.mp4"
sh(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i','qf/%05d.jpg','-i','audio/final.wav','-af','apad','-t',str(N/FPS),'-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart',V])
open(OUT+'/PUBLISH.txt','w').write(f"=== TITLE ===\n{TX['title']}\n\n=== DESCRIPTION ===\n{TX['description']}\n\n=== PINNED COMMENT ===\n{TX['pinned']}\n")
sh(['ffmpeg','-v','error','-y','-i',V,'-vf','fps=2,scale=150:-1,tile=12x6','-frames:v','1',OUT+'/conferir-video.jpg'])
# 8. conferencia
diz('conferindo');sys.exit(subprocess.run(['python3',AQUI+'/confere.py',P]).returncode)
