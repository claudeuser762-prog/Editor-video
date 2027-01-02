# Regras do canal (aprovadas ou pedidas pelo dono)

- Estilo aprovado: personagens, cenários, edição e humor de `filme-forca-en`. Manter.
- **Só existem dois estilos: o do menino (canal principal) e o TOI (YouWake). Nunca criar um terceiro sem o dono pedir.** "Não se limite" vale para tema, história, personagem e lugar, não para o estilo. Antes de produzir, pôr uma cena de teste ao lado de um vídeo aprovado (`longo-monstro`, `longo-frio` ou um do TOI): se não parecer do mesmo canal, refazer antes de seguir. No estilo do menino: ele conta no passado e em primeira pessoa, noite e cores roxas, a casa e a família aparecem em algum momento, e a tela não tem medidor nem placar.
- Idioma: tudo em inglês (narração, tela, capa, textos). Medidas americanas.
- Retorno do vídeo 1 (2:58, 60 planos, corte a cada ~3 s): "muito acelerado e muito curto".
- Próximos vídeos:
  - Duração: 8 a 10 minutos.
  - Ritmo: planos de 4 a 7 s, com pausa depois de piada e de momento emocional. Rápido só em montagem.
  - Narração mais calma, com respiro entre as frases.
  - Mais história: um objetivo, um problema que cresce, relações entre os personagens, virada e final que fecha o começo.
  - Uma pergunta em aberto a cada ~60 s, para dar vontade de continuar.
- Nenhuma fala entra sem passar em `audita.py` (conferência palavra por palavra na mixagem final).
- Vídeo 2 (`filme-sono`, 8:08, 106 planos, média 4,6 s): primeiro feito com estas regras. Falta o retorno do dono.
- Objetos (papel, relógio, balão, escada) não podem cobrir o rosto de quem está em cena; conferir na folha de quadros.
- Conferir as folhas em três pontos de cada plano (começo, meio e fim), não só no meio.
- Palavra isolada ("No.", "Yes."): gerar variações de voz e ficar com a que o transcritor entende sozinha.
- A pálpebra acompanha a sobrancelha (`ba`): use `ba` negativo na esquerda para tristeza, positivo para raiva.

## Padrão de retenção (pedido pelo dono: vale para todo vídeo e short novo)

1. **Gancho imediato:** abrir com a pergunta e a imagem mais forte já na tela. Sem introdução, logo ou saudação.
2. **Escalada:** cada etapa maior que a anterior, com contador na tela (dia, peso, noite), até o extremo.
3. **Virada:** quando a fórmula começaria a cansar, uma frase muda o rumo (ex. já usado, não repetir: "there's one part nobody warns you about"). No short, perto de um terço; no longo, antes da metade.
4. **Emoção:** um personagem querido e um objeto simples (a irmã, o ovo) dão motivo para se importar, além da piada.
5. **Troca visual frequente:** no short, cena nova a cada ~3 s em média. No vídeo longo vale o ritmo de 4 a 7 s acima, com movimento dentro do plano.
6. **Legendas grandes:** no short, palavra falada em destaque, fora da área dos botões, sem cobrir rosto. No longo também (pedido pelo dono): legenda queimada embaixo, uma linha, palavra falada em amarelo (`filme-nao/leg.py` e `leg_ass.py`), mais o `.srt`. Placas e textos da cena não podem ficar nessa faixa nem ir para cima dos rostos.
7. **Final rápido:** terminar na piada ou na imagem final, sem despedida. No longo, a tela final vem logo em seguida.
8. **Capa de contraste:** duas ideias opostas (como DAY 1 x DAY 78, já usada), entendida em um segundo. Rosto grande com emoção forte, texto curto, sem cobrir o rosto por acidente, proporção natural, margem nas bordas.

### Atrair (antes do clique e nos primeiros segundos)

9. **Ideia antes do roteiro:** o tema tem de caber em uma frase "What if..." que qualquer pessoa entende e quer responder. Se precisa de explicação, trocar o tema.
10. **Título e capa primeiro:** escrever 3 títulos e 2 capas antes do roteiro. A capa não repete o título: um pergunta, o outro mostra.
11. **Promessa cumprida logo:** o que a capa e o título prometem aparece na tela nos primeiros 5 s (short: no primeiro segundo). Nunca prometer o que o vídeo não mostra.

### Reter (meio do vídeo)

12. **Pergunta central aberta:** plantar no começo uma dúvida que só o final responde. No longo, abrir outra menor antes de fechar a anterior.
13. **"Mas" e "por isso", não "e depois":** cada cena acontece por causa da anterior. Cena que pode sair sem fazer falta sai.
14. **Custo crescente:** todo ganho traz um problema novo e mais pessoal. Só ficar maior não basta.
15. **Quebra de padrão:** no longo, a cada 45 a 60 s mudar algo de verdade (lugar, música, tom, silêncio, formato da cena). No short, pelo menos duas vezes.
16. **Contraste de ritmo:** alternar movimento grande e pequeno, e baixar a música antes do momento emocional. A imagem nunca para (ver "Nunca parar a tela"). Não acelerar tudo.
17. **Som com função:** efeito no instante da ação e música que muda na virada. Nunca encobrir a voz.
18. **Piada recorrente:** um detalhe que volta 3 vezes e muda na última (a escova número 11, o ovo 312).

### O que prende (princípio do dono, 29/12/2026: conferir em todo vídeo)
"O que prende as pessoas são os primeiros 3 segundos, efeitos sonoros, efeitos visuais, estímulos visuais e auditivos, algo que mexe emocionalmente, e o que liga o interesse ou a busca da pessoa por alguma necessidade ou resposta para alguma dúvida."
Preencher antes de produzir. Se faltar um item, não está pronto:
- **0 a 3 s:** qual imagem estranha ou emocional já está na tela? O que se mexe? Que som toca no primeiro meio segundo?
- **Dúvida:** qual pergunta a pessoa faz na cabeça até o segundo 3? Em que segundo ela é respondida (perto do fim)?
- **Necessidade:** com que sentimento ou situação da vida dela isso conversa (ser amado, ser visto, culpa, saudade, medo de perder)?
- **Som:** cada ação visível tem seu efeito. Sem buraco de som nos primeiros 15 s; silêncio só de propósito, antes da virada.
- **Imagem:** a cada 2 a 3 s algo muda (rosto, objeto, plano, luz). O efeito serve à história; efeito sem motivo cansa.
- **Emoção:** um gesto entre duas pessoas, com rosto grande.
- **3 a 15 s:** o gancho não basta. A situação seguinte tem de aumentar a dúvida, nunca explicar.

### Não parar para explicar (medido no short da mãe, 29/12/2026)
- Entre os segundos 4 e 13 a curva caiu cerca de 50 pontos: a abertura de ação foi trocada por explicação e por "9 HOURS EARLIER". Depois da primeira piada, quase não caiu.
- Em short: a primeira situação concreta começa **até o segundo 4**. Regra, número ou contexto entram durante a ação, em uma frase de até 2 s.
- Evitar "horas antes" em short. Se a abertura mostra perigo, continuar nele.
- Antes de produzir, marcar no roteiro o segundo da primeira piada ou virada. Passou de 4 s, cortar.

### O primeiro quadro e o segundo 4 (medido na mãe nas fotos, 01/01/2027)
- Só 32,8% continuaram assistindo. **Primeiro quadro:** um rosto grande, no máximo duas pessoas e algo visivelmente errado ou em perigo. Nunca grupo posando.
- **O título da tela abre a pergunta e não conta a resposta.**
- **Entre 4 e 10 s, cada plano traz uma informação nova.** Não provar três vezes o que o título já disse. A primeira virada vem até o segundo 5.
- Meta do próximo short: mais de 60% continuando, e queda menor que 25 pontos entre 4 e 10 s.

### Nunca parar a tela (pedido do dono, 31/12/2026)
"Busque manter o vídeo sem parar, pois é na pausa que as pessoas saem." Vale para todo vídeo.
- **Sempre algo se move:** ambiente vivo em toda cena (neve, folhas, vaga-lumes, luzes, raios girando), câmera que nunca trava e personagem que respira ou gesticula.
- **A ação começa no primeiro instante do plano:** balão ou som até 0,25 s. Nada de esperar para a cena acontecer.
- **Cortar quando a ação acaba.** Em short, 1,4 a 3 s por plano. No longo, manter 4 a 7 s (ritmo que o dono pediu), com movimento dentro do plano.
- Emoção pode ser calma, mas não parada: aproximar o rosto, lágrima caindo, fio tremendo.
- Foto, mapa ou texto na tela também se mexe: aproximação, objeto entrando, luz passando.
- **Medido pela fábrica:** `ritmo.py` mostra cada plano; `confere.py` reprova short com 0,5 s ou mais quase parado (1,5 s no longo).

### Prender até o fim

19. **Melhor cena guardada:** a imagem mais absurda fica nos últimos 15%, e o começo dá só uma pista dela.
20. **Sem sinal de fim:** nada de "so, in the end" ou resumo. A última informação importante vem na última fala.
21. **Final que volta ao começo:** no short, a última cena combina com a primeira, para repetir bem. No longo, o final responde à pergunta central.
22. **Próximo passo:** no longo, a tela final indica um vídeo ligado ao tema. No short, usar "Vídeo relacionado". No comentário fixado, uma pergunta fácil de responder.

### Aprender com os números

23. **Um teste por vez:** mudar só uma coisa entre vídeos (duração, abertura ou capa) e anotar aqui o resultado. Primeiro teste sugerido: short de 30 a 40 s contra o de 59 s.
24. **Ler a queda:** com os dados do Studio, achar o segundo em que a curva cai, ver que cena é e escrever aqui o que evitar.

### Limites

- Sem isca falsa, pedido de inscrição no meio da história ou suspense que não se resolve.
- Se uma regra atrapalhar a história ou deixar o vídeo acelerado, vale a história.

Antes de entregar, conferir todos os itens um a um e dizer ao dono se algum ficou de fora e por quê.
São práticas conhecidas, não garantia de resultado: quando houver dados do YouTube Studio, eles mandam mais que esta lista.

## O motor do vídeo (referência enviada pelo dono)

Fonte: "Estudei 2.609 Canais Pequenos Que Explodiram e Não Foi Sorte", Lobianco Dark, transcrição enviada pelo dono. Números são os ditos no vídeo, não conferidos.

**O que ele ensina**
- O assunto é a casca; o **motor** é o que faz clicar. "O que rolava nas obras dos anos 70. Hoje você seria demitido": o motor é "hoje você seria demitido" (425 mil). "50 coisas esquecidas das obras dos anos 70" tem o assunto e não tem motor (15).
- Quem cresce acha o motor, guarda o motor e troca a **peça**. "E se você nascesse com QI infinito" (817 mil) e depois "com disciplina infinita" (337 mil).
- Outro motor: uma coisa estranha repetida por anos (moletom com peso, 60 mil; olhos vendados, 275 mil).
- **Armadilha:** trocar pai por avô e 15 anos por 10 é pintar a mesma peça de outra cor (4 mil contra 96 mil). Quem chega primeiro é lembrado.
- Concorrência é bom sinal: nicho que ninguém faz pode ser ideia que ninguém quer ver.
- Não é garantia, é probabilidade. E canal novo leva alguns dias para engrenar.

**Passo a passo antes do roteiro**
1. **Achar:** pesquisar o tema (pode ser genérico), filtrar por esta semana, abrir o canal e comparar inscritos com views. Canal pequeno com vídeo grande é o que serve.
2. **Motor:** escrever em uma frase, sem o assunto. O motor tem de aparecer no título.
3. **Peça:** algo que todo mundo tem e quase ninguém usa direito (ex. dele: a mão esquerda).
4. **Teste do "já vi":** quem viu o original vai sentir que já viu o nosso? Se sim, trocar a peça. Procurar também se a peça já foi feita.
5. **Vale gravar?** Três respostas "sim": tem gente querendo ver esse motor; canal pequeno consegue entrar; mais de um canal conseguiu.
6. **Virar cena:** começar pelo desastre cotidiano e concreto (a pasta de dente vai parar na testa) e só depois mostrar os anos passando.
7. **Se der certo no nosso canal:** repetir o motor com outra peça logo em seguida, história nova e regras de "Sem repetição" valendo.

Nunca copiar roteiro, frase, personagem ou arte. Views e inscritos: pedir prints ao dono quando não der para ver daqui.

## Os 6 fatores das visualizações (tabela enviada pelo dono)

Usar duas vezes: antes do roteiro (coluna 2) e quando houver números do Studio (coluna 3).

| Fator | Antes de fazer | Se o número vier ruim |
|---|---|---|
| Idioma | tudo em inglês, inclusive o idioma marcado no Studio; piada que não dependa do Brasil | público fora do alvo em "Geografia": rever título, tags e idioma marcado |
| Interesse pelo assunto | passo "Achar" e "Vale gravar?" do motor do vídeo; anotar os vídeos que comprovam | poucas impressões mesmo com clique e retenção bons: trocar o tema, não a edição |
| Retenção | padrão de retenção, regras 1 a 22 | achar o segundo da queda e a cena (regra 24) |
| Satisfação | o final responde à pergunta do título; a pessoa sai com uma emoção ou ideia; pergunta fácil no comentário fixado | retenção boa e poucas curtidas ou comentários: melhorar o final e a relação com os personagens |
| Título e capa | regras 8 a 11; comparar em 240 px | muitas impressões e poucos cliques: trocar só a capa; depois, só o título |
| Concorrência | pôr a capa ao lado de 5 capas reais do mesmo tema: cor, rosto ou ideia tem de se destacar; dizer em uma frase o que o nosso tem que os outros não têm | clique cai quando o alcance aumenta: rever o que nos diferencia |

Um número ruim sozinho não prova a causa: comparar com os outros vídeos do canal e mudar uma coisa por vez (regra 23).

## Proteger a monetização (segundo vídeo do Lobianco Dark, transcrição enviada pelo dono)

Regras conferidas nas páginas de ajuda do YouTube (políticas de monetização, answer/1311392) em 28/12/2026. Os números do vídeo (265 respostas: 138 repetitivo, 109 insatisfatório, 14 reutilizado) são os ditos por ele, não conferidos.

**O que a regra oficial diz**
- Repetitivo: parece feito com modelo pronto, ou cansa quem assiste a vários vídeos do canal em seguida. Exemplo proibido: personagens na mesma situação, várias vezes, com o mesmo desfecho.
- Permitido: mesma abertura e encerramento, desde que a maior parte do conteúdo mude; série em que cada vídeo tem história, foco ou conceito próprio.
- A revisão olha tema principal, mais vistos, mais novos, maior parte do tempo assistido, títulos, capas, descrições e a seção "Sobre". Conta o conjunto, não um vídeo.
- Suspensão pode atingir todos os canais da pessoa.

**Teste dos 10 vídeos (obrigatório antes do roteiro e antes de entregar)**
"Quem assistir a 10 vídeos seguidos viu 10 vídeos ou viu um vídeo 10 vezes?"
1. Resumir cada vídeo do canal em uma linha: situação, problema, desfecho. Se dois resumos servem um para o outro, mudar a história.
2. Pôr títulos e capas do canal lado a lado. Daqui em diante, não mais que 2 títulos seguidos com o mesmo começo ("What If You...") nem 2 seguidos com "for 10 Years". O motor pode voltar; a forma do título e a história, não.
3. Lista de "Sem repetição" cumprida: trocar poder, cenário ou cor não basta.

**Promessa entregue:** o que a capa e o título mostram acontece no vídeo.

**Um idioma por história:** não publicar a mesma história traduzida em outro canal (a força existe em português e em inglês: publicar só a inglesa). Segundo o vídeo, isso derrubou canais; a página oficial não cita tradução. Para outros idiomas, usar as faixas de áudio e a dublagem do próprio YouTube.

**Formatos proibidos aqui:** lista de curiosidades sobre imagem pronta, frase sobre vídeo em loop, compilação, voz lendo post dos outros, resgate encenado, trailer falso, a mesma história com nomes trocados.

**Provas de autoria:** guardar em cada pasta plano, roteiro, desenhos e versões. Suspensão marcada: 7 dias para enviar o vídeo de contestação. Já suspenso: 21 dias para contestar ou 90 para pedir de novo. O dono lê e aprova o roteiro e participa das escolhas: participação verdadeira, nunca simulada.

**Aviso de IA:** desenho claramente irreal não precisa do aviso de conteúdo alterado; imagem ou voz realista que possa enganar precisa.

## Alcance em vários idiomas e método (vídeo da Techfire Co., transcrição enviada pelo dono)

Números ditos no vídeo, não conferidos: canal francês de "e se..." com 1 mês, 33 vídeos e 343 mil inscritos. Só em francês, cerca de 400 mil views por vídeo; com faixas em outros idiomas, cerca de 5 milhões. No mesmo dia: dublado 3,3 milhões, só francês 238 mil. O próprio autor avisa que os temas mudaram junto, então a dublagem não está provada como causa. A dublagem automática dele não ajudou (184 views em um dia).

**Conferido na ajuda do YouTube (28/12/2026; answer/13338784, 15569972 e 4792576)**
- Um vídeo ou Short pode ter várias faixas de áudio próprias; a pessoa ouve no idioma dela. Exige "recursos avançados" na conta e o Studio no computador.
- Título e descrição traduzidos aparecem na busca de quem fala o idioma. Miniatura por idioma: só em vídeo longo.
- Vídeo sem fala não recebe dublagem automática, e nem precisa.

**O que fazer**
1. O original continua em inglês. Tradução é um extra no MESMO vídeo, nunca outro canal nem novo envio.
2. Todo vídeo sai com `TRANSLATIONS.txt` (título e descrição em 8 idiomas). Tradução feita por IA: avisar o dono.
3. Tema que funcione em qualquer país; pouco texto na tela.
4. Vídeo longo: só fazer dublagem própria depois de um vídeo mostrar bom resultado, e testar um idioma primeiro (espanhol).

**Roteiro e atuação**
- Escrever o final primeiro e depois esconder as pistas no começo. A pista parece piada e volta com outro sentido no fim.
- Mostrar o número na tela em vez de dizer que é rápido, grande ou forte.
- Metade das frases com até 6 palavras.
- Atuação pequena também vale: cabeça inclina 6 graus e uma sobrancelha sobe.
- Conferir antes de entregar: cor desbotada, contorno acinzentado, cabeça cortada.

**O que NÃO adotar:** plano novo a cada 1,6 a 1,9 s e 233 palavras por minuto. O dono achou o nosso vídeo de 3 s por plano "muito acelerado"; vale o ritmo de 4 a 7 s nos longos. Também não usar a história da mãe que revive o mesmo dia nem a da avó que treina em segredo: já foram feitas.

## Horas e monetização (vídeo do Ranny, transcrição enviada pelo dono)

Conferido na ajuda do YouTube em 28/12/2026 (72851, 12843009, 6388789, 6175006, 9228390).
- **Até 31/01/2027:** 1.000 inscritos e 4.000 horas em 12 meses, ou 10 milhões de views de Shorts em 90 dias.
- **A partir de 01/02/2027, para canais novos:** 1.000 inscritos e 8.000 horas em 365 dias, ou 20 milhões de views de Shorts em 90 dias. Quem já está no programa não é afetado.
- Views no feed de Shorts não somam horas. Papel de cada formato: o short traz gente, o longo soma horas.
- **Longo com 8 minutos ou mais** pode ter anúncio no meio. Só passar de 8 se a história aguentar.
- **Tempo assistido vale mais que duração.** Os dois exemplos dele: 44 mil views com 2.000 h dão cerca de 2:44 por pessoa em um vídeo de quase 7 min (39%); com 700 h, cerca de 57 s em um de 5 min (19%). A diferença foi a retenção, não os 2 minutos a mais.
- **Tela final em todo longo:** reservar de 5 a 20 s no fim com espaço livre para o próximo vídeo; o vídeo precisa ter 25 s ou mais. No short, usar "Vídeo relacionado" apontando para o longo.
- **Tema com procura:** ler comunidades do Reddit sobre família, infância e "what if" para achar sentimentos que se repetem. Usar só o tema. Nunca copiar relato, frase ou história de alguém.
- **Original sempre:** não copiar vídeo de outro canal.
- **Live:** não usar agora. No celular pede 50 inscritos, e as contas dele supõem 50 pessoas assistindo o tempo todo. Não colocar vídeo repetido em loop como live.
- Erro do vídeo: o prazo das horas é de 12 meses, não de 3. Os 90 dias são só para views de Shorts.
- Não conferido: ganhos dele e os 10% de cliques na tela final.

## Direção de cena (pacote da TechFireco enviado pelo dono, adaptado ao canal)

Pacote guardado em `referencias/what-if-story-video/`, só para consulta.

**Antes de escrever cada cena, responder**
1. No que o público acredita agora?
2. O que o próximo plano mostra que muda essa crença?
3. Qual ação física, uma só, mostra isso?

Se não houver resposta para a 2, a cena sai.

**Ordem da história (usar só as partes que servirem)**
Pergunta para "você" → teste pequeno → alguém entende errado em público → prova física → exceção → o mesmo objeto volta com outro significado. Escolher primeiro o objeto-prova e o final.

**Revelação, nesta ordem**
1. A imagem entra antes da informação: mostrar o objeto cerca de meio segundo (12 a 16 quadros) antes do número ou da palavra.
2. Um único sinal forte por revelação: ou zoom, ou som, ou texto. Não os três juntos.
3. A música baixa ou some antes da exceção.
4. Depois da prova, o rosto: **olhos primeiro, sobrancelhas em seguida, boca por último**. Só então a consequência.
5. Quando a frase é forte, a voz sozinha faz a piada.

**Atuação**
- Sobrancelhas fora de sincronia (uma sobe, a outra espera) mostram dúvida.
- Marcar em separado: piscada, olhar, sobrancelha, fim do sorriso, boca fechando.
- Movimento só quando a fala ou a ação pede. Vergonha muda a cor do rosto; medo, não.

**Corte e enquadramento**
- Cortar no fim de uma ideia. A fala pode terminar sobre a imagem seguinte.
- Plano de objeto pode durar 4 a 5 s se algo muda dentro dele.
- Dois personagens comparados: plano mais aberto e mais longo.
- Retorno de cena: mesmo enquadramento do começo, mudando o dono, o resultado ou o tamanho. Repetir igual não vale.
- Fundo com movimento menor que a frente; contorno do personagem mais forte que o do fundo.

**Som**
- Efeito por tipo de contato: toque seco, queda com nota descendo, resposta com nota subindo.
- Música a menos da metade do volume durante a fala. Efeito que cobre o fim da palavra muda de lugar.

**Dublagem (quando houver)**
- A imagem não muda; a frase é reescrita para o idioma. Traduzir primeiro a piada, não as palavras.
- Encurtar a frase antes de acelerar a voz.

**Conferência nova, além das que já existem**
- [ ] Assistir uma vez sem som: a história se entende?
- [ ] Conferir o som sem imagem: volume, vozes e efeitos no lugar? (Eu meço; o dono ouve.)
- [ ] Olhar o começo, o meio e o fim de cada piscada, sorriso e toque de mão.
- [ ] Primeiro e último quadro do arquivo final.

**Ritmo deles, medido por mim nas tabelas do pacote (sem ver os vídeos)**

| História | Duração | Média por plano | Planos com menos de 1 s | Maior plano | Palavras por minuto |
|---|---|---|---|---|---|
| Velocidade | 15,7 min | 1,46 s | 23% | 4,0 s | 192 |
| Idiomas | 15,3 min | 1,64 s | 17% | 4,0 s | 198 |
| Avó | 20,0 min | 1,77 s | 16% | 4,1 s | 196 |

- O último minuto é mais lento que os primeiros 30 s nas três (1,48 contra 1,35; 1,87 contra 1,54; 2,25 contra 1,73). **Adotar isto:** desacelerar no final emocional.
- A média de 1,5 a 1,8 s **não** é meta nossa: o dono achou 3 s "muito acelerado". Se a retenção de um vídeo longo cair cedo, testar 3 a 4 s só no primeiro minuto e comparar.

## Sem repetição: algo novo em cada vídeo (pedido pelo dono)

"Eu também não quero repetição, logo, a cada vídeo; adicione algo novo."

**Mudou em 02/01/2027, a pedido do dono:** "não se limite, pois se o vídeo em questão requerer algo novo, coloque, não se prenda a repetição, nem a família". O garoto e a família são opcionais: entram só quando forem o melhor para a história. Personagem, mundo, formato, traço de cenário e tema novos estão liberados. Ver "Referência antes de criar".

**Quando o garoto e a família aparecem, a aparência deles é esta:**
- Personagem principal: o garoto moreno de cabelo espetado e moletom amarelo.
- Família: o pai, a mãe e a irmã (Mia). O pai estreou no vídeo do "não" e fica assim: cabelo espetado escuro, óculos redondos marrons, barba por fazer, camisa branca, colete verde e gravata laranja; têmporas grisalhas quando mais velho (`pai` em `filme-nao/gente.js`).
- Traço, humor, inglês, voz do narrador e padrão de retenção.
- George (guarda-noturno) e o treinador não são da família: entram só se servirem à história.

**Muda sempre. Cada vídeo longo traz, no mínimo:**
1. Uma **novidade grande**, que o público percebe: mundo novo, personagem importante novo, formato de história diferente ou recurso visual inédito.
2. Duas **novidades menores**: formato de cena (falso noticiário, mapa, plano único, ponto de vista), câmera, efeito, objeto ou jeito de mostrar o contador.
3. Um **lugar inédito** e um **lado novo** de alguém da família (o que quer, do que tem medo).
4. **Conflito, abertura, virada e final** diferentes dos dois vídeos anteriores.
5. **Piadas e frases novas.** Antiga só volta como referência curta e proposital. Dentro do mesmo vídeo, a piada que volta mudando continua valendo (regra 18).
6. **Música** com tema próprio e **capa** com outra composição e outra cor dominante.

**Como garantir**
- Antes do roteiro, comparar com "Já usado" no diário e escrever as novidades. Se só o poder mudou e a história é a mesma, refazer a ideia.
- O padrão de retenção diz a função (gancho, virada, emoção), não a forma.
- Ao entregar, dizer ao dono o que é novo e atualizar a tabela.
- A novidade serve à história; não entra só para cumprir a lista.
- O YouTube não promete alcance por novidade. O motivo: não cansar quem volta e não parecer conteúdo repetitivo ou em massa, que pode perder a monetização.

## Oficina de história e quadro em pé (skill "What-If Shorts" enviada pelo dono, adaptada)
As regras do dono e o modelo `short-frio` vêm primeiro. Números de views e medições citados na skill são dela, não conferidos.

**Teste da ideia: 5 perguntas, todas com sim**
1. Cabe em uma frase, e quem lê já se imagina dentro?
2. Tem **uma regra com limite ou número** (dez minutos, uma vez por dia)? O limite é o que vira história.
3. Dá para **desenhar**: algo cresce, some, cai, se repete ou é contado?
4. A regra **cobra a conta**: o uso divertido do começo causa o problema do fim?
5. A última cena **muda o sentido** do que veio antes, com pista já plantada?

**Arco:** gancho; uso pequeno e egoísta; cresce em saltos de tempo; cobra no pior momento, com as cenas ou frases mais curtas; virada. Parar na virada, sem moral.
**Texto falado:** presente, "you", 3 a 9 palavras na maioria das frases, uma imagem por frase, coisa exata ("one fry", não "some food"), uma ou duas falas de personagem.

**Quadro em pé**
- Rostos principais entre **30% e 45%** da altura (y de 576 a 864 em 1920). Título, balão e idade acima, entre 14% e 30% (y de 270 a 576).
- O quarto de baixo e a borda direita ficam para os botões: nada importante ali. Nada essencial nos 13% de cima (y menor que 250, o mesmo limite da capa).
- **Até 2 rostos para ler por plano.** Família inteira só em plano de ambiente ou no final. Mais gente vai para o fundo, não para os lados.
- **Aproximar mais:** a emoção pede plano de rosto. Personagem pequeno com chão vazio embaixo é erro.
- Usar a altura: escada, pilha, queda, alguém baixo na frente e alguém alto atrás.
- Nunca o mesmo tamanho de plano 3 vezes seguidas, a não ser quando a repetição é a piada (idades no mesmo enquadramento).

**Corte e câmera**
- Com narração: o corte cai no começo da frase, não depois.
- Repetição de gesto pode ter planos de 0,3 a 0,7 s. Sentimento pede mais tempo, com movimento pequeno e constante: aproximação lenta, respiração, olhos, lágrima, fundo vivo.
- Ritmo dos nossos shorts continua perto de 2 a 3 s por plano. A mediana de 1,2 a 1,9 s da skill só entra em trecho cômico: o dono já achou 3 s acelerado em vídeo longo.
- A câmera nunca trava: aproximação lenta ou um soco rápido, nada no meio. Inclinar só em pânico ou comédia.

**Atuação**
- Rosto padrão entediado, para o olho arregalado valer como acontecimento (cerca de um terço dos planos).
- Problema pequeno, gesto grande. Problema sério, mãos baixas e gestos pequenos, mas corpo respirando e fundo em movimento.
- Contato em três passos: aproximação, batida (som, tremor, poeira), e o que mudou continua mudado nos planos seguintes.
- O objeto fica na mesma mão até ser largado ou entregue. Todo objeto importante ganha um plano só dele.

**Antes da virada, tirar coisas:** música baixa ou para, câmera quieta, planos mais longos. Depois, devolver tudo.

**Conferir sempre:** `mede.py` (ritmo e planos repetidos), folha com um quadro por plano, história entendida sem som, última imagem em até 0,5 s depois da última fala.

**O que não usar da skill:** personagem branco sem nariz e mascotes de outros canais; "sem legendas" (o dono quer legendas no vídeo narrado); o código e o exemplo dela. O arquivo não fica neste projeto, que é público, porque a licença não permite repassar a cópia modificada.

## Conferência técnica do short (kit "Low-Poly Shorts" enviado pelo dono, adaptado)
O traço do canal não muda: personagens em tinta e a mesma família. Do kit entra o método de conferir, não o visual.
1. **Mapa de cenas antes do código:** tempo, fala ou balão, ação, expressão, câmera e som de cada plano. Corrigir aqui não custa renderização.
2. **Folha de prova antes do vídeo:** um quadro por plano. Consertar um problema de cada vez, no máximo duas rodadas por defeito; se persistir, trocar o plano.
3. **Faixas do quadro 1080x1920:** topo até 13% livre; título, balão e idade de 14% a 30%; rostos de 30% a 45%; legenda de 66% a 72%, 1 a 3 palavras; base a partir de 82% e lateral direita depois de 88% sem nada importante.
4. **Paleta fechada:** 6 a 10 cores por vídeo, com uma cor de destaque só para o objeto da história.
5. **Pés no chão:** todo personagem e objeto com sombra de contato. Nada flutuando sem motivo.
6. **Leitura no celular:** sobrancelha, olho e objeto principal com contraste. Ver a folha em tamanho pequeno.
7. **Brilho:** rodar `mede_quadro.py`. Nada escuro (abaixo de 50) ou lavado sem ser de propósito, e nunca no quadro 0. Clarão de flash com menos de 0,3 s.
8. **Mesmo quadro, mesmo resultado:** tudo calculado pelo tempo, sem sorteio solto. Assim dá para refazer só um trecho.
9. **Câmera contínua e lenta** dentro do plano, lente entre 34 e 38 graus. Corte só com motivo.

Formato possível para variar: **jeito errado contra jeito certo**, causa e consequência em 4 a 6 passos, com final em piada visual.

## De view a inscrito (short "Missão 500" da NotFound, enviado pelo dono)
Ideia central: view não vira inscrito sozinha. A pessoa se inscreve quando entende o que vem depois.
1. **Uma promessa só para o canal:** a mesma família, uma emoção por história. Tema, objeto e final mudam; família, traço e promessa não. Nada de assunto solto.
2. **Pergunta do público vira vídeo:** ler os comentários de cada short. História ou dúvida que se repete entra no banco de ideias. Usar só o tema, nunca o relato de alguém.
3. **Primeiro quadro completo:** título e ação já no quadro 0. Proibido abrir em preto, com fade ou com logo.
4. **Short e longo ligados:** todo short aponta, em "Vídeo relacionado", para um longo do mesmo tema. **Ordem do dono (01/01/2027): todo short vem acompanhado do seu longo.** Mesmos personagens e mesma cena de abertura; o longo responde o que o short deixa no ar, não só estica a história. O longo entra no ar primeiro; o short leva o link dele em "Vídeo relacionado" e no comentário fixado.
5. **Medir inscritos por mil views:** inscritos ganhos ÷ views × 1.000, vídeo por vídeo. Repetir o formato que trouxe inscritos, não só o que trouxe views.
6. **Etapas numeradas com progresso na tela** (1/5, 2/5): só para vídeo de lista. Em história, quem faz esse papel é a idade ou o dia.
7. **Número na tela junto com a fala:** uma informação por vez, destacada no momento em que é dita.
- **Convite para seguir:** só no comentário fixado ou na descrição, em uma linha que diga o que vem depois. Não colocar no meio nem no fim da história.
- **Não copiar dele:** abertura preta e final com 2 s de logo mudo.

## Capa para celular: boneco grande e contexto (pedido pelo dono, 29/12/2026)
"As capas do vídeo tem que ter um boneco maior, pois a maioria utiliza celular (...) a capa em questão é muito básica e não transmite nenhuma informação ou interesse."
- **Rosto principal** (cabelo ao queixo) com 60% ou mais da altura na capa horizontal e 30% ou mais na vertical. Se não couber, tirar texto, não diminuir o rosto.
- **A imagem conta a história sem o título:** mostrar a mudança ou o problema (antes e depois, causa e consequência), não só o resultado.
- **Emoção exagerada:** olhos abertos, boca aberta, choro ou esforço. Rosto calmo ou de lado some no celular.
- **Até 4 palavras**, grandes, sem cobrir olhos nem boca. Nada importante no canto de baixo à direita (tempo do vídeo).
- **Teste obrigatório:** reduzir para 336x189 (horizontal) ou 200 px de largura (vertical) e responder: quem é, o que está acontecendo, o que ele sente? Se faltar uma resposta, refazer.

## Capa vertical: área segura (o dono mostrou a capa cortada no TikTok, 28/12/2026)
- Toda capa vertical nova é 1080x1920 com **textos, rostos e objeto principal entre y=250 e y=1590** (167 a 1060 em 1280). Fora disso só fundo, pernas e detalhes.
- Motivo: o TikTok mostra um recorte. No print do dono apareceu de y=158 a 1598; o recorte central 3:4 vai de 240 a 1680.
- Uma capa só, que serve para YouTube, TikTok e Reels. Antes de entregar, rodar `capas-tiktok/confere_tk.py` e ver os dois recortes.

## Shorts

**Modelo aprovado pelo dono (28/12/2026, "Eu gostei desse tipo aqui"): `short-frio`**
- Sem narração. Balões curtos, no máximo 4 palavras. 25 a 30 s.
- Uma emoção, um gesto e um objeto que carregam a história. Título na tela no primeiro quadro.
- Os anos passam no mesmo enquadramento ou no mesmo tipo de imagem.
- Uma pista ou frase do começo volta no fim com outro sentido.
- O último quadro combina com o primeiro.
- O dono gostou também do **clima natalino** do `short-frio` ("Eu gostei desse tipo aqui que você fez do tema natalino"): neve, noite azul, casaco vermelho e luz quente. Usar esse clima nas histórias de inverno, com história e objeto novos.
- O modelo é a forma. História, gesto, objeto, lugar e tipo de final mudam sempre. Não usar duas vezes seguidas "o pai ou a mãe se sacrifica": o próximo parte de outra relação ou de outra emoção.

- 1080x1920, menos de 60 s, enquadramento refeito em pé (não recortar o vídeo deitado).
- Um short por vídeo, com a história inteira condensada: escolher cenas, nunca acelerar as falas.
- Capa vertical junto, também nos últimos 0,6 s do vídeo. Base: `shorts-forca/`.
- Gancho, final e composição da capa diferentes do short anterior.

## Canal YouWake (estilo TOI, criado em 01/01/2027)

- Histórias em segunda pessoa, cores da família, legenda na tela e uma voz por personagem.
- Foto: garoto de moletom amarelo, noite de um lado e amanhecer do outro. Frase: "Every story happens to you."
- Estreia em par: o longo sai primeiro; o curto sai depois, com o longo em "Related video" (link em comentário de Short não é clicável).
- O curto mostra a pergunta e as pistas. A resposta fica só no longo.
- O verbo de cada frase aparece na imagem: se a fala diz "abraça", o desenho abraça.

## Estilo toi3d: gente 2D em cenário 3D (kit TOI Style da GuiaLab, enviado pelo dono, 01/01/2027)
Como montar: `bonecos/toi3d/COMO-USAR.md`. **É a aparência do TOI e do canal YouWake a partir de 01/01/2027** (pedido do dono: "Aplique no Toi"). Elenco: leo, outro (moletom vermelho), pai, mae, mia, avo. Os princípios de câmera, som e ritmo abaixo valem para todos os estilos.

**Desenho.** Contorno roxo-escuro, nunca preto. Corpo de 2,4 a 2,9 cabeças (jovem perto de 3). Uma faixa de sombra chapada à esquerda e um brilho fino à direita. Pálpebra reta: é ela, com a sobrancelha, que dá o humor; a boca é pequena. Protagonista não usa olho redondo arregalado o tempo todo. Pisca a cada 2 a 4 s; falando, a boca troca umas 9 vezes por segundo.

**Cenário.** 3D fosco, cantos macios, sem contorno, tinta com manchas. Parede em duas zonas: base colorida até quase metade, faixa clara, parte de cima mais clara, rodapé e teto. Duas cores de base e uma ou duas fortes por lugar. Plano aberto com 8 a 15 tipos de objeto, médio 6 a 11, fechado 3 a 6 desfocados. Móveis grandes nos cantos, centro livre, nada pequeno e contrastado atrás do rosto. Janela mostra alguma coisa lá fora.

**Gente dentro do lugar.** Cada pessoa tem um ponto em metros, com o pé no chão e sombra. Ninguém ocupa o espaço de um móvel; o que está na frente cobre quem está atrás. Objeto na mão em camadas: corpo, objeto, dedos. Luz creme, sombra violeta. À noite, uma fonte quente tinge quem está perto.

**Câmera.** Um movimento grande por vez, começando antes de o anterior acabar (0,3 a 1,3 s) e chegando junto com a palavra importante. Depois, deriva lenta até o corte: parada por mais de 1 s, nunca. Aproximação comum de 6 a 8% no plano todo.

**Ritmo medido pelo kit em três vídeos de referência.** Plano médio de 1,6 a 1,9 s, quase tudo corte seco, sem escurecer a tela. No começo e na piada, rápido; no fim emocionante, planos mais longos. Isto é para short; no longo segue a regra de 4 a 7 s. Passagens especiais só com motivo: roxo para lembrança, objeto cobrindo a tela, chicote, quadro de impacto.

**Som.** Gravação real no instante do contato (pé, porta, pano), som do lugar contínuo e eco de sala. Nada de estalo genérico.

**Conferir antes de entregar.** Ampliar e olhar: mão livre pendurada natural, mão fechada no objeto, pé no chão, ninguém dentro de móvel, nada flutuando, teto fechado no plano aberto em pé, rosto sem objeto atrás, e um fim que dá emoção.

## Visual novo dos vídeos do menino (pedido do dono, 01/01/2027)
Pedido: melhorar a aparência dos personagens e mudar os cenários. Vale sozinho em todo vídeo novo da fábrica.
- **Personagens:** mão com dedos, soco com polegar, punho da manga e barra do moletom canelados, tênis com sola e cadarço, sombra do cabelo na testa, mechas no cabelo, olho com íris em degradê e cílio grosso em cima, óculos do pai finos e com reflexo (o grosso parecia olheira). Cores e proporções continuam as mesmas: é a mesma família.
- **Cômodos:** parede em duas zonas com painéis, tinta com manchas leves, chão de tábuas de tons diferentes, teto com vigas, luminária pendente. Quarto com bandeirinhas e blocos; cozinha com prateleira de potes e fruteira; sala com estante, abajur, planta e retratos; rua com caixa de correio, hidrante, flores e caminho de pedra.
- **Para variar sem repetir:** `planta`, `abajur`, `pendente`, `retrato`, `estante`, `lambril` e `pintura` ficam em `motor/mundo.js`. Cada vídeo troca cores e objetos do cômodo; não usar sempre a mesma sala.
- Nada pequeno e contrastado atrás do rosto: os móveis vão para os cantos.
- Som real do kit também vale aqui: `k:porta-frente`, `k:passos-tenis` e outros, no instante do contato.

## Dois estilos separados (regra do dono, 01/01/2027)
Dono: "Mantenha o do segundo vídeo separado do primeiro, pois são dois estilos diferentes".
| | Estilo TOI | Estilo do menino |
|---|---|---|
| Canal | YouWake | canal principal |
| Modelo | `fabrica/modelo-toi3d` ("Dad Was NOT Sleeping") | `fabrica/modelo`, `modelo-fala`, `modelo-longo` ("short da mãe") |
| Personagens | `toi3d/fabrica/familia.mjs` | `fabrica/motor/gente.js` |
| Cenários | 3D do kit (`fundos.py`) | `fabrica/motor/mundo.js` e `comum.js` |
- Nunca misturar no mesmo vídeo, na mesma capa ou no par short + longo: o longo usa o estilo do seu short.
- Melhorar um não muda o outro. Mudança de aparência só no estilo que o dono citar.
- Pedido sem dizer o estilo: vídeo do canal principal = estilo do menino. TOI só quando ele disser TOI ou YouWake.

## Regras do YouTube (conferidas nas páginas oficiais em 02/01/2027)
Pedido do dono: checar as regras de monetização para os vídeos saírem de acordo. Páginas: 1311392, 72851, 12843009, 12504220, 14328491, 6162278, 9528076, 10774223, 2801973 e 3399767 em support.google.com/youtube/answer. Reler a cada 3 meses e antes de pedir a monetização. Nenhuma checagem nossa garante aprovação: quem decide é o YouTube.

**1. Conteúdo repetido ou em massa (o maior risco para nós)**
- Proibido: vídeos que parecem trocáveis entre si; personagens na mesma situação com o mesmo desfecho; IA sobre modelo genérico.
- A página de spam cita canais com exatamente a mesma música e imagens repetidas em muitos vídeos, lendo roteiro de IA. A nossa trilha repetia a mesma melodia em todos: corrigido, cada vídeo tem a sua.
- Permitido: série com os mesmos personagens, se cada episódio tem história, foco ou ideia própria. IA pode ajudar no roteiro e no cenário quando o resultado é criação nossa.
- Poucos vídeos bons valem mais que muitos parecidos. Nunca soltar vários quase iguais.

**2. História**
- Começo, meio e fim claros. Nada de cenas soltas para chocar.
- Não repetir fórmula de sofrimento ou de emoção manipulada. Tristeza só com motivo, e uma virada.
- Nada de personagem de IA dando conselho de saúde, dinheiro, lei ou política.

**3. Próprio para anúncios (vale para vídeo, capa, título, descrição e tags)**
- Sem palavrão, sobretudo no começo.
- Susto leve e resolvido pode. Sem sangue, ferimento ou aflição. Briga entre crianças nunca é o foco; brincadeira sem machucar pode.
- Não mostrar criança imitando perigo como se fosse bom. Monstro simpático, nunca terror com cara de desenho infantil.

**4. Capa e título:** o que aparece neles acontece no vídeo. Promessa falsa é clickbait e pode dar punição.

**5. Público infantil (o dono marca em cada vídeo)**
- Ser "para a família" não torna o vídeo infantil. Desenho que agrada a todos pode ser "não é para crianças". Se crianças forem um dos públicos buscados, mesmo que não o principal, a regra manda marcar "é para crianças".
- Desenho com personagem criança pesa para o lado infantil. Escrever para todo mundo: memória de família, emoção de adulto, humor que pai e mãe entendem. Não usar #kids, "for kids", música infantil nem chamar crianças.
- Marcar errado de propósito pode trazer punição do YouTube e problema com a lei americana. Nunca marcar "não" só para ganhar mais.

**6. Aviso de IA:** desenho que não parece real não exige. Exige quando houver pessoa, lugar ou fato com aparência real, ou música de IA como assunto principal. A página não fala da voz sintética de narrador fictício; reler a pergunta do Studio ao enviar. Marcar o aviso não reduz alcance nem ganho.

**7. Shorts**
- Não original, republicado sem mudança ou com views falsas: não conta.
- Short acima de 1 minuto com música reivindicada é bloqueado. Usar só a nossa trilha e sons livres.

**8. Engajamento:** pedir curtida, comentário e inscrição pode. Troca de inscrição, comprar views e sorteio por inscrição não.

**9. Números**
- Entrada até 31/01/2027: 1.000 inscritos e 4.000 horas em 12 meses, ou 10 milhões de views de Shorts em 90 dias.
- Entrada a partir de 01/02/2027: 1.000 inscritos e 8.000 horas em 365 dias, ou 20 milhões de views de Shorts em 90 dias.
- **Novo:** a partir de 01/02/2027, para receber a parte dos anúncios de Shorts em cada mês, o canal precisa de 10 milhões de views de Shorts em 90 dias. Por isso o longo é o caminho mais realista para ganhar.
- Quem já está no programa: aceitar os termos novos no Studio até 31/01/2027. Manter ativo: 1.000 horas em 365 dias, ou 1 milhão de views de Shorts em 90 dias, ou 2 longos ou 5 Shorts a cada 90 dias.
- Também precisa: nenhum aviso ativo por violar as diretrizes, verificação em duas etapas e conta do AdSense.

**O que a fábrica faz sozinha** (`fabrica/monetizacao.py`, antes de desenhar)
- Para o vídeo: palavrão, troca de engajamento, título ou descrição dirigidos a crianças, título repetido, mais de 25% do texto igual a outro vídeo.
- Avisa: palavra pesada, cara de conselho, títulos com o mesmo começo.
- Música própria por vídeo; `PUBLISH.txt` traz o que marcar no Studio.
- Não enxerga: história igual contada com outras palavras, capa que promete demais, cena assustadora. Isso é conferido na leitura, com o teste dos 10 vídeos.

## Referência antes de criar (regra do dono, 02/01/2027)
Dono: "procure referências de temas e histórias em vídeos que já têm milhões de views, mas poucos inscritos" e "não se prenda a repetição, nem a família". Esta seção vale mais que as antigas quando houver conflito (família fixa, mesmos lugares).
1. **Antes de todo roteiro:** abrir `REFERENCIAS-VIRAIS.md`, buscar na web casos novos do tema e medir com `fabrica/referencias.py`. Referência boa: 1 milhão de views ou mais, pelo menos 10 vezes os inscritos, de preferência dos últimos 3 meses.
2. **Achar o motor em uma frase:** por que alguém clica sem conhecer o canal? Comparar com os vídeos que foram mal no mesmo canal.
3. **Criar ideia própria com esse motor.** Buscar se já existe igual; se vários já fizeram, trocar. Nunca copiar título, história, personagem, capa ou fala.
4. **O espectador entra na história.** Preferir "you" no título e uma situação que poderia ser a dele. História sobre outra pessoa só quando a pergunta for forte sozinha.
5. **O que a história pedir, criar:** personagem novo, criatura, outro tempo, outro planeta, mapa, corte da Terra. Não encaixar o tema à força na família.
6. **Capa pelo motor:** causa e consequência em uma imagem, rosto grande, um objeto com número ou rótulo, até 4 palavras.
7. **Na entrega:** dizer a referência, os números dela, o motor usado e o que é nosso. Depois anotar o resultado para saber se o motor serve ao nosso canal.
8. Referência aumenta a chance, não garante views. Nunca prometer resultado.

## História com plantio e volta (skill "Blocky 3D Story" enviada pelo dono, adaptada, 02/01/2027)
A skill mediu 10 roteiros de outros canais (3,5 a 26 milhões de views, número dela, não conferido). Aproveitamos a estrutura e o ritmo. Os bonecos de bloco seriam um terceiro estilo e ficam de fora; mundos, nomes e frases dela também não entram.

**Desenhar a virada primeiro.** Ela não traz mágica nova: explica de outro jeito a regra do começo. Só depois escrever o resto e plantar as pistas.

**Ordem da história** (posição no texto; vale para short com fala e para cada bloco do longo)
| Onde | O que acontece |
|---|---|
| 0% | a regra deste mundo em uma frase, que alguém desejaria ou temeria |
| 2 a 6% | dois ou três exemplos pequenos e engraçados dessa regra na vida comum |
| 3 a 17% | o limite, curto o bastante para caber numa placa |
| 16 a 21% | um detalhe estranho que ninguém explica (semente da virada) |
| 12 a 27% | quem conta, com um defeito concreto e engraçado que será a ferramenta do final |
| 27 a 40% | o preço do defeito, e uma frase ou objeto de família que ainda não se entende |
| 34 a 43% | uma frase curta começa o acontecimento |
| 45 a 62% | os mais fortes tentam e falham, um por um, cada um por um motivo dito |
| 58 a 73% | a virada: o que a regra queria dizer de verdade |
| 62 a 90% | a ação em passos curtos; a primeira tentativa não chega lá |
| últimos 4 a 8% | o novo normal, e a última frase vira do avesso um detalhe do começo |

- **Tudo que é plantado volta.** Detalhe do primeiro terço que não volta no último, cortar.
- Ninguém é castigado e a moral não é dita. Quem zombava é salvo.
- Frase típica de 5 a 7 palavras, com uma ou duas de 16 a 25. Um quarto delas com até 4 palavras, guardadas para os picos. Só frase picada cansa.
- No longo, a abertura continua sendo a imagem forte com a pergunta; a regra do mundo vem logo depois.

**Silêncio entre falas.** Nos nossos longos a pausa típica era de 1,5 a 1,9 s (na skill, 0,36 s). Encurtar só o silêncio, nunca acelerar a voz: `"pausa":1.0` no longo e `"pausa":0.45` no short, em `textos.json`. Não usamos 0,36 s no longo porque o dono pediu narração calma. Plano que pede respiro leva `respira:1`.
- Os 8 minutos do longo têm de vir de história, não de silêncio: **escrever 1.050 a 1.250 palavras**.

**Imagem**
- Quem anda sai do lugar, leva suas coisas junto e a câmera acompanha.
- O rosto muda **na palavra** que dá o motivo; quem fala mexe a boca, todos piscam, os olhos olham para o assunto. Gente no fundo tem rosto e humor.
- Mesa ou móvel entre duas pessoas vistas de lado, não: por cima do ombro, depois rosto, depois as duas de frente.
- No rosto grande, aproximar no máximo 8% e conferir o **último** quadro, para não cortar a cabeça.
- Em 2 minutos, pelo menos seis lugares; abrir cada um com plano aberto.

**Som**
- Todo lugar tem fundo: `amb:'chuva-leve'` no plano (lista em `fabrica/sons/CREDITOS.md`).
- Som que sobe termina em cima do corte ou da revelação. Não repetir o mesmo som duas vezes seguidas.
- A experimentar: som cortado a seco na última fala, com 1 s de imagem em silêncio.

## Distribuição: como o vídeo chega às pessoas (pesquisa pedida pelo dono, 02/01/2027)
Ordem do dono: pesquisar como viralizar, reviver canal e o que atrapalha o alcance, deixar como padrão e **avisar o que fazer antes de cada postagem**. Fazer o vídeo é metade do trabalho.

**Em toda entrega, sempre:** mandar no chat a lista "Antes de postar" (short e longo), em português e curta. A fábrica também a escreve no fim do `PUBLISH.txt` (`monetizacao.studio`). Pedir os prints de volta.

**O que o YouTube afirma** (páginas support.google.com/youtube/answer)
- Ele recomenda vídeo por vídeo, pela resposta de quem viu: tempo, porcentagem assistida, curtidas e pesquisas (11914225). Um vídeo fraco não condena o canal; muitos seguidos pesam com o tempo (16533387).
- Nos curtos pesa mais a porcentagem assistida; nos longos, os minutos (141805).
- Não mudam o alcance a longo prazo: hora da postagem, intervalo entre vídeos, pausa, tags (quase nada), ter ou não monetização (141805). Marcar o aviso de IA também não reduz (14328491).
- Trocar título e capa pode ajudar se as pessoas reagirem melhor; não mexer no que funciona (141805).
- Metade dos vídeos tem taxa de cliques entre 2% e 10%; abaixo de 100 views varia muito (7628154).
- **Link em comentário ou descrição de Short não é clicável** (13748639). Só "Vídeo relacionado" leva ao longo, e exige recursos avançados (14075157).
- Título exato e curto, com as palavras importantes no começo; capa simples e legível no celular (12340300).

**O que atrapalha de verdade**
1. Marcar "para crianças" sem ser: perde comentários, sininho, cards e tela final. Marcar "não" sendo infantil é pior: punição.
2. Restrição de idade: some para menores e para quem está sem conta.
3. Aviso ativo no canal, reivindicação de direitos, vídeo de outra pessoa republicado.
4. Apagar e subir o mesmo vídeo (pode parecer spam; fonte não oficial). Comprar views ou troca de inscrição.
5. Vídeo que não entrega o que título e capa prometem.

**O que não tem prova** (não repetir como fato): limite oficial de 70%, melhor horário, número certo de posts por dia, "conta queimada", hashtag mágica.

**Medidas de fora (empresas que vendem ferramentas; tendência, não lei)**
- Canais com menos de 1.000 inscritos: Short mediano 518 views (metade entre 75 e 1.340); longo mediano 155 (metade entre 38 e 610), com vídeos de 14 dias ou mais (TubeMind, 911 mil vídeos).
- 27.710 Shorts de canais pequenos: só um terço chegou a 1.000. Até 15 s, metade chegou; de 1 a 3 min, um quinto (Highlightz).
- Estudo de 5.400 Shorts (Paddy Galloway, 2023): abaixo de 60% continuando, raramente vai bem; os melhores ficam entre 70% e 90%.

**Metas do canal para Short:** continuar assistindo 60% ou mais (bom: 70%); média 100% ou mais; 15 a 28 s. Um vídeo só cresce quando passa nas duas. Quem falha na primeira: refazer a abertura do próximo. Quem falha na segunda: cortar o meio.

**Plano para reviver o canal**
1. Julgar em blocos de 5 Shorts, não vídeo a vídeo. Mudar uma coisa por bloco.
2. Repetir o MOTOR do que foi melhor, com situação nova (nunca a mesma história).
3. Primeiro segundo = capa em movimento: situação que qualquer pessoa reconhece, com algo errado.
4. Longo com título que fala com "you" ou faz pergunta, ligado ao Short por "Vídeo relacionado".
5. Longo parado: não apagar. Com cerca de 100 impressões e nenhum clique, trocar capa e título já. Para julgar as views, esperar 14 dias.
   Capa de longo: uma frase que todo adulto já disse, desmentida pela imagem; fundo que contraste com o personagem (nunca roxo sobre azul).
6. Antes de culpar o vídeo, ver se há falha do YouTube (uma de views de Shorts foi marcada como corrigida em 21/12/2026; criadores ainda reclamavam em 01/01/2027).
