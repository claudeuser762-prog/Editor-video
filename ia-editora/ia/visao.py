"""Inteligência visual: mede como um vídeo de referência foi editado."""
import colorsys, math
from collections import Counter
from pathlib import Path
import cv2, numpy as np
from .base import contraste, roda

LARG = 240


def _le(arq, passo_max=30):
    cap = cv2.VideoCapture(str(arq))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    w, h = int(cap.get(3)), int(cap.get(4))
    salto = max(1, round(fps / passo_max))
    q, i = [], 0
    while cap.isOpened():
        if not cap.grab(): break
        if i % salto == 0:
            ok, f = cap.retrieve()
            if not ok: break
            q.append(cv2.resize(f, (LARG, max(2, round(LARG * h / w))), interpolation=cv2.INTER_AREA))
        i += 1
        if len(q) > 30 * 60 * 6: break
    cap.release()
    if len(q) < 5: raise ValueError(f'não consegui ler quadros de {arq}')
    return np.array(q), fps / salto, w, h


def _hist(f):
    x = cv2.calcHist([cv2.cvtColor(f, cv2.COLOR_BGR2HSV)], [0, 1, 2], None, [12, 6, 6], [0, 180, 0, 256, 0, 256])
    return cv2.normalize(x, x, 1, 0, cv2.NORM_L1)


def _borda(a, b):
    d = np.abs(a.astype(int) - b).mean(2); h, w = d.shape; y, x = max(2, h // 12), max(2, w // 12)
    return float(np.median([d[:y].mean(), d[-y:].mean(), d[:, :x].mean(), d[:, -x:].mean()]))


def _movimento(a, b):
    """Deslocamento, zoom e giro entre dois quadros, em fração da largura."""
    p = cv2.goodFeaturesToTrack(a, 160, .01, 6)
    if p is None or len(p) < 8: return None
    n, ok, _ = cv2.calcOpticalFlowPyrLK(a, b, p, None, winSize=(21, 21), maxLevel=4)
    ok = ok.ravel() == 1
    if ok.sum() < 8: return None
    M, ins = cv2.estimateAffinePartial2D(p[ok], n[ok], ransacReprojThreshold=2)
    if M is None or ins.sum() < 8 or ins.mean() < .35: return None
    h, w = a.shape
    s = math.hypot(M[0, 0], M[1, 0])
    c = M @ np.array([w / 2, h / 2, 1]) - [w / 2, h / 2]
    return c[0] / w, c[1] / w, math.log(max(s, .01)), math.degrees(math.atan2(M[1, 0], M[0, 0]))


def _transicoes(q, cinza, fps):
    dif = np.array([0] + [np.abs(q[i].astype(int) - q[i - 1]).mean() for i in range(1, len(q))])
    hs = [_hist(f) for f in q]
    dh = np.array([0] + [cv2.compareHist(hs[i - 1], hs[i], cv2.HISTCMP_BHATTACHARYYA) for i in range(1, len(q))])
    n, jan = len(q), max(3, round(fps * .5))
    achadas, i = [], 1
    while i < n:
        viz = np.r_[dif[max(1, i - jan):i], dif[i + 1:i + jan + 1]]
        base = np.median(viz) if len(viz) else 0
        if dif[i] > max(9, base * 2.6) and (dh[i] > .22 or dif[i] > 32):
            j = i
            while j + 1 < n and dif[j + 1] > max(9, dif[i:j + 1].max() * .28) and j - i < fps * .9: j += 1
            antes, dep = q[max(0, i - 2)], q[min(n - 1, j + 2)]
            # Só é troca de cena se a imagem de depois for mesmo outra.
            # Texto que surge muda o centro; troca de cena muda também a borda do quadro.
            if _borda(antes, dep) > 7 and (cv2.compareHist(_hist(antes), _hist(dep), cv2.HISTCMP_BHATTACHARYYA) > .25 or np.abs(antes.astype(int) - dep).mean() > 26):
                achadas.append((i, j, _classe(q, cinza, i, j)))
            i = j + 2
        else: i += 1
    # Trocas graduais (persiana, íris, varredura): sem pico, mas o antes e o depois têm cores diferentes.
    d = max(3, round(fps * .27)); D = np.zeros(n); mean = q.reshape(n, -1, 3).mean(1)
    for a in range(d, n - d):
        if np.abs(mean[a - d] - mean[a + d]).max() > 14: D[a] = cv2.compareHist(hs[a - d], hs[a + d], cv2.HISTCMP_BHATTACHARYYA)
    for a in np.argsort(-D):
        if D[a] < .55: break
        if any(x - d * 2 <= a <= y + d * 2 for x, y, _ in achadas): continue
        lados = [cv2.compareHist(hs[max(0, a - 2 * d)], hs[a - d], cv2.HISTCMP_BHATTACHARYYA), cv2.compareHist(hs[a + d], hs[min(n - 1, a + 2 * d)], cv2.HISTCMP_BHATTACHARYYA)]
        if max(lados) < D[a] * .75: achadas.append((int(a - d // 2), int(a + d // 2), _classe(q, cinza, int(a - d // 2), int(a + d // 2))))
    # Fusões lentas: não há pico, mas a imagem muda de vez em pouco tempo.
    k = round(fps * .6)
    for a in range(0, n - k, max(1, k // 3)):
        if any(a - k <= x[1] and x[0] <= a + 2 * k for x in achadas): continue
        meio = cv2.addWeighted(q[a], .5, q[a + k], .5, 0).astype(int)
        total = np.abs(q[a].astype(int) - q[a + k]).mean()
        if total > 26 and np.abs(q[a + k // 2].astype(int) - meio).mean() < total * .22:
            achadas.append((a, a + k, 'fusao'))
    return sorted(achadas), dif


def _classe(q, cinza, i, j):
    luz = [f.mean() for f in q[max(0, i - 2):j + 3]]
    if max(luz) > 215 and max(luz) > max(luz[0], luz[-1]) + 35: return 'clarao'
    if j - i < 2: return 'corte'
    dx, dy = [], []
    for k in range(i, j + 1):
        (x, y), r = cv2.phaseCorrelate(np.float32(cinza[k - 1]), np.float32(cinza[k]), cv2.createHanningWindow(cinza[0].shape[::-1], cv2.CV_32F))
        if r > .06: dx.append(x / LARG); dy.append(y / LARG)
    if len(dx) >= 2:
        if abs(np.median(dx)) > .035 and abs(np.median(dx)) > 2 * abs(np.median(dy)): return 'chicote'
        if abs(np.median(dy)) > .035 and abs(np.median(dy)) > 2 * abs(np.median(dx)): return 'queda'
    z = [m[2] for k in range(max(1, i - 2), j) if (m := _movimento(cinza[k - 1], cinza[k]))]
    if z and np.mean(z) > .03: return 'atravessar'
    return 'mascara'


def _plano(cinza, a, b, fps):
    ms = [m for k in range(a + 1, b) if (m := _movimento(cinza[k - 1], cinza[k]))]
    if len(ms) < 3: return dict(movimento='fixa', forca=0., curva='linear')
    m = np.array(ms); seg = len(m) / fps
    dx, dy, z, g = m.sum(0)
    trem = np.abs(np.diff(m[:, :2], axis=0)).mean()
    forca = {'zoom': abs(z), 'lado': abs(dx), 'alto': abs(dy), 'giro': abs(g) / 30}
    k = max(forca, key=forca.get)
    if forca[k] / max(seg, .3) < .012: nome = 'mao' if trem > .004 else 'fixa'
    else: nome = {'zoom': 'aproxima' if z > 0 else 'afasta', 'lado': 'lateral', 'alto': 'grua', 'giro': 'mergulho'}[k]
    v = np.abs(m[:, {'zoom': 2, 'lado': 0, 'alto': 1, 'giro': 3}[k]])
    t = max(1, len(v) // 3); i, f = v[:t].mean() + 1e-6, v[-t:].mean() + 1e-6
    curva = 'freia' if i > 1.8 * f else 'acelera' if f > 1.8 * i else 'linear'
    return dict(movimento=nome, forca=round(float(forca[k] / max(seg, .3)), 3), curva=curva)


def _paleta(q):
    px = q[::max(1, len(q) // 40), ::4, ::4].reshape(-1, 3).astype(np.float32)
    cv2.setRNGSeed(1)
    _, r, c = cv2.kmeans(px, 6, None, (3, 20, 1.), 2, cv2.KMEANS_PP_CENTERS)
    n = np.bincount(r.ravel(), minlength=6)
    return [('#%02x%02x%02x' % tuple(int(v) for v in c[i][::-1]), round(float(n[i] / n.sum()), 3)) for i in np.argsort(-n)]


def _texto(arq, dur):
    """Onde, de que tamanho e com quantas palavras o texto aparece."""
    from rapidocr import RapidOCR
    import logging; logging.disable(logging.WARNING)
    ocr, cap, ach, com = RapidOCR(), cv2.VideoCapture(str(arq)), [], 0
    ts = np.linspace(.4, max(.5, dur - .4), min(24, max(6, int(dur))))
    for t in ts:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = cap.read()
        if not ok: continue
        f = cv2.resize(f, None, fx=(e := min(1, 640 / f.shape[1])), fy=e, interpolation=cv2.INTER_AREA); h, w = f.shape[:2]; r = ocr(f)
        cx = [(np.array(b), s) for b, s, p in zip(r.boxes if r.boxes is not None else [], r.txts or [], r.scores or []) if p > .7]
        com += bool(cx)
        ach += [(b[:, 1].mean() / h, np.ptp(b[:, 1]) / h, len(s.split()), s.isupper()) for b, s in cx]
    cap.release()
    if not ach: return dict(presenca=0.)
    a = np.array(ach, float)
    return dict(presenca=round(com / len(ts), 2), altura_na_tela=round(float(np.median(a[:, 0])), 2), tamanho=round(float(np.median(a[:, 1])), 3),
                palavras_por_bloco=round(float(a[:, 2].mean()), 1), maiusculas=bool(a[:, 3].mean() > .5))


def _som(arq, cortes):
    try: r = __import__('subprocess').run(['ffmpeg', '-v', 'error', '-i', str(arq), '-ac', '1', '-ar', '11025', '-f', 'f32le', '-'], capture_output=True)
    except OSError: return {}
    x = np.frombuffer(r.stdout, np.float32)
    if len(x) < 11025 * 2 or np.abs(x).max() < 1e-3: return {}
    hop = 128; n = (len(x) - 512) // hop
    S = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, 512)[::hop][:n] * np.hanning(512), axis=1))
    on = np.maximum(0, np.diff(np.log1p(20 * S), axis=0)).sum(1)
    on = np.maximum(0, on - np.convolve(on, np.ones(40) / 40, 'same')); fr = 11025 / hop
    ac = np.correlate(on, on, 'full')[len(on) - 1:]
    bpms = np.arange(70, 180, .5); lag = 60 * fr / bpms
    v = sum(np.interp(lag * k, np.arange(len(ac)), ac) for k in (1, 2, 4)) * np.exp(-.5 * (np.log2(bpms / 118) / .8) ** 2)
    bpm = float(bpms[v.argmax()])
    lim = on.mean() + 1.5 * on.std(); picos = np.flatnonzero(on > lim) / fr
    perto = np.mean([np.abs(picos - t).min() < .09 for t in cortes]) if len(cortes) and len(picos) else 0
    return dict(bpm=bpm, cortes_com_som=round(float(perto), 2))


def _pares(paleta):
    """Transforma as cores medidas em três combinações legíveis."""
    cs = [c for c, _ in paleta]
    sat = lambda h: (lambda x: x[1] * x[2])(colorsys.rgb_to_hsv(*[int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]))
    ac = sorted(cs, key=sat, reverse=True)
    claro = max(cs, key=lambda c: contraste(c, '#000000')); escuro = min(cs, key=lambda c: contraste(c, '#000000'))
    if contraste(claro, escuro) < 7: claro, escuro = '#f6f1e6', '#15171c'
    pares = []
    for bg in dict.fromkeys([cs[0], ac[0], escuro, claro]):
        fg = max((claro, escuro, '#ffffff', '#141414'), key=lambda c: contraste(c, bg) + (.8 if c in (claro, escuro) else 0))
        a = next((c for c in ac if contraste(c, bg) > 2.2 and contraste(c, fg) > 1.4), fg)
        if contraste(fg, bg) >= 4.5: pares.append([bg, fg, a])
    return pares[:3]


def analisa(arq):
    q, fps, w, h = _le(arq)
    cinza = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in q]
    tr, dif = _transicoes(q, cinza, fps)
    dur = len(q) / fps
    lims = [0] + [x for a, b, _ in tr for x in (a, b + 1)] + [len(q)]
    planos = []
    for a, b in zip(lims[::2], lims[1::2]):
        if b - a > 2: planos.append(dict(ini=round(a / fps, 2), fim=round(b / fps, 2), **_plano(cinza, a, b, fps)))
    cortes = [round((a + b) / 2 / fps, 2) for a, b, _ in tr]
    marcos = [0, *cortes, dur]; ds = np.diff(marcos)
    terco = [round(float(np.mean([d for d, t in zip(ds, marcos) if k * dur / 3 <= t < (k + 1) * dur / 3] or [np.mean(ds)])), 2) for k in range(3)]
    prop = lambda xs: {k: round(v / len(xs), 2) for k, v in Counter(xs).most_common()} if xs else {}
    hsv = np.array([cv2.cvtColor(f, cv2.COLOR_BGR2HSV).reshape(-1, 3).mean(0) for f in q[::5]]).mean(0)
    grao = float(np.median([cv2.absdiff(g, cv2.medianBlur(g, 3)).mean() for g in cinza[::10]]))
    pal = _paleta(q)
    nomes = {'mascara': 'iris', 'fusao': 'atravessar'}
    r = dict(arquivo=Path(arq).name, duracao=round(dur, 2), formato='vertical' if h > w else 'horizontal', cortes=cortes,
             transicoes_medidas=[t for *_, t in tr], planos=planos,
             ritmo=dict(media=round(float(ds.mean()), 2), mediana=round(float(np.median(ds)), 2), por_terco=terco),
             transicoes=prop([nomes.get(t, t) for *_, t in tr]), cameras=prop([p['movimento'] for p in planos if p['movimento'] != 'fixa']),
             planos_fixos=round(sum(p['movimento'] == 'fixa' for p in planos) / max(1, len(planos)), 2),
             paleta=pal, pares=_pares(pal), saturacao=round(hsv[1] / 255, 2), brilho=round(hsv[2] / 255, 2), grao=round(grao, 2),
             movimento=round(float(np.median(dif)), 2), texto=_texto(arq, dur), som=_som(arq, cortes))
    return r


def rastreia(arq, caixa, fps_saida=30, dur=None):
    """Segue um ponto do clipe (caixa em 0..1) e devolve a posição por quadro."""
    cap = cv2.VideoCapture(str(arq)); fps = cap.get(5) or 30
    ok, f = cap.read(); h, w = f.shape[:2]
    b = [int(caixa[0] * w), int(caixa[1] * h), max(8, int(caixa[2] * w)), max(8, int(caixa[3] * h))]
    t = cv2.TrackerCSRT_create() if hasattr(cv2, 'TrackerCSRT_create') else cv2.legacy.TrackerCSRT_create(); t.init(f, b)
    pts = [((b[0] + b[2] / 2) / w, (b[1] + b[3] / 2) / h)]
    while (dur is None or len(pts) < dur * fps):
        ok, f = cap.read()
        if not ok: break
        ok, b = t.update(f)
        pts.append(((b[0] + b[2] / 2) / w, (b[1] + b[3] / 2) / h) if ok else pts[-1])
    cap.release()
    p = np.array(pts)
    if len(p) > 7:
        from scipy.signal import savgol_filter
        p = savgol_filter(p, 7, 2, axis=0)
    n = int(len(p) * fps_saida / fps); x = np.linspace(0, len(p) - 1, max(1, n))
    return dict(w=w, h=h, trilha=[[round(float(np.interp(i, np.arange(len(p)), p[:, k])), 4) for k in (0, 1)] for i in x])
