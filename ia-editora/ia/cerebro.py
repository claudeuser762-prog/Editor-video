"""Cérebro criativo: escreve o roteiro e decide como cada cena é mostrada.

Por padrão usa um modelo aberto que roda no próprio servidor. Para trocar de modelo,
aponte LLM_BASE_URL e LLM_MODEL para qualquer servidor no formato OpenAI (Ollama, vLLM...).
"""
import json, os, re
from .base import MODELOS, TIPOS, limpa

REPO, ARQ = os.environ.get('IA_MODELO', 'unsloth/Qwen3.5-9B-GGUF:Qwen3.5-9B-Q4_K_M.gguf').rsplit(':', 1)
CLIMAS = ['tensao', 'energia', 'curioso', 'emocao']
_m = {}


def solta():
    """Libera a memória do modelo antes do render."""
    _m.clear()


def pede(sistema, pedido, esquema=None, tokens=1500, calor=.7):
    """Modelo pequeno às vezes devolve JSON quebrado: tenta três vezes antes de desistir."""
    for k in range(3):
        try: return _pede(sistema, pedido, esquema, round(tokens * (1 + .5 * k)), calor)
        except json.JSONDecodeError as e: erro = e
    raise RuntimeError('o modelo devolveu uma resposta incompleta três vezes; tente de novo') from erro


def _pede(sistema, pedido, esquema, tokens, calor):
    """Com esquema devolve o objeto JSON; sem esquema, texto livre."""
    msgs = [dict(role='system', content=sistema), dict(role='user', content=pedido)]
    url = os.environ.get('LLM_BASE_URL', '').rstrip('/')
    if url:
        import httpx
        r = httpx.post(url + '/chat/completions', timeout=600, headers={'Authorization': f"Bearer {os.environ.get('LLM_API_KEY', '')}"},
                       json=dict(model=os.environ['LLM_MODEL'], messages=msgs, temperature=calor, max_tokens=tokens,
                                 **(dict(response_format=dict(type='json_schema', json_schema=dict(name='resposta', schema=esquema))) if esquema else {})))
        r.raise_for_status(); txt = r.json()['choices'][0]['message']['content']
    else:
        if 'llm' not in _m:
            from llama_cpp import Llama
            p = MODELOS / ARQ
            if not p.exists():
                from huggingface_hub import hf_hub_download
                hf_hub_download(REPO, ARQ, local_dir=MODELOS)
            _m['llm'] = Llama(str(p), n_ctx=8192, n_threads=os.cpu_count(), verbose=False)
        txt = _m['llm'].create_chat_completion(msgs, max_tokens=tokens, temperature=calor,
                                              response_format=dict(type='json_object', schema=esquema) if esquema else None)['choices'][0]['message']['content']
    txt = re.sub(r'<think>.*?</think>', '', txt, flags=re.S).strip()
    return json.loads(txt, strict=False) if esquema else txt


REGRAS = """You write narration for a science and curiosity channel. You are accurate, concrete and dry-witted. Write in {lingua}.
- One spoken sentence per line, 5 to 14 simple words. Output only the lines: no numbering, no titles, no stage directions.
- Line 1 is the question or the strongest image. No greeting, no intro.
- Every line follows from the previous one with "so" or "but". Each line raises the stakes and is more concrete.
- Near the middle, one line changes direction.
- The most surprising image comes near the end. The last line answers line 1. No summary, no goodbye, no "subscribe".
- State as fact only what is in FACTS. Copy numbers exactly. Do not add causes, numbers or events of your own.
- Never write: imagine, buckle up, dive in, in a world, stark reminder, silent grave, lonely.

Example of the voice, on another topic:
What happens if you stop sleeping tonight?
Day one, you feel fine. Almost clever.
But your brain is already skipping frames.
So by day three, you see things in the corner of the room.
The strange part? You would swear you are awake."""

S = dict(type='string')
P = dict(type='string', maxLength=48)  # texto curto de tela


def _obj(**k): return dict(type='object', properties=k, required=list(k), additionalProperties=False)


def _lista(x, a, b): return dict(type='array', items=x, minItems=a, maxItems=b)


def _frases(t):
    """Divide um roteiro pronto em falas de até ~16 palavras, sem mudar o texto."""
    out = []
    for f in re.split(r'(?<=[.!?…])\s+|\n+', t.strip()):
        f = f.strip()
        if not f: continue
        ps = f.split()
        while len(ps) > 18:
            c = next((i + 1 for i in range(min(15, len(ps) - 4), 5, -1) if ps[i][-1] in ',;:'), 13)
            out.append(' '.join(ps[:c])); ps = ps[c:]
        f = ' '.join(ps)
        if out and len(ps) < 3 and len(out[-1].split()) < 10: out[-1] += ' ' + f
        else: out.append(f)
    return out


def _linhas(t):
    out = []
    for l in t.split('\n'):
        l = re.sub(r'^\s*(\d+[.)]|[-*•])\s*', '', l); l = re.sub(r'[*_#\[\]"“”]', '', l).replace('—', ', ').replace(' ,', ',').strip()
        if len(l.split()) >= 2 and not l.endswith(':'): out.append(l)
    return out


def fatos(ideia, idioma, dadas=''):
    """Pesquisa e separa os fatos utilizáveis. Devolve (fatos, fontes, aviso)."""
    from . import fontes
    if dadas.strip(): fs, aviso = [('Texto enviado por você', '', dadas[:9000])], ''
    else:
        r = pede('You find encyclopedia articles.', f'Video idea: {ideia}\nGive 4 encyclopedia article titles. The first is the main subject itself, one or two words. The other three are specific articles about that subject and its effects, always with the name of the subject in the title.' + (' In Portuguese.' if idioma == 'pt' else ''),
                 _obj(buscas=_lista(S, 4, 4)), 120, .3)
        try: fs, aviso = fontes.pesquisa(r['buscas'], idioma, [ideia]), ''
        except Exception as e: fs, aviso = [], str(e)[:160]
    texto = '\n\n'.join(f'[{t}]\n{x}' for t, _, x in fs)[:9000]
    if not texto: return [], [], aviso or 'não achei artigos sobre o tema'
    r = pede('You extract facts exactly as written.', f'SOURCE:\n{texto}\n\nVideo idea: {ideia}\nList up to 10 facts found in SOURCE that directly help answer the video idea, preferring concrete effects on people, animals and places over definitions and formulas, one short sentence each, from mild to extreme. Copy numbers exactly. Use nothing from outside SOURCE.',
             _obj(fatos=_lista(S, 3, 10)), 700, .2)
    return [f for f in r['fatos'] if fontes.fiel(f, texto)], [dict(titulo=t, link=u) for t, u, _ in fs], ''


def confere_fatos(falas, fs):
    """Marca as falas que afirmam algo que os fatos não sustentam."""
    if not fs: return []
    from .fontes import fiel
    r = pede('You are a strict fact checker.', 'FACTS:\n' + '\n'.join(f'{i}. {f}' for i, f in enumerate(fs)) + '\n\nLINES:\n' + '\n'.join(f'{i}. {f}' for i, f in enumerate(falas))
             + '\n\nList the numbers of the lines that claim a factual thing NOT supported by FACTS. Questions, jokes and transitions are fine.', _obj(erradas=_lista(dict(type='integer'), 0, len(falas))), 160, .1)
    t = ' '.join(fs)
    return sorted({i for i in r['erradas'] if 0 <= i < len(falas)} | {i for i, f in enumerate(falas) if not fiel(f, t)})


def roteiro(ideia, segundos, idioma, licoes=(), titulos=(), dadas=''):
    sis = REGRAS.format(lingua='American English' if idioma == 'en' else 'Brazilian Portuguese')
    if licoes: sis += '\nThe owner gave these corrections before. Respect them:\n' + '\n'.join(f'- {x}' for x in licoes)
    if titulos: sis += '\nAlready made, do not repeat the angle: ' + '; '.join(t for t in titulos if t)
    fs, fontes_, aviso = fatos(ideia, idioma, dadas)
    # Sem fonte o modelo inventa fatos com segurança: é melhor parar do que entregar mentira.
    if not fs: raise RuntimeError(f'Não consegui pesquisar o tema ({aviso or "nenhum fato aproveitável"}). Tente de novo mais tarde ou cole os fatos no campo "Texto com os fatos".')
    base = f'Idea: {ideia}\nFACTS:\n' + '\n'.join(f'- {f}' for f in fs) + '\n\n'
    if segundos <= 100:
        n = max(5, round(segundos / 3.7))
        falas = _linhas(pede(sis, base + f'Write the narration for a {segundos} second video: {n} lines, about {round(segundos * 2.35)} words.', None, 120 + n * 28))[:n + 3]
    else:
        # Vídeo longo: primeiro a espinha, depois um bloco por minuto.
        k = max(2, round(segundos / 60)); por = max(8, round(segundos / k / 4.6))
        r = pede(sis, base + f'Outline a {round(segundos / 60)} minute video in {k} parts. Each part has one goal, one new problem caused by the previous part, and an open question that pulls into the next. The last part answers the question opened in the first.',
                 _obj(partes=_lista(_obj(objetivo=S, problema=S, pergunta=S), k, k)), 300 + k * 130)
        falas = []
        for i, p in enumerate(r['partes']):
            falas += _linhas(pede(sis, base + f"Outline: {json.dumps(r['partes'], ensure_ascii=False)}\nLast lines so far: {' / '.join(falas[-4:]) or '(this is the opening)'}\n"
                                  f'Write only part {i + 1} of {k}: {p["objetivo"]} {por} lines, about {por * 11} words. Do not repeat earlier lines.' + (' End the whole video here.' if i == k - 1 else ' Do not end the video.'), None, 120 + por * 28))[:por + 2]
    vistas, limpas = set(), []
    for f in falas:
        ch = limpa(f.replace(' ', ''))
        if ch not in vistas: vistas.add(ch); limpas.append(f)
    if len(limpas) < 3: raise RuntimeError('o modelo não escreveu um roteiro aproveitável; tente de novo')
    # Uma segunda leitura: troca o que os fatos não sustentam.
    ruins = confere_fatos(limpas, fs)
    if ruins:
        r = pede(sis, base + 'Lines:\n' + '\n'.join(f'{i}. {f}' for i, f in enumerate(limpas)) + f'\n\nLines {ruins} claim things FACTS does not support. Rewrite only those so the story still flows and is true.',
                 _obj(mudancas=_lista(_obj(linha=dict(type='integer'), fala=S), 1, len(ruins))), 60 * len(ruins) + 80, .4)
        for m in r['mudancas']:
            if m['linha'] in ruins and len(m['fala'].split()) > 1: limpas[m['linha']] = _linhas(m['fala'])[0] if _linhas(m['fala']) else limpas[m['linha']]
        ruins = [i for i in confere_fatos(limpas, fs) if i]
        # O que continua sem apoio sai do vídeo, desde que ainda sobre história.
        if len(limpas) - len(ruins) >= max(5, len(limpas) * .5): limpas, ruins = [f for i, f in enumerate(limpas) if i not in ruins], []
    f = pede('You title videos and direct music.', 'Lines:\n' + '\n'.join(f'{i}. {x}' for i, x in enumerate(limpas)) + f'\n\nGive a title (max 9 words, same language as the lines, honest), the mood, and the number of the line where the story turns.',
             _obj(titulo=S, clima=dict(enum=CLIMAS), virada=dict(type='integer')), 90, .5)
    return dict(titulo=f['titulo'].strip().strip('"')[:90], clima=f['clima'], falas=limpas, virada=min(max(2, f['virada']), max(1, len(limpas) - 2)), fontes=fontes_, aviso=aviso, sem_base=[limpas[i] for i in ruins])


def visual(falas, titulo):
    """Escolhe o tipo de cena, as palavras na tela, itens e ícones de cada fala."""
    item = _obj(tipo=dict(enum=list(TIPOS)), texto=P, forte=P, itens=_lista(P, 0, 4), icones=_lista(P, 0, 4), numero=dict(type='number'), unidade=P,
                valores=_lista(_obj(r=P, v=dict(type='number'), t=P), 0, 4))
    sis = ('You are a motion graphics director. For each spoken line pick the scene type that shows its meaning best.\nScene types:\n'
           + '\n'.join(f'- {k}: {v}' for k, v in TIPOS.items())
           + '\nRules: use at least 5 different types across the video, never the same type twice in a row. "texto" is 1 to 6 words copied from the line; "forte" is its key word. '
           '"itens" are 1 to 3 words each, copied from the line. "icones" are concrete English nouns that exist in an icon set (moon, skull, clock, brain, dollar-sign, flame, ship); give one per item, or one for heroi, contador and enxame. '
           'Use contador and grafico only when the line itself says the numbers. Leave unused fields empty or 0.\n'
           'Examples:\n"Crabs, turtles and owls lose their clock." -> lista, itens [Crabs, Turtles, Owls], icones [shell, turtle, bird]\n'
           '"Tides shrink from big waves to small ones." -> comparacao, itens [Big waves, Small ones], icones [waves, droplet]\n'
           '"It sits 384,400 kilometers away." -> contador, numero 384400, unidade kilometers, icones [ruler]\n'
           '"No Moon, then a wobble, then wild seasons." -> fluxo, itens [No Moon, wobble, wild seasons], icones [moon, globe, thermometer]\n'
           '"And the sky fills with stars." -> enxame, texto stars, icones [star]')
    out = []
    for i in range(0, len(falas), 8):
        b = falas[i:i + 8]
        r = pede(sis, f'Video: {titulo}\nPrevious scene type: {out[-1]["tipo"] if out else "none"}\nLines:\n' + '\n'.join(f'{k + 1}. {f}' for k, f in enumerate(b)),
                 _obj(cenas=_lista(item, len(b), len(b))), 130 * len(b) + 200, .5)
        out += r['cenas']
    return out


COMUNS = set('the a an of to in on at is are was were be and or but so it its this that with for from as by you your we our they their there would will can could if what how then than not no have has had do does did just into '
             'o os as um uma de do da dos das em no na e ou mas que se é são por para com seu sua como mais'.split())


def _forte(ps): return max(ps, key=lambda p: (limpa(p) not in COMUNS, len(limpa(p))), default='')


def _numeros(fala):
    from .som import _normal
    from num2words import num2words  # noqa: F401 (falha cedo se faltar)
    return ' '.join(x for p in fala.split() for x in _normal(p, 'en'))


def normaliza(v, fala, anterior=None, usados=()):
    """Não confia no modelo: o que aparece na tela tem de estar na fala."""
    c = dict(fala=fala, tipo=v.get('tipo', 'impacto'), texto=str(v.get('texto', '')).strip(), itens=[str(x).strip() for x in v.get('itens', []) if str(x).strip()],
             icones=[x for x in v.get('icones', []) if str(x).strip()], numero=v.get('numero') or 0, unidade=str(v.get('unidade') or '').strip()[:14], valores=v.get('valores', []))
    ps = fala.split(); ditas = {limpa(p) for p in ps}
    dito = lambda t: (lambda w: bool(w) and sum(limpa(x) in ditas for x in w) >= len(w) * .6)([x for x in t.split() if limpa(x)])
    if len(ps) <= 7 and c['tipo'] in ('impacto', 'citacao'): c['texto'] = fala
    elif not dito(c['texto']) or len(c['texto'].split()) > 8 or (c['tipo'] in ('impacto', 'citacao') and len(c['texto'].split()) < 3):
        # Trecho de até 5 palavras em volta da palavra mais forte da fala.
        k = ps.index(_forte(ps)); a = max(0, k - 3); tr = ps[a:max(k + 2, a + 5)]
        while len(tr) > 1 and limpa(tr[0]) in COMUNS: tr = tr[1:]
        c['texto'] = ' '.join(tr).strip('.,;:')
    c['forte'] = v.get('forte') if limpa(v.get('forte', '')) in {limpa(x) for x in c['texto'].split()} else _forte(c['texto'].split())
    c['itens'] = list(dict.fromkeys(x for x in c['itens'] if dito(x) and len(x.split()) <= 4))
    if c['tipo'] == 'lista' and len(c['itens']) == 2: c['tipo'] = 'fluxo'
    t, nums = c['tipo'], _numeros(fala)
    diz = lambda n: _numeros(f'{n:g}' if abs(n) < 1e6 else str(int(n))) in nums and n != 0
    ok = {'contador': diz(c['numero']) and bool(c['icones']), 'comparacao': len(c['itens']) == 2 and bool(ditas & set('than from to versus vs or while but instead do para ou enquanto mas'.split())) and all(limpa(x) not in ('before', 'after', 'now', 'then', 'antes', 'depois') for x in c['itens']) and all(map(dito, c['itens'])),
          'lista': 3 <= len(c['itens']) <= 4 and all(map(dito, c['itens'])), 'fluxo': 2 <= len(c['itens']) <= 4 and all(map(dito, c['itens'])),
          'grafico': 2 <= len(c['valores']) <= 4 and all(diz(x['v']) for x in c['valores']) and len({x['v'] for x in c['valores']}) > 1,
          'heroi': bool(c['icones']), 'enxame': bool(c['icones'])}.get(t, True)
    if ok and t in ('comparacao', 'lista', 'fluxo'):
        while len(c['icones']) < len(c['itens']): c['icones'].append(c['itens'][len(c['icones'])])
    if not ok or t == anterior:
        opc = [x for x in ('heroi', 'impacto', 'citacao') if x != anterior and (x != 'heroi' or c['icones'])]
        c['tipo'] = min(opc, key=lambda x: (list(usados).count(x), x != 'heroi'))
    if c['tipo'] == 'citacao' and len(ps) <= 11: c['texto'] = fala.strip('"')
    if c['tipo'] in ('heroi', 'enxame'): c['texto'] = ' '.join(c['texto'].split()[-3:])
    c['texto'] = c['texto'].strip(' .,;:')
    return c


def planeja(pedido, mem):
    idioma = pedido.get('idioma', 'en')
    if pedido.get('roteiro', '').strip():
        falas = _frases(pedido['roteiro'])
        r = dict(titulo=pedido.get('titulo') or pedido.get('ideia') or falas[0][:60], clima=pedido.get('clima', 'curioso'), falas=falas, virada=len(falas) // 2 if len(falas) > 5 else -1)
    else:
        r = roteiro(pedido['ideia'], pedido.get('segundos', 40), idioma, mem.licoes(), mem.titulos(), pedido.get('fontes', ''))
    vs = visual(r['falas'], r['titulo'])
    cenas = []
    for i, (f, v) in enumerate(zip(r['falas'], vs)):
        if i == 0 and v['tipo'] in ('heroi', 'enxame', 'lista'): v['tipo'] = 'impacto'
        cenas.append(normaliza(v, f, cenas[-1]['tipo'] if cenas else None, [c['tipo'] for c in cenas]))
        if i == 0 and cenas[0]['tipo'] == 'impacto' and len(f.split()) <= 9: cenas[0]['texto'] = f; cenas[0]['forte'] = _forte(f.split())
    if 0 < r['virada'] < len(cenas): cenas[r['virada']]['virada'] = True
    return dict(titulo=pedido.get('titulo') or r['titulo'], idioma=idioma, formato=pedido.get('formato', 'vertical'), musica=dict(clima=r['clima']), cenas=cenas,
                fontes=r.get('fontes', []), aviso=r.get('aviso', ''), sem_base=r.get('sem_base', []))


def revisa(plano, correcao):
    """Correção de conteúdo: reescreve só as falas que o pedido atinge."""
    lingua = 'American English' if plano['idioma'] == 'en' else 'Brazilian Portuguese'
    fs = [c['fala'] for c in plano['cenas']]
    r = pede(REGRAS.format(lingua=lingua), 'Current lines:\n' + '\n'.join(f'{i}. {f}' for i, f in enumerate(fs)) + f'\n\nThe owner (writing in Portuguese) asks: "{correcao}"\n'
             'Return only the lines that must change, with their number and new text. Return an empty list if the request is not about the words.',
             _obj(mudancas=_lista(_obj(linha=dict(type='integer'), fala=S), 0, len(fs))), 60 * len(fs) + 200, .4)
    novas = {m['linha']: m['fala'].strip() for m in r['mudancas'] if 0 <= m['linha'] < len(fs) and m['fala'].strip() and m['fala'].strip() != fs[m['linha']]}
    if novas:
        ks = sorted(novas)
        for k, v in zip(ks, visual([novas[k] for k in ks], plano['titulo'])):
            velha = plano['cenas'][k]
            plano['cenas'][k] = normaliza(v, novas[k], plano['cenas'][k - 1]['tipo'] if k else None)
            if velha.get('virada'): plano['cenas'][k]['virada'] = True
    return sorted(novas)
