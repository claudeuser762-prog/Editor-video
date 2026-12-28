import glob,numpy as np,wave
from faster_whisper import WhisperModel
M=WhisperModel('small.en',local_files_only=True,device='cpu',compute_type='int8',cpu_threads=3)
for f in sorted(glob.glob('no/*.wav')):
    w=wave.open(f);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;L=len(a)/sr;a=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32);s=list(M.transcribe(np.pad(a,8000),language='en',beam_size=1,condition_on_previous_text=False)[0])
    print(f,round(L,2),' '.join(x.text for x in s),round(float(np.mean([x.avg_logprob for x in s] or [-9])),2),flush=True)
