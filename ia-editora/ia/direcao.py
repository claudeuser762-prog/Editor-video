"""Direção: transforma o plano do cérebro em linha do tempo com câmera, cor, corte e som."""
import json, math, random, re
from pathlib import Path
from .base import CAMERAS, ESTILOS, FPS, MOTOR, TIPOS, TRANSICOES, limpa, sobre
from . import som

_icones = None
COMBINA = {  # que câmeras valorizam cada cena
    'impacto': ['aproxima', 'mergulho', 'mao', 'grua'], 'heroi': ['orbita', 'aproxima', 'grua', 'lateral'], 'contador': ['aproxima', 'grua', 'mao'],
    'comparacao': ['mao', 'aproxima'], 'lista': ['mao', 'orbita', 'lateral'], 'grafico': ['orbita', 'lateral', 'aproxima', 'grua'],
    'fluxo': ['mao', 'afasta', 'orbita'], 'enxame': ['mao', 'afasta'], 'citacao': ['lateral', 'aproxima', 'grua', 'mergulho'], 'midia': ['mao', 'aproxima'],
}
SONS = {'chicote': 'sopro', 'queda': 'sopro', 'varrer': 'sopro', 'persiana': 'sopro', 'atravessar': 'sopro', 'iris': 'estalo', 'glitch': 'falha', 'clarao': 'impacto'}
DUR_TR = {'corte': 0, 'clarao': 0, 'chicote': 5, 'queda': 5, 'glitch': 4, 'atravessar': 7, 'iris': 8, 'persiana': 8, 'varrer': 9}
NUMS = set('zero one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion trillion half double um uma dois duas tres três quatro cinco seis sete oito nove dez vinte trinta quarenta cinquenta cem mil milhao milhão milhoes milhões bilhoes bilhões'.split())


SINONIMOS = {'people': 'users', 'person': 'user', 'human': 'user', 'man': 'user', 'woman': 'user', 'body': 'person', 'beetle': 'bug', 'insect': 'bug', 'coral': 'shell', 'crab': 'shell', 'ocean': 'waves-horizontal', 'sea': 'waves-horizontal',
             'tide': 'waves-horizontal', 'wave': 'waves-horizontal', 'money': 'banknote', 'dollar': 'dollar-sign', 'death': 'skull', 'time': 'clock', 'star': 'star', 'earth': 'globe', 'planet': 'globe', 'world': 'globe', 'night': 'moon', 'dark': 'moon', 'fire': 'flame', 'sleep': 'bed',
             'pessoa': 'users', 'gente': 'users', 'dinheiro': 'banknote', 'tempo': 'clock', 'mar': 'waves-horizontal', 'lua': 'moon', 'sol': 'sun', 'terra': 'globe', 'morte': 'skull', 'fogo': 'flame'}


def acha_icone(palavra):
    """Procura no acervo Lucide pelo nome e depois pelas etiquetas."""
    global _icones
    if _icones is None:
        d = MOTOR / 'node_modules' / 'lucide-static'
        _icones = json.loads((d / 'icon-nodes.json').read_text()), json.loads((d / 'tags.json').read_text())
    nos, tags = _icones
    p = re.sub(r'[^a-z0-9]+', '-', str(palavra).lower()).strip('-')
    if p in nos: return p
    partes = [x for x in p.split('-') if len(x) > 1]
    partes += [x[:-1] for x in partes if x.endswith('s')]
    for x in reversed(partes):
        if SINONIMOS.get(x) in nos: return SINONIMOS[x]
        if x in nos: return x
    melhor, nota = None, 0
    for nome in nos:
        ns, tg = nome.split('-'), tags.get(nome, [])
        n = sum(3 / len(ns) + 1 for x in partes if x in ns) + sum(1.3 for x in partes if x in tg)
        if any(k in ns for k in ('off', 'x', 'plus', 'minus', 'check', 'play', 'pause')): n -= .8
        if n: n -= .1 * len(ns)
        if n > nota: melhor, nota = nome, n
    return melhor


def _exato(palavra):
    p = re.sub(r'[^a-z0-9]+', '-', str(palavra).lower()).strip('-').split('-')
    acha_icone('moon'); nos = _icones[0]
    return '-'.join(p) in nos or any(x in nos or SINONIMOS.get(x) in nos for y in p for x in (y, y.rstrip('s')))


def nos_icone(palavra, rotulo=''):
    # Se o nome que o modelo deu não existe no acervo, o rótulo da tela costuma acertar.
    if rotulo and not _exato(palavra) and _exato(rotulo): palavra = rotulo
    nome = acha_icone(palavra) or 'sparkles'
    return _icones[0][nome]


def escolhe(rng, nomes, mem, extra=None, evita=()):
    p = [mem.peso(n) * (extra or {}).get(n, 1) * (.12 if n in evita else 1) for n in nomes]
    return rng.choices(nomes, p)[0]


def dirige(plano, mem, ref=None, semente=0):
    """Escolhas criativas que o cérebro não fixou: cor, câmera e transição de cada cena."""
    rng = random.Random(f"{plano['titulo']}{semente}")
    aj = mem.ajustes()
    est = plano.get('estilo')
    if ref and ref.get('pares'): plano['cores'] = dict(fonte=plano.get('fonte') or rng.choice(['anton', 'archivo']), grao=.08 + min(.12, ref['grao'] / 40), pares=ref['pares'])
    elif not plano.get('cores'): plano['cores'] = ESTILOS[est if est in ESTILOS else rng.choice(list(ESTILOS))]
    tr_ref = {**{k: .15 for k in TRANSICOES}, **{k: .3 + 4 * v for k, v in ref['transicoes'].items()}} if ref and ref['transicoes'] else {'corte': 1.1}
    cam_ref = {**{k: .4 for k in CAMERAS}, **{k: .4 + 3 * v for k, v in ref['cameras'].items()}} if ref else {}
    ut, uc = [], []
    np_ = len(plano['cores']['pares'])
    for i, c in enumerate(plano['cenas']):
        c.setdefault('lado', rng.choice([-1, 1]))
        c.setdefault('semente', (rng.randrange(4) + i) if i == 0 else plano['cenas'][i - 1]['semente'] + rng.choice([1, 2, 3]))
        c.setdefault('par', 0 if i == 0 else (plano['cenas'][i - 1]['par'] + rng.choice(range(1, np_) if np_ > 1 else [0])) % np_)
        if c.get('transicao') not in TRANSICOES:
            c['transicao'] = 'corte' if i == 0 else 'clarao' if c.get('virada') else escolhe(rng, TRANSICOES, mem, tr_ref, ut[-2:])
        ut.append(c['transicao'])
        if not c.get('cameras'):
            nomes = COMBINA[c['tipo']]; k1 = escolhe(rng, nomes, mem, cam_ref, uc[-1:])
            c['cameras'] = [k1, escolhe(rng, nomes, mem, cam_ref, [k1]), escolhe(rng, nomes, mem, cam_ref, [k1])]
        uc.append(c['cameras'][0])
    m = plano.setdefault('musica', {})
    if ref and ref.get('som', {}).get('bpm'): m['bpm'] = ref['som']['bpm']
    m.setdefault('bpm', rng.choice([96, 100, 104, 108, 112]))
    m.setdefault('clima', 'curioso')
    lim_plano = ref['ritmo']['media'] if ref else (2.7 if plano['formato'] == 'vertical' else 4.8)
    plano['plano_max'] = round(max(.9, min(6, lim_plano * aj['ritmo'])), 2)
    plano['ajustes'] = aj
    return plano


def _marcas(c, falas):
    """Quadro em que cada elemento da cena deve aparecer, seguindo a voz."""
    ditas = [limpa(p) for p, *_ in falas]
    q = lambda i: round(falas[i][1] * FPS)
    if c['tipo'] in ('impacto', 'citacao'):
        alvos = [[limpa(x)] for x in c['texto'].split()]
    elif c['tipo'] in ('lista', 'fluxo', 'comparacao'):
        alvos = [[limpa(x) for x in it.split() if len(x) > 2] or [limpa(it)] for it in c['itens']]
    elif c['tipo'] == 'grafico':
        alvos = [[limpa(x) for x in v['r'].split()] for v in c['valores']]
    elif c['tipo'] == 'contador':
        ach = [i for i, p in enumerate(ditas) if any(ch.isdigit() for ch in p) or any(x in NUMS for x in re.split(r'[-\s]', falas[i][0].lower().strip('.,!?')))]
        return [round(falas[ach[-1]][2] * FPS)] if ach else []
    else:
        alvos = [[limpa(x) for x in c['texto'].split() if len(x) > 2]]
    igual = lambda a, b: a == b or (min(len(a), len(b)) > 3 and (a.startswith(b[:max(4, len(b) - 2)]) or b.startswith(a[:max(4, len(a) - 2)])))
    out, j = [], 0
    for al in alvos:
        i = next((k for k in range(j, len(ditas)) if any(igual(ditas[k], a) for a in al)), None)
        out.append(None if i is None else q(i)); j = j if i is None else i + 1
    if c['tipo'] in ('heroi', 'enxame', 'midia'): return [x for x in out if x is not None]
    if all(x is None for x in out): return []
    # Lacunas: distribui entre os vizinhos conhecidos.
    fim = round(falas[-1][1] * FPS); pts = [(-1, 0)] + [(i, x) for i, x in enumerate(out) if x is not None] + [(len(out), fim + 6)]
    for (a, x), (b, y) in zip(pts, pts[1:]):
        for i in range(a + 1, b): out[i] = round(x + (max(x, y) - x) * (i - a) / (b - a))
    return out


def monta(plano, pasta, idioma='en'):
    """Gera voz, tempos, cortes e som. Devolve a linha do tempo para o motor."""
    pasta = Path(pasta); aj = plano['ajustes']; cores = plano['cores']; vert = plano['formato'] == 'vertical'
    meio = 60 / plano['musica']['bpm'] / 2
    t, cenas, falas, fx, grupos, trechos = 0., [], [], [], [], []
    rng = random.Random(plano['titulo'])
    for i, c in enumerate(plano['cenas']):
        arq = som.voz(c['fala'], idioma, plano.get('vel_voz', 1.04 if vert else .96) * aj['voz'], plano.get('voz'), pasta / 'voz')
        dv = som.sf.info(arq).duration
        cch = arq.with_suffix('.json')
        if cch.exists(): ouv = json.loads(cch.read_text())
        else: ouv = som.ouve(arq, idioma); cch.write_text(json.dumps(ouv))
        antes = .06 if i == 0 else .42 if c.get('virada') else .1
        ps = [(p, s + antes, e + antes) for p, s, e in som.alinha(c['fala'], ouv, dv, idioma)]
        pausa = float(c.get('pausa', .12 if vert else .35)) * aj['ritmo'] + max(0, aj['ritmo'] - 1) * 1.8  # respiro que se percebe
        fim = math.ceil((t + max(1., antes + dv + pausa)) / meio) * meio  # o corte cai na batida
        if i == len(plano['cenas']) - 1: fim += .5
        ini_q, fim_q = round(t * FPS), round(fim * FPS); dur = fim_q - ini_q
        bg, fg, ac = cores['pares'][c['par'] % len(cores['pares'])]
        n = max(1, min(4, round(dur / FPS / plano['plano_max'])))
        planos = [dict(ini=0, camera=c['cameras'][0], lado=c['lado'], zoom=1)]
        for k in range(1, n):
            alvo = dur * k / n; q = min((round(s * FPS) for _, s, _ in ps), key=lambda x: abs(x - alvo))
            if q - planos[-1]['ini'] > FPS * .6 and dur - q > FPS * .6:
                planos.append(dict(ini=q, camera=c['cameras'][k % len(c['cameras'])], lado=-planos[-1]['lado'], zoom=[1, .87, .97, .84][k % 4]))
        marcas = _marcas(c, ps)
        # Tela nunca abre vazia: as primeiras palavras entram junto com a cena.
        if marcas and c['tipo'] in ('impacto', 'citacao', 'fluxo', 'lista', 'comparacao'):
            marcas[0] = 0 if i == 0 else min(marcas[0], 7)
            if i == 0 and c['tipo'] == 'impacto': marcas = [min(m, 2 * k) if k < 3 else m for k, m in enumerate(marcas)]
        palavras_t = c['texto'].split()
        forte = next((k for k, p in enumerate(palavras_t) if limpa(p) == limpa(c.get('forte', ''))), len(palavras_t) - 1)
        if c['tipo'] == 'grafico': forte = max(range(len(c['valores'])), key=lambda k: c['valores'][k]['v'])
        golpes = []
        if c['tipo'] == 'impacto': golpes = [marcas[forte] if len(marcas) > forte else forte * 3]
        if c['tipo'] == 'contador' and marcas: golpes = [marcas[-1]]
        if c['tipo'] == 'enxame': golpes = [min(marcas[0] if marcas else round(FPS * .8), dur // 2) + round(FPS * .7)]
        nome_tr = 'corte' if i == 0 else c['transicao']; meia = DUR_TR[nome_tr]
        if cenas: cenas[-1]['depois'] = meia
        cena = dict(ini=ini_q, dur=dur, antes=meia, depois=0, tipo=c['tipo'], texto=c['texto'], itens=c.get('itens', []), valores=c.get('valores', []),
                    numero=c.get('numero', 0), de=c.get('de', 0), prefixo=c.get('prefixo', ''), unidade=c.get('unidade', ''), icones=[nos_icone(x, (c.get('itens', []) + [''] * 9)[k] if c['tipo'] in ('lista', 'fluxo', 'comparacao') else '') for k, x in enumerate(c.get('icones', []))],
                    forte=forte, marcas=marcas, golpes=golpes if aj['energia'] > .75 else [], planos=planos, transicao=nome_tr, lado=c['lado'], semente=c['semente'], fonte=cores['fonte'], midia=c.get('midia'),
                    cores=dict(bg=bg, fg=fg, ac=ac, sobreAc=sobre(ac), clara='#fffaf0'))
        cenas.append(cena)
        falas.append((arq, t + antes))
        # legenda: até 3 palavras por vez, sem atravessar pontuação
        g = []
        for k, (p, s, e) in enumerate(ps):
            g.append(dict(t=p.strip('"“”'), ini=round((t + s) * FPS)))
            if len(g) == (3 if vert else 6) or p[-1] in '.,!?;:' or k == len(ps) - 1 or sum(len(x['t']) for x in g) > (15 if vert else 34):
                prox = ps[k + 1][1] if k + 1 < len(ps) else min(e + .35, fim - t)
                grupos.append(dict(oculta=c['tipo'] in ('impacto', 'citacao'), ini=g[0]['ini'], fim=round((t + max(prox, e)) * FPS), p=g)); g = []
        # som
        lado = -.6 * c['lado']
        if nome_tr in SONS: fx.append((SONS[nome_tr], t - (.22 if SONS[nome_tr] == 'sopro' else 0), .85, lado))
        for q in golpes: fx.append(('impacto', t + q / FPS, .8 * min(1, aj['energia']), 0))
        if c['tipo'] in ('lista', 'fluxo', 'comparacao', 'grafico'): fx += [('estalo', t + q / FPS, .8, 0) for q in marcas]
        if c['tipo'] == 'contador' and marcas:
            q1 = marcas[-1] / FPS; fx += [('clique', t + max(0, q1 - 1.2) + 1.2 * (1 - (1 - x / 14) ** .6), .7, 0) for x in range(14)]
        if c['tipo'] in ('heroi', 'enxame'): fx.append(('brilho', t + (marcas[0] / FPS if marcas else .3), .7, lado))
        for pl in planos[1:]: fx.append(('clique', t + pl['ini'] / FPS, .5, 0))
        # A música cresce até a virada, some nela e volta maior.
        prog = i / max(1, len(plano['cenas']) - 1)
        if c.get('virada'): trechos += [(max(0, t - meio), 0), (t + antes + dv * .6, .45)]
        else: trechos.append((t, round(min(1, .42 + .6 * prog), 2)))
        t = fim
    total = round(t * FPS)
    if trechos[0][0] > 0: trechos.insert(0, (0, .4))
    dest = cores['pares'][0][2]
    linha = dict(largura=1080 if vert else 1920, altura=1920 if vert else 1080, fps=FPS, total=total, cenas=cenas, legendas=grupos,
                 estilo=dict(fonte=cores['fonte'], grao=cores['grao'], destaque=dest, sobreDestaque=sobre(dest), legendas=aj['legendas'] and plano.get('legendas', True)))
    som.mistura(falas, sorted(fx, key=lambda x: x[1]), total / FPS, plano['musica']['bpm'], plano['musica']['clima'], trechos, pasta / 'mix.wav',
                aj['musica'] + plano['musica'].get('ganho', 0), rng.randrange(1 << 20), plano['musica'].get('arquivo'))
    return linha


def srt(linha):
    f = lambda q: '%02d:%02d:%02d,%03d' % (q // FPS // 3600, q // FPS // 60 % 60, q // FPS % 60, q % FPS * 1000 // FPS)
    return '\n'.join(f"{i}\n{f(g['ini'])} --> {f(g['fim'])}\n{' '.join(p['t'] for p in g['p'])}\n" for i, g in enumerate(linha['legendas'], 1))
