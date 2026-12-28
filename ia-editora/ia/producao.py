"""Produção completa: pedido -> plano -> som -> prova -> render -> revisão -> entrega.

Uso: python -m ia.producao PASTA   (PASTA/pedido.json descreve o vídeo)
"""
import json, os, shutil, subprocess, sys, time, traceback
from pathlib import Path
from . import cerebro, direcao, supervisor
from .base import FPS, MOTOR, grava, le, roda
from .memoria import Memoria

VIDEO = {'.mp4', '.mov', '.webm', '.mkv', '.m4v'}


def estado(pasta, **k):
    p = pasta / 'estado.json'; e = le(p) if p.exists() else {}
    e.update(k, atualizado=time.time())
    grava(p.with_suffix('.tmp'), e); p.with_suffix('.tmp').replace(p)


def _motor(linha, saida, escala=1., midia=None, quadros=None, avisa=None):
    env = dict(os.environ)
    if quadros: env['QUADROS'] = ','.join(map(str, quadros))
    p = subprocess.Popen(['node', 'renderiza.mjs', str(Path(linha).resolve()), str(Path(saida).resolve()), str(escala), *([str(Path(midia).resolve())] if midia else [])],
                         cwd=MOTOR, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    fim = []
    for l in p.stdout:
        fim = (fim + [l])[-30:]
        if avisa and l.startswith('render '): avisa(int(l.split()[1].rstrip('%')))
    if p.wait(): raise RuntimeError('o motor falhou:\n' + ''.join(fim)[-1500:])


def _finaliza(mudo, mix, saida, grao):
    n = max(0, round(grao * 45))
    roda('ffmpeg', '-y', '-v', 'error', '-i', mudo, '-i', mix, '-map', '0:v', '-map', '1:a', *(['-vf', f'noise=c0s={n}:c0f=t'] if n else []),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', 20, '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', saida)


def poe_midia(plano, pasta):
    """Distribui as fotos e os vídeos do usuário pelas cenas, na ordem enviada."""
    import cv2
    arqs = sorted(p for p in (pasta / 'midia').glob('*') if p.is_file()) if (pasta / 'midia').exists() else []
    if not arqs or any(c['tipo'] == 'midia' for c in plano['cenas']): return
    livres = [i for i, c in enumerate(plano['cenas']) if i and not c.get('virada') and c['tipo'] not in ('contador', 'grafico')] or list(range(len(plano['cenas'])))
    for k, a in enumerate(arqs[:len(livres)]):
        c = plano['cenas'][livres[(2 * k + 1) * len(livres) // (2 * min(len(arqs), len(livres)))]]
        v = a.suffix.lower() in VIDEO
        if v:
            cap = cv2.VideoCapture(str(a)); w, h = int(cap.get(3)), int(cap.get(4)); cap.release()
        else: h, w = cv2.imread(str(a)).shape[:2]
        c.update(tipo='midia', midia=dict(arquivo=a.name, video=v, w=w, h=h)); c.pop('cameras', None)


def _simples(c):
    """Troca uma cena com defeito por outra que sempre cabe na tela."""
    if c['tipo'] == 'midia': return  # nunca descarta o material do dono
    c['tipo'] = 'impacto' if c['tipo'] != 'impacto' else 'citacao'
    c['texto'] = ' '.join(c['texto'].split()[:4]) or ' '.join(c['fala'].split()[:4]).strip('.,;:'); c['forte'] = cerebro._forte(c['texto'].split())
    c.pop('cameras', None)


def produz(pasta):
    pasta = Path(pasta); ped = le(pasta / 'pedido.json'); mem = Memoria(); t0 = time.time(); etapas = {}; hist = []
    def etapa(nome, pct):
        etapas[nome] = round(time.time() - t0, 1); estado(pasta, situacao='fazendo', etapa=nome, progresso=pct); print(f'[{time.time() - t0:6.1f}s] {nome}', flush=True)
    escala = float(ped.get('escala', 1))
    ref = mem.estilo(ped['referencia']) if ped.get('referencia') else None
    if ped.get('referencia') and not ref: raise ValueError(f"referência {ped['referencia']} não encontrada")
    if (pasta / 'plano.json').exists():
        plano = le(pasta / 'plano.json')
        if ped.get('correcao'):
            etapa('Entendendo a correção', 5)
            aj = mem.corrige(ped.get('de', pasta.name), ped['correcao'])
            for c in plano['cenas']:
                fora = set(aj.get('menos', []))
                if c.get('transicao') in fora: c.pop('transicao')
                if fora & set(c.get('cameras', [])): c.pop('cameras')
                if c['tipo'] in fora: _simples(c)
            mud = [] if aj else cerebro.revisa(plano, ped['correcao'])
            hist.append(f"Correção: {('ajustei ' + ', '.join(aj)) if aj else ('reescrevi as cenas ' + ', '.join(str(k + 1) for k in mud)) if mud else 'não soube transformar esse pedido em mudança'}")
    else:
        etapa('Escrevendo o roteiro' if not ped.get('roteiro') else 'Dirigindo o seu roteiro', 5)
        plano = cerebro.planeja(ped, mem)
        if ped.get('estilo'): plano['estilo'] = ped['estilo']
        if ped.get('voz'): plano['voz'] = ped['voz']
    cerebro.solta()
    poe_midia(plano, pasta); midia = pasta / 'midia' if any(c['tipo'] == 'midia' for c in plano['cenas']) else None

    def dirige_e_monta():
        direcao.dirige(plano, mem, ref, ped.get('semente', 0)); l = direcao.monta(plano, pasta, plano['idioma'])
        grava(pasta / 'linha.json', l); grava(pasta / 'plano.json', plano); return l
    etapa('Gravando a voz e montando a linha do tempo', 25)
    linha = dirige_e_monta()
    for volta in range(3):
        etapa('Conferindo os quadros', 38)
        qs = [supervisor.quadro_de_prova(c) for c in linha['cenas']]
        shutil.rmtree(pasta / 'prova', ignore_errors=True); _motor(pasta / 'linha.json', pasta / 'prova', .5, midia, qs)
        prob = supervisor.quadros(linha, {q: pasta / 'prova' / f'{q:05d}.png' for q in qs})
        ruins = sorted({p['cena'] for p in prob if p['grave']})
        if not ruins or volta == 2: break
        for p in prob:
            if p['tipo'] == 'contraste': plano['cenas'][p['cena']]['par'] += 1
            elif p['grave']: _simples(plano['cenas'][p['cena']])
        hist += [p['texto'] + ' → refiz a cena' for p in prob]; linha = dirige_e_monta()
    pend = [p['texto'] for p in prob]
    for volta in range(2):
        etapa('Renderizando', 45)
        if volta == 0 or refaz_imagem:
            _motor(pasta / 'linha.json', pasta / 'mudo.mp4', escala, midia, avisa=lambda p: estado(pasta, progresso=45 + p * .4))
        etapa('Assistindo ao resultado', 90)
        _finaliza(pasta / 'mudo.mp4', pasta / 'mix.wav', pasta / 'video.mp4', linha['estilo']['grao'])
        prob, med = supervisor.video(pasta / 'video.mp4', linha, plano)
        graves = [p for p in prob if p['grave']]
        if not graves or volta: break
        refaz_imagem = any(p['tipo'] != 'voz' for p in graves)
        if any(p['tipo'] == 'voz' for p in graves): plano['musica']['ganho'] = plano['musica'].get('ganho', 0) - 5; plano['vel_voz'] = .94; refaz_imagem = True
        for i in {p['cena'] for p in graves if p['tipo'] == 'parada'}: _simples(plano['cenas'][i])
        hist += [p['texto'] + ' → corrigi e refiz' for p in graves]; linha = dirige_e_monta()
    pend += [p['texto'] for p in prob]
    (pasta / 'legendas.srt').write_text(direcao.srt(linha), 'utf8')
    capa = next((c for c in linha['cenas'] if c['tipo'] in ('impacto', 'comparacao')), linha['cenas'][0])
    roda('ffmpeg', '-y', '-v', 'error', '-ss', f"{supervisor.quadro_de_prova(capa) / FPS:.3f}", '-i', pasta / 'video.mp4', '-frames:v', 1, '-q:v', 2, pasta / 'capa.jpg')
    rel = dict(medidas=med, corrigido=list(dict.fromkeys(hist)), pendente=list(dict.fromkeys(pend)), tempo_total=round(time.time() - t0), etapas=etapas,
               fontes=plano.get('fontes', []), aviso=plano.get('aviso', ''), sem_base=[f for f in plano.get('sem_base', []) if any(c['fala'] == f for c in plano['cenas'])],
               conferir=[c['fala'] for c in plano['cenas'] if any(ch.isdigit() for ch in c['fala'])] if not ped.get('roteiro') else [])
    grava(pasta / 'relatorio.json', rel); mem.guarda_video(pasta.name, plano, rel)
    for x in ('mudo.mp4', 'mix.wav'): (pasta / x).unlink(missing_ok=True)
    shutil.rmtree(pasta / 'prova', ignore_errors=True)
    estado(pasta, situacao='pronto', etapa='Pronto', progresso=100, titulo=plano['titulo'])
    return rel


if __name__ == '__main__':
    p = Path(sys.argv[1])
    try: print(json.dumps(produz(p), ensure_ascii=False, indent=1))
    except Exception as e:
        traceback.print_exc(); estado(p, situacao='erro', erro=str(e)[:600]); sys.exit(1)
