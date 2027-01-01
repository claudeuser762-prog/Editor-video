# Catálogo da biblioteca

Visão geral: `folha-2d.jpg`, `folha-3d.jpg` e `folha-movimentos.jpg`, em `assets/` na pasta da skill. Cada peça tem o arquivo que a desenha.

- **2D** (`.mjs`): `peca({x, y, k})` devolve o desenho em SVG.
- **3D** (`.py`): `por('nome', x, y, z, giro=0, k=1, ...)` em metros. Amostras soltas (`.svg`, `.png`, `.blend`): `amostra2d.mjs`, `amostra2d.py` e `amostra3d.py`.
- Exemplo completo em `exemplo/`.

## Personagens (30)

| Arquivo | O que é |
|---|---|
| [agente-do-aeroporto.mjs](personagens/agente-do-aeroporto.mjs) | AGENTE DO AEROPORTO: uniforme azul, quepe com estrela. pés em y=549 |
| [apresentadora.mjs](personagens/apresentadora.mjs) | APRESENTADORA: casaco marrom com botoes de quatro furos (um pendurado por linha azul), cabelo loiro armado. botao=0 tira o botao solto |
| [brad.mjs](personagens/brad.mjs) | BRAD: um ano mais velho, topete loiro bagunçado de proposito, jaqueta vinho de couro |
| [bruno.mjs](personagens/bruno.mjs) | BRUNO: 9 anos, robusto, bone vermelho virado, camisa roxa com raio. Serve para o valentao e para a copia baixinha (k menor) |
| [campea-de-boliche.mjs](personagens/campea-de-boliche.mjs) | CAMPEÃ DE BOLICHE: rival alta e convencida; topete roxo com faixa amarela, camisa retrô verde-água e creme. pés em y=549 |
| [coisa-que-acena.mjs](personagens/coisa-que-acena.mjs) | COISA QUE ACENA: criatura do mundo sem ar, água nem calor; um corpo só, um olho e um braço. aceno = graus do braço; apagada = 1 fica cinza e murcha |
| [colega.mjs](personagens/colega.mjs) | COLEGAS E MORADORES: gente variada para turma, plateia e cidade. colega(n) = crianca; morador(n) = adulto; n muda pele, cabelo e roupa |
| [cozinheiro.mjs](personagens/cozinheiro.mjs) | COZINHEIRO do macarrão: faixa na cabeça, bigodão, avental e concha na mão. pés em y=549 |
| [gato.mjs](personagens/gato.mjs) | GATO: laranja listrado, sentado de frente. rabo = graus; pés em y=150. olho fechado com pisca=1 |
| [kyle.mjs](personagens/kyle.mjs) | KYLE: melhor amigo, 12 anos, magro, cabelo espetado cor de cobre, jaqueta verde e camiseta listrada |
| [lara.mjs](personagens/lara.mjs) | LARA: 12 anos, cabelo ondulado cor de chiclete, moletom menta com capuz, covinha só de um lado. lara = capuz abaixado; laraCapuz = capuz na cabeça; covinha(0..1) mostra a covinha |
| [lia-menina.mjs](personagens/lia-menina.mjs) | LIA MENINA: 9 anos, maria-chiquinha ruiva com lacos amarelos, macacao azul-petroleo. pés em y=409 |
| [lia.mjs](personagens/lia.mjs) | LIA ADULTA: 34 anos, a mesma maria-chiquinha mais baixa, casaco mostarda e cachecol. copia = 1: a Lia feita (vestido branco, sem casaco) |
| [mae.mjs](personagens/mae.mjs) | MÃE: coque castanho, cardigã mostarda, saia-calça vinho e brincos. pés em y=519 |
| [mecanica.mjs](personagens/mecanica.mjs) | MECÂNICA: macacão azul-petróleo, bandana vermelha, cachos e chave inglesa. pés em y=549 |
| [medico.mjs](personagens/medico.mjs) | MÉDICO: jaleco branco, estetoscópio, óculos redondos e topete grisalho. pés em y=549 |
| [menina-da-capa.mjs](personagens/menina-da-capa.mjs) | MENINA DA CAPA: capa de chuva amarela com capuz, de costas, braço para cima apontando. pés em y=409 |
| [miss-marsha.mjs](personagens/miss-marsha.mjs) | MISS MARSHA: professora de ciencias, cabelo grisalho-roxo num coque torto com tres lapis, jaleco e fita metrica no pescoco |
| [pai.mjs](personagens/pai.mjs) | PAI: barba curta, cabelo cacheado escuro, camisa xadrez azul e óculos quadrados |
| [prefeito.mjs](personagens/prefeito.mjs) | PREFEITO: bigodao branco, terno azul e faixa de "MAYOR"; prefeitoPijama = o mesmo de pijama listrado e touca |
| [relojoeiro.mjs](personagens/relojoeiro.mjs) | RELOJOEIRO: cabelo branco arrepiado, lupa num olho, colete de lã e gravata-borboleta. pés em y=549 |
| [senhor-da-lavanderia.mjs](personagens/senhor-da-lavanderia.mjs) | SENHOR DA LAVANDERIA: careca, bigode e óculos, casaco verde. pés em y=549 |
| [senhora-do-deserto.mjs](personagens/senhora-do-deserto.mjs) | SENHORA DO DESERTO: trança grisalha, chapéu de palha, lenço vermelho. pés em y=505 |
| [skatista.mjs](personagens/skatista.mjs) | SKATISTA: menina de capacete roxo, joelheiras e braços para cima, espantada. pés em y=409 |
| [soldado.mjs](personagens/soldado.mjs) | SOLDADO: capacete verde com estrela, farda e botas. pés em y=489 |
| [sorveteira.mjs](personagens/sorveteira.mjs) | SORVETEIRA: lenço amarelo de bolinhas, avental, colher na mão. Cabeça em (0,0); escala 1 = raio 92 |
| [stickman-cais.mjs](personagens/stickman-cais.mjs) | STICKMAN com a jaqueta turquesa do cais: mão aberta e sorvete. Cabeça em (0,0) com raio 108; pés em y=409 |
| [stickman.mjs](personagens/stickman.mjs) | STICKMAN (protagonista): cabeça preta, olhos brancos cortados pela pálpebra. Uma identidade, várias roupas. |
| [turista.mjs](personagens/turista.mjs) | TURISTA: camisa florida, chapéu claro, celular na mão. pés em y=541 |
| [vizinhanca.mjs](personagens/vizinhanca.mjs) | VIZINHANCA: gente do bairro, cada um com seu detalhe. vizinho('padeiro', {x,y,k}). Nomes em VIZ |

## Bichos (6)

| Arquivo | O que é |
|---|---|
| [biscuit.mjs](bichos/biscuit.mjs) | BISCUIT: cachorrinho caramelo de orelha caida e coleira vermelha. o={rabo:graus, lingua:0|1, olho:'aberto'|'feliz', anda:t, senta:0|1, cab:graus}. chao em y=150; virado para a direita |
| [formiga.mjs](bichos/formiga.mjs) | FORMIGA: carrega uma migalha tres vezes maior. o={anda:t, migalha:0|1, inclina:graus, pend:t (pata da frente solta, balancando), esforco:0|1}. chao em y=120; virada para a direita |
| [gaivota.mjs](bichos/gaivota.mjs) | GAIVOTA olhando para a direita; pés em (x,y). brava:1 = sobrancelha franzida. pose:{cab,cabX,cabY (cabeça), asa (0 fechada; 1 aberta; bate: -60 a 60 graus), pe1, pe2 (graus), corpo, pisca, bico} |
| [lhama.mjs](bichos/lhama.mjs) | LHAMA: manta vermelha e sininho. pés em 0,0. pose:{p1..p4 (pernas, graus), j1..j4 (joelhos), cab, orelha, rabo, corpoY, pisca, masca} |
| [urso.mjs](bichos/urso.mjs) | URSO: sentado, lenço amarelo, assando marshmallow. cabeça em 0,0; base em y=366. pose:{cab, bE, bD (graus dos braços), corpo (balanco), resp, pisca} |
| [vaca.mjs](bichos/vaca.mjs) | VACA: malhada, sininho, cara de quem nao entendeu. o={cab:graus, masca:0..1, rabo:graus, torce:0|1}. chao em y=230; virada para a direita |

## Objetos 2D (o que vai na mão) (39)

| Arquivo | O que é |
|---|---|
| [aviaozinho.mjs](objetos2d/aviaozinho.mjs) | AVIAOZINHO DE PAPEL com adesivo de estrela na asa. o={estrela:0|1, giro, brilho:0..1}. bico para a direita, centro (0,0) |
| [balde.mjs](objetos2d/balde.mjs) | BALDE azul. o={cabeça:1 -> virado para baixo na cabeça do personagem, com furinhos para os olhos; pipoca:1 -> cheio de pipoca}. centro (0,0); na cabeça use em cabelo/cabeça do ator |
| [banco-de-supino.mjs](objetos2d/banco-de-supino.mjs) | banco de supino visto de lado; pés em y=0, centro em x=0; h = altura do assento, w = comprimento |
| [barra-de-peso.mjs](objetos2d/barra-de-peso.mjs) | barra com anilhas, centro em (0,0), em escala com o corpo (cabeça = 108 de raio): barra olimpica de 2,2 m e anilhas de 45 cm um pouco exageradas, como na referencia |
| [blusinha.mjs](objetos2d/blusinha.mjs) | blusa listrada encolhida, centro em 0,0 |
| [bola-de-boliche.mjs](objetos2d/bola-de-boliche.mjs) | bola de boliche; centro em (0,0), raio 58. c = [cor, sombra, luz] |
| [bolo.mjs](objetos2d/bolo.mjs) | BOLO de tres andares, "YOU AND LARA". base em y=230, centro x=0 |
| [bolsa.mjs](objetos2d/bolsa.mjs) | bolsa de mão vermelha pendurada; alça em (0,0) |
| [bombom.mjs](objetos2d/bombom.mjs) | BOMBOM embrulhado. o={derrete:0..1}. centro (0,0) |
| [caderno.mjs](objetos2d/caderno.mjs) | caderno de capa amarela com um planeta. molhado = 0 a 1 (suco de uva); virado = 1 mostra o verso |
| [caixas-de-pizza.mjs](objetos2d/caixas-de-pizza.mjs) | pilha de caixas de pizza; base em (0,0). n = quantas; torto = inclinação de cada uma |
| [caneta-azul.mjs](objetos2d/caneta-azul.mjs) | caneta azul, ponta para baixo em (0,0). giro = graus |
| [celular-quebrado.mjs](objetos2d/celular-quebrado.mjs) | celular que parte ao meio; centro em (0,0). abre = 0 (inteiro) a 1 (partido); costas:1 = visto por tras |
| [celular.mjs](objetos2d/celular.mjs) | celular erguido, no fim do braço direito |
| [cesto-de-roupa.mjs](objetos2d/cesto-de-roupa.mjs) | cesto de roupa, na altura do quadril de quem segura |
| [chave-inglesa.mjs](objetos2d/chave-inglesa.mjs) | chave inglesa; punho em (0,0), boca para cima |
| [colher-de-sorvete.mjs](objetos2d/colher-de-sorvete.mjs) | colher de sorvete com um resto de morango; o cabo começa em (0,0) e sobe |
| [copo-de-suco.mjs](objetos2d/copo-de-suco.mjs) | copo de suco de uva; centro em (0,0). cheio = 0 a 1; giro = graus |
| [coroa-de-papel.mjs](objetos2d/coroa-de-papel.mjs) | coroa de papel dobrado; base centrada em (0,0). Na cabeça: y=-84, k=1.1 |
| [desenho-dos-herois.mjs](objetos2d/desenho-dos-herois.mjs) | DESENHO DA LARA: dois herois de capa no alto de um predio, de mãos dadas, com um cachorrinho. Feito a caneta e canetinha. Papel 760 x 560, centro (0,0). |
| [engrenagem.mjs](objetos2d/engrenagem.mjs) | engrenagem de relógio, centro em (0,0), raio 34 |
| [etiqueta-de-bagagem.mjs](objetos2d/etiqueta-de-bagagem.mjs) | etiqueta com código de barras, entre as mãos |
| [fatia-de-pizza.mjs](objetos2d/fatia-de-pizza.mjs) | fatia de pizza, ponta para cima, borda em baixo; centro em (0,0). mordida 0 a 3 |
| [fogo.mjs](objetos2d/fogo.mjs) | chama de fogueira, base em 0,0 |
| [frasco.mjs](objetos2d/frasco.mjs) | frasco de vidro com uma receita brilhando dentro; centro em (0,0). cor; rotulo = texto; aceso = 0 a 1 |
| [jornal.mjs](objetos2d/jornal.mjs) | JORNAL aberto nas mãos. o={t:'manchete'}. 420 x 270, centro (0,0) |
| [lapis.mjs](objetos2d/lapis.mjs) | lapis, ponta para baixo em (0,0). mordido = 1 com marcas de dente; giro = graus |
| [mala-de-mao.mjs](objetos2d/mala-de-mao.mjs) | mala de mão marrom, no fim do braço direito |
| [marshmallow.mjs](objetos2d/marshmallow.mjs) | palito com marshmallow, de (x0,y0) na mão ate (x1,y1) na ponta |
| [microfone.mjs](objetos2d/microfone.mjs) | MICROFONE de reportagem com cubo colorido. o={t:'TV',c}. cabeça em cima (0,-90), mão em (0,60) |
| [miudezas.mjs](objetos2d/miudezas.mjs) | MIUDEZAS: coisas pequenas de mão. mi.caneca(), mi.colher(), mi.pao(), mi.laranjas(), mi.fita(), mi.giz(), mi.mapa(), mi.camera(), mi.papelBranco(), mi.brownie(), mi.cartaz(t,c), mi.travesseiro(), mi.caneta(), mi.notebook() |
| [mochila.mjs](objetos2d/mochila.mjs) | MOCHILA verde do protagonista, com o ziper quebrado. o={aberta:0..1, dentro:svg}. centro (0,0), 260 x 320 |
| [peixe.mjs](objetos2d/peixe.mjs) | PEIXE em pe, de cabeça para cima, com cara de quem nao entendeu; ponta do rabo em (0,0), ~190 de altura |
| [pintinho.mjs](objetos2d/pintinho.mjs) | pintinho sentado, de frente; base em (0,0), 170 px de altura. pose:{asa (graus), estica, giro, pulo, pisca, pia} |
| [prancheta.mjs](objetos2d/prancheta.mjs) | prancheta com ficha, centro em (0,0). vira = 0 a 1 (folha virando); costas:1 = vista por tras |
| [rosas.mjs](objetos2d/rosas.mjs) | BUQUE de rosas (monte com n flores). base em y=170 |
| [seringa.mjs](objetos2d/seringa.mjs) | seringa em pé, agulha para cima; centro do tubo em (0,0). cheio 0 a 1, cor do líquido |
| [skate.mjs](objetos2d/skate.mjs) | skate visto de lado, centro da prancha em (0,0), 760 px de ponta a ponta |
| [sorvete.mjs](objetos2d/sorvete.mjs) | sorvete de 4 bolas com cereja; ponta da casquinha em (0,0) |

## Objetos 3D (159)

| Arquivo | O que é | Opções |
|---|---|---|
| [abrigo-de-onibus.py](objetos3d/abrigo-de-onibus.py) | Abrigo de ponto de ônibus com banco e cartaz | `w=2.71` |
| [agua-do-aquario.py](objetos3d/agua-do-aquario.py) | Água em camadas, clara em cima e escura embaixo, sem depender de luz; vidro em y=0 | `dist=0` |
| [alavanca.py](objetos3d/alavanca.py) | Alavanca grande em pedestal; junta 'alavanca' (X, -40 = cima/ligada, 40 = baixo); placa = texto na frente | `placa='',cor='#e2452f'` |
| [alga.py](objetos3d/alga.py) | Alga comprida e ondulada | `h=3.4,c='#3fae6a',fase=0` |
| [areia-do-fundo.py](objetos3d/areia-do-fundo.py) | Fundo de areia do aquario, com ondas; vidro em y=0 | `-` |
| [armario-de-remedios.py](objetos3d/armario-de-remedios.py) | Armario branco com frascos coloridos; encosta em y=0 | `-` |
| [armarios-de-escola.py](objetos3d/armarios-de-escola.py) | Armarios de escola: fileira de n portas; frente em y=0; 1.75 m de altura | `n=6,c='#3f8fc0',c2='#e8a23a'` |
| [arvore.py](objetos3d/arvore.py) | Árvore de copa em bolas | `c='#5f9a34',k=1.4` |
| [aviao.py](objetos3d/aviao.py) | Avião de passageiros visto de lado; nariz para a esquerda | `c='#e8553f',motor='#2f8f86'` |
| [balde-de-milho.py](objetos3d/balde-de-milho.py) | Balde azul cheio de milho | `c='#5a78b8'` |
| [banco-de-concreto.py](objetos3d/banco-de-concreto.py) | Banco ou obstaculo de concreto pintado | `larg=2.6,c='#e8553f',c2='#ffc233'` |
| [banco-de-madeira.py](objetos3d/banco-de-madeira.py) | Banco comprido sem encosto | `w=2.3` |
| [banco-de-supino.py](objetos3d/banco-de-supino.py) | Banco de supino com suporte da barra. Pe do banco para a frente (-y), cabeça para tras (+y); h = altura do assento; barra apoiada nos ganchos em z = gancho, y = ys-.09 | `h=.30,comp=1.42,larg=.34,xs=.53,ys=.42,alto=1.95,gancho=1.02,ferro='#4e6a5c',estofo='#c9283f',placa='500',placaz=1.27` |
| [bandeirinhas.py](objetos3d/bandeirinhas.py) | Fio de bandeirinhas entre dois pontos | `a=(-2,0,2.4),b=(2,0,2.4),cores=('#e2452f','#ffc233','#2f8f86','#fff4e2','#e8487c')` |
| [barco-a-remo.py](objetos3d/barco-a-remo.py) | Barco a remo de tabuas sobrepostas (casco trincado), com bancos, cavernas, quilha e borda de madeira. Proa em -y; quilha em z=0; 3 m | `c='#d8402f',c2='#fbeed6',c3='#2b5c74',L=3.0,B=.66,A=.60,reparo=True` |
| [barco.py](objetos3d/barco.py) | Barco de pesca com cabine e mastro; linha da água em z=0 | `c='#e2452f',c2='#fff4e2',cabine=True` |
| [barra-de-peso.py](objetos3d/barra-de-peso.py) | Barra com anilhas em 3D, deitada no eixo X, centro da barra na origem. n = anilhas de cada lado (10 = 500 kg); livre = meia distancia livre; r = raio da anilha maior | `n=10,livre=.66,r=.30,l=.040,cor1='#3a3450',cor2='#4a4262',anel='#ffb02e',ponta='#ff6a2b',verga=.012` |
| [barraca-de-sopa.py](objetos3d/barraca-de-sopa.py) | Barraca de rua com balcao, prateleiras cheias, cartazes, lampadas e toldo; balcao em y=0 | `larg=3.0,c1='#e2452f',c2='#fff1da',acesa=True` |
| [barraca.py](objetos3d/barraca.py) | Barraca de lona com entrada aberta; luz=True acende por dentro | `c='#f0902e',aba='#e2703a',luz_dentro=True` |
| [barril.py](objetos3d/barril.py) | Barril de aduelas com aros de ferro e tampa de tabuas. Base em z=0 | `R=.27,H=.76,c='#a8683a'` |
| [boia-salva-vidas.py](objetos3d/boia-salva-vidas.py) | Boia salva-vidas com faixas e corda presa em volta. Encostada na parede: costas em y=0, centro em z=0 | `R=.27,r=.075,c='#d8402f',c2='#fbeed6'` |
| [bolhas.py](objetos3d/bolhas.py) | Coluna de bolhas subindo | `n=14,h=5.2` |
| [bolsa-redonda.py](objetos3d/bolsa-redonda.py) | Bolsa de viagem cilíndrica | `c='#c98a4e'` |
| [cacto.py](objetos3d/cacto.py) | Cacto de dois braços com flores | `h=3,c='#5f9a4a',flor='#e8577a'` |
| [cadeira-de-madeira.py](objetos3d/cadeira-de-madeira.py) | Cadeira de madeira com encosto, virada para -y; assento a .38 m | `cor='#e2603f'` |
| [caixa-de-ferramentas.py](objetos3d/caixa-de-ferramentas.py) | Caixa de ferramentas com tampa que abre | `c='#e2452f'` |
| [caixa-de-madeira.py](objetos3d/caixa-de-madeira.py) | Caixa de ripas com cantoneiras, alcas e pregos. Base em z=0, 0,66 x 0,46 x 0,38; dentro = 'lona' | None | `w=.66,d=.46,h=.38,c='#c08a50',dentro=None` |
| [caixa-termica.py](objetos3d/caixa-termica.py) | Caixa térmica com tampa | `c='#e8553f'` |
| [caixote.py](objetos3d/caixote.py) | Caixote de madeira; fruta = cor das frutas ou None | `fruta='#ff9a2e',c='#c98d4e'` |
| [cama-de-crianca.py](objetos3d/cama-de-crianca.py) | Cama de crianca com colcha; cabeceira em x negativo; colchao a .42 m | `c='#4a78b8',m='#c98545'` |
| [caminho-de-pedras.py](objetos3d/caminho-de-pedras.py) | Caminho de pedras irregulares, reto para o fundo | `comp=5.6` |
| [caneca.py](objetos3d/caneca.py) | Caneca com cafe | `c='#fff1da'` |
| [capim.py](objetos3d/capim.py) | Tufo de capim | `cor_='#6f9a5a'` |
| [cardume.py](objetos3d/cardume.py) | Cardume de peixinhos em volta do centro (x,y,z) | `n=34,c1='#bfe0f4',c2='#7fb0e0'` |
| [carrinho-de-sorvete.py](objetos3d/carrinho-de-sorvete.py) | Carrinho de sorvete com rodas, placa de picolés e potes | `corpo='#fff4e2',tampo='#e8553f',placa='#ffc233',W=1.286` |
| [carrinho-medico.py](objetos3d/carrinho-medico.py) | Carrinho de hospital com bandeja; tampo em z=.8 | `c='#4fa79f'` |
| [carro.py](objetos3d/carro.py) | Carro compacto de lado, frente para a direita (+x), janelas abertas para ver o motorista. Pecas longe* = lado de la | `c='#2f8fd0',c2='#fff1da'` |
| [carteira-escolar.py](objetos3d/carteira-escolar.py) | Carteira escolar com frente fechada e cadeira atras; tampo a .62 m; cor = plastico da cadeira; cadeira=False tira a cadeira | `cor='#e8a23a',cadeira=True` |
| [casa-de-fundo.py](objetos3d/casa-de-fundo.py) | Casa simples para vila ao longe; o corpo desce 6 m para encaixar em morro | `w=5,h=6,c='#f3dfbd',tel='#c9582f',fundo=6` |
| [casa.py](objetos3d/casa.py) | Casa de vila com porta, venezianas e floreiras; com loja=(toldo, parede, porta) vira comércio com toldo | `w=5.2,h=6.4,c='#e9a35c',ven='#2f8f86',loja=None,flor='#e8487c',tel='#c9582f'` |
| [castelo.py](objetos3d/castelo.py) | Castelo inteiro visto de fora, numa colina de pedra: torreao com portao, torres de telhado pontudo, janelas acesas e bandeiras; base em z=0, frente em -y, uns 5,5 m de altura | `cor='#8a2438',ouro='#e0a63c',telhado_='#4a3a8a',luzes=3.` |
| [cerca-branca.py](objetos3d/cerca-branca.py) | Cerca branca de quintal | `n=9` |
| [cerca-com-neve.py](objetos3d/cerca-com-neve.py) | Cerca de madeira com neve em cima dos postes | `n=9` |
| [chao-de-neve.py](objetos3d/chao-de-neve.py) | Chao de neve com montinhos nas laterais | `larg=50,fundo=45,caminho=4` |
| [coluna-de-castelo.py](objetos3d/coluna-de-castelo.py) | Coluna de salao de castelo com estandarte de coroa e tocha acesa; frente em -y | `h=6.,cor='#8a2438',ouro='#e0a63c',estandarte=True,tocha=True` |
| [compasso.py](objetos3d/compasso.py) | COMPASSO, a máquina que le receitas: base, coluna, nucleo aceso e braço que gira. Juntas: braço (Z), botao (Y, 0 a 270), agulha (Y). alerta=True acende a luz vermelha | `nucleo='#6fe6ff',alerta=False,forca=1.05` |
| [cone.py](objetos3d/cone.py) | Cone de transito; deitado=True para derrubado | `deitado=False` |
| [coral.py](objetos3d/coral.py) | Coral; tipo 0 = galhos, 1 = bolas, 2 = tubos | `tipo=0,c='#ff6a5a',k=1` |
| [despertador.py](objetos3d/despertador.py) | Despertador de duas campainhas | `c='#e2452f',h=3,m=0` |
| [devolve-bolas.py](objetos3d/devolve-bolas.py) | Máquina que devolve as bolas de boliche: corpo arredondado, boca de saída, trilhos, aro e grelha; quatro bolas em cima; tampo a .55 m. Frente em -y | `c='#2fa39a'` |
| [engrenagem.py](objetos3d/engrenagem.py) | Engrenagem deitada sobre a mesa | `r=.075,c='#ffc233'` |
| [entulho.py](objetos3d/entulho.py) | Monte de pedacos de parede quebrada | `n=26,raio=1.0,semente=2` |
| [escrivaninha.py](objetos3d/escrivaninha.py) | Mesa de estudo com gavetas; tampo a .62 m; w em metros | `w=1.3,c='#d99a55'` |
| [espuma.py](objetos3d/espuma.py) | Monte de espuma escorrendo para a frente | `n=80` |
| [estante-de-bolas.py](objetos3d/estante-de-bolas.py) | Estante de bolas de boliche: colunas de nichos; frente em -y, encosta em y=.42; n = colunas, linhas = alturas; semente muda as cores | `n=6,linhas=5,c='#d8322f',semente=1,p=.42,vazios=.05` |
| [estante-de-livros.py](objetos3d/estante-de-livros.py) | Estante cheia de livros coloridos; w, h em metros; n = prateleiras | `w=1.7,h=2.4,n=6,semente=1` |
| [estante-de-relogios.py](objetos3d/estante-de-relogios.py) | Estante verde com 18 relogios de tres tipos; encosta na parede em y=0 | `-` |
| [esteira-de-malas.py](objetos3d/esteira-de-malas.py) | Esteira de bagagem; largura l em metros | `l=5` |
| [estrada.py](objetos3d/estrada.py) | Asfalto com faixas; reta para o fundo (+y) | `comp=60,w=6` |
| [estrela.py](objetos3d/estrela.py) | Estrela de fogo macio com labaredas curtas; r em metros; f = brilho | `r=1.,c='#ffd35a',b='#ff9a2e',f=1.0` |
| [fachada-do-hospital.py](objetos3d/fachada-do-hospital.py) | Frente do hospital com janela aberta no meio, letreiro e cruz; janela em x=0, z=.75 a 2.45; parede em y=0 | `t='HOSPITAL',c='#f6ead9'` |
| [farol.py](objetos3d/farol.py) | Farol listrado sobre base de pedra | `c='#e2452f',c2='#fff4e2',andares=5` |
| [fio-de-luzes.py](objetos3d/fio-de-luzes.py) | Fio de lampadinhas entre dois pontos | `a=(-2,0,2.4),b=(2,0,2.4),n=22,cs=('#ffc04a','#ff6fa0','#5fd0ff'),r=.045,e=1.1,q=.5` |
| [florzinha.py](objetos3d/florzinha.py) | Flor pequena do campo | `c='#ff8fb0'` |
| [fogueira.py](objetos3d/fogueira.py) | Pedras e lenha; a chama e o desenho 2D objetos2d/fogo.mjs; acesa=True poe a luz | `acesa=False` |
| [frasco-de-molho.py](objetos3d/frasco-de-molho.py) | Frasco de molho com bico | `c='#e2452f'` |
| [frasco.py](objetos3d/frasco.py) | Frasco de vidro com uma receita acesa dentro; h = altura em metros; aceso = 0 a 1; rotulo = texto | `c='#7fe0ff',h=.2,aceso=1.,rotulo=''` |
| [fumaca.py](objetos3d/fumaca.py) | Coluna de fumaca em bolas; base em z=0 | `c='#c4c0dc',n=16` |
| [galaxia.py](objetos3d/galaxia.py) | Galaxia espiral de pontos acesos, em um só objeto; r em metros | `r=1.,c='#ffb8e6',b='#8fb8ff',semente=1,n=260,f=1.05` |
| [galinheiro.py](objetos3d/galinheiro.py) | Galinheiro de madeira com telhado e portinha que abre | `c='#c4513a'` |
| [guarda-sol.py](objetos3d/guarda-sol.py) | Guarda-sol listrado | `c='#e2452f',c2='#fff4e2',R=.80,alt=2.0` |
| [helicoptero.py](objetos3d/helicoptero.py) | Helicoptero de reportagem, nariz para a direita (+x); junta 'helice' gira (graus); origem no meio do corpo; farol no nariz | `c='#3f6fd0',c2='#fff1da',t='NEWS'` |
| [janela-de-galpao.py](objetos3d/janela-de-galpao.py) | Janela de caixilho com peitoril, moldura e vidro. Costas em y=0 (parede), base em z=0; l x a; luz = brilho do ceu no vidro | `l=1.0,a=.95,nx=3,ny=3,c='#fbeed6',luz_=1.1` |
| [janela-de-universo.py](objetos3d/janela-de-universo.py) | Janela oval de luz no ar; o miolo e plano e recebe a imagem de outro mundo; w e h em metros, centro em z=0 | `w=1.9,h=1.3,c='#8fe8ff',miolo='#0e0b2a'` |
| [jardineira.py](objetos3d/jardineira.py) | Caixa branca com arbusto | `-` |
| [lampiao-de-rua.py](objetos3d/lampiao-de-rua.py) | Lampião de rua antigo | `c='#23403f',aceso=.25` |
| [lanterna-de-camping.py](objetos3d/lanterna-de-camping.py) | Lanterna de camping acesa | `acesa=True` |
| [lanterna-de-papel.py](objetos3d/lanterna-de-papel.py) | Lanterna redonda de papel, acesa; centro em z=0 | `r=.15,c='#ff4a2e',e=2.2,p=6` |
| [letreiro-de-neon.py](objetos3d/letreiro-de-neon.py) | Letreiro de neon com texto trocável; base em z=0 | `t='SOPA',c='#3fe0e0'` |
| [lixeira.py](objetos3d/lixeira.py) | Lixeira verde de praca | `c='#3f9a5a'` |
| [lua.py](objetos3d/lua.py) | Lua cheia; r em metros, para ficar longe | `r=14` |
| [luminaria-de-mesa.py](objetos3d/luminaria-de-mesa.py) | Luminaria de mesa articulada, acesa; a lampada fica em (.2,-.05,.36) | `c='#e2452f',acesa=True` |
| [luminaria.py](objetos3d/luminaria.py) | Luminaria de teto acesa; ponta do fio em z=0 | `c='#2f8f86',aceso=True` |
| [maca.py](objetos3d/maca.py) | Maca de hospital com colchao, travesseiro, manta e rodas; colchao em z=.62, 2 m em x | `manta='#e8553f'` |
| [mala.py](objetos3d/mala.py) | Mala de viagem; faixa=1 tem duas cintas, faixa=0 tem frisos | `w=.72,h=.5,p=.3,c='#e8553f',c2='#7a3d5c',faixa=1` |
| [maquina-de-lavar.py](objetos3d/maquina-de-lavar.py) | Máquina de lavar de porta redonda; cor = painel; roupa=True mostra roupas no vidro | `c='#e8553f',roupa=True,tampa=False` |
| [mar.py](objetos3d/mar.py) | Água do mar com ondas leves; plano de 700 m | `perto='#23a6b0',longe='#2f79c4'` |
| [mesa-com-toalha.py](objetos3d/mesa-com-toalha.py) | Mesa com toalha xadrez que cai nos lados; tampo em z=.74 | `c='#5aa86a',c2='#2f7f5a',w=2.04,d=.8,z=.74` |
| [mesa-de-rocha.py](objetos3d/mesa-de-rocha.py) | Montanha de topo plano em camadas; r e h em metros | `r=24,h=34,sx=1.4` |
| [mesa-redonda.py](objetos3d/mesa-redonda.py) | Mesa redonda de praca com toalha; r = raio; tampo a .6 m | `r=.62,c='#fff1da'` |
| [monitor-cardiaco.py](objetos3d/monitor-cardiaco.py) | Monitor de batimentos em pedestal; apito = cor da linha | `c='#5fe0a0'` |
| [montanha-deitada.py](objetos3d/montanha-deitada.py) | Montanha que cresceu de lado: cone de pedra com neve na ponta, base em x=0, ponta em +x | `r=5.,h=13.,c='#a88ab8',semente=1` |
| [morro.py](objetos3d/morro.py) | Morro redondo; rx, ry e h em metros | `rx=58,ry=34,h=27,c='#7fae42'` |
| [motor-de-popa.py](objetos3d/motor-de-popa.py) | Motor de barco apoiado num cavalete. Base em z=0, frente em -y | `c='#2f7f86',c2='#fbeed6'` |
| [muro-pintado.py](objetos3d/muro-pintado.py) | Muro com pintura de discos e raios coloridos; frente em y=0 | `larg=18` |
| [ninho.py](objetos3d/ninho.py) | Ninho de galhos com tres ovos | `ovos=3` |
| [nuvem.py](objetos3d/nuvem.py) | Nuvem gorda; tamanho k=1 tem cerca de 70 m, para ficar longe | `k=1` |
| [onibus-por-dentro.py](objetos3d/onibus-por-dentro.py) | Ônibus por dentro, visto da frente para o fundo: bancos duplos em x=+-.72, fila j em y=1.1+1.05j (4 filas), banco do fundo em y=5.5; assento a .42 m; motorista em (-.72,-.35). n filas | `n=4` |
| [onibus.py](objetos3d/onibus.py) | Ônibus de cidade visto de lado, frente para a direita (+x), lado da camera em y=0; janelas vazadas para ver gente dentro (piso em z=.75); 8 m | `c='#f2b134',c2='#2f8f86',letreiro='TOWN LOOP'` |
| [painel-de-ferramentas.py](objetos3d/painel-de-ferramentas.py) | Painel de parede com ferramentas penduradas: serrote, martelo, chaves, alicate, trena e rolo de fita. Costas em y=0, base em z=0; l x a | `l=1.5,a=.86,c='#c79a62'` |
| [panelao.py](objetos3d/panelao.py) | Panela grande de cozinha | `c='#a9a4cc'` |
| [parede-com-janela.py](objetos3d/parede-com-janela.py) | Parede lateral direita com janela aberta para o sol; face interna em x=0 | `parede='#e9bd84'` |
| [pedestal-de-pedra.py](objetos3d/pedestal-de-pedra.py) | Torre redonda com parapeito de ameias; topo em z=0; r = raio; desce h metros | `r=4.2,h=30,c='#b3a3c9',abre=()` |
| [pedra-e-moita.py](objetos3d/pedra-e-moita.py) | Pedra ou moita baixa: tipo = pedra ou moita | `tipo='moita'` |
| [peixe.py](objetos3d/peixe.py) | Peixe listrado, virado para a direita; centro em z=0 | `c1='#ff7a2e',c2='#fff6e6',k=.5` |
| [pico-nevado.py](objetos3d/pico-nevado.py) | Montanha pontuda com neve; r e h em metros | `r=95,h=92,c='#8f93b8',neve='#eef0fb',s=.38` |
| [pilha-de-pizza.py](objetos3d/pilha-de-pizza.py) | Torre de caixas de pizza, uma por cima da outra; cada caixa tem .05 m | `n=20,semente=1` |
| [pinheiro-com-neve.py](objetos3d/pinheiro-com-neve.py) | Pinheiro com neve nos andares | `h=4.5,c='#2f7a62'` |
| [pinheiro.py](objetos3d/pinheiro.py) | Pinheiro de quatro andares | `h=5,c='#3f8a72',tr='#5a3a35'` |
| [pino.py](objetos3d/pino.py) | Pino de boliche; base em z=0, .38 m | `c='#fff6ea',faixa='#e2452f'` |
| [piso-de-lajes.py](objetos3d/piso-de-lajes.py) | Piso de lajes de pedra do cais | `larg=10,fundo=12,tons=('#d8c4a4','#cfb795','#dfcdb0','#c9b199','#d3bda0','#c4a98c')` |
| [pista-de-boliche.py](objetos3d/pista-de-boliche.py) | Pista de boliche de madeira encerada, reta para o fundo: frente em y=0, aproximacao ate y=falta, canaletas, setas e dez pinos; l = comprimento | `l=14.,falta=4.6,larg=1.06,pinos=True,semente=3` |
| [pista-de-concreto.py](objetos3d/pista-de-concreto.py) | Chao de placas de concreto; frente em y=0 | `larg=10,fundo=5` |
| [placa-de-museu.py](objetos3d/placa-de-museu.py) | Placa explicativa inclinada, em pedestal | `-` |
| [placa-de-onibus.py](objetos3d/placa-de-onibus.py) | Placa redonda de ponto de ônibus | `c='#2f6fb8'` |
| [placa-suspensa.py](objetos3d/placa-suspensa.py) | Placa amarela pendurada, com ícone de mala; texto trocável | `t='BAGAGEM'` |
| [planeta.py](objetos3d/planeta.py) | Planeta de brinquedo com mar, terra, gelo e nuvens; r em metros; quente = 0 a 1 (rocha acesa); luzes = cidades acesas; anel=True | `r=1.,quente=0,luzes=0,anel=False,semente=1,mar='#3f9ad0',terra='#6cc06a',nuvens=9,sub=6` |
| [planta-de-folhas.py](objetos3d/planta-de-folhas.py) | Vaso com folhas compridas | `c='#c9582f'` |
| [ponte.py](objetos3d/ponte.py) | Ponte em arco sobre o rio, ao longo de x; w = comprimento | `w=9.,l=2.2,c='#e07a5a'` |
| [porta.py](objetos3d/porta.py) | Porta de casa com batente; folha de .95 m; macaneta em x=.33, y=-.1, z=.82 (peca solta macaneta*) | `c='#2f8f86',macaneta=True` |
| [portao.py](objetos3d/portao.py) | Cerca branca com portao no meio; junta 'portao' abre (graus); frente em y=0; w metros de cada lado; cp = cor só da folha do portao | `w=3.2,h=.95,c='#fff6ea',cp=None` |
| [poste-de-amarracao.py](objetos3d/poste-de-amarracao.py) | Poste baixo de ferro para amarrar barco | `c='#3f3d63'` |
| [poste-de-fio.py](objetos3d/poste-de-fio.py) | Poste de madeira de estrada | `-` |
| [poste-de-praca.py](objetos3d/poste-de-praca.py) | Poste de praca com globo de luz | `h=4.2,c='#3f3d63'` |
| [prateleira-de-frascos.py](objetos3d/prateleira-de-frascos.py) | Estante alta com 112 frascos acesos (14 x 8); cheia = 0 a 1; vaga=[(coluna,prateleira),...] deixa esses lugares sem frasco | `cheia=1.,cols=14,lin=8,semente=3,forca=1.0,vaga=()` |
| [prateleira-de-oficina.py](objetos3d/prateleira-de-oficina.py) | Prateleiras de parede com latas, potes, caixas, livros e rolos. Costas em y=0, base em z=0; n = andares | `l=1.4,n=2,passo=.36,fundo=.24,semente=2,c='#a86a3c'` |
| [prateleira-de-sabao.py](objetos3d/prateleira-de-sabao.py) | Prateleira de parede com sete caixas de sabão; encosta em y=0 | `-` |
| [predio-de-brinquedo.py](objetos3d/predio-de-brinquedo.py) | Predio colorido de cantos macios com janelas; w, d, h em metros; noite=True acende janelas | `w=3.,d=3.,h=7.,c='#e8a08a',noite=False,semente=1` |
| [predio-noturno.py](objetos3d/predio-noturno.py) | Predio simples da noite com janelas acesas; frente em y=0 | `larg=6,h=12,c='#4a2a8f',acesas=.62` |
| [quadro-negro.py](objetos3d/quadro-negro.py) | Lousa verde com moldura e giz; w e h em metros; centro da base em z=0; riscos=True desenha contas | `w=3.2,h=1.25,riscos=True` |
| [rampa-de-skate.py](objetos3d/rampa-de-skate.py) | Rampa curva de skate, sobe para a esquerda | `c='#8f7fc4',w=3.8` |
| [rastro-de-pneu.py](objetos3d/rastro-de-pneu.py) | Rastro de pneu na neve, duas trilhas para o fundo | `comp=4.2` |
| [rede-de-pesca.py](objetos3d/rede-de-pesca.py) | Rede pendurada em dois ganchos, com boias. Costas em y=0, ganchos em z=0; l de largura, a de queda | `l=1.0,a=1.0,cores=('#f2a93b','#d8402f','#fbeed6'),c='#7fa79f'` |
| [relogio-casinha.py](objetos3d/relogio-casinha.py) | Relógio de mesa em forma de casinha | `c='#7a3fb0',h=8,m=0` |
| [relogio-de-parede.py](objetos3d/relogio-de-parede.py) | Relógio redondo de parede; h e m = horas e minutos | `h=3,m=0,c='#2f6f63'` |
| [relogio-de-pe.py](objetos3d/relogio-de-pe.py) | Relógio de pe com pendulo | `c='#a5522f',h=10,m=10` |
| [remo.py](objetos3d/remo.py) | Remo de madeira em pe: pa pintada para baixo, punho para cima. Pa em z=0, comprimento L, frente em -y | `L=1.9,c='#d8402f',c2='#fbeed6'` |
| [risco-de-luz.py](objetos3d/risco-de-luz.py) | Risco aceso no ar, a passagem para outro universo; h = comprimento (.3 = regua); w = abertura no meio; em pe, centro em z=0 | `h=.34,w=.05,c='#bff4ff',borda='#5ad0ff'` |
| [rolo-de-corda.py](objetos3d/rolo-de-corda.py) | Corda grossa enrolada no chao, com a ponta solta. Base em z=0 | `R=.22,r=.020,voltas=5.5,c='#dcb980'` |
| [saida-de-malas.py](objetos3d/saida-de-malas.py) | Caixa por onde a esteira sai, com tiras de borracha do lado esquerdo | `c='#2f8f86'` |
| [sala-da-relojoaria.py](objetos3d/sala-da-relojoaria.py) | Sala com piso de tabuas, lambri verde e vigas; centro na frente, parede do fundo em y=5,4 | `parede='#e9bd84',lambri='#4f8a7a'` |
| [sala-de-casa.py](objetos3d/sala-de-casa.py) | Sala de casa 7 x 5 m aberta na frente: janela, quadros, sofa, abajur e tapete; parede do fundo em y=4.8 | `parede='#f0b988',sofa='#5a78b8',com_sofa=True,h=3.2` |
| [sala-do-aquario.py](objetos3d/sala-do-aquario.py) | Sala do aquario: molduras do vidro e piso brilhante; vidro em y=8 | `-` |
| [sala-do-hospital.py](objetos3d/sala-do-hospital.py) | Quarto de hospital 6,8 x 5,6 m, aberto na frente. Pecas soltas: tijolo* (parede direita que quebra), laje (pedaco do teto que cai), racha* (rachaduras) | `parede='#f1e4d2',faixa='#4fa79f',tijolos=True,laje=True,racha=True` |
| [seringa.py](objetos3d/seringa.py) | Seringa deitada, agulha para a direita; cheio de 0 a 1; rotulo opcional | `c='#2f9bff',cheio=1,rotulo=None` |
| [tanque.py](objetos3d/tanque.py) | Tanque de guerra de brinquedo, canhao para a direita; base em z=0, 4,2 m | `c='#7f9a4a',c2='#56703c'` |
| [telescopio.py](objetos3d/telescopio.py) | Telescopio em tripe, apontado para cima; ocular em (0,-.42,.92) | `c='#c9563f',g=38` |
| [tigela-de-macarrao.py](objetos3d/tigela-de-macarrao.py) | Tigela de macarrao com ovo e palitinhos | `c='#2fb0a8'` |
| [tigela-gigante.py](objetos3d/tigela-gigante.py) | Tigela gigante de letreiro, para o telhado da barraca | `c='#e2452f'` |
| [toldo.py](objetos3d/toldo.py) | Toldo listrado com barra em ondas; frente em y=0, desce ate z=0 | `larg=2.8,c1='#e2452f',c2='#fff1da',n=11,d=1.35,h=.42` |
| [tora.py](objetos3d/tora.py) | Tora de madeira deitada, para sentar | `l=1.5,r=.2` |
| [torradeira.py](objetos3d/torradeira.py) | Torradeira de metal com duas torradas; junta 'mola' (0 a .12 m) levanta as torradas | `c='#cfd6e6'` |
| [torre-de-controle.py](objetos3d/torre-de-controle.py) | Torre de controle de aeroporto | `c='#e8553f'` |
| [trem-colorido.py](objetos3d/trem-colorido.py) | Trem de tres vagoes sobre trilho, ao longo de x; frente em +x | `n=3,c='#e2452f'` |
| [trono-de-pedra.py](objetos3d/trono-de-pedra.py) | Trono de pedra com almofada, virado para -y; assento a .42 m; cor = almofada; ouro = friso | `cor='#8a2f4a',ouro='#d9a03f',alto=1.75` |
| [trono-de-rei.py](objetos3d/trono-de-rei.py) | Trono de rei: encosto altissimo em pontas, almofada, braços largos; virado para -y, assento a .44 m; coroa dourada no alto | `cor='#8a2438',ouro='#e0a63c',pedra='#5b4a86',alto=3.0` |
| [tubarao-baleia.py](objetos3d/tubarao-baleia.py) | Tubarao-baleia pintado, 6,6 m, virado para a esquerda; centro em z=0 | `c='#3f62b0'` |
| [van.py](objetos3d/van.py) | Van antiga de frente, com bagageiro, esquis e mala no teto | `c='#e2452f',c2='#fff1da'` |
| [vaso-de-flor.py](objetos3d/vaso-de-flor.py) | Vaso com folhagem e flores | `c='#2f8f86',flor='#ff6a4a'` |

## Juntas e movimentos dos personagens (49)

Todo personagem tem pescoço, tronco, ombros, cotovelos, punhos, quadris, joelhos e tornozelos, com limites (`base/juntas.mjs`). Os pés ficam plantados no chão e a mão alcança um ponto dado. Sem `pose`, sai o desenho aprovado, sem mudança.

- Um movimento: `mecanica({x, y, k, pose: mover(dados, 'acenar', t)})`, com `t` em segundos.
- Vários emendados: `pose: atuar(dados, [[0,'andar',{d:1}],[2,'parado'],[2.5,'acenar']], t)`.
- Velocidade de quem anda ou corre, para o pé não escorregar: `velocidade(dados, 'andar') * k` pixels por segundo.
- `solta:1` na pose larga o que o personagem segura.
- Movimentos (`base/movimentos.mjs`, fases em `folha-movimentos.jpg`): `parado`, `falar`, `andar`, `correr`, `andarFundo`, `pular`, `acenar`, `apontar`, `pegar`, `entregar`, `empurrar`, `carregar`, `sentar`, `levantar`, `olharEmVolta`, `susto`, `surpreso`, `rir`, `chorar`, `pensar`, `cocar`, `comemorar`, `ombros`, `sim`, `nao`, `bravo`, `cair`, `tropecar`, `dancar`, `palmas`, `telefonar`, `comer`, `agachar`, `tremer`, `espirrar`, `dormir`, `chamar`, `digitar`, `subirEscada`, `virar`, `maosCintura`, `encolher`, `agacharPeso`, `erguer`, `supino`, `flexao`, `abdominal`, `barraFixa`, `segurar`.
- Expressões (`base/expressoes.mjs`): `neutro`, `serio`, `feliz`, `rindo`, `gargalhando`, `bravo`, `furioso`, `irritado`, `vergonha`, `lerdo`, `convencido`, `deboche`, `tedio`, `triste`, `chorando`, `cansado`, `sono`, `dormindo`, `assustado`, `surpreso`, `nervoso`, `alivio`, `curioso`, `pensativo`, `desconfiado`, `determinado`, `dor`, `nojo`, `piscadela`. Mais `pisca()` e `fala()`.
- Mãos: `solta`, `punho`, `aberta`, `aponta`, `joia`, `pinca`, `dois` (dois dedos), `apoia` (palma para cima, sustenta algo) ou um número de 0 (fechada) a 1 (aberta).
- De perto (`base/closes.mjs`): `perfil`, `manga`, `aponta`, `palma` (com `fecha`), `pernaPerto`, `meia`, `tenisPerto`.
- Bichos (`base/bichos.mjs`): `BICHO.lhama.andar(t)`, `BICHO.gaivota.voar(t)`, `BICHO.urso.acenar(t)`, `BICHO.pintinho.pular(t)` e outros.
- Conferência de tudo: `node base/teste-juntas.mjs`.

## Rosto, braço, som e câmera

- **Óculos e bigode são peças separadas** e acompanham o rosto: no personagem, `oculos:{r, cor}` e `bigode:{svg, vira}`. Nunca desenhar dentro do cabelo.
- `l` no braço (`bE:{..., l:1.2}`) estica; `so:'E'` ou `'D'` desenha só um braço, para passar na frente de um objeto.
- **Som por código:** `som/som.py` recorta gravações reais (sem efeito genérico) e mistura. Exemplo completo: `../gaivota/som/trilha.py`.
- **Câmera contínua:** `base/camera.py` (`Trilha`, `Zoom`, `confere`).

## Fichas de personagem

Saem em `fichas/<personagem>/`: `ficha.png` (frente, três quartos e 8 expressões), `pecas.png` e `pecas/<vista>/<expressão>/` com olho, sobrancelha e boca em arquivos soltos. Todas as peças têm o mesmo tamanho de quadro: empilhar já põe cada uma no lugar. Gerar: `node base/ficha.mjs mecanica`.

## Partes móveis dos objetos 3D

`pc = por('van', ...)`, depois `gira(pc, 'roda', 90)` ou `anima(pc, 'pendulo', lambda t: 9*math.sin(t*4), 48)`. `juntas(pc)` lista as do objeto. Balanço ao vento: `anima(pc, 'copa', vento(3), 48)`.

| Objeto | Juntas |
|---|---|
| alavanca | `alavanca` |
| alga | `base` |
| arvore | `copa` |
| aviao | `roda` |
| bandeirinhas | `bandeira` |
| barco | `casco` |
| caixa-de-ferramentas | `tampa` |
| caixa-termica | `tampa` |
| capim | `base` |
| carrinho-de-sorvete | `roda` |
| carro | `roda` |
| compasso | `agulha`, `botao`, `braco` |
| cone | `base` |
| coral | `base` |
| despertador | `minuto`, `hora` |
| engrenagem | `eixo` |
| estante-de-relogios | `minuto`, `hora` |
| esteira-de-malas | `correia` |
| galinheiro | `porta` |
| guarda-sol | `base` |
| helicoptero | `helice` |
| lampiao-de-rua | `base` |
| lanterna-de-papel | `fio` |
| letreiro-de-neon | `suporte` |
| lixeira | `tampa` |
| luminaria | `fio` |
| maquina-de-lavar | `porta`, `tambor` |
| panelao | `tampa` |
| peixe | `cauda` |
| pinheiro | `base` |
| pinheiro-com-neve | `base` |
| placa-suspensa | `cabo` |
| planta-de-folhas | `folhas` |
| portao | `portao` |
| relogio-casinha | `minuto`, `hora` |
| relogio-de-parede | `minuto`, `hora` |
| relogio-de-pe | `pendulo`, `minuto`, `hora` |
| saida-de-malas | `tiras` |
| torradeira | `mola` |
| tubarao-baleia | `cauda`, `nadadeira` |
| van | `roda` |
