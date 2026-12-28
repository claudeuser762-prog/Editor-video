"""Banco de dados: técnicas, estilos, vídeos, notas e correções."""
import json, re, sqlite3, time
from .base import CAMERAS, DADOS, TIPOS, TRANSICOES

# Correções comuns viram ajuste direto; o resto vai como texto para o cérebro.
REGRAS = [
    (r'(muito|t[aã]o|mais) (r[aá]pid|aceler|corrid)|acelerad[oa] demais', 'mais (r[aá]pid)', {'ritmo': 1.2, 'voz': .95}, {'ritmo': .84}),
    (r'(muito|t[aã]o) (lent|parad|devagar)|arrastad', None, {'ritmo': .82, 'voz': 1.05}, None),
    (r'm[uú]sica.{0,20}(alta|forte|encobr)|(abaix|diminu)\w* a m[uú]sica', None, {'musica': -4}, None),
    (r'm[uú]sica.{0,20}(baixa|fraca)|aument\w* a m[uú]sica', None, {'musica': 3}, None),
    (r'(muito|excesso|menos).{0,15}(efeito|treme|tremor|movimento)', None, {'energia': .7}, None),
    (r'mais (movimento|efeito|din[aâ]mic|energia)', None, {'energia': 1.3}, None),
    (r'sem legenda|tir\w* a legenda', None, {'legendas': False}, None),
    (r'com legenda|coloc\w* legenda', None, {'legendas': True}, None),
]


def interpreta(texto):
    t, aj = texto.lower(), {}
    for padrao, contrario, a, b in REGRAS:
        if contrario and re.search(contrario, t) and not re.search(r'muito r|aceler|corrid', t):
            aj.update(b)
        elif re.search(padrao, t):
            aj.update(a)
    for grupo in (TIPOS, CAMERAS, TRANSICOES):
        for nome in grupo:
            if re.search(rf'(sem|menos|tir\w+|n[aã]o gostei d\w)\s+(a |o |as |os |de )?{nome}', t):
                aj.setdefault('menos', []).append(nome)
            elif re.search(rf'(mais|gostei d\w|adorei)\s+(a |o |as |os |de )?{nome}', t):
                aj.setdefault('mais', []).append(nome)
    return aj


class Memoria:
    def __init__(self, arq=None):
        arq = arq or DADOS / 'memoria.db'
        arq.parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(arq, timeout=20)
        self.db.row_factory = sqlite3.Row
        self.db.executescript('''
          create table if not exists tecnicas(nome text primary key, nota real default 1, usos int default 0, vistas real default 0);
          create table if not exists estilos(nome text primary key, dados text, origem text, criado text);
          create table if not exists videos(id text primary key, titulo text, plano text, relatorio text, nota int, criado text);
          create table if not exists correcoes(id integer primary key, video text, texto text, ajustes text, criado text);
          create table if not exists geral(chave text primary key, valor text);''')
        self.db.executemany('insert or ignore into tecnicas(nome) values(?)', [(n,) for n in [*TIPOS, *CAMERAS, *TRANSICOES]])
        self.db.commit()

    def _x(self, q, *a):
        r = self.db.execute(q, a); self.db.commit(); return r

    def ajustes(self):
        r = self.db.execute("select valor from geral where chave='ajustes'").fetchone()
        return {'ritmo': 1., 'voz': 1., 'musica': 0., 'energia': 1., 'legendas': True, **(json.loads(r[0]) if r else {})}

    def peso(self, nome):
        """Nota aprendida, empurrada por referências e reduzida pelo uso recente."""
        r = self.db.execute('select nota, vistas from tecnicas where nome=?', (nome,)).fetchone()
        if not r: return 1.
        rec = sum(f'"{nome}"' in v[0] for v in self.db.execute('select plano from videos order by criado desc limit 3'))
        return max(.05, r['nota'] * (1 + min(1.5, r['vistas'])) * .88 ** rec)

    def guarda_estilo(self, nome, dados, origem=''):
        self._x('insert or replace into estilos values(?,?,?,?)', nome, json.dumps(dados), origem, time.strftime('%F %T'))
        for grupo in ('cameras', 'transicoes'):
            for k, v in dados.get(grupo, {}).items():
                self._x('update tecnicas set vistas=vistas*0.7+? where nome=?', v, k)

    def estilo(self, nome):
        r = self.db.execute('select dados from estilos where nome=?', (nome,)).fetchone()
        return json.loads(r[0]) if r else None

    def estilos(self): return [r[0] for r in self.db.execute('select nome from estilos')]

    def guarda_video(self, vid, plano, relatorio):
        velho = self.db.execute('select nota from videos where id=?', (vid,)).fetchone()
        self._x('insert or replace into videos values(?,?,?,?,?,?)', vid, plano.get('titulo'), json.dumps(plano), json.dumps(relatorio), velho[0] if velho else None, time.strftime('%F %T'))
        if not velho:
            for n in set(self._usadas(plano)): self._x('update tecnicas set usos=usos+1 where nome=?', n)

    @staticmethod
    def _usadas(plano):
        for c in plano['cenas']:
            yield c.get('tipo'); yield c.get('transicao'); yield from c.get('cameras', [])

    def avalia(self, vid, nota):
        r = self.db.execute('select plano from videos where id=?', (vid,)).fetchone()
        if not r: raise KeyError(f'vídeo {vid} não está na memória')
        self._x('update videos set nota=? where id=?', nota, vid)
        for n in set(self._usadas(json.loads(r[0]))):
            self._x('update tecnicas set nota=min(3,max(0.2,nota*?)) where nome=?', 1 + (nota - 3) * .06, n)

    def corrige(self, vid, texto):
        aj, at = interpreta(texto), self.ajustes()
        for k in ('ritmo', 'voz', 'energia'): at[k] = round(min(1.6, max(.6, at[k] * aj.get(k, 1))), 3)
        at['musica'] = max(-14, min(8, at['musica'] + aj.get('musica', 0)))
        at['legendas'] = aj.get('legendas', at['legendas'])
        for k, m in (('menos', .5), ('mais', 1.5)):
            for n in aj.get(k, []): self._x('update tecnicas set nota=min(3,max(0.05,nota*?)) where nome=?', m, n)
        self._x("insert or replace into geral values('ajustes',?)", json.dumps(at))
        self._x('insert into correcoes(video,texto,ajustes,criado) values(?,?,?,?)', vid, texto, json.dumps(aj), time.strftime('%F %T'))
        return aj

    def licoes(self, n=8): return [r[0] for r in self.db.execute('select texto from correcoes order by id desc limit ?', (n,))]

    def titulos(self): return [r[0] for r in self.db.execute('select titulo from videos order by criado desc limit 12')]
