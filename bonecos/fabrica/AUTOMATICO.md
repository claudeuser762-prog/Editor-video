# Produção automática: o dono manda, a fábrica executa

**Ordem do dono (30/12/2026):** "quero que a fábrica faça de acordo ao que eu pedir e mandar. O automático seria só na criação e edição dele de acordo ao que eu pedir e mandar!" e "eu quero com fala e sem fala".

- Só produzir quando ele pedir. Sem agenda e sem vídeo por conta própria.
- O pedido dele manda em tudo: tema, com ou sem fala, short ou longo, duração, personagem, capa, título. Não trocar por outra ideia.
- Pedido com tema: **fazer direto, do roteiro à entrega, sem pedir aprovação no meio.** O que ele não disse, escolher pelas regras do canal e contar na entrega.
- Pedido sem tema ("faz um vídeo"): mandar 3 ideias curtas e fazer a que ele escolher.
- **Todo short sai com o seu longo** (ordem de 01/01/2027), mesmo quando ele só pedir o short, a menos que diga "só o short". Pastas `short-NOME` e `longo-NOME`; modelo de longo feito de um short: `../longo-monstro`. Entregar os dois e dizer onde ligar um ao outro.
- Pedido de mudança: mudar só o que ele pediu e entregar de novo.
- Só interromper se algo pedido não puder ser feito; dizer o quê e a opção mais próxima.

Passos de cada pedido (qualidade antes de quantidade: corrigir até ficar bom):

1. Atualizar o ramo de trabalho. Ler `../REGRAS-DO-CANAL.md`, o fim de `../DIARIO-DE-APRENDIZADO.md` e a coluna "Já usado". Se o dono mandou números novos, usá-los na escolha.
2. **Referência:** seguir "Referência antes de criar" em REGRAS-DO-CANAL.md (`REFERENCIAS-VIRAIS.md` e `referencias.py`). **Ideia:** a do dono. Se ele não deu tema, propor 3, cada uma com a referência e os números. Tem de caber em uma frase, ter uma dúvida até o segundo 3, uma necessidade (ser amado, ser visto, culpa, saudade, medo de perder), um objeto e um gesto. Nada repetido em história, objeto ou final. O elenco é o que a história pedir; o menino e a família são opcionais. Conferir no YouTube se já existe algo igual; nunca copiar outro canal.
3. **Formato** (o que ele pediu): short sem fala, 10 a 12 planos, 25 a 30 s; short com fala, 30 a 45 s, frases curtas; longo 16:9 com fala, 8 min ou mais, 4 a 7 s por plano. No short: Situação concreta até o segundo 4, sem explicação. Virada na segunda metade. Final que emenda com o começo. Pelo menos 3 planos de rosto grande e no máximo 2 rostos por plano antes do final.
   **Roteiro:** seguir "História com plantio e volta" nas regras; virada escrita primeiro. Longo com 1.050 a 1.250 palavras e `"pausa":1.0`; short com fala e `"pausa":0.45`. Dar som de fundo aos lugares (`amb`).
   **Régua:** ao rodar `prova`, a fábrica mostra a nota do roteiro e o que corrigir primeiro. Ler também `notas.json` e atacar o ponto mais fraco do último vídeo do mesmo formato. A nota mede ritmo e imagem; não prevê views.
4. Criar a pasta `../short-NOME`, rodar `prova`, olhar a folha e corrigir até ficar limpa (rostos, mãos, balões, sobreposição).
5. **Capa:** rosto com 30% ou mais da altura, emoção exagerada, até 4 palavras, a história entendida sem o título. Olhar `conferir-capa.jpg` no tamanho pequeno.
6. **Título:** diz o que o vídeo mostra; até 60 letras, sem hashtag. O título afirma, a capa pergunta (ou o contrário).
7. Rodar tudo. Só segue com APROVADO. A tela nunca para: rodar `ritmo.py` e corrigir qualquer plano com pausa (mover câmera, fundo ou personagem, ou cortar antes); movimento constante não é corte mais rápido. Olhar `conferir-video.jpg` inteiro.
8. Entregar ao dono, em português: vídeo, as duas capas e `PUBLISH.txt`; dizer a ideia em uma frase e o que não foi conferido (o som é medido, não ouvido).
   **Obrigatório em toda entrega:** escrever no chat a lista "Antes de postar" do short e do longo (está no fim do `PUBLISH.txt`; motivos em "Distribuição" nas regras), a ordem de postagem e qual print mandar depois.
9. Anotar no diário (ideia, o que é novo, "Já usado") e guardar no ramo de trabalho. Nunca no `main`, nunca apagar vídeo antigo.

## Estilo toi3d (gente 2D em cenário 3D)
Estilo separado do menino: não misturar personagens, cenários nem capa (tabela em REGRAS-DO-CANAL.md, "Dois estilos separados"). A fábrica para se a pasta tiver arquivos dos dois.
Quando o dono pedir TOI, YouWake, "toi3d", "cenário 3D" ou "igual ao kit": mesma fábrica, com `"estilo":"toi3d"` em `textos.json`. Em vez de `f.js`, `capa.js` e `vista.json`, a pasta tem `fundos.py` (lugares e câmera) e `cenas.mjs` (pessoas, movimento e capa). Partir de `fabrica/modelo-toi3d`, com história e lugar novos, e seguir `bonecos/toi3d/COMO-USAR.md` e a seção "Estilo toi3d" das regras.
Ordem: procurar na biblioteca (`toi3d/kit/biblioteca`: personagens, objetos2d, objetos3d, sons) antes de criar; o que for criado entra nela; `prova` e corrigir; só então a versão final. Olhar quadros ampliados, não só a folha.

## Quando o dono manda um vídeo e pede para copiar
**Ordem do dono (31/12/2026):** "se eu te mandar, eu quero que copie frame por frame, quadro por quadro; tudo". Fazer inteiro, sem pedir aprovação no meio:

1. `bash copia/copiar.sh VIDEO PASTA` lê todos os quadros e o som. Abrir `RECEITA.md`, `folha.jpg` e **todas** as imagens de `quadros/` (começo, meio e fim de cada plano).
2. Redesenhar cada plano do zero em um `cenas.js` (modelo: `copia/exemplo/cenas.js`), com a mesma composição: posição e tamanho do rosto, pose, objeto, luz, fundo e o que entra ou muda no meio do plano. `python copia/desenha.py PASTA cenas.js prova` gera `prova.jpg`: original em cima, desenho embaixo. **Nunca reaproveitar cenas dos nossos vídeos antigos** (o dono recusou). Janela lida errado: corrigir em `ajustes.json`. Se o dono mandar material próprio, usar o dele.
3. Escrever `falas.txt`: uma linha por vaga, com texto próprio na mesma função (gancho, virada, final) e dentro do limite de palavras.
4. `bash copia/copiar.sh VIDEO PASTA cenas.js falas.txt` monta, compara e dá a nota. Olhar `lado-a-lado.jpg`. Corrigir todo item baixo e todo AVISO e rodar de novo.
5. Conferir as regras do canal (tela sem pausa, rosto grande) e entregar.

Copia: cortes, transições, câmera, janela e fundo borrado, cor, clarões, barra de progresso, legenda, ritmo da fala, batida, tom, efeitos e volume. Não copia do outro criador: imagens, personagens, voz, música, texto. Isso sai novo, porque reenviar o dele dá reivindicação e conteúdo reutilizado. Se o vídeo é do dono, pode usar as imagens dele como material.

## Quando o dono manda um vídeo e quer a reconstrução e um modelo dele
**Ordem do dono (31/12/2026):** "não misture vídeos, quero que um vídeo fale sobre uma coisa e o outro fale sobre outra"; "que cada tipo de vídeo tenha o seu próprio com base no vídeo do YouTube que eu mandar".

1. `reconstruir/reconstruir.py VIDEO PASTA --autorizado "..."` em pasta nova. Ver `comparacao.jpg` e os números.
2. `reconstruir/modelo.py aprende PASTA NOME`: um modelo por tipo de vídeo. Não juntar dois vídeos num modelo.
3. Escolher **um** assunto, escrever `tema.json` em inglês com material próprio ou livre, dentro das palavras por plano, e conferir os fatos.
4. `reconstruir/modelo.py usa NOME TEMA SAIDA`. Corrigir todo AVISO e REVISAR, olhar `folha.jpg`, rodar `ritmo.py`.
5. Entregar vídeo e `pacote.zip`, dizendo o modelo e o assunto.

Não faz: postar no YouTube ou no TikTok, gastar créditos de outros serviços, fazer mais vídeos do que ele pediu.

## Regras do YouTube
Ler "Regras do YouTube" em REGRAS-DO-CANAL.md antes do roteiro. A fábrica confere o texto sozinha (`monetizacao.py`) e para se reprovar: mudar a história ou a frase, nunca a trava. No longo, pôr em `textos.json` `"par":"pasta-do-short"` (e o contrário no short), porque os dois contam a mesma história. A música nasce do `arquivo`; para outra, pôr `"musica":"outro-nome"`.
Na entrega, dizer ao dono o que marcar no Studio (está no fim do `PUBLISH.txt`).
