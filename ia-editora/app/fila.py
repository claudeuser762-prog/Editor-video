"""Fila na nuvem: um vídeo por vez, em processo separado. Sobrevive a reinício e ao app fechado."""
import os, re, secrets, signal, subprocess, sys, threading, time
from pathlib import Path
from ia.base import DADOS, RAIZ, grava, le

VIDEOS = DADOS / 'videos'
_acorda, _para, _atual = threading.Event(), threading.Event(), {}
ID = re.compile(r'^[a-z0-9-]{4,40}$')


def pasta(vid):
    if not ID.match(vid) or not (VIDEOS / vid / 'pedido.json').exists(): raise KeyError(vid)
    return VIDEOS / vid


def _estado(p):
    try: return le(p / 'estado.json')
    except (FileNotFoundError, ValueError): return dict(situacao='fila', etapa='Na fila', progresso=0)


def nova_pasta():
    vid = time.strftime('%y%m%d-%H%M%S-') + secrets.token_hex(2)
    (VIDEOS / vid / 'midia').mkdir(parents=True); return vid, VIDEOS / vid


def enfileira(p, pedido):
    grava(p / 'pedido.json', pedido)
    grava(p / 'estado.json', dict(situacao='fila', etapa='Na fila', progresso=0, criado=time.time(), titulo=pedido.get('titulo') or pedido.get('ideia') or 'Vídeo do seu roteiro'))
    _acorda.set()


def resumo(vid, completo=False):
    p = pasta(vid); e = _estado(p); ped = le(p / 'pedido.json')
    d = dict(id=vid, **{k: e.get(k) for k in ('situacao', 'etapa', 'progresso', 'titulo', 'erro', 'criado')}, de=ped.get('de'), correcao=ped.get('correcao'), formato=ped.get('formato'))
    if completo and (p / 'relatorio.json').exists() and e['situacao'] == 'pronto': d['relatorio'] = le(p / 'relatorio.json')
    if completo and (p / 'plano.json').exists(): d['cenas'] = [dict(fala=c['fala'], tipo=c['tipo']) for c in le(p / 'plano.json')['cenas']]
    return d


def lista(): return [resumo(p.parent.name) for p in sorted(VIDEOS.glob('*/pedido.json'), reverse=True) if ID.match(p.parent.name)][:60]


def cancela(vid):
    p = pasta(vid); e = _estado(p)
    if e['situacao'] not in ('fila', 'fazendo'): return False
    grava(p / 'estado.json', {**e, 'situacao': 'cancelado', 'etapa': 'Cancelado'})
    if _atual.get('id') == vid: _mata(_atual['proc'])
    return True


def _mata(proc):
    try: os.killpg(proc.pid, signal.SIGTERM)
    except ProcessLookupError: pass


def _laco():
    while not _para.is_set():
        prox = next((p.parent for p in sorted(VIDEOS.glob('*/pedido.json')) if _estado(p.parent)['situacao'] == 'fila'), None)
        if not prox: _acorda.wait(5); _acorda.clear(); continue
        with open(prox / 'log.txt', 'a') as log:
            proc = subprocess.Popen([sys.executable, '-m', 'ia.producao', str(prox)], cwd=RAIZ, stdout=log, stderr=log, start_new_session=True)
            _atual.update(id=prox.name, proc=proc)
            proc.wait(); _atual.clear()
        e = _estado(prox)
        if not _para.is_set() and e['situacao'] in ('fila', 'fazendo'):
            grava(prox / 'estado.json', {**e, 'situacao': 'erro', 'erro': 'A produção parou sem aviso (pode ter faltado memória).'})


def inicia():
    VIDEOS.mkdir(parents=True, exist_ok=True); _para.clear()
    for p in VIDEOS.glob('*/pedido.json'):  # o servidor caiu no meio: volta para a fila
        e = _estado(p.parent)
        if e['situacao'] == 'fazendo': grava(p.parent / 'estado.json', {**e, 'situacao': 'fila', 'etapa': 'Na fila', 'progresso': 0})
    threading.Thread(target=_laco, daemon=True).start()


def encerra():
    _para.set(); _acorda.set()
    if _atual.get('proc'): _mata(_atual['proc'])
