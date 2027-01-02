"""Confere o video contra as regras do YouTube antes de desenhar. Fontes e datas: REGRAS-DO-CANAL.md, "Regras do YouTube".
So pega o que da para medir em texto; historia repetida com outras palavras continua sendo conferida na leitura."""
import re,json,glob,os,subprocess,sys
STUDIO='''
=== NO YOUTUBE STUDIO (nao colar; so marcar) ===
1. Publico: "Nao e conteudo para criancas" SO se o video for para todo mundo ou adultos. Se foi pensado para criancas, marcar "Sim". A escolha e do dono do canal.
2. Uso de IA / conteudo alterado: "Nao" (desenho que nao parece real). Mudar para "Sim" se houver imagem ou voz realista de pessoa, lugar ou fato.
3. Conteudo pago: "Nao", a menos que haja patrocinio.
4. Nao adicionar musica da biblioteca do YouTube: a trilha do video ja e propria.
5. Short: em "Video relacionado", apontar para o longo.
'''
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
