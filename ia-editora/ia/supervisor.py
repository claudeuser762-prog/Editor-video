"""Supervisor de qualidade: confere o quadro antes do render e o arquivo pronto depois."""
import re, subprocess
from pathlib import Path
import cv2, numpy as np
from .base import FPS, contraste, limpa
from . import som


def _esperado(c):
    if c['tipo'] in ('lista',): t = []  # só o cartão da frente fica legível
    elif c['tipo'] in ('comparacao',): t = c['itens']
    elif c['tipo'] == 'fluxo': t = c['itens'][-1:]
    elif c['tipo'] == 'grafico': t = [v['r'] for v in c['valores']]
    elif c['tipo'] == 'contador': t = [c['texto'] if len(c['unidade']) <= 2 else c['unidade']]
    else: t = [c['texto']]
    return [limpa(x) for y in t for x in y.split() if len(limpa(x)) > 2]


def quadro_de_prova(c):
    ult = max(c['marcas'] or [0])
    return c['ini'] + int(min(c['dur'] - 1 - c['depois'], max(c['dur'] * .7, ult + 18)))


def quadros(linha, arquivos):
    """Texto cortado, ilegível ou sem contraste. arquivos: {quadro: png}."""
    import difflib, logging
    from rapidocr import RapidOCR
    logging.disable(logging.WARNING)
    ocr, prob = RapidOCR(), []
    for i, c in enumerate(linha['cenas']):
        k = c['cores']
        if contraste(k['bg'], k['fg']) < 3: prob.append(dict(cena=i, tipo='contraste', grave=True, texto=f'cena {i + 1}: texto com pouco contraste'))
        im = cv2.imread(str(arquivos[quadro_de_prova(c)]))
        if im is None or im.std() < 4: prob.append(dict(cena=i, tipo='vazia', grave=True, texto=f'cena {i + 1}: quadro vazio')); continue
        esp = _esperado(c)
        if not esp or c['tipo'] == 'midia': continue
        r = ocr(im); lido = limpa(''.join(r.txts or []))
        falta = [w for w in esp if w not in lido and max((difflib.SequenceMatcher(None, w, lido[a:a + len(w)]).ratio() for a in range(max(1, len(lido) - len(w) + 1))), default=0) < .7]
        if len(falta) > len(esp) * .4: prob.append(dict(cena=i, tipo='texto', grave=True, texto=f"cena {i + 1}: não consegui ler \"{' '.join(falta)}\" na tela"))
    return prob


def _filtro(arq, *f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(arq), *f, '-f', 'null', '-'], capture_output=True, text=True)
    return r.stderr


def video(arq, linha, plano):
    """Confere o MP4 final como quem assiste: voz, volume, tela preta, imagem parada, tempo."""
    prob, med = [], {}
    log = _filtro(arq, '-vf', 'scale=270:-2,blackdetect=d=0.25:pix_th=0.06,freezedetect=n=0.0012:d=1.6', '-af', 'ebur128')
    pretas = [float(x) for x in re.findall(r'black_start:([\d.]+)', log)]
    paradas = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', log)]
    lufs = float((re.findall(r'I:\s+(-?[\d.]+) LUFS', log) or ['-99'])[-1])
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(arq)], capture_output=True, text=True).stdout)
    cena = lambda t: next((i for i, c in enumerate(linha['cenas']) if t * FPS < c['ini'] + c['dur']), len(linha['cenas']) - 1)
    if pretas: prob.append(dict(tipo='preto', grave=True, texto='tela preta em ' + ', '.join(f'{t:.1f}s' for t in pretas)))
    for t in paradas: prob.append(dict(cena=cena(t), tipo='parada', grave=True, texto=f'imagem parada em {t:.1f}s'))
    if abs(dur - linha['total'] / FPS) > .15: prob.append(dict(tipo='duracao', grave=True, texto=f'duração {dur:.1f}s, esperado {linha["total"] / FPS:.1f}s'))
    if not -16 < lufs < -12: prob.append(dict(tipo='volume', grave=False, texto=f'volume {lufs:.1f} LUFS (alvo -14)'))
    acerto, trocas = som.confere(' '.join(c['fala'] for c in plano['cenas']), arq, plano['idioma'])
    if acerto < .94: prob.append(dict(tipo='voz', grave=True, texto=f'só {acerto:.0%} da narração foi entendida: ' + '; '.join(trocas[:6])))
    ds = [c['dur'] / FPS / len(c['planos']) for c in linha['cenas']]
    tipos = [c['tipo'] for c in linha['cenas']]
    med.update(duracao=round(dur, 2), volume=lufs, narracao_entendida=round(acerto, 3), trocas=trocas[:12], plano_medio=round(float(np.mean(ds)), 2),
               maior_plano=round(max(ds), 2), tipos_diferentes=len(set(tipos)), cenas=len(tipos))
    return prob, med
