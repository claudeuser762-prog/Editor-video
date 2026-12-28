"""Pesquisa: o roteiro só pode afirmar o que estiver em uma fonte. Usa a Wikipédia ou o texto colado pelo dono."""
import re, time

AGENTE = 'nexus-ai/0.2 (self-hosted video tool)'


def _pega(cli, url, **p):
    for k in range(5):
        r = cli.get(url, params=p)
        if r.status_code != 429: r.raise_for_status(); return r.json()
        espera = r.headers.get('retry-after', '')
        time.sleep(min(60, int(espera) if espera.isdigit() else 5 * 2 ** k))
    raise RuntimeError('a Wikipédia limitou os acessos deste servidor')


def pesquisa(assuntos, idioma='en', chaves=()):
    """Devolve [(título, endereço, trechos relevantes)]."""
    import httpx
    api, out, vistos = f'https://{idioma}.wikipedia.org/w/api.php', [], set()
    chaves = {x for x in re.findall(r'\w{4,}', ' '.join([*assuntos, *chaves]).lower())}
    with httpx.Client(timeout=15, headers={'User-Agent': AGENTE}) as cli:
        for a in assuntos[:4]:
            d = _pega(cli, api, action='query', format='json', formatversion=2, generator='search', gsrsearch=a, gsrlimit=1, prop='extracts', explaintext=1, exlimit=1)
            for pg in d.get('query', {}).get('pages', []):
                if pg['title'] in vistos or not pg.get('extract'): continue
                vistos.add(pg['title'])
                par = [p for p in pg['extract'].split('\n') if len(p) > 80]
                nota = lambda p: sum(k in p.lower() for k in chaves) / (1 + len(p) / 1500)
                bons = sorted(range(1, len(par)), key=lambda i: -nota(par[i]))[:4]
                out.append((pg['title'], f"https://{idioma}.wikipedia.org/wiki/{pg['title'].replace(' ', '_')}", '\n'.join(par[i][:900] for i in sorted({0, *bons}) if i < len(par))))
            time.sleep(1)
    return out


def numeros(t): return {x.replace(',', '').rstrip('.') for x in re.findall(r'\d[\d,]*\.?\d*', t)}


def fiel(fato, texto):
    """Todo número do fato tem de existir na fonte."""
    return numeros(fato) <= numeros(texto)
