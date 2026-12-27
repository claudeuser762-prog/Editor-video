import sys,json,re,subprocess,glob,wave,numpy as np
from faster_whisper import WhisperModel
P,N=map(int,sys.argv[1:3]);mod=sys.argv[3];pad=sys.argv[4]
R=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require("/home/user/sono/roteiro.js")))'],capture_output=True,text=True).stdout)
F={f'{id}_{i}':t for id,l,o in R for i,(w,t) in enumerate(l)}
U='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();D='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n<20:return U[n]
    if n<100:return D[n//10]+(' '+U[n%10] if n%10 else '')
    if n<1000:return U[n//100]+' hundred'+(' and '+num(n%100) if n%100 else '')
    if n%1000 and n<10000:return num(n//100)+' hundred'
    return num(n//1000)+' thousand'
def nz(s):
    s=s.lower().replace('tree house','treehouse').replace('knight','night').replace('1964','nineteen sixty four').replace('7s','sevens').replace('1. build','number one build').replace('coffee','coffee')
    s=s.lower().replace(',','') if re.search(r'\d,\d',s) else s.lower()
    s=re.sub(r'(\d+)(st|nd|rd|th)\b',lambda m:{'11':'eleventh'}.get(m[1],num(int(m[1]))),s);s=re.sub(r'\d+',lambda m:' '+num(int(m[0]))+' ',s)
    s=re.sub(r"[^a-z' ]",' ',s.replace('’',"'")).replace("'",'');s=s.replace('uh oh','uhoh').replace('door knob','doorknob').replace('tooth brush','toothbrush').replace('kinda','kind of').replace('uuh','').replace(' oclock','').replace('good night','goodnight').replace(' a hundred',' one hundred').replace('warm up','warmup')
    return ' '.join(s.split())
M=WhisperModel(mod,local_files_only=True,device='cpu',compute_type='int8',cpu_threads=1)
for f in sorted(glob.glob(pad))[P::N]:
    n=re.match(r'([a-z]\d_\d)',f.split('/')[-1])[1]
    w=wave.open(f);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;a=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32);a=np.pad(a,8000)
    s=list(M.transcribe(a,language='en',beam_size=1,condition_on_previous_text=False,word_timestamps=True)[0]);t=' '.join(x.text for x in s).strip()
    print(json.dumps([f,nz(t)==nz(F[n]),round(float(np.mean([x.avg_logprob for x in s] or [-9])),2),F[n],t,[(w.word.strip(),round(float(w.start)-.5,2)) for x in s for w in (x.words or [])]]),flush=True)
