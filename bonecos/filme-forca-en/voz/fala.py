import numpy as np,re
from kokoro_onnx import Kokoro
from misaki import en,espeak
D='/tmp/claude-0/s/478502369146/scratchpad/tts/'
import onnxruntime as ort
def abre(th=1):
    o=ort.SessionOptions();o.intra_op_num_threads=th
    return Kokoro.from_session(ort.InferenceSession(D+'kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),D+'voices-v1.0.bin')
g=en.G2P(trf=False,british=False,fallback=espeak.EspeakFallback(british=False))
def fon(t):return g(t)[0]
def fala(k,voz,t,v=1.):
    s=voz
    if isinstance(voz,dict):s=sum(k.get_voice_style(n)*p for n,p in voz.items())
    a,sr=k.create(fon(t),voice=s,speed=v,is_phonemes=True,trim=False);return a.astype(np.float32),sr
