"""voz.py DEPS P N : grava as falas do roteiro (parte P de N), ouve cada uma e fica com a melhor que diz o texto certo.
Guarda em vozes/ pelo texto: fala que nao mudou nao e refeita."""
import sys,os,json,re,hashlib,subprocess,shutil,numpy as np,soundfile as sf
D,P,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],capture_output=True,text=True,check=True).stdout)
# personagem: voz, velocidade, tom
Q={'nar':('am_fenrir',.93,1),'voce':('am_puck',1.0,1),'mae':('af_bella',1.0,1),'bia':('af_heart',.98,1.13),'pai':({'am_michael':.55,'am_eric':.45},.98,.97),'sol':({'bm_george':.6,'am_onyx':.4},.9,.86),'dona':('af_sarah',1.0,1.0),'homem':('am_liam',1.0,1.0),'fone':('af_nova',1.08,1.0),'aero':('af_jessica',1.0,1.0),'rep':('af_kore',1.05,1.0),'padre':('bm_george',.95,.95),'guarda':('am_onyx',1.0,1.0),'chefe':('am_echo',1.02,.95)}
if os.path.exists('vozes.json'):Q.update({k:tuple(v) for k,v in json.load(open('vozes.json')).items()})
F=[(f'{id}_{i}',w,t,o.get('v',1)) for id,l,o in R for i,(w,t) in enumerate(l)][P::N]
os.makedirs('vozes',exist_ok=True);pal={};K=M=None
def num(n):
    U='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();T='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
    if n<20:return U[n]
    if n<100:return T[n//10]+(' '+U[n%10] if n%10 else '')
    if n<1000:return U[n//100]+' hundred'+(' and '+num(n%100) if n%100 else '')
    if n%1000 and n<10000 and n//100%10:return num(n//100)+' hundred'+(' '+num(n%100) if n%100 else '')
    return num(n//1000)+' thousand'+(' '+num(n%1000) if n%1000 else '')
def nz(s):
    s=re.sub(r'(?<=\d),(?=\d)','',s.lower().replace('’',"'"));s=re.sub(r'(\d)\.(\d+)',lambda m:m[1]+' point '+' '.join(m[2]),s);s=re.sub(r'\d+',lambda m:' '+num(int(m[0]))+' ',s).replace("'",'');s=re.sub(r'[^a-z ]',' ',s)
    s=' '.join(s.split());u='one two three four five six seven eight nine'.split();s=re.sub(r'\b(%s) thousand (%s) hundred'%('|'.join(u),'|'.join(u)),lambda m:num((u.index(m[1])+1)*10+u.index(m[2])+1)+' hundred',s)
    return s.replace('a hundred','one hundred').replace(' and ',' ').replace('number ','')
def liga():
    global K,M,g
    if K:return
    import onnxruntime as ort;from kokoro_onnx import Kokoro;from misaki import en,espeak;from faster_whisper import WhisperModel
    o=ort.SessionOptions();o.intra_op_num_threads=1
    K=Kokoro.from_session(ort.InferenceSession(D+'/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),D+'/voices-v1.0.bin');g=en.G2P(trf=False,british=False,fallback=espeak.EspeakFallback(british=False))
    M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1)
fon=lambda t:re.sub(r'[^\w]','',g(t)[0]).replace('ˈ','').replace('ˌ','')
def ouve(a,sr):
    x=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32);s=list(M.transcribe(np.pad(x,8000),language='en',beam_size=1,condition_on_previous_text=False,word_timestamps=True)[0])
    return ' '.join(z.text for z in s).strip(),float(np.mean([z.avg_logprob for z in s] or [-9])),[(w.word.strip(),round(float(w.start)-.5,2)) for z in s for w in (z.words or [])]
for n,w,t,vv in F:
    if w not in Q:sys.exit(f'ERRO personagem sem voz: {w}')
    c='vozes/'+hashlib.sha1(json.dumps([Q[w],t,vv]).encode()).hexdigest()[:16]
    if not os.path.exists(c+'.json'):
        liga();v,s,tom=Q[w];st=sum(K.get_voice_style(a)*p for a,p in v.items()) if isinstance(v,dict) else K.get_voice_style(v);B=None;ph=g(t)[0]
        for j,m in enumerate((1,.94,.87,.97,.9,1.06,.83)):
            if j>=3 and B[0][0]:break
            a,sr=K.create(ph,voice=st,speed=s*m*vv/tom,is_phonemes=True,trim=False);a=np.interp(np.arange(0,len(a)-1,tom),np.arange(len(a)),a);a=(a/np.abs(a).max()*.85).astype(np.float32)
            h,lp,ws=ouve(a,sr);ok=nz(h)==nz(t) or fon(nz(h))==fon(nz(t));k=(ok,lp)
            if B is None or k>B[0]:B=(k,h,ws);sf.write(c+'.wav',a,sr)
        json.dump({'ok':bool(B[0][0]),'ouvido':B[1],'pal':B[2],'texto':t},open(c+'.json','w'))
    x=json.load(open(c+'.json'));shutil.copy(c+'.wav',f'audio/{n}.wav');pal[n]=x['pal']
    if not x['ok'] and nz(x['ouvido'])!=nz(t):print('REVISAR',n,'| texto:',t,'| ouvido:',x['ouvido'],flush=True)
json.dump(pal,open(f'pal_{P}.json','w'))
