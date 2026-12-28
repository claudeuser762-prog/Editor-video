"""NEXUS AI: servidor do estúdio. Interface e API; o trabalho pesado fica na fila."""
import hashlib, hmac, os, re, secrets, shutil, tempfile
from contextlib import asynccontextmanager
from pathlib import Path
from dotenv import load_dotenv
load_dotenv()
from fastapi import Depends, FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse
from pydantic import BaseModel, Field
from ia.base import DADOS, ESTILOS, le
from ia.memoria import Memoria
from . import fila

BASE = Path(__file__).resolve().parent.parent
SENHA = os.environ.get('NEXUS_SENHA', '')
MAX = int(os.environ.get('NEXUS_MAX_MB', '300')) << 20
FOTO, FILME = {'.jpg', '.jpeg', '.png', '.webp'}, {'.mp4', '.mov', '.webm', '.mkv', '.m4v'}


@asynccontextmanager
async def vida(_):
    fila.inicia(); yield; fila.encerra()

app = FastAPI(title='NEXUS AI', version='0.2.0', lifespan=vida, docs_url=None, redoc_url=None, openapi_url=None)


def _passe(): return hmac.new(SENHA.encode(), b'nexus-sessao', hashlib.sha256).hexdigest()


def dono(req: Request):
    if SENHA:
        if not hmac.compare_digest(req.cookies.get('nexus', ''), _passe()): raise HTTPException(401, 'Entre com a senha.')
    elif req.client and req.client.host not in ('127.0.0.1', '::1', 'testclient'):
        raise HTTPException(403, 'Defina NEXUS_SENHA no servidor para usar pela internet.')

livre = [Depends(dono)]


class Entrada(BaseModel): senha: str = Field(max_length=200)
class Nota(BaseModel): nota: int = Field(ge=1, le=5)
class Correcao(BaseModel): texto: str = Field(min_length=3, max_length=1000)


@app.get('/', response_class=HTMLResponse)
def inicio(): return (BASE / 'static/index.html').read_text('utf8')


@app.get('/api/saude')
def saude(): return dict(ok=True, versao='0.2.0', ffmpeg=bool(shutil.which('ffmpeg')), node=bool(shutil.which('node')))


@app.post('/api/entrar')
def entrar(e: Entrada, req: Request):
    if not SENHA or not secrets.compare_digest(e.senha.encode(), SENHA.encode()): raise HTTPException(401, 'Senha errada.')
    r = JSONResponse(dict(ok=True))
    r.set_cookie('nexus', _passe(), max_age=90 * 86400, httponly=True, samesite='strict', secure=req.headers.get('x-forwarded-proto', req.url.scheme) == 'https')
    return r


@app.get('/api/painel', dependencies=livre)
def painel():
    m = Memoria()
    tec = [dict(r) for r in m.db.execute('select nome, round(nota,2) nota, usos from tecnicas where usos>0 or nota!=1 order by nota desc, usos desc limit 40')]
    refs = []
    for r in m.db.execute('select nome, dados from estilos order by criado desc'):
        import json; d = json.loads(r['dados'])
        refs.append(dict(nome=r['nome'], cortes=len(d['cortes']), media=d['ritmo']['media'], transicoes=d['transicoes'], cameras=d['cameras'], pares=d['pares'], bpm=d.get('som', {}).get('bpm'), duracao=d['duracao']))
    return dict(videos=fila.lista(), referencias=refs, estilos=list(ESTILOS), tecnicas=tec, correcoes=m.licoes(12), ajustes=m.ajustes())


def _guarda(up, destino):
    tam = 0
    with open(destino, 'wb') as f:
        while b := up.file.read(1 << 20):
            tam += len(b)
            if tam > MAX: f.close(); destino.unlink(); raise HTTPException(413, f'Arquivo grande demais (máximo {MAX >> 20} MB).')
            f.write(b)


@app.post('/api/referencias', dependencies=livre)
def referencia(nome: str = Form(min_length=1, max_length=40), arquivo: UploadFile = File()):
    from ia.visao import analisa
    ext = Path(arquivo.filename or '').suffix.lower()
    if ext not in FILME: raise HTTPException(415, 'Envie um vídeo MP4, MOV, WEBM ou MKV.')
    with tempfile.TemporaryDirectory() as t:
        p = Path(t) / f'ref{ext}'; _guarda(arquivo, p)
        try: r = analisa(p)
        except ValueError as e: raise HTTPException(422, 'Não consegui ler esse vídeo.') from e
    r['arquivo'] = nome
    Memoria().guarda_estilo(nome.strip(), r, 'referência')
    return r


@app.post('/api/videos', dependencies=livre)
def cria(ideia: str = Form('', max_length=2000), roteiro: str = Form('', max_length=20000), segundos: int = Form(40, ge=15, le=600), formato: str = Form('vertical', pattern='^(vertical|horizontal)$'),
         idioma: str = Form('en', pattern='^(en|pt)$'), estilo: str = Form(''), referencia: str = Form(''), fontes: str = Form('', max_length=20000), midia: list[UploadFile] = File(default=[])):
    if len(ideia.strip()) < 5 and len(roteiro.strip()) < 20: raise HTTPException(422, 'Escreva a ideia ou cole um roteiro.')
    if estilo and estilo not in ESTILOS: raise HTTPException(422, 'Estilo desconhecido.')
    if referencia and not Memoria().estilo(referencia): raise HTTPException(422, 'Referência não encontrada.')
    midia = [m for m in midia if m.filename]
    if len(midia) > 20 or any(Path(m.filename).suffix.lower() not in FOTO | FILME for m in midia): raise HTTPException(415, 'Até 20 fotos ou vídeos.')
    vid, p = fila.nova_pasta()
    try:
        for i, m in enumerate(midia): _guarda(m, p / 'midia' / f'{i:02d}{Path(m.filename).suffix.lower()}')
    except HTTPException: shutil.rmtree(p); raise
    fila.enfileira(p, {k: v for k, v in dict(ideia=ideia.strip(), roteiro=roteiro.strip(), segundos=segundos, formato=formato, idioma=idioma, estilo=estilo, referencia=referencia, fontes=fontes.strip()).items() if v})
    return fila.resumo(vid)


def _acha(vid):
    try: return fila.pasta(vid)
    except KeyError: raise HTTPException(404, 'Vídeo não encontrado.')


@app.get('/api/videos/{vid}', dependencies=livre)
def um(vid: str): _acha(vid); return fila.resumo(vid, True)


@app.get('/api/videos/{vid}/{arq}', dependencies=livre)
def arquivo(vid: str, arq: str, baixar: int = 0):
    p = _acha(vid) / arq
    if arq not in ('video.mp4', 'capa.jpg', 'legendas.srt') or not p.exists(): raise HTTPException(404, 'Arquivo não encontrado.')
    nome = re.sub(r'[^\w-]+', '-', fila.resumo(vid)['titulo'] or vid)[:60].strip('-') or vid
    return FileResponse(p, filename=f'{nome}{p.suffix}' if baixar else None)


@app.post('/api/videos/{vid}/nota', dependencies=livre)
def nota(vid: str, n: Nota):
    _acha(vid)
    try: Memoria().avalia(vid, n.nota)
    except KeyError: raise HTTPException(409, 'Esse vídeo ainda não ficou pronto.')
    return dict(ok=True)


@app.post('/api/videos/{vid}/corrigir', dependencies=livre)
def corrigir(vid: str, c: Correcao):
    p = _acha(vid)
    if fila.resumo(vid)['situacao'] != 'pronto': raise HTTPException(409, 'Espere o vídeo ficar pronto.')
    novo, q = fila.nova_pasta()
    shutil.copy(p / 'plano.json', q)
    if (p / 'midia').exists(): shutil.copytree(p / 'midia', q / 'midia', dirs_exist_ok=True)
    fila.enfileira(q, {**le(p / 'pedido.json'), 'correcao': c.texto, 'de': vid, 'titulo': fila.resumo(vid)['titulo']})
    return fila.resumo(novo)


@app.post('/api/videos/{vid}/cancelar', dependencies=livre)
def cancelar(vid: str): _acha(vid); return dict(ok=fila.cancela(vid))
