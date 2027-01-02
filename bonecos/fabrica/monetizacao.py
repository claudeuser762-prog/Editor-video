"""Confere o video contra as regras do YouTube antes de desenhar. Fontes e datas: REGRAS-DO-CANAL.md, "Regras do YouTube".
So pega o que da para medir em texto; historia repetida com outras palavras continua sendo conferida na leitura."""
import re,json,glob,os,subprocess,sys
COMUM='''
=== ANTES DE POSTAR (para voce; nao colar no YouTube) ===
[ ] Publico: "Nao e conteudo para criancas" SO se for para todo mundo ou adultos; se foi pensado para criancas, "Sim". Marcar "Sim" tira comentarios, sininho, cards e tela final. A escolha e sua e tem de ser verdadeira.
[ ] Conteudo alterado/IA: "Nao" (desenho que nao parece real). "Sim" se houver pessoa, lugar ou fato com cara de real.
[ ] Promocao paga: "Nao", a menos que haja patrocinio.
[ ] Idioma do video: Ingles. Titulo e descricao iguais aos deste arquivo; sem musica da biblioteca.
[ ] Restricao de idade: "Nao". Visibilidade: Publico. Notificar inscritos: ligado.
[ ] Subir uma vez so. Nao apagar e postar de novo porque parou.
'''
SHORT='''[ ] "Video relacionado": escolher o longo (ele precisa ja estar publico). Link escrito em comentario ou descricao de Short NAO e clicavel.
[ ] Se "Video relacionado" nao aparecer: Studio > Configuracoes > Canal > Qualificacao para recursos > Recursos avancados.
[ ] Conferir a capa na grade do canal.
DEPOIS
[ ] 24 a 48 h: mandar o print de Envolvimento (continuaram assistindo e media) e de Alcance.
'''
LONGO='''[ ] Postar ANTES do short, com a capa 16:9 e o arquivo captions.srt em Legendas (ingles).
[ ] Descricao com os capitulos. Tela final: outro longo e o botao de inscricao.
[ ] Depois abrir o short deste tema e ligar este longo em "Video relacionado".
[ ] Com recursos avancados, no computador: testar ate 3 titulos ou capas em "Teste A/B".
DEPOIS
[ ] 48 h e 14 dias: mandar o print de Alcance (impressoes e taxa de cliques). Poucas impressoes: tema e titulo. Muitas impressoes e poucos cliques: capa e titulo.
'''
def studio(longo):return COMUM+(LONGO if longo else SHORT)
PALAVRAO=r'\b(fuck\w*|shit\w*|bitch\w*|asshole\w*|bastard\w*|cunt\w*|dick|slut\w*|whore\w*|damn\w*|hell|crap)\b'
PESADO=r'\b(kill\w*|murder\w*|suicid\w*|blood\w*|corpse\w*|gore|gun|guns|shoot\w*|stab\w*|dead|die[ds]?|dying|rape\w*|drug\w*|drunk|beer|wine|cigarette\w*|kidnap\w*|abus\w*)\b'
TROCA=r'sub\s?(4|for)\s?sub|like\s?(4|for)\s?like|subscribe (and|to) win|free (views|subs)|if you (don.t|do not) (subscribe|like|share)'
CRIANCA=r'#?(forkids|kidsvideo\w*|kids ?cartoon\w*|cartoons? for (kids|children)|nursery\w*|toddler\w*|for (kids|children)|babies)\b'
CONSELHO=r'\b(cures?|diagnos\w*|medication|invest (in|your)|guaranteed|legal advice|lose weight)\b'
limpa=lambda s:re.sub(r"[^a-z0-9' ]",' ',s.lower()).split()
def falas(R):return ' '.join(f[1] for x in R for f in x[1])
def outros(P,AQUI):
    """videos ja feitos: (pasta, titulo, falas)"""
    L=[]
    for r in glob.glob(AQUI+'/../*/roteiro.js')+glob.glob(AQUI+'/modelo*/roteiro.js'):
        d=os.path.dirname(os.path.realpath(r));tx=d+'/textos.json'
        if d==os.path.realpath(P) or not os.path.exists(tx):continue
        t=json.load(open(tx))
        if t.get('teste'):continue
        o=subprocess.run(['node','-e','console.log(JSON.stringify(require("./roteiro.js")))'],cwd=d,capture_output=True,text=True)
        try:L.append((os.path.basename(d),t,falas(json.loads(o.stdout))))
        except (ValueError,IndexError,TypeError):print('aviso: nao li o roteiro de',d)
    return L
def analisa(TX,voz,OUT_):
    R,A=[],[];tit=TX['title'];meta=' '.join([tit,TX.get('description',''),TX.get('pinned','')]);tudo=meta+' '+voz;a=lambda e,s:sorted({m.group(0).lower() for m in re.finditer(e,s,re.I)})
    if a(PALAVRAO,tudo):R.append('palavrao ou xingamento: '+', '.join(a(PALAVRAO,tudo)))
    if a(TROCA,tudo):R.append('pedido que troca algo por engajamento: '+', '.join(a(TROCA,tudo)))
    if a(CRIANCA,meta):R.append('titulo, descricao ou comentario dirigido a criancas: '+', '.join(a(CRIANCA,meta)))
    if a(PESADO,meta):A.append('palavra pesada no titulo ou descricao: '+', '.join(a(PESADO,meta)))
    if a(PESADO,voz):A.append('palavra pesada na fala (ok se leve e resolvida): '+', '.join(a(PESADO,voz)))
    if a(CONSELHO,tudo):A.append('parece conselho de saude, dinheiro ou lei: '+', '.join(a(CONSELHO,tudo)))
    if not TX.get('horizontal') and re.search(r'paste the|https?://|youtu\.be',TX.get('pinned','')+TX.get('description',''),re.I) and '0:00' not in TX.get('description',''):A.append('link em comentario ou descricao de Short nao e clicavel: usar Video relacionado')
    w=limpa(voz);g=lambda w:{tuple(w[i:i+5]) for i in range(len(w)-4)};meu=g(w);ini=limpa(tit)[:2];par=TX.get('par')
    for n,t,v in OUT_:
        if t.get('arquivo') and t.get('arquivo')==TX.get('arquivo'):A.append(f'mesmo "arquivo" de {n}: tratado como nova versao desse video; nao publicar os dois');continue
        if limpa(t['title'])==limpa(tit):R.append(f'titulo igual ao de {n}')
        if par==n:continue   # o longo do proprio short conta a mesma historia
        q=len(meu&g(limpa(v)))/max(1,len(meu))
        if len(meu)>=15 and q>.25:R.append(f'{q:.0%} do texto ja esta em {n}')
        elif len(meu)>=15 and q>.08:A.append(f'{q:.0%} do texto ja esta em {n}')
    ig=[n for n,t,_ in OUT_ if limpa(t['title'])[:2]==ini and n!=par]
    if len(ig)>1:A.append('mais de um titulo ja comeca com "'+' '.join(ini)+'": '+', '.join(ig))
    return R,A
def confere(P,TX,R_,AQUI):
    R,A=analisa(TX,falas(R_),outros(P,AQUI))
    for x in A:print('aviso   monetizacao:',x)
    if R:
        for x in R:print('REPROVA monetizacao:',x)
        sys.exit('o texto precisa mudar antes de desenhar (regras em REGRAS-DO-CANAL.md, "Regras do YouTube")')
    print('ok      monetizacao: texto conferido',flush=True);return A
