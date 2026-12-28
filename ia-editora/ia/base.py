"""Caminhos, vocabulário de técnicas e utilidades comuns."""
import json, os, re, subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MOTOR = RAIZ / 'motor'
MODELOS = Path(os.environ.get('IA_MODELOS', RAIZ / 'modelos'))
DADOS = Path(os.environ.get('IA_DADOS', RAIZ / 'dados'))
FPS = 30

TIPOS = {
    'impacto': 'two to five huge words slam on screen as they are spoken',
    'heroi': 'one 3D object rotating, with a short label',
    'contador': 'a big number rolling up or down to its final value (needs numero)',
    'comparacao': 'two things side by side (needs exactly 2 itens and 2 icones)',
    'lista': '3 to 4 cards the camera flies through (needs 3-4 itens and icones)',
    'grafico': '2 to 4 bars comparing real quantities (needs valores)',
    'fluxo': 'cause and effect chain, camera travels along a path (needs 2-4 itens and icones)',
    'enxame': 'one object, then the camera pulls back and reveals hundreds',
    'citacao': 'a short sentence written as it is spoken, key word highlighted',
}
CAMERAS = ['aproxima', 'afasta', 'lateral', 'orbita', 'mergulho', 'grua', 'mao']
TRANSICOES = ['corte', 'chicote', 'queda', 'atravessar', 'iris', 'persiana', 'varrer', 'glitch', 'clarao']

# Cada estilo tem 3 pares de cor; o fundo troca de cena para cena.
# par = [fundo, tinta, destaque]
ESTILOS = {
    'cartaz': dict(fonte='anton', grao=0.13, pares=[['#f2e8d5', '#1b1a17', '#e4401f'], ['#e4401f', '#fff4e0', '#1b1a17'], ['#1b1a17', '#f2e8d5', '#f5a81c']]),
    'cobalto': dict(fonte='archivo', grao=0.1, pares=[['#1f3fd6', '#fdf3df', '#ff6a3d'], ['#fdf3df', '#14205c', '#ff6a3d'], ['#14205c', '#fdf3df', '#ffc93c']]),
    'floresta': dict(fonte='anton', grao=0.14, pares=[['#12372a', '#f6f0dc', '#f2b134'], ['#f2b134', '#12372a', '#c8371b'], ['#f6f0dc', '#12372a', '#c8371b']]),
    'alerta': dict(fonte='archivo', grao=0.15, pares=[['#ffd21f', '#141414', '#d92316'], ['#141414', '#ffffff', '#ffd21f'], ['#d92316', '#fff3d1', '#141414']]),
    'noturno': dict(fonte='anton', grao=0.16, pares=[['#0d1b2a', '#f3efe4', '#ff8552'], ['#f3efe4', '#0d1b2a', '#d64527'], ['#28506b', '#f8f1de', '#ffc145']]),
}


def roda(*cmd, **k):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **k)
    if r.returncode:
        raise RuntimeError(f'{Path(str(cmd[0])).name} falhou:\n{(r.stderr or r.stdout)[-1500:]}')
    return r


def le(p): return json.loads(Path(p).read_text('utf8'))


def grava(p, d):
    Path(p).parent.mkdir(parents=True, exist_ok=True)
    Path(p).write_text(json.dumps(d, ensure_ascii=False, indent=1), 'utf8')


def rgb(h): return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def lumin(h):
    c = [x / 255 for x in rgb(h)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def contraste(a, b):
    a, b = sorted((lumin(a), lumin(b)), reverse=True)
    return (a + .05) / (b + .05)


def sobre(h): return max(('#141414', '#ffffff'), key=lambda c: contraste(c, h))


def limpa(p):
    return re.sub(r"[^\w']", '', str(p).lower().replace('’', "'")).strip("'")
