# Gera biblioteca/CATALOGO.md a partir da primeira linha de cada arquivo. uso: python biblioteca/base/catalogo.py
import glob,os,re
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=lambda p:open(p,encoding='utf8').read()
s='''# Catálogo da biblioteca

Visão geral: `folha-2d.jpg`, `folha-3d.jpg` e `folha-movimentos.jpg`, em `assets/` na pasta da skill. Cada peça tem o arquivo que a desenha.

- **2D** (`.mjs`): `peca({x, y, k})` devolve o desenho em SVG.
- **3D** (`.py`): `por('nome', x, y, z, giro=0, k=1, ...)` em metros. Amostras soltas (`.svg`, `.png`, `.blend`): `amostra2d.mjs`, `amostra2d.py` e `amostra3d.py`.
- Exemplo completo em `exemplo/`.
'''
for t,d,e in(('Personagens','personagens','mjs'),('Bichos','bichos','mjs'),('Objetos 2D (o que vai na mão)','objetos2d','mjs'),('Objetos 3D','objetos3d','py')):
    A=sorted(glob.glob(f'{B}/{d}/*.{e}'));s+=f'\n## {t} ({len(A)})\n\n| Arquivo | O que é |'+(' Opções |\n|---|---|---|\n' if e=='py' else '\n|---|---|\n')
    for a in A:
        c=L(a);n=os.path.basename(a);q=c.split('\n')[0].lstrip('/# ')
        s+=f'| [{n}]({d}/{n}) | {q} |'+(f" `{re.search(r'def criar\((.*)\):',c)[1] or '-'}` |" if e=='py' else '')+'\n'
M=L(B+'/base/movimentos.mjs');mv=re.findall(r'^ (\w+):\(t,o',M,re.M);X=re.findall(r'(\w+):j\(',L(B+'/base/expressoes.mjs'))
s+=f'''
## Juntas e movimentos dos personagens ({len(mv)})

Todo personagem tem pescoço, tronco, ombros, cotovelos, punhos, quadris, joelhos e tornozelos, com limites (`base/juntas.mjs`). Os pés ficam plantados no chão e a mão alcança um ponto dado. Sem `pose`, sai o desenho aprovado, sem mudança.

- Um movimento: `mecanica({{x, y, k, pose: mover(dados, 'acenar', t)}})`, com `t` em segundos.
- Vários emendados: `pose: atuar(dados, [[0,'andar',{{d:1}}],[2,'parado'],[2.5,'acenar']], t)`.
- Velocidade de quem anda ou corre, para o pé não escorregar: `velocidade(dados, 'andar') * k` pixels por segundo.
- `solta:1` na pose larga o que o personagem segura.
- Movimentos (`base/movimentos.mjs`, fases em `folha-movimentos.jpg`): {', '.join(f'`{m}`' for m in mv)}.
- Expressões (`base/expressoes.mjs`): {', '.join(f'`{m}`' for m in X)}. Mais `pisca()` e `fala()`.
- Mãos: `solta`, `punho`, `aberta`, `aponta`, `joia`, `pinca`, `dois` (dois dedos), `apoia` (palma para cima, sustenta algo) ou um número de 0 (fechada) a 1 (aberta).
- De perto (`base/closes.mjs`): `perfil`, `manga`, `aponta`, `palma` (com `fecha`), `pernaPerto`, `meia`, `tenisPerto`.
- Bichos (`base/bichos.mjs`): `BICHO.lhama.andar(t)`, `BICHO.gaivota.voar(t)`, `BICHO.urso.acenar(t)`, `BICHO.pintinho.pular(t)` e outros.
- Conferência de tudo: `node base/teste-juntas.mjs`.

## Rosto, braço, som e câmera

- **Óculos e bigode são peças separadas** e acompanham o rosto: no personagem, `oculos:{{r, cor}}` e `bigode:{{svg, vira}}`. Nunca desenhar dentro do cabelo.
- `l` no braço (`bE:{{..., l:1.2}}`) estica; `so:'E'` ou `'D'` desenha só um braço, para passar na frente de um objeto.
- **Som por código:** `som/som.py` recorta gravações reais (sem efeito genérico) e mistura. Exemplo completo: `../gaivota/som/trilha.py`.
- **Câmera contínua:** `base/camera.py` (`Trilha`, `Zoom`, `confere`).

## Fichas de personagem

Saem em `fichas/<personagem>/`: `ficha.png` (frente, três quartos e 8 expressões), `pecas.png` e `pecas/<vista>/<expressão>/` com olho, sobrancelha e boca em arquivos soltos. Todas as peças têm o mesmo tamanho de quadro: empilhar já põe cada uma no lugar. Gerar: `node base/ficha.mjs mecanica`.

## Partes móveis dos objetos 3D

`pc = por('van', ...)`, depois `gira(pc, 'roda', 90)` ou `anima(pc, 'pendulo', lambda t: 9*math.sin(t*4), 48)`. `juntas(pc)` lista as do objeto. Balanço ao vento: `anima(pc, 'copa', vento(3), 48)`.

'''
LJ=re.search(r'INTEIRAS=(\{.*\})',L(B+'/base/lib3d.py'))[1];J3={k:[v[0]] for k,v in eval(LJ).items()}
for a in sorted(glob.glob(f'{B}/objetos3d/*.py')):
    n=os.path.basename(a)[:-3];q=re.findall(r"junta\('(\w+)'",L(a))
    if n=='relogio-de-parede':q=['minuto','hora']
    if n in('relogio-de-pe','despertador','relogio-casinha','estante-de-relogios'):q+=['minuto','hora']
    if q:J3.setdefault(n,[]).extend(dict.fromkeys(q))
s+='| Objeto | Juntas |\n|---|---|\n'+''.join(f"| {k} | {', '.join(f'`{x}`' for x in v)} |\n" for k,v in sorted(J3.items()))
AC=dict(pes='pés',cabeca='cabeça',Cabeca='Cabeça',oculos='óculos',tranca='trança',chapeu='chapéu',lenco='lenço',Lampiao='Lampião',mao='mão',maos='mãos',braco='braço',codigo='código',comeca='começa',comercio='comércio',Agua='Água',agua='água',Arvore='Árvore',Aviao='Avião',Maquina='Máquina',maquina='máquina',sabao='sabão',relogio='relógio',Relogio='Relógio',onibus='ônibus',Onibus='Ônibus',saida='saída',cilindrica='cilíndrica',termica='térmica',icone='ícone',trocavel='trocável',palpebra='pálpebra',varias='várias',picoles='picolés',bracos='braços',so='só')
s='\n'.join(re.sub(r'\b('+'|'.join(AC)+r')\b',lambda m:AC[m[1]],l.split(') | ',1)[1]).join([l.split(') | ',1)[0]+') | ','']) if ') | ' in l else l for l in s.split('\n'))
open(B+'/CATALOGO.md','w',encoding='utf8').write(s);print(s.count('\n| ['))
