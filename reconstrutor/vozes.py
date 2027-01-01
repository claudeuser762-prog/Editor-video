"""vozes.py roteiro.txt voz.wav [tempos.json]
Grava o roteiro em inglês com uma voz para cada personagem (Kokoro, aqui na máquina).
Uma fala por linha. "Grandpa: There you are." é do avô; linha sem nome é do narrador.
Opções no fim da linha: [0.6] = pausa depois, em segundos.
Rodar com bonecos/fabrica/.deps/voz/bin/python."""
import sys, os, re, json, subprocess, numpy as np, soundfile as sf
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bonecos', 'fabrica', '.deps')
# voz, velocidade, tom (1 = natural; maior = mais fino). Nenhuma voz se repete.
V = {'narrator': ('am_michael', 1.02, 1), 'you': ('am_puck', 1.0, 1.28), 'twin': ('am_liam', 1.0, 1.24), 'grandpa': ('bm_lewis', .86, .93), 'mom': ('af_heart', 1.0, 1),
     'dad': ('am_fenrir', .98, .97), 'sister': ('af_sky', 1.02, 1.17), 'grandma': ('bf_emma', .9, .97), 'young grandpa': ('bm_george', 1, .95),
     'teacher': ('af_kore', 1, 1), 'principal': ('bm_daniel', .96, .96), 'bully': ('am_adam', 1, 1.04), 'guard': ('am_onyx', .97, .96),
     'scientist': ('bf_isabella', 1.04, 1.03), 'stranger': ('am_echo', .93, .92), 'uncle': ('am_eric', 1, .97), 'friend': ('am_liam', 1.03, 1.1),
     'girl': ('af_nova', 1.02, 1.1), 'neighbor': ('af_sarah', 1, .98), 'seller': ('bm_fable', 1.05, 1)}
IGUAL = {'sam': 'twin', 'boy': 'you', 'hero': 'you', 'kid': 'you', 'mum': 'mom', 'mother': 'mom', 'mama': 'mom', 'father': 'dad', 'papa': 'dad', 'grandfather': 'grandpa',
         'granddad': 'grandpa', 'grandmother': 'grandma', 'granny': 'grandma', 'little sister': 'sister', 'professor': 'principal', 'police': 'guard',
         'officer': 'guard', 'doctor': 'scientist', 'man': 'stranger', 'new girl': 'girl', 'neighbour': 'neighbor', 'vendor': 'seller'}


def le(tx):
    R = []
    for l in tx.splitlines():
        l = l.strip()
        if not l:
            continue
        p = re.search(r'\s*\[([\d.]+)\]$', l)
        l = l[:p.start()] if p else l
        m = re.match(r'([A-Za-z ]{2,20}):\s*(.+)$', l)
        n = IGUAL.get(m[1].strip().lower(), m[1].strip().lower()) if m else None
        R.append((n, m[2], float(p[1]) if p else .3) if n in V else ('narrator', l, float(p[1]) if p else .3))
    return R


def main():
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    from misaki import en, espeak
    K = Kokoro.from_session(ort.InferenceSession(D + '/kokoro-v1.0.onnx', providers=['CPUExecutionProvider']), D + '/voices-v1.0.bin')
    G = {b: en.G2P(trf=False, british=b, fallback=espeak.EspeakFallback(british=b)) for b in (False, True)}
    o, F, t = [], [], 0
    for quem, s, pausa in le(open(sys.argv[1]).read()):
        voz, vel, tom = V[quem]
        a, sr = K.create(G[voz[0] == 'b'](s)[0], voice=voz, speed=vel, is_phonemes=True, trim=True)
        if tom != 1:  # muda o tom sem mudar a duração
            r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'rubberband=pitch={tom}:formant=shifted', '-f', 'f32le', '-'], input=a.astype('<f4').tobytes(), capture_output=True, check=True)
            a = np.frombuffer(r.stdout, '<f4')
        fo = np.sqrt(np.mean(a[np.abs(a) > .02] ** 2))  # mesma força para todas as vozes
        a = np.clip(a * .13 / fo, -.95, .95)
        F.append({'a': round(t, 3), 'z': round(t + len(a) / sr, 3), 'quem': quem, 't': s})
        o += [a, np.zeros(int(sr * pausa))]
        t += len(a) / sr + pausa
    sf.write(sys.argv[2], np.concatenate(o).astype('float32'), sr)
    if len(sys.argv) > 3:
        json.dump({'d': round(t, 3), 'falas': F}, open(sys.argv[3], 'w'), indent=1)
    for f in F:
        print(f"{f['a']:6.2f} {f['z']:6.2f} {f['quem']}: {f['t']}")


if __name__ == '__main__':
    main()
