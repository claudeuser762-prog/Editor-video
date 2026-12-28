"""Narração, tempo das palavras, trilha, efeitos e mixagem. Tudo gerado aqui, sem banco de terceiros."""
import difflib, hashlib, os, subprocess
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, resample_poly, sosfilt
from .base import MODELOS, limpa, roda

SR = 48000
_c = {}
VOZES = {'en': ('am_michael', 'en-us'), 'pt': ('pm_alex', 'pt-br')}


def _baixa(repo, arq):
    p = MODELOS / arq
    if not p.exists():
        from huggingface_hub import hf_hub_download
        hf_hub_download(repo, arq, local_dir=MODELOS)
    return p


def voz(texto, idioma='en', vel=1., nome=None, cache=None):
    pad, lingua = VOZES[idioma]
    nome = nome or pad
    arq = Path(cache) / (hashlib.sha1(f'{texto}|{nome}|{vel:.2f}'.encode()).hexdigest()[:14] + '.wav')
    if not arq.exists():
        if 'tts' not in _c:
            from kokoro_onnx import Kokoro
            _c['tts'] = Kokoro(str(_baixa('fastrtc/kokoro-onnx', 'kokoro-v1.0.onnx')), str(_baixa('fastrtc/kokoro-onnx', 'voices-v1.0.bin')))
        x, sr = _c['tts'].create(texto, voice=nome, speed=vel, lang=lingua)
        x = np.asarray(x, np.float32).ravel()
        on = np.flatnonzero(np.abs(x) > .012)
        x = x[max(0, on[0] - 400):on[-1] + 1600]
        arq.parent.mkdir(parents=True, exist_ok=True)
        sf.write(arq, resample_poly(x, SR, sr), SR)
    return arq


def _mono16(arq):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(arq), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


def ouve(arq, idioma='en'):
    """Palavras ouvidas no áudio: [(palavra, início, fim)]."""
    k = 'base.en' if idioma == 'en' else 'base'
    if k not in _c:
        from faster_whisper import WhisperModel
        _c[k] = WhisperModel(k, device='cpu', compute_type='int8', download_root=str(MODELOS / 'whisper'))
    segs, _ = _c[k].transcribe(_mono16(arq), language=idioma, word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    return [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]


def _normal(p, idioma):
    """'1,000' e 'one thousand' têm de contar como a mesma coisa."""
    from num2words import num2words
    out = []
    for t in str(p).replace('-', ' ').replace('%', ' percent' if idioma == 'en' else ' por cento').split():
        n = t.strip('.,!?;:"$()').replace(',', '')
        try: out += [limpa(x) for x in num2words(float(n) if '.' in n else int(n), lang='en' if idioma == 'en' else 'pt_BR').replace('-', ' ').split() if x != 'and']
        except (ValueError, OverflowError): out.append(limpa(t))
    return [x for x in out if x and x != 'and']


def alinha(texto, ouvidas, dur, idioma='en'):
    """Dá a cada palavra do roteiro o instante em que ela é falada."""
    ps = texto.replace('—', ' ').split()
    ps = [p for p in ps if limpa(p)]
    a, dono = [], []
    for i, p in enumerate(ps):
        for n in _normal(p, idioma): a.append(n); dono.append(i)
    b, tb = [], []
    for p, s, e in ouvidas:
        ns = _normal(p, idioma)
        for k, n in enumerate(ns): b.append(n); tb.append((s + (e - s) * k / len(ns), s + (e - s) * (k + 1) / len(ns)))
    t = [None] * len(ps)
    for i, j, n in difflib.SequenceMatcher(None, a, b, False).get_matching_blocks():
        for k in range(n):
            d = dono[i + k]; s, e = tb[j + k]
            t[d] = (min(s, t[d][0]), max(e, t[d][1])) if t[d] else (s, e)
    # Palavras não reconhecidas ficam entre as vizinhas, na proporção do tamanho.
    i = 0
    while i < len(ps):
        if t[i]: i += 1; continue
        j = i
        while j < len(ps) and not t[j]: j += 1
        s = t[i - 1][1] if i else 0.; e = t[j][0] if j < len(ps) else dur
        L = [len(p) + 1 for p in ps[i:j]]; ac = 0
        for k in range(i, j): t[k] = (s + (e - s) * ac / sum(L), s + (e - s) * (ac + L[k - i]) / sum(L)); ac += L[k - i]
        i = j
    return [(p, *x) for p, x in zip(ps, t)]


def confere(texto, arq, idioma='en'):
    """Compara o roteiro com o que se ouve no arquivo. Devolve acerto e trocas."""
    a = [n for p in texto.split() for n in _normal(p, idioma)]
    b = [n for p, *_ in ouve(arq, idioma) for n in _normal(p, idioma)]
    m = difflib.SequenceMatcher(None, a, b, False)
    trocas = [f"{' '.join(a[i:j]) or '-'} > {' '.join(b[k:l]) or '-'}" for op, i, j, k, l in m.get_opcodes() if op != 'equal']
    return sum(x.size for x in m.get_matching_blocks()) / max(1, len(a)), trocas


# ---------- síntese ----------
def _t(d): return np.arange(int(d * SR)) / SR
def _filtro(x, f, tipo): return sosfilt(butter(2, f, tipo, fs=SR, output='sos'), x)
def _env(t, a, d): return np.minimum(1, t / a) * np.exp(-t / d)


def efeito(nome, rng):
    r = lambda t: rng.standard_normal(len(t))
    if nome == 'sopro':
        t = _t(.5); n = r(t); f = np.sin(np.pi * np.clip(t / .5, 0, 1)) ** 2
        return (_filtro(n, [350, 1500], 'band') * (1 - f) + _filtro(n, [1400, 6500], 'band') * f) * f * .5
    if nome == 'impacto':
        t = _t(.9); return np.sin(2 * np.pi * (46 * t + 5.5 * (1 - np.exp(-t * 22)))) * _env(t, .002, .2) * .95 + _filtro(r(t), 1800, 'low') * _env(t, .001, .05) * .7
    if nome == 'estalo':
        t = _t(.13); return np.sin(2 * np.pi * (420 * t + 1500 * t * t)) * _env(t, .002, .03) * .5
    if nome == 'clique':
        t = _t(.04); return _filtro(r(t), 2600, 'high') * _env(t, .0005, .006) * .35
    if nome == 'falha':
        t = _t(.3); return np.sign(np.sin(2 * np.pi * np.repeat(rng.integers(90, 1900, len(t) // 1200 + 1), 1200)[:len(t)] * t)) * (np.repeat(rng.random(len(t) // 1800 + 1), 1800)[:len(t)] > .4) * .16
    if nome == 'subida':
        t = _t(1.1); return _filtro(r(t), [900, 7000], 'band') * (t / 1.1) ** 3 * .4
    if nome == 'brilho':
        t = _t(.9); return sum(np.sin(2 * np.pi * f * t) * _env(np.maximum(0, t - i * .05), .003, .22) * (t >= i * .05) for i, f in enumerate((1318, 1568, 2093))) * .12
    raise KeyError(nome)


CLIMAS = {  # tônica (Hz), acordes em semitons, menor/maior
    'tensao': (55., [(0, 3, 7), (0, 3, 7), (-4, 0, 3), (-2, 2, 5)]),
    'energia': (61.74, [(0, 3, 7), (-4, 0, 3), (3, 7, 10), (-2, 2, 5)]),
    'curioso': (65.41, [(0, 4, 7), (-3, 0, 4), (5, 9, 12), (-5, -1, 2)]),
    'emocao': (58.27, [(0, 4, 7), (-5, -1, 2), (-3, 0, 4), (-7, -3, 0)]),
}


def musica(dur, bpm, clima, trechos, rng):
    """trechos: [(início em s, intensidade 0..1)]. 0 é silêncio, para a virada."""
    raiz, prog = CLIMAS.get(clima, CLIMAS['curioso'])
    n = int((dur + 2) * SR); base, bat = np.zeros(n), np.zeros(n)
    b = 60 / bpm
    forca = lambda t: next((v for s, v in reversed(trechos) if t >= s - 1e-3), trechos[0][1])
    def poe(dst, t, x, g=1.):
        i = int(t * SR)
        if i < n: x = x[:n - i]; dst[i:i + len(x)] += x * g
    tk = _t(.32); bumbo = np.sin(2 * np.pi * (45 * tk + 6 * (1 - np.exp(-tk * 30)))) * _env(tk, .002, .11)
    tc = _t(.2); palma = _filtro(rng.standard_normal(len(tc)), [900, 5000], 'band') * _env(tc, .001, .06) * .8
    th = _t(.05); chim = _filtro(rng.standard_normal(len(th)), 7000, 'high') * _env(th, .0005, .013) * .4
    for i in range(int(dur / (b / 2)) + 1):
        t = i * b / 2; g = forca(t)
        if g <= 0: continue
        ac = prog[(i // 8) % len(prog)]
        if g > .3 and i % 2 == 0 and (i // 2) % 4 in (0, 2): poe(bat, t, bumbo, .8)
        if g > .75 and i % 8 == 5: poe(bat, t, bumbo, .5)
        if g > .5 and i % 4 == 2: poe(bat, t, palma, .3)
        if g > .4: poe(bat, t, chim, .5 if i % 2 else .25)
        # baixo
        if i % 8 in (0, 3, 6):
            tb = _t(b * .9); f = raiz * 2 ** (ac[0] / 12)
            poe(base, t, np.tanh(2.2 * np.sin(2 * np.pi * f * tb)) * _env(tb, .008, .3), .3 * min(1, g + .3))
        # arpejo dedilhado
        tp = _t(.5); f = raiz * 8 * 2 ** (ac[(i * 2 + i // 3) % 3] / 12) * (2 if i % 8 == 7 else 1)
        poe(base, t, (np.sin(2 * np.pi * f * tp) + .35 * np.sin(4 * np.pi * f * tp + .3) + .12 * np.sin(6 * np.pi * f * tp)) * _env(tp, .004, .13), .13 * (.5 + g / 2))
        # cama de acordes
        if i % 8 == 0:
            td = _t(b * 4.2); e = np.sin(np.pi * np.clip(td / td[-1], 0, 1)) ** .6
            for s in ac:
                f = raiz * 4 * 2 ** (s / 12)
                poe(base, t, sum(np.sin(2 * np.pi * f * (1 + dt) * td) for dt in (-.003, 0, .004)) * e, .035)
    # Silêncio de verdade na virada: corta também as caudas.
    porta = np.ones(n)
    for k, (s, v) in enumerate(trechos):
        if v <= 0:
            e = trechos[k + 1][0] if k + 1 < len(trechos) else dur
            porta[int(s * SR):int(e * SR)] = 0
    porta = np.convolve(porta, np.ones(960) / 960, 'same')
    x = (base + bat) * porta
    x = x[:int(dur * SR)]; fim = int(.6 * SR); x[-fim:] *= np.linspace(1, 0, fim) ** 1.5
    eco = np.zeros_like(x); a = int(.75 * b * SR); eco[a:] = x[:-a] * .22
    return np.stack([x + eco * .4, x * .97 + eco], 1)


def mistura(falas, efeitos, dur, bpm, clima, trechos, saida, ganho_musica=0., semente=1, musica_arq=None):
    """falas: [(arquivo, início)], efeitos: [(nome, instante, ganho, lado -1..1)]."""
    rng = np.random.default_rng(semente); n = int(dur * SR)
    fala = np.zeros(n)
    for arq, t in falas:
        x, _ = sf.read(arq, dtype='float32'); i = int(t * SR); x = x[:max(0, n - i)]; fala[i:i + len(x)] += x
    fala = _filtro(fala, 75, 'high')
    if np.abs(fala).max() > 0:
        r = np.sqrt(np.mean(fala[np.abs(fala) > .02] ** 2)); fala *= .13 / r
        fala = np.tanh(fala * 1.25) / 1.25
    if musica_arq:
        roda('ffmpeg', '-y', '-v', 'error', '-stream_loop', '-1', '-i', musica_arq, '-t', dur, '-ar', SR, '-ac', 2, f'{saida}.m.wav')
        m, _ = sf.read(f'{saida}.m.wav'); os.remove(f'{saida}.m.wav'); m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
    else: m = musica(dur, bpm, clima, trechos, rng)[:n]
    m = np.pad(m, ((0, n - len(m)), (0, 0)))
    m *= .052 / max(1e-6, np.sqrt((m[np.abs(m[:, 0]) > 1e-3] ** 2).mean())) * 10 ** (ganho_musica / 20)
    pres = np.convolve(np.abs(fala), np.ones(9600) / 9600, 'same'); duck = 1 - .5 * np.clip(pres / .03, 0, 1)
    fx = np.zeros((n, 2))
    for nome, t, g, lado in efeitos:
        x = efeito(nome, rng); i = max(0, int(t * SR)); x = x[:max(0, n - i)]
        fx[i:i + len(x)] += np.stack([x * (1 - max(0, lado) * .6), x * (1 + min(0, lado) * .6)], 1) * g
    mix = fala[:, None] + m * duck[:, None] + fx * .33
    sf.write(f'{saida}.bruto.wav', mix, SR, subtype='FLOAT')
    roda('ffmpeg', '-y', '-v', 'error', '-i', f'{saida}.bruto.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', SR, saida)
    os.remove(f'{saida}.bruto.wav')
