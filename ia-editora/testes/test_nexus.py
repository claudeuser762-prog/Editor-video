import json, os, sys, tempfile, time
from pathlib import Path
os.environ['IA_DADOS'] = tempfile.mkdtemp(); os.environ['NEXUS_SENHA'] = 'segredo'
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import pytest
from fastapi.testclient import TestClient
from app import fila, main
from ia import cerebro, direcao, fontes
from ia.base import DADOS, ESTILOS, contraste, grava, le
from ia.memoria import Memoria


@pytest.fixture
def cli(monkeypatch):
    # Produção de mentira: a fila e a API são o que está em teste aqui.
    falso = Path(os.environ['IA_DADOS']) / 'falso.py'
    falso.write_text("import sys,json,time,pathlib\np=pathlib.Path(sys.argv[-1])\ntime.sleep(.2 if 'lento' not in (p/'pedido.json').read_text() else 30)\n"
                     "(p/'video.mp4').write_bytes(b'x'*5000)\n(p/'plano.json').write_text(json.dumps(dict(titulo='T',cenas=[dict(fala='Oi',tipo='impacto')])))\n"
                     "(p/'relatorio.json').write_text('{}')\n(p/'estado.json').write_text(json.dumps(dict(situacao='pronto',titulo='T',progresso=100,etapa='Pronto')))\n")
    real = fila.subprocess.Popen
    monkeypatch.setattr(fila.subprocess, 'Popen', lambda cmd, **k: real([cmd[0], str(falso), cmd[-1]], **k))
    with TestClient(main.app) as c: yield c


def espera(c, vid, sit='pronto'):
    for _ in range(80):
        v = c.get(f'/api/videos/{vid}').json()
        if v['situacao'] == sit: return v
        time.sleep(.1)
    raise AssertionError(v)


def test_senha_protege_tudo(cli):
    assert cli.get('/').status_code == 200
    for u in ('/api/painel', '/api/videos/abcd', '/api/videos/abcd/video.mp4'): assert cli.get(u).status_code == 401
    assert cli.post('/api/videos', data=dict(ideia='uma ideia boa')).status_code == 401
    assert cli.post('/api/entrar', json=dict(senha='errada')).status_code == 401
    assert cli.post('/api/entrar', json=dict(senha='segredo')).status_code == 200
    assert cli.get('/api/painel').status_code == 200


def test_fluxo_completo(cli):
    cli.post('/api/entrar', json=dict(senha='segredo'))
    assert cli.post('/api/videos', data=dict(ideia='x')).status_code == 422
    assert cli.post('/api/videos', data=dict(ideia='ideia boa'), files=[('midia', ('a.exe', b'1'))]).status_code == 415
    v = cli.post('/api/videos', data=dict(ideia='uma ideia boa', formato='horizontal'), files=[('midia', ('../../a.png', b'1'))]).json()
    p = fila.pasta(v['id']); assert [x.name for x in (p / 'midia').iterdir()] == ['00.png']
    espera(cli, v['id'])
    r = cli.get(f"/api/videos/{v['id']}/video.mp4", headers={'Range': 'bytes=0-9'}); assert r.status_code == 206 and len(r.content) == 10
    assert cli.get(f"/api/videos/{v['id']}/pedido.json").status_code == 404
    n = cli.post(f"/api/videos/{v['id']}/corrigir", json=dict(texto='muito acelerado')).json()
    assert n['de'] == v['id']; espera(cli, n['id'])
    ped = le(fila.pasta(n['id']) / 'pedido.json'); assert ped['correcao'] == 'muito acelerado' and ped['formato'] == 'horizontal'


def test_cancelar_e_retomar(cli):
    cli.post('/api/entrar', json=dict(senha='segredo'))
    v = cli.post('/api/videos', data=dict(ideia='trabalho lento')).json(); time.sleep(.5)
    assert cli.post(f"/api/videos/{v['id']}/cancelar").json()['ok']; assert espera(cli, v['id'], 'cancelado')
    # servidor que caiu no meio devolve o trabalho para a fila
    p = fila.pasta(v['id']); grava(p / 'pedido.json', dict(ideia='agora vai')); grava(p / 'estado.json', dict(situacao='fazendo', titulo='x'))
    fila.encerra(); time.sleep(.3); fila.inicia(); espera(cli, v['id'])


def test_memoria_aprende(tmp_path):
    m = Memoria(tmp_path / 'm.db')
    assert m.corrige('v', 'ficou muito acelerado e a música está alta')['ritmo'] > 1
    assert m.ajustes()['ritmo'] > 1 and m.ajustes()['musica'] < 0
    m.guarda_video('a', dict(titulo='a', cenas=[dict(tipo='heroi', transicao='iris', cameras=['orbita'])]), {})
    antes = m.db.execute("select nota from tecnicas where nome='iris'").fetchone()[0]; m.avalia('a', 5)
    assert m.db.execute("select nota from tecnicas where nome='iris'").fetchone()[0] > antes
    n = m.peso('chicote'); m.guarda_estilo('r', dict(transicoes={'chicote': .8}, cameras={})); assert m.peso('chicote') > n


def test_tela_so_mostra_o_que_a_voz_diz():
    c = cerebro.normaliza(dict(tipo='contador', numero=999, icones=['moon'], texto='999'), 'The tides would slowly shrink.')
    assert c['tipo'] != 'contador' and '999' not in c['texto']
    c = cerebro.normaliza(dict(tipo='contador', numero=384400, icones=['ruler'], texto='away', unidade='km'), 'It sits 384,400 kilometers away.')
    assert c['tipo'] == 'contador'
    c = cerebro.normaliza(dict(tipo='grafico', valores=[dict(r='a', v=5, t='5'), dict(r='b', v=9, t='9')], texto='x'), 'High tide falls a lot.')
    assert c['tipo'] != 'grafico'


def test_fatos_nao_ganham_numero_novo():
    assert fontes.fiel('It is 384,400 km away.', 'distance of 384,400 km'); assert not fontes.fiel('It is 400 km away.', 'distance of 384,400 km')


def test_frases_preservam_o_roteiro():
    t = 'What if the Moon vanished tonight? The tides would shrink, the nights would go dark, and every animal that hunts by moonlight would have to learn a new trick. Good luck.'
    assert ' '.join(cerebro._frases(t)) == t


def test_paletas_legiveis():
    for n, e in ESTILOS.items():
        for bg, fg, _ in e['pares']: assert contraste(bg, fg) >= 3, n


def test_json_quebrado_tenta_de_novo(monkeypatch):
    v = iter([json.JSONDecodeError('x', '', 0), {'ok': 1}])
    def falso(*a):
        r = next(v)
        if isinstance(r, Exception): raise r
        return r
    monkeypatch.setattr(cerebro, '_pede', falso); assert cerebro.pede('', '', {}) == {'ok': 1}


def test_icones_existem():
    for x in ('twelve people', 'tides', 'beetle', 'body', 'xyzw'): assert direcao.nos_icone(x)
    assert all(v in direcao._icones[0] for v in direcao.SINONIMOS.values())
    assert direcao.nos_icone('boot', 'twelve people') == direcao._icones[0]['users']
