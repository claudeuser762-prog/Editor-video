# Editor de vídeo
Arquivo: `editor.html` (único, para celular, no navegador).

## Funções
- Importar clipes, cortar, velocidade, filtros, volume, texto, proporção e cortar silêncios.
- Auto análise e exportação em MP4 ou WebM (gravada em tempo real: mantenha a tela ligada).
- Aba Canal: modelos por nicho, ideias, capa, pacote de publicação, narração, lotes e séries.
- Assistente em português: comandos no aparelho e, com o Claude ligado, pedidos livres.

## Assistente
- `iaParse`: comandos entendidos sem IA.
- `iaPrompt`: instruções enviadas à IA, com o padrão profissional e o guia de ofício.
- `iaClean` e `iaExec`: validam e executam só as ações da lista (`iaCat`).
- Não há treinamento de modelo: o comportamento vem dessas instruções e das preferências do usuário.

## Para continuar em outro lugar
- Recursos com IA e downloads dependem de `window.claude` (claude.ai publicado). Fora dele, troque por outro provedor e outra forma de baixar; teste a exportação.
- O código também pede `tts` e `mcp` (GitHub), que não estão ativos no link atual.

## Marca e acabamento
- Aba Marca (`localStorage ev-marca`): logo enviado ou criado pela IA (SVG), @ do canal, barra de progresso, abertura com o título, botão “Inscreva-se” aos 30%, tela final. Desenhado sobre `draw()`, então vale para a prévia, a exportação e a Central. Prontos: Canal dark, Shorts, Completo, Só marca. Assistente: ação `marca`.
- Atalhos de teclado: espaço, ←/→ (Shift 5 s), [ ], S, Delete, Ctrl+Z, Ctrl+Shift+Z, E, M, ?.

## IA
- Nível da IA na aba Mais (`localStorage ev-tier`, `window.__evTier`): todas as chamadas que usavam `default` seguem o nível; Assistente usa `complex` quando “Máxima”. Ação `nivel_ia`.
- Comando por voz no Assistente (`dictation`): botão “🎤 Falar”; ao parar, envia.
- Lote da Agência com `auto:{exportar,tier}` liga a exportação automática e o nível.

## Voz de IA no arquivo (estilo CapCut)
- Aba Voz, bloco “Voz de IA”: vozes para escolher (Dora, Alex, Santa, Faber, Cadu em português; Heart e Michael em inglês; Dora e Alex em espanhol), amostra, velocidade, “Gerar a narração das cenas”, “Baixar a narração (.wav)” e “Texto para fala”.
- Roda no aparelho: onnxruntime-web (`voz/ort.wasm.bundle.min.mjs` + `.wasm`), fonemas com eSpeak NG (`voz/piper_phonemize.*`), modelos Kokoro-82M q8 (`voz/kokoro-0..2.bin`, vozes em `voz/k/*.bin`) e Piper (`voz/faber-*.bin`, `voz/cadu-*.bin`); `voz/mapa.json` liga os fonemas aos dois modelos. Baixados na 1ª vez e guardados no IndexedDB `evvoz1`.
- A fala de cada cena vira áudio; as cenas de imagem passam a durar o tempo da fala; o resultado vira a narração (`vo`) que entra no arquivo, com a música baixando.
- Automático (`localStorage ev-vozia.auto`): gera antes de exportar e em cada vídeo da Central. O pacote da Agência pode trazer `voz:{id,vel,auto}`. Assistente: ação `voz_ia`.
- Licenças: Kokoro (Apache-2.0), onnxruntime-web e piper-wasm (MIT), vozes Piper conforme o cartão de cada modelo.

## Integração com a Agência
- O pacote pode trazer `marca:{handle,nome}` (o @ do molde) e o editor guarda na aba Marca.
- Embutido na Agência, lê `embed.input()`: `{v:1,id,titulo,roteiro,estilo,visual,cores,fo,imagens,contexto}` abre o Criar do zero preenchido; `{v:1,lote:[...]}` põe os vídeos na fila da Central (campos `vi`, `pa`, `ag` da produção).
- Avisa com `embed.emit({t:'montado'|'exportado',id})`.
- Central: “Exportar todos os prontos” e “Exportar sozinho cada vídeo que a Central terminar” (`localStorage evcen-exauto`); abre cada produção pronta, exporta, salva com `downloads` e marca `ex`. O Assistente tem a ação `exportar_todos` (com `opcoes.automatico`).

## Pendências
Camada de provedores intercambiáveis (LLM, voz, download) e render na nuvem.

## ⚡ 1 clique (aba nova, a primeira)
- 20 tipos de vídeo prontos (`window.__TIPOS`), cada um com formato, duração, ritmo (estilo) e voz de IA próprios. Tema opcional: vazio = o Claude escolhe temas fortes (sem repetir os já feitos).
- Opções: quantidade (1–10), formato, duração e voz (ou "do tipo"). "🎲 Surpreenda-me" sorteia o tipo.
- Um clique: liga a exportação automática, a voz de IA automática, a retomada após falhas e todas as etapas de melhoria; enfileira na Central (`cenEnq` com `cx` do tipo, `pr.uc`, `pr.vz`) → roteiro, cenas, ilustrações, ritmo/retenção → a exportação automática abre cada produção, troca para a voz daquela produção, narra, exporta e baixa.
- Automações no painel: exportar e baixar sozinho, narrar sozinho, retomar sozinho, auto análise, "Ligar todas as automações" e **Piloto agendado** (tipo, a cada 1–24 h, até 1–10 por dia, com o app aberto; `localStorage ev-1c-ag`).
- Assistente: `um_clique` (tipo, tema, quantidade), `automatizar_tudo`, `piloto_agendado`.

## Imagens de acordo com a fala (correção)
- Antes: em vídeos longos só 24 cenas (48 no modo rápido) eram ilustradas e as outras repetiam a ilustração mais próxima; o pedido ao Claude aceitava formas abstratas. Agora `ilCap` = 400 (toda cena tem a própria imagem).
- `svgPrompt` pede o assunto concreto da fala desenhado de forma literal e reconhecível (forma, proporções, cores reais, cenário, números mostrados com objetos) e proíbe formas abstratas; recebe o assunto do vídeo (`X.tema`).
- `ilUma`: ilustrações usam no mínimo o nível padrão do Claude; tenta de novo se o desenho vier inválido; com a conferência ligada (`localStorage ev-ilchk`, padrão ligado; chave no painel 1 clique) o Claude olha a imagem pronta e, se ela não mostrar o que a fala diz, a refaz com o motivo (até 3 tentativas).
- O campo `imagem` do plano de cenas pede o assunto citado na fala fazendo a ação dita.
- Limites aumentados: 1 clique até 50 vídeos por vez, piloto a cada 30 min e "sem limite por dia", lotes da agência até 50.

## Música automática (correção do vídeo mudo)
- Antes, só os vídeos feitos com um canal da aba Canal ganhavam trilha; os do 1 clique e os lotes da agência saíam mudos quando a voz não era gerada.
- `window.__musAuto(estilo)`: se o vídeo não tem áudio próprio (só cenas de imagem) e não tem trilha, compõe a música no estilo do vídeo (`auGo('musica')`) antes de exportar. Roda na exportação manual e na automática da Central. Chave no painel 1 clique (`localStorage ev-musauto`, padrão ligado).

## Narração ligada por padrão
- A voz de IA automática (`ev-vozia.auto`) agora vem ligada para todos, inclusive quem já tinha a configuração salva antes (marca `am`). Toda exportação (manual, Central, 1 clique, lote da agência) narra com a voz escolhida, a menos que a pessoa desligue na aba Voz.
- Testado com servidor local: Faber (Piper) e Dora/Alex/Santa (Kokoro) geram fala inteligível; transcrição automática dos vídeos de amostra bate com o roteiro.

## Vozes por personagem (roteiro com diálogo)
- O plano de cenas traz `quem` (narrador ou nome do personagem), `genero`, `radio` e `pausa`; indicações de câmera e som do roteiro ("A câmera se afasta", "O rádio chia", "Silêncio") não são faladas: viram imagem ou pausa. Os campos são salvos no projeto (`pjData`) e lidos por `normPlan`.
- Na narração (`narrar`): o narrador usa a voz escolhida; `elenco()` dá a cada personagem outra voz do mesmo idioma e gênero; as vozes são geradas em grupos (uma sessão de modelo por vez) e reamostradas para 24 kHz; falas por rádio/telefone recebem `radioFx` (faixa de 280–3800 Hz, leve saturação e chiado) e a `pausa` vira silêncio (com chiado se for rádio) antes da fala.
- Chave na aba Voz: "Uma voz para cada personagem" (`ev-vozia.pers`, padrão ligado).
- `frases()`: frase de 1 ou 2 palavras é juntada à seguinte (sozinha a voz pronunciava mal).

## Modo diretor (1 clique com acabamento profissional)

- **Roteiro de nível profissional:** quando o vídeo nasce de um tema, a primeira fala prende em até 3 segundos, a cada quinto do vídeo surge uma virada ou revelação e o final responde ao gancho.
- **Direção de arte:** antes de ilustrar, o Claude lê o roteiro inteiro e define a aparência fixa dos personagens, lugares e objetos que se repetem, a paleta do vídeo, a luz e o enquadramento de cada cena (plano geral, close, detalhe…). Cada ilustração recebe essas regras, para o vídeo parecer um filme só.
- **Correção:** as ilustrações da linha de produção agora leem as cenas da própria produção (antes liam as do projeto aberto na tela e perdiam a descrição da imagem de cada cena).
- **Pacote de publicação:** junto com cada vídeo exportado sozinho são baixados a capa (miniatura com a cena mais forte e texto grande) e um .txt com título, descrição, hashtags e tags. Opção na aba ⚡ 1 clique. Vale também para os vídeos enviados pela Agência.

## Interface do 1 clique e da aba Voz

- Faixa com as etapas do clique: Roteiro → Direção de arte → Imagens → Vozes → Música → Vídeo → Capa e texto.
- Tipos em cartões compactos: os 8 mais usados à mostra e "Ver todos os 22 tipos".
- Opções com nome (Quantidade, Formato, Duração, Voz) em grade; "Do tipo" quando a escolha fica com o tipo.
- Lista "Seus vídeos de 1 clique" com a etapa atual (ex.: desenhando as imagens, 7 de 17) e barra de progresso.
- Aba Voz: vozes agrupadas por idioma, Português (Brasil) primeiro.

## Modo sem créditos

Liga em **1 clique → 💸 Modo sem créditos**. Com ele ligado, o editor não faz nenhum pedido ao Claude:

- **Roteiro**: o texto colado é o roteiro. O app lê no aparelho os nomes de personagem (`NOME:`), as falas com travessão, as rubricas (pausas) e as falas por rádio ou telefone. A primeira linha curta vira o título. Vários roteiros separados por uma linha `---` viram vários vídeos.
- **Imagens**: um ilustrador local desenha cada cena pelo que é falado (cenário, hora, clima, cerca de 60 assuntos, personagem que fala em primeiro plano).
- **Vozes, música, edição, exportação**: já eram locais.
- **Capa e texto de publicação**: título, descrição, hashtags (inclusive nomes próprios) e tags tirados do roteiro.
- O tipo de vídeo, no Automático, é escolhido por palavras do texto.

Limites: sem o Claude o app não inventa a história a partir de um tema, e as ilustrações são mais simples. A criação de ideias, a melhoria das falas e a direção de arte ficam desligadas nesse modo.

### Gerador de roteiros no aparelho (sem limite)

No Modo sem créditos não é mais preciso colar roteiro. Escreva só um tema, deixe vazio ou toque em Surpresa, e escolha a quantidade (até 50): o gerador do aparelho escreve cada roteiro sem o Claude.
- Histórias (terror, mistério, drama, história/conto): 8 cenários (navio, farol, estrada, hospital, escola, prédio, avião, floresta), personagens com nome e voz própria, falas por rádio, pausas de suspense, uma reviravolta e um final que fecha o gancho. A ficção não é apresentada como caso real.
- Curiosidades, top 5, ciência, viagem, esportes, games e documentário: banco de fatos revisados em 11 assuntos.
- Receitas, tutoriais, finanças, biografias, motivacional, fé, infantil e review: bancos próprios.
- Vídeos do mesmo lote saem diferentes entre si, e a criação agendada também funciona sem créditos.
Limite honesto: o gerador combina partes prontas, então os roteiros são mais simples e repetem estruturas; notícias atuais e fatos fora do banco precisam do Claude.

## Clipes animados pela fala

Toda cena feita pela linha de produção (1 clique, Central e vídeos vindos da Agência) vira um clipe animado, desenhado quadro a quadro no aparelho, sem gastar créditos:
- Camadas com profundidade: fundo, assunto principal, assunto secundário e personagem se movem em velocidades diferentes junto com o zoom ou a panorâmica.
- Cada assunto tem o seu movimento (navio balança, sino toca, fantasma flutua, peixe nada, coração bate, chama tremula, planeta orbita, ondas de rádio saem de quem fala pelo rádio, farol com facho girando).
- Os verbos da fala comandam a ação: afundar, cair, girar, explodir ou bater (câmera treme), acender, apagar, passar, subir, sumir.
- Clima animado: chuva, neve, neblina passando, ondas brilhando, estrelas piscando, relâmpagos e poeira.
- Efeitos sonoros automáticos onde a fala pede (sino, impacto na reviravolta, batida de coração).
- Com ilustrações do Claude, o clipe usa a imagem com câmera, clima e vinheta animados.
Interruptores em 1 clique → Automações: "Clipes animados" e "Efeitos sonoros automáticos".

## Equipe de IAs (uma IA para cada função)

Em **1 clique → 🤖 Equipe de IAs**, cada função tem a sua IA: Roteirista, Revisor de falas, Diretor de arte, Ilustrador, Conferente de imagens, Pauteiro, Estrategista de publicação, Organizador de mídia, Analista de referências, Tradutor, Assistente e Designer de marca.
- Opções por função: Automática (segue o nível geral), Claude rápida, Claude padrão, Claude máxima e, onde existe, No aparelho (grátis). ★ marca a recomendada.
- Perfis prontos: Econômica, Equilibrada, Máxima qualidade e Sem créditos.
- No aparelho: o Roteirista usa o gerador local, o Ilustrador usa o ilustrador e o animador locais, o Estrategista tira título, capa e hashtags do roteiro; Revisor, Diretor de arte e Conferente pulam a etapa.
- IAs que já rodam no aparelho: vozes neurais Kokoro e Piper, animador de clipes, compositor de trilhas, gerador de roteiros e capista.

## Remodelar vídeo viral (sem plágio)

Fica no painel **1 clique**, no item **🔁 Remodelar vídeo viral**.

1. Cole a transcrição ou o roteiro do vídeo que viralizou. No YouTube: “…mais” → “Mostrar transcrição”.
2. Se quiser, informe o título do original (para não repetir) e um novo tema.
3. Escolha o grau: **leve** (mesmo assunto, ângulo novo), **médio** (assunto vizinho) ou **forte** (só a fórmula). Escolha também a quantidade (1 a 5) e a duração.
4. **Só estudar a fórmula** mostra o "DNA" do viral: tipo de gancho, ordem das partes, ritmo, técnicas de retenção, padrão do título e o que não pode ser reaproveitado.
5. **Remodelar e criar** escreve vídeos novos com essa fórmula e coloca na linha de produção.

**Originalidade**
- Com o Claude, cada roteiro é comparado com o original quando fica pronto. Os trechos parecidos são reescritos.
- No Modo sem créditos (ou com o Remodelador em "No aparelho"), a fórmula é medida no aparelho e o gerador local escreve o roteiro. O medidor de sequências de 5 palavras dá a nota, e uma versão parecida é trocada por outra.

**Limites**
- O editor não baixa vídeos nem transcrições do YouTube: o navegador bloqueia.
- Para buscar os virais de um canal, use a Caçada da Agência.

## Animações pela fala: versão profissional

**Sincronia com a narração**
- Cada movimento começa no instante em que a palavra é dita: o navio afunda em "afundou", a carta cai em "caiu" e o dinheiro cresce em "cresceu".
- Assuntos secundários entram em cena quando são falados, com impulso e assentamento.

**Novas ações**
- Aparece/surgiu: o assunto entra com impulso.
- Cresce/aumentou: o assunto ganha escala.
- Sumiu: agora também vale para fogo, vela, lâmpada, estrela e lua.
- Afundar, subir e apagar seguem o momento da fala.

**Explosão**
- Clarão, onda de choque, faíscas com rastro e fumaça.
- A câmera dá um tranco com zoom no instante da palavra.
- O fogo ganha brasas subindo.

**Câmera de cinema**
- A aproximação mira o assunto principal.
- Há profundidade de campo: o fundo desfoca aos poucos enquanto o assunto fica nítido.
- Os objetos que flutuam, caem ou quicam têm sombra de contato.

**Acabamento**
- Correção de cor (azul-petróleo e laranja à noite, dourado de dia).
- Raios de sol nos dias abertos, granulação de filme e vinheta.

**Enquadramento**
- O contorno real de cada desenho é medido, para nada sair cortado na borda.

**Escolha de assuntos**
- "Minutos depois" e "três da manhã" não viram mais um relógio. Ações também valem para assuntos secundários (ex.: o barco ao lado afunda).

## Personagens animados e legendas dinâmicas

**Personagens**
- Quem fala na cena agora é um personagem desenhado e animado, no lugar da silhueta.
- O rosto pisca, e o olhar passeia pela cena.
- A boca abre e fecha no ritmo da fala, e a cabeça acompanha a fala.
- Os braços fazem gestos nas ênfases.
- **Expressões pela fala:**
  - medo ("socorro", "cuidado"): olhos arregalados, boca em O e mãos para cima;
  - tristeza ("morreu", "sozinho"): sobrancelhas caídas e boca para baixo;
  - alegria ("consegui", "vencemos"): sorriso e aceno;
  - dúvida (pergunta): cabeça inclinada.
- Quem fala pelo rádio segura o rádio perto da boca.
- O mesmo personagem tem sempre a mesma pele, cabelo e roupa em todas as cenas. À noite as cores escurecem e ganham luz de recorte.

**Enquadramento**
- A aproximação da câmera para antes de cortar o assunto principal.

**Escolha do assunto**
- Palavras que só lembram um símbolo ficam atrás do objeto concreto da frase. Em "o vigia viu uma carta", aparece a carta, não um olho.

**Legendas animadas** (Automações: "Legendas animadas", ligada por padrão)
- A frase inteira aparece em blocos curtos, e cada palavra acende em amarelo quando é falada.
- No formato vertical o estilo é "pop"; no horizontal, "karaokê".

## Sincronia pela voz real, boca por sílaba e figurinos

**Voz medida**
- Ao gerar a narração, o editor mede a voz de cada cena: o volume a 30 quadros por segundo e os trechos falados, com as pausas.
- Legendas, animações (afundar, cair, explodir, entrar em cena) e a boca dos personagens seguem esses tempos reais, e não mais uma estimativa.

**Boca por sílaba**
- A abertura da boca segue o volume real da voz.
- A forma segue a vogal da sílaba que está sendo dita: "a" aberta, "e"/"i" larga com dentes, "o" redonda, "u" pequena e "m/b/p" fechada.

**Figurinos pelo nome do personagem**
- Capitão ou marinheiro: quepe e dragonas.
- Médico: jaleco e estetoscópio.
- Detetive: chapéu e sobretudo.
- Policial: boné e botões dourados.
- Vigia ou guarda: boné e colete.
- Padre: colarinho.
- Chef: touca.
- Cientista ou professor: jaleco.
- Criança: menor.
- Avô ou avó: cabelo grisalho.
- Os penteados variam: liso, cacheado, coque e volumoso.

**Voz sem rosto**
- "Voz", "uma voz" ou "desconhecido" pelo rádio mostra o rádio, e não uma pessoa.

## Estilo CapCut: camadas, efeitos, transformar e projetos

**Aba Camadas (grupo Editar)**
- Você pode pôr textos e figurinhas por cima do vídeo, cada um com começo e fim próprios.
- Para mover uma camada, arraste-a na prévia. Também há controles de tamanho, giro, opacidade e posição.
- Textos:
  - 6 fontes;
  - 7 estilos: contorno, caixa, sombra, neon, degradê, tarja e limpo;
  - 2 cores.
- Animação:
  - entrada: aparecer, subir, zoom, pop, máquina de escrever, deslizar ou quicar;
  - saída: sumir, descer ou encolher;
  - repetição: pulsar, balançar, girar, flutuar ou piscar.
- Modelos prontos: título impacto, nome (lower third), citação, neon, destaque, inscreva-se, contagem 3‑2‑1 e degradê.
- Figurinhas: 40 emojis e 6 formas para destacar (seta, círculo, moldura, sublinhado, balão de fala e faixa).
- Cada camada pode ser duplicada, trazida para a frente ou excluída.
- As camadas são salvas no projeto (`camadas` em `pjData`/`pjLoad`).

**Aba Efeitos (do clipe selecionado)**
- 20 efeitos com controle de intensidade:
  - movimento e distorção: tremor, glitch, VHS, separar cores, zoom pulsante, pixelado e espelho;
  - luz e cor: flash na entrada, desfoque na entrada, luz vazada, brilho, cor → P&B e filme antigo;
  - enquadramento: faixas de cinema;
  - partículas: neve, chuva, brilhos, confete e corações.
- Ajustes: temperatura, vinheta, granulado, nitidez e desfoque.
- Transformar: zoom, posição, rotação, girar 90°, espelhar, virar e fundo desfocado.
- **Quadro-chave:** anima o enquadramento do início ao fim do clipe. Prontos: zoom lento, afastar, panorâmica e giro suave.
- Entrada e saída da imagem: do preto e ao preto. Nos clipes de vídeo, o som também pode entrar e sair aos poucos.
- Atalhos: aplicar em todos, efeitos variados e copiar tudo deste clipe para todos.
- Tudo fica em `c.ce` e entra na exportação. O código fica em `window.__tfB` (antes do clipe) e `window.__efA` (depois do clipe, antes da legenda).

**Aba Projetos (grupo Criar)**
- Rascunhos ficam no aparelho (IndexedDB `evproj1`), com vídeos, fotos, camadas e efeitos.
- O app salva sozinho a cada 15 s (`ev-pjauto`). Também é possível salvar agora, criar um projeto novo, abrir, duplicar, renomear e apagar.
- Não há limite de projetos além do espaço do aparelho.

## App independente e sem limites (aba Mais)

- **IA própria:** Claude (padrão aqui), OpenAI, Claude por API, Gemini, Groq, OpenRouter, DeepSeek, outro serviço compatível com OpenAI, ou Ollama/LM Studio grátis no computador.
  - A chave fica só no aparelho.
  - O botão "Testar a IA" confere se a configuração funciona.
  - Sem IA nenhuma, o Modo sem créditos faz tudo.
- **Baixar o app:** há duas versões.
  - App leve: 1 arquivo HTML.
  - App completo e instalável: .zip com as vozes. Os pacotes de vozes Kokoro, Faber e Cadu se baixam à parte.
  - As duas rodam em qualquer navegador, sem o Claude.
- **Armazenamento:** mostra o espaço usado e tem o botão "Proteger meus dados", para o navegador não apagar os projetos.

## Legenda automática pelo áudio (Whisper no aparelho)

- Fica na aba Camadas, em "🎙 Legenda automática pelo áudio". O app ouve a fala dos clipes de vídeo, ou da narração importada na aba Voz, e cria legendas sincronizadas como camadas (`auto:1`). Depois de criadas, elas podem ser editadas, movidas na linha do tempo e apagadas de uma vez.
- Opções:
  - idioma: detectar sozinho, português, inglês, espanhol, francês, italiano, alemão ou japonês;
  - 5 estilos;
  - 2 a 10 palavras por vez, ou a frase inteira;
  - posição e letras maiúsculas.
- Configuração guardada em `ev-legauto`.
- Modelo: Whisper base (OpenAI, licença MIT), em ONNX quantizado, rodando no onnxruntime-web que o app já tem.
  - Arquivos: `voz/whisper-enc.wav` e `voz/whisper-dec-0/1.wav`, que são o modelo com um cabeçalho WAV de 44 bytes, mais `voz/whisper-vocab.json`.
  - Na 1ª vez baixa ~77 MB e guarda no IndexedDB `evwh1`.
- Processo: espectrograma log-mel (80 bandas, janelas de 30 s), decodificação gulosa com marcas de tempo e divisão do texto em blocos pelo tamanho das palavras.
- Teste: 48 s de narração em português viraram 31 legendas em ~16 s, sem créditos.
- O pacote "Legenda automática" pode ser baixado junto com o app completo (aba Mais → App independente).

## Clipe ao contrário (aba Efeitos)

- O botão "⏪ Inverter clipe" funciona em clipes de vídeo de até 60 s. Inverte a imagem e o som e pode ser desfeito.
- Como funciona: o app lê os quadros de trás para frente (24–30 fps, até 1280 px), inverte o áudio e grava um vídeo novo com MediaRecorder. Leva mais ou menos o tempo do clipe.

## Linha do tempo com trilhas (aba Camadas)

- Trilhas:
  - 🎬 clipes, com miniaturas;
  - 🔤 camadas, divididas em faixas quando se sobrepõem;
  - 🎵 música e 🎙 narração.
- Uma linha vermelha marca o ponto que está tocando.
- O que dá para fazer:
  - arrastar um texto ou figurinha para mudar quando aparece;
  - arrastar as pontas para mudar a duração;
  - arrastar um clipe para trocar a ordem;
  - tocar para ir até aquele ponto;
  - aproximar ou afastar com ＋/－ (`ev-tlz`).

## Vozes Piper compactadas

- Faber e Cadu agora usam pesos int8 por canal: `DequantizeLinear` antes de cada Conv, com o cálculo continuando em fp32.
- Cada voz caiu de 63 MB para 17 MB. Os arquivos mantêm os mesmos nomes `voz/faber-0/1.wav` e `voz/cadu-0/1.wav`.
- Teste: transcrição da fala e espectro iguais aos do modelo original. A diferença média do espectro log-mel ficou ≤ 0,02.
- Motivo: abrir espaço para o modelo de legendas sem passar do limite de 256 MB por versão.
- Os originais estão guardados fora do app.

## Tela inicial

- Ao abrir o app sem clipes aparece uma tela inicial, no estilo do CapCut. Ela é uma camada fixa (`#hmw`) que fica por cima do editor.
- O que ela mostra:
  - um botão grande "＋ Novo projeto";
  - atalhos para Legenda automática, Remover fundo, Inverter vídeo, Vídeo em 1 clique e Criar com IA;
  - a grade de modelos de vídeo;
  - os projetos recentes, salvos no aparelho, com miniatura, duração e data. Tocar em um projeto abre ele.
- Qualquer botão dela fecha a tela e segue para o editor. "Ir para o editor ✕" fecha sem fazer nada.
- O botão 🏠 no topo do editor volta para a tela inicial.
- A tela também fecha sozinha quando chega um comando da agência (`message`) ou quando uma aba é aberta pelo app.

## Remover fundo (pessoa, sem tela verde)

- Fica em Efeitos → "✂️ Remover fundo". Usa o modelo MODNet, com pesos int8 e dequantização Cast+Mul, guardado em `voz/modnet.wav` (9 MB, cache no IndexedDB `evwh1`, chave `mn1`). Tudo roda no aparelho.
- Foto: recorta em cerca de 1 s.
- Vídeo: recorta 12 quadros por segundo; 3 s de vídeo levam cerca de 15 s.
- A máscara fica em `c.mk`. Ela não é salva no rascunho, então depois de reabrir o projeto é preciso recortar de novo.
- Opções de fundo:
  - desfocado;
  - cor;
  - imagem própria;
  - preto;
  - contorno colorido opcional.
- Também dá para parar o recorte no meio ou desfazer.

## Curvas de velocidade

- Ficam em Efeitos → "🎢 Curva de velocidade". Valem só para clipes de vídeo.
- Curvas prontas:
  - Montagem;
  - Herói;
  - Bala;
  - Salto;
  - Flash de entrada;
  - Flash de saída;
  - Câmera lenta no fim;
  - Personalizada (5 pontos de 0,1× a 5×).
- A duração do clipe é recalculada pela curva, e a velocidade muda a cada quadro, tanto na prévia quanto na exportação. Fica salva em `ce.vc`.

## Máscaras

- Ficam em Efeitos → "⬭ Máscara".
- Formas:
  - círculo;
  - retângulo;
  - coração;
  - estrela;
  - faixa;
  - linear.
- Ajustes:
  - posição;
  - tamanho;
  - giro;
  - borda suave;
  - inverter;
  - cor de fundo.
- Fica salva em `ce.ms`.

## Biblioteca de sons

- São 37 efeitos sonoros, todos gerados no aparelho, sem baixar nada, em 6 categorias:
  - Transições;
  - Impacto;
  - Interface;
  - Engraçados;
  - Suspense;
  - Ambiente.
- Ficam em Camadas, abaixo da linha do tempo. "▶" toca uma prévia; "＋ Pôr aqui" coloca o som no ponto atual.
- Cada som vira uma camada `{t:'snd'}`. Ela aparece na linha 🔊 da linha do tempo, onde dá para arrastar, mudar a duração e o volume. O som toca na prévia, sai na exportação e é salvo no projeto.

## Modelos de vídeo

- São 10 modelos:
  - Viral rápido;
  - Vlog do dia;
  - Antes e depois;
  - Comemoração;
  - Promoção de produto;
  - Viagem;
  - Motivacional;
  - Top 5;
  - Memórias;
  - Passo a passo.
- Cada modelo aplica nos clipes:
  - duração das fotos;
  - transições;
  - efeitos e ajustes;
  - zoom;
  - curva de velocidade;
  - título, textos por clipe e chamada final;
  - sons;
  - música.
- Se ainda não há clipes, o app pede os arquivos primeiro e aplica o modelo depois.
- Também foram incluídos mais 12 modelos de texto na aba Camadas.

## Pacote de modelos (sem limite de tamanho)

- Cada artefato aceita no máximo 256 MB por versão. Para o editor não ficar preso a isso, os arquivos grandes de IA foram para um artefato separado, o "Pacote de modelos do editor" (https://claude.ai/artifact/8epd1cgf4gk5FwiAUKokxN).
- Arquivos que estão no pacote:
  - a voz Kokoro (`voz/kokoro-0/1/2.wav`, 92 MB);
  - a legenda automática (`voz/whisper-enc.wav` e `voz/whisper-dec-0/1.wav`, 77 MB).
- Arquivos que continuam no editor, e por isso funcionam mesmo sem o pacote:
  - as vozes Faber e Cadu;
  - o recorte de fundo;
  - o motor de IA.
  - O editor caiu de cerca de 240 MB para 78 MB.
- Como funciona:
  - Um script no começo da página troca o `fetch` dos arquivos do pacote.
  - Quando um desses arquivos é pedido, o editor abre o pacote como embed (`claude.use('embed')`, `render_artifact`) num cartão pequeno no canto da tela.
  - O pacote avisa que está pronto (`hello`) e envia o arquivo em pedaços de 4 MB por `postMessage`.
  - O editor monta uma resposta em stream, então a barra de progresso continua funcionando.
  - Depois disso o arquivo fica no cache do aparelho, e o pacote só é usado de novo se o cache for apagado.
- O app independente baixado tenta primeiro os arquivos locais e só depois o pacote.
- Para crescer mais: crie outro pacote e acrescente o slug dele em `PKS`. Cada pacote pode ter até 256 MB.
- Quem abre o editor precisa também ter acesso ao pacote. Ao compartilhar o editor, compartilhe o pacote com as mesmas pessoas.

## Remover ruído de fundo com IA

- Liga em Montagem → Cor e voz → "Remover ruído de fundo com IA", ou em Efeitos → "🔇 Som do clipe".
- Usa o RNNoise (licença Apache-2.0, compilado pelo projeto Jitsi) dentro de um AudioWorklet: arquivos `voz/rnnoise-worklet.js` e `voz/rnnoise-sync.js`, 1,9 MB.
- Limpa o som dos clipes na prévia e no vídeo exportado, porque a exportação grava da mesma cadeia de áudio.
- O áudio do editor agora roda a 48000 Hz, que é a taxa que o RNNoise pede. Se o aparelho não aceitar essa taxa, o removedor avisa e fica desligado.
- A escolha fica salva no aparelho (`ev-nr`) e vale para todos os clipes.
- Teste com fala misturada a ruído rosa: o trecho só de ruído caiu de −36 dB para −104 dB, e a fala ficou praticamente igual (−16 → −17,5 dB).

## Borrar área (rosto, placa, nome)

- Em Camadas, há dois botões novos: "▦ Borrar área" e "◯ Borrar rosto".
- Cada um cria uma camada `{t:'blr'}` com:
  - modo: pixelar, desfocar ou tarja preta;
  - forma: retângulo ou oval;
  - largura, altura e força.
- Dá para arrastar a camada na tela e ajustar quando ela aparece na linha do tempo. Atalhos: "Até o fim do vídeo", "Só neste clipe" e "Duplicar".
- As camadas de borrão são aplicadas antes dos textos e figurinhas, então elas não borram os textos. Vão para a exportação e são salvas no projeto.

## Vídeos de IA sempre completos (imagens e narração)
- Se a voz escolhida não carregar (por exemplo, a Kokoro, que fica no Pacote de modelos), a narração usa sozinha outra voz do aparelho (Faber ou Cadu) em vez de sair sem voz.
- Se o Claude não desenhar alguma cena (limite de uso, resposta inválida, rede), o ilustrador do aparelho desenha a cena pela fala, com animação, em vez de deixar o cartão genérico.
- A ponte do pacote de modelos desiste rápido quando o pacote não responde (vigia de 30 s e 10 min sem tentar de novo), para a voz reserva entrar logo.

## Extras (grupo Publicar → ✨ Extras)
- **Conferir antes de exportar**: confere imagens (cenas só com cartão), narração, legendas, duração para Shorts/Reels/TikTok e clipes curtos demais, com botões para corrigir (ilustrar no aparelho com animação, gerar narração, gerar legendas). Ao tocar em Exportar, o editor avisa se faltar algo importante (dá para desligar com "Não perguntar mais").
- **Zonas seguras das redes**: mostra na prévia onde os botões e textos do TikTok, Reels e Shorts (ou o player do YouTube) cobrem o vídeo. Não entra no arquivo.
- **Efeitos de voz na narração**: Grave, Agudo, Esquilo, Monstro, Robô, Rádio, Telefone, Megafone, Eco e Caverna. O efeito vale para a narração inteira e entra no vídeo exportado; "Original" volta a voz sem efeito.
- **Exportar GIF**: 3 a 15 s a partir do marcador, 8 a 15 quadros por segundo, 240/320/480 px de largura, com as animações das cenas.
- **Voz de estúdio** (Extras): estilos Locutor de rádio, Podcast, Mais clara, Mais quente e Suave (tira chiado), ou ajuste manual de graves, médios e agudos, com compressor e volume padronizado. Funciona junto com os efeitos de voz; "Ouvir 8 s" para conferir.
- **Baixar a narração em WAV** (Extras), já com efeito e ajuste aplicados.
- **Conferência** agora também olha a retenção: primeira cena longa demais, falta de texto na tela nos 3 primeiros segundos (com botão "Pôr título no começo") e ritmo lento das cenas.

## Mais rápido e mais fácil de achar
- **Procurar função** (botão 🔎 no topo ou Ctrl+K): acha qualquer botão ou seção do editor pelo nome ("legenda", "GIF", "remover fundo", "exportar"…), abre a aba certa e destaca o botão. Setas escolhem, Enter abre, Esc fecha.
- **1 clique mais rápido**: a voz começa a carregar em segundo plano enquanto as imagens são feitas, então a narração começa na hora; com o Claude, as ilustrações são feitas 3 por vez (antes 2).
- Ao trocar de voz, a anterior só é liberada depois que a nova baixou: se a nova falhar, a reserva continua pronta sem baixar de novo.

## Desempenho: vários núcleos e cache da voz
- **IA em vários núcleos:** no app Android e no site, voz, legendas (Whisper) e remoção de fundo usam até 4 núcleos do aparelho. Medido: a narração ficou ~3,3× mais rápida (4,8 s → 1,5 s para 4 cenas). Dentro do Claude o navegador não permite isso, e o editor continua com 1 núcleo.
- **Cache da narração:** frases já narradas ficam guardadas na memória (até ~60 MB). Narrar de novo sem mudanças leva ~0,01 s em vez de ~4,8 s. Mudando uma cena, só ela é gerada de novo (~0,6 s).

## Vídeos da IA sempre com som e com imagens que acompanham a fala
- **Voz garantida no arquivo:** a voz ao vivo (do Claude ou do navegador) não pode ser gravada. Antes de exportar, o editor agora gera sozinho a narração gravada com a voz do aparelho. Se ela ficar mais longa que o vídeo, as cenas são ajustadas sem perguntar. "Exportar sem voz" continua sendo respeitado.
- **Som liberado:** no celular, o navegador só deixa tocar som depois de um toque. O editor libera o som no primeiro toque na tela. Se mesmo assim estiver bloqueado na hora de exportar, aparece o botão "🔊 Toque aqui para o vídeo sair com som".
- **Imagem que acompanha o que é dito:** nas ilustrações feitas no aparelho, o número, o ano ou o nome próprio falado na frase (ex.: 1972, 3 bilhões, TETRIS, FOSSA DAS MARIANAS) aparece em destaque na cena, junto com o desenho do assunto.

## Edição profissional (estilo Shorts de canal grande e canal dark)
- **Corte a cada 2–3 s pelo que é falado:** cada cena é dividida em trechos de 4 a 9 palavras (na pontuação ou antes de "e", "que", "mas"…). Cada trecho vira um corte com a sua narração, a sua legenda, um movimento de câmera diferente e um whoosh no corte. Sem transições escuras: cortes secos, como nos Shorts.
- **Imagem nova em cada trecho, nesta ordem:** (1) foto do seu **banco de mídia** cujo nome ou etiqueta combina com o trecho; (2) **foto real livre da internet** (Openverse e Wikimedia Commons, no app Android e no site), encaixada com fundo desfocado; (3) ilustração do próprio trecho.
- **Cartão "Seguir"** no final, com o @ do canal.
- **Onde ligar:** 1 clique (chaves "Edição profissional" e "Fotos reais"), Criar do zero (automático) e aba Extras → "Aplicar a edição profissional" no vídeo aberto. A Agência manda essas opções junto com os roteiros.
- **Banco de mídia (Extras):** importe as suas fotos com nomes que digam o assunto (ex.: academia-agachamento.jpg) ou toque em "Etiquetar com o Claude".
- **Créditos:** os créditos das fotos da internet vão para o arquivo de publicação e ficam em Extras → "Créditos das fotos reais".
- **Limite:** dentro do Claude a página não pode buscar fotos na internet (regra de segurança do Claude). Ali entram o banco de mídia e as ilustrações.

## 🌐 Conectar navegador (imagens da internet dentro do Claude)
- **Onde:** aba Publicar → Extras → "🌐 Conectar navegador".
- **Conector de imagens:** ligue o **Unsplash** ou o **Parallel Search** em claude.ai → Configurações → Conectores e toque em "🔌 Conectar conector de imagens". O editor acha sozinho a ferramenta de busca, pede uma imagem vertical para cada trecho falado (com a palavra certa: nome próprio ou assunto traduzido) e usa as imagens que o conector devolve. Elas entram na edição profissional (1 clique, Criar do zero e Aplicar). "🧪 Testar com uma busca" mostra se está funcionando.
- **Seu navegador:** cada trecho do vídeo tem "🔎 Buscar" (abre a busca de imagens já com a palavra do trecho), "📋 Colar aqui" (copie a imagem no navegador e cole), "📁 Arquivo" e arrastar e soltar. A imagem entra no trecho com fundo desfocado e também vai para o banco de mídia.
- **Limite:** dentro do Claude a página só consegue usar imagens que o conector entrega dentro da resposta. Se o conector só mandar links, use o seu navegador e cole. No app Android e no site as fotos reais já vêm direto da internet.

## Narração automática na hora (não só na exportação)
- Com "Automático" ligado na aba Voz (vem ligado), a narração gravada entra sozinha assim que o vídeo tem falas: dá para tocar ▶, ouvir e corrigir erros de fala antes de exportar.
- Mudou uma fala, a voz ou a velocidade? A narração se refaz sozinha uns segundos depois (só as frases novas são geradas; o resto vem do cache). As cenas se ajustam à voz de novo.
- Voz gravada ou importada por você nunca é trocada. Se você tirar a voz de propósito, ela só volta quando você mudar alguma fala.
- Medido: vídeo novo de 3 cenas ganha a voz em ~9 s; trocar uma fala refaz a narração em ~4 s.

## 🤖 Navegador da IA (app Android)
- No app Android (Editor 2.1 e Agência 1.7) o editor tem um navegador próprio. Na edição profissional a IA pesquisa na internet a imagem de cada trecho falado. A pesquisa usa as palavras ditas no trecho, por exemplo “tubarão branco oceano” ou “japão pescadores”.
- O próprio aparelho baixa a imagem, sem bloqueio de navegador, reduz para até 1600 px e a encaixa no formato do vídeo com o fundo desfocado.
- As fontes, em ordem:
  1. Bing Imagens, com filtro de licença livre;
  2. Wikimedia Commons;
  3. Openverse.
- Só entra imagem cuja página ou título contém as palavras pesquisadas, para nada aparecer fora do assunto.
- Os créditos (site e licença) vão para o texto de publicação.
- Ordem das fontes em cada trecho: banco de mídia → navegador da IA → fotos livres → conector do Claude → ilustração local.
- Em Extras → “🌐 Conectar navegador”:
  - “🧪 Testar o navegador da IA” faz uma busca de teste;
  - em cada trecho, “🤖 IA busca” pede uma imagem nova, diferente das que já vieram.
- No site, o editor continua com as fotos livres (Openverse e Wikimedia). Dentro do Claude, a página não abre a internet sozinha: use um conector de imagens (Unsplash ou Parallel Search) ou o “🔎 Buscar” + “📋 Colar aqui”.
- Ajustes feitos ao produzir o vídeo sobre dopamina:
  - O navegador da IA só pesquisa quando a fala tem um assunto concreto (nome próprio ou objeto). Frases como “A boa notícia é” ficam com a ilustração, para não entrar foto aleatória.
  - O Bing pesquisa em português. A Wikimedia e o Openverse pesquisam em inglês, e em todas as fontes a imagem precisa ter as palavras no título.
  - Na edição profissional os cortes agora são secos: a imagem não surge mais do preto a cada corte, nem no cartão “Seguir”.
  - O 1º trecho de cada cena também ganha ilustração própria quando a cena era só um cartão. Acabou a claquete genérica.

## 🎬 Motion design profissional (no lugar dos bonequinhos)
- Na edição profissional, todo trecho sem foto real vira motion design de verdade:
  - o texto da fala entra palavra por palavra, junto com a voz;
  - a palavra-chave ganha marca-texto na cor do estilo;
  - números viram contador animado (ex.: “86 BILHÕES”);
  - a etiqueta do assunto do vídeo fica no topo (ex.: “DOPAMINA”);
  - o fundo é escuro, com luzes em movimento, grade sutil, câmera viva com “punch” na entrada, granulação e vinheta.
- São 5 layouts que se alternam: frase centralizada com marca-texto; frase alinhada à esquerda com barra; palavra gigante com a frase embaixo; contador; frase com a palavra colorida.
- Nesses trechos a legenda de baixo sai, porque o próprio texto animado já é a legenda.
- As fotos reais da edição profissional ganham acabamento de cinema: vinheta e granulação.
- Para ligar ou desligar: “🎬 Motion design profissional” no 1 clique e em Extras → edição profissional. Vem ligado. Desligado, volta às ilustrações animadas.

## Ritmo calmo, narração sem cortes e estilo refinado
- **Narração mais calma:** a velocidade padrão passou de 1 para 0,92. Quem usava a velocidade normal passa para 0,92 uma única vez; quem escolheu outra velocidade fica com a sua.
- **Pausas mais longas:** 0,5 s entre frases e 0,24 s nas vírgulas, para a voz respirar.
- **Cortes no ritmo da fala:** a edição profissional corta a cada 6 a 15 palavras (cerca de 3 a 5 s), sempre numa pausa natural.
- **Sem cortes nas falas:** cada frase é narrada inteira, com entonação contínua, e o áudio é dividido nos silêncios entre as palavras.
- **Pronúncia em português:** só para a voz, sem mudar a legenda.
  - Siglas são soletradas (TDAH vira “tê dê agá”, DNA vira “dê ene á”) ou lidas como palavra quando dá (NASA, ONU).
  - Símbolos e unidades saem por extenso: “%” vira “por cento”, “km” vira “quilômetros”, “R$ 50” vira “50 reais”.
- **Estilo refinado:**
  - frases longas aparecem em páginas de até 6 palavras, sempre em letra grande;
  - a página entra inteira e a palavra falada acende na cor do estilo (karaokê);
  - as fotos reais ganham a mesma legenda animada, com degradê escuro embaixo;
  - uma barra de progresso fina fica no topo.
- **Segurança das imagens da internet:**
  - o Bing pesquisa com a busca segura no nível máximo;
  - sites e palavras de conteúdo adulto ou violento são bloqueados no app e de novo no editor.
- **Páginas que fecham a ideia:** as frases longas são divididas em páginas que nunca terminam em “de”, “em”, “a”, “que” e palavras assim. Quando há vírgula ou ponto, a página termina nela.

## Imagens mais certeiras e destaques melhores (teste com o vídeo sobre vídeos curtos)
- **Busca de imagens mais precisa:**
  - ordinais saem da busca (“O quarto é o tempo” não busca mais quarto de dormir);
  - verbos no imperativo também (“tire o celular” não traz mais pneu, que é “tire” em inglês);
  - palavras genéricas também (“problema”, “minutos”, “sensação”…);
  - o assunto do vídeo entra como contexto (“celular noite tela”, “sono vídeos curtos”).
- **No Bing:** quando a busca tem duas palavras ou mais, a imagem precisa ter pelo menos duas delas na página ou no título. Redes sociais e lojas ficam de fora, porque trazem prints com a interface do app ou fotos de produto.
- **Na busca reserva (Wikimedia e Openverse):** não usa mais traduções fracas (“camera”, “food”, “screen”…), que traziam câmeras antigas e catedrais. Imagens de animais de laboratório, diagramas e logotipos ficam de fora.
- **Motion design:**
  - o ano não ganha mais ponto de milhar (“2024”, e não “2.024”);
  - o destaque evita ordinais e verbos fracos (“SONO” no lugar de “SEGUNDO”);
  - a etiqueta do topo usa as duas palavras do assunto quando elas aparecem juntas (“VÍDEOS CURTOS”).

## Estilo viral profissional (nível dos vídeos de referência)
Liga sozinho na edição profissional e no 1 clique. Fica em Extras → “🔥 Estilo viral profissional”, e na tela do 1 clique.
- **Personagens ilustrados próprios, com história:**
  - dois personagens fixos, com desenho original: o **Zé** (gorro e moletom, o lado ansioso) e o **Max** (barba, confiante);
  - a IA lê cada trecho da fala e escolhe:
    - o cenário: quarto à noite, rua com fachada antiga, academia, escritório, cozinha ou cidade à noite;
    - quem aparece: o Zé nos problemas, o Max nas soluções, os dois juntos nas comparações (“enquanto um…, o outro…”);
    - a emoção: medo, raiva, cansaço, tristeza, dúvida, alegria ou preocupação;
    - o gesto: celular na mão com a luz da tela no rosto, mãos na cabeça, mão no queixo, braços cruzados, bíceps, deitado na cama com cobertor;
  - animação viva: respiração, piscar, tremor de medo, lágrima, gota de suor, “zzz”, balão de pensamento e gato preto de olhos amarelos em algumas cenas;
  - câmera de cinema: plano aberto e plano médio no rosto alternados, aproximação lenta, “punch” na entrada e vinheta;
  - a mesma frase fica no mesmo cenário (continuidade); números grandes continuam com o contador animado.
- **Legenda viral:** branca, grossa, com contorno preto e no máximo duas linhas.
  - Fica no topo nas cenas ilustradas, no meio-baixo nas fotos e vídeos, e na divisa na tela dividida.
  - A palavra falada acende em amarelo.
- **Medidor na tela:** quando a fala cita CORTISOL, DOPAMINA, SEROTONINA, ANSIEDADE, ESTRESSE, FOCO, ENERGIA, TESTOSTERONA, MOTIVAÇÃO ou VÍCIO, aparece uma barra.
  - Ela sobe com “aumenta”, “dispara”, “pico” e cai com “diminui”, “despenca”, “baixa”.
  - A cor muda de verde para vermelho, e a barra treme e mostra “▲ PICO” quando passa do limite.
- **Lista numerada:** o trecho que começa com “1.”, “primeiro”, “segundo”… ganha um selo amarelo com o número.
- **Gancho no início:** uma caixa branca no topo nos primeiros 2,5 s, com a pergunta de abertura ou o assunto do vídeo.
- **“Seguir” animado no final:** um cartão de perfil com foto, nome do canal, selo azul e @. A mão entra, toca e o botão vira “✓ Seguindo”. O nome do canal se escreve no campo da seção.
- **Tela dividida com apresentador:** botão “🎙️ Vídeo com apresentador”. Você escolhe o vídeo em que fala para a câmera:
  - o editor ouve a fala no aparelho (Whisper) e corta a cada frase;
  - você fica na metade de baixo, com o seu áudio;
  - em cima entram foto, vídeo ou personagem para cada frase;
  - a legenda fica na divisa;
  - a narração por IA não é gerada, porque a voz é a sua.
- **Vídeos reais de fundo (B-roll), no app Android:**
  - nos trechos com assunto concreto, um a cada dois vira vídeo de verdade em vez de foto;
  - a fonte é o Wikimedia Commons (sem chave) ou o Pexels, com a sua chave grátis de pexels.com/api no campo da seção, que traz vídeos melhores;
  - o vídeo entra com fundo borrado quando o formato não bate, e fica guardado no cache do app por 2 dias.
- **O que não é usado, de propósito:**
  - desenhos e filmes com direitos autorais (Simpsons, Bob Esponja, cenas de filmes) e personagens de meme de terceiros;
  - no lugar deles entram os personagens próprios, as suas mídias e imagens e vídeos de licença livre.

## Voz humana e ilustrações por IA (no lugar das animações fracas e da voz robótica)
- **Voz humana:**
  - **Google neural do aparelho (app Android, grátis):** a mesma voz natural dos apps do Google, gerada no próprio celular pelo “Texto para fala” do Android. Passa a ser a voz padrão no app, uma vez, para quem estava numa voz offline.
  - **ElevenLabs:** a mais humana. Cole a sua chave e, se quiser, o ID de uma voz (Extras → 🔥 Estilo viral → 🗣️ Voz humana).
  - **OpenAI natural:** usa a chave da OpenAI de “IA própria”, ou a que você colar no campo. Narra com instrução de narrador brasileiro envolvente e pausas naturais.
  - Com essas vozes, a frase inteira vai de uma vez, com entonação contínua, e depois o áudio é repartido entre os cortes nas pausas. O silêncio das pontas é cortado e o volume é igualado.
  - O botão “▶ Ouvir um teste” toca a voz escolhida. No app, dá para escolher qual voz do Google usar.
  - Sem chave ou fora do app, o editor volta sozinho para uma voz offline e avisa.
- **Ilustrações geradas por IA:**
  - cada cena sem foto vira uma imagem desenhada por IA, no lugar do desenho feito por código;
  - estilos: quadrinho de meme (como os vídeos virais), foto realista de cinema, animação 3D ou documentário sombrio;
  - os personagens são sempre descritos do mesmo jeito (o Zé de gorro e moletom, o Max de barba), com a mesma semente, para manter a continuidade;
  - a emoção, o gesto e o cenário vêm da leitura da fala. Dentro do Claude e com “IA própria”, o diretor de cena também escreve a descrição da imagem ideal de cada trecho;
  - geradores: OpenAI (gpt-image-1) ou Google Gemini, se estiverem em “IA própria”; senão, o Pollinations grátis, com 1 imagem a cada 45 s, ou sem limite com a chave dele;
  - o vídeo aparece na hora com os personagens desenhados, e cada cena é trocada pela ilustração da IA assim que fica pronta;
  - a exportação espera as ilustrações terminarem, mostrando quantas faltam;
  - a imagem ganha câmera viva: aproximação lenta, troca de enquadramento a cada 2,4 s e “punch” no corte;
  - dentro do Claude as imagens externas são bloqueadas, então ali ficam os personagens desenhados.

## YouTube: ideias e estilo de edição aprendido

- Botão **📺 YouTube** na tela inicial (e em Estilo viral). A agência tem o mesmo recurso.
- **Conexão com o YouTube, como a do navegador:**
  - no app Android a conexão é direta, sem chave: o app busca no YouTube como um navegador e baixa a legenda pública do vídeo;
  - **🌐 Navegar no YouTube** abre o YouTube dentro do app (dá para entrar na conta). Abra qualquer vídeo e toque em **🎓 Usar este vídeo no editor**: título, canal, duração e visualizações vêm junto, e a transcrição também, se ela estiver aberta (⋯ → Mostrar transcrição);
  - dentro do Claude, ligue o conector **vidIQ** (claude.ai → Configurações → Conectores) para buscar vídeos em alta e fora da curva; sem ele, o Claude pesquisa na web;
  - no site, cole uma chave grátis da YouTube Data API v3 (Google Cloud → APIs → YouTube Data API v3 → Credenciais → Chave de API). A chave também vale no app, onde é opcional.
- **Achar vídeos que viralizaram**: busca por tema e filtro (Shorts ou todos; 30 dias, 90 dias ou 1 ano). Ordena por visualizações por dia; 🔥 mostra quantas vezes o vídeo passou do tamanho do canal (com chave) ou da média da busca (sem chave). **Em alta no Brasil** mostra o que está subindo nesta semana.
- **💡 Ideias originais**: 6 ideias novas inspiradas no vídeo, sem copiar; **Criar este vídeo** leva direto ao Vídeo em 1 clique.
- **🎓 Aprender a edição**: usa a transcrição (do navegador, da legenda automática ou colada) e, opcionalmente, uma gravação de tela para medir os cortes. Guarda o estilo: ritmo de cortes, palavras por segundo, gancho, estrutura e recursos. Com o estilo ligado, os próximos vídeos seguem esse ritmo (legendas, cortes e reenquadramentos).
- Nada é baixado do YouTube nem copiado: só estrutura e técnica.

## Histórias no mar e pronúncia de nomes

- Quando o roteiro se passa no mar (navio, naufrágio, farol, piratas, tripulação), o Estilo viral troca os personagens do quarto por cenas de cinema desenhadas na hora: escuna de cinco mastros com velas rasgadas, lua e reflexo no mar, neblina que passa, tempestade com raios, farol com facho varrendo a neblina e o navio sumindo como fantasma. A cena muda no ritmo do estilo aprendido, e as fotos reais entram por cima quando a busca encontra.
- Dicionário de pronúncia: a voz lê nomes estrangeiros do jeito certo (ex.: “Carroll Deering” → “Kérol Díring”), sem mudar a legenda.

## Narração humana

A voz agora fala como uma pessoa, não como um leitor de texto:

- **Normalizador de fala**: números, datas, horas, valores em reais, porcentagens, unidades e ordinais são lidos por extenso e com o gênero certo ("21 pessoas" → "vinte e uma pessoas", "R$ 2 milhões" → "dois milhões de reais", "31/01/1921" → "trinta e um de janeiro de mil novecentos e vinte e um"). Emojis, hashtags e links são removidos da fala; siglas e frases em CAIXA ALTA não são soletradas. A legenda continua com o texto original.
- **Entonação por frase**: perguntas sobem o tom, revelações ("mas", "de repente", "ninguém"…) descem e desaceleram, chamadas para ação ficam mais animadas. Na voz Google do Android o tom muda de verdade; nas vozes ElevenLabs e OpenAI a direção vai junto com a frase.
- **Continuidade**: ElevenLabs recebe a frase anterior e a seguinte (previous/next text) e a OpenAI recebe a frase anterior, então a entonação não reinicia a cada frase.
- **Pausas humanas**: as pausas variam um pouco, e as emendas têm fade de 6 ms (sem estalos).
- **Respiração natural** (opção nas Opções de voz): um respiro discreto antes das frases longas.

## Acabamento automático

Ativado em "✨ Acabamento automático" (painel de referência). Antes de exportar (e enquanto você edita), o editor:

- **Transições inteligentes**: escurece em saltos de tempo ("dias depois", "anos mais tarde"), flash nas revelações, fade/zoom alternados nas trocas de cena — só no começo das frases.
- **Look de cor** pelo clima do roteiro (mistério, triste, alegre, épico, ciência), com grão de filme.
- **Sons pelo sentido**: whoosh nos saltos de tempo e trocas de cena, impacto nas revelações, batida de coração em frases de medo, subida nas perguntas de mistério e estalo quando aparece local/data. Nunca dois sons a menos de 2,5 s. Um som repetido em quase todo corte (preenchimento automático) é trocado por esses; os sons que você escolheu ficam.
- **Tarjas de local e data** (📍 / 📅) na primeira menção de lugares e anos.
- **Checagem final**: clipes parados recebem movimento, e imagens repetidas em sequência ganham outro enquadramento.

Suas transições manuais nunca são substituídas.

## Mascote Nino (canais "E se…")

Nos vídeos "E se…" (modelo de canal **E se… (cenários)** ou roteiro que começa com "E se"), o protagonista desenhado passa a ser o **Nino**: mascote próprio, de corpo laranja em forma de feijão, boné verde-água virado para trás, óculos redondos enormes e camiseta amarela com "?". Ele tem as mesmas emoções e gestos do Zé (medo, pensando, celular, feliz, na cama) e não gasta créditos. Em "🔥 Estilo viral profissional" dá para escolher o protagonista: automático, Nino ou Zé.

Para remodelar um canal de sucesso: use a mesma estrutura que funciona (pergunta "E se…" forte, regra do cenário, consequências crescentes, reviravolta), mas com premissas, roteiros, personagem e visual próprios.

## Remodelar enviando o vídeo

Em **🔁 Remodelar vídeo viral (sem plágio)**, toque em **📤 Enviar o vídeo viral e remodelar**. O editor:

1. Transcreve a fala no aparelho (Whisper, sem créditos).
2. Lê o visual: se é desenho ou imagem real, se as cenas são claras ou noturnas, as cores principais e o ritmo de cortes por minuto.
3. Lê a capa, se você enviar em **🖼️ Capa do vídeo**: cores e onde fica o texto grande.
4. Cria um vídeo NOVO no grau **"Mesmo assunto, cenário e capa · tudo reescrito"**: mesma premissa, mesmo tipo de cenário, mesma sequência de momentos que prendem, mesmo tipo de gancho e a mesma composição de capa. Falas, imagens, personagem e capa são feitos do zero, e cada roteiro passa pelo medidor de originalidade.

Nada do vídeo original (imagens, voz, trechos, música ou a capa em si) é reaproveitado. Isso protege o seu canal: o YouTube identifica reenvios com pequenas mudanças e pode tirar a monetização ou dar strike.

## Objetos e personagens nas cenas desenhadas

- **Dona Cida** (avó própria: coque grisalho, óculos meia-lua, cardigã lilás, saia verde, colar de pérolas) entra ao lado do protagonista quando a fala cita avó ou vovó.
- **Objetos citados na fala aparecem na cena**: garrafão de água (erguido quando a frase fala em levantar), dominó, moedas, cronômetro, caderno, escada e nascer do sol. Nessas frases a câmera não fecha no rosto, para o objeto ficar visível.
- Histórias de avó acontecem na cozinha e na fachada da casa, alternando.

## Estilo "E se" horizontal (rua brasileira)

- **Beto**: protagonista de cabeça redonda, topete castanho, moletom verde e tênis vermelhos (escolha "Beto" em Protagonista).
- **Cenários novos**: rua brasileira de dia (casas coloridas, telhados de barro, morro com o Cristo, calçada de pedras) e sala da avó (papel de parede, sofá, quadro, planta, tapete). Histórias com avó alternam rua, sala e cozinha.
- **Vídeo horizontal (16:9)**: personagens maiores e mais próximos, legenda embaixo, objetos atrás dos personagens.

## Voz padrão e ritmo de fala

- As vozes gratuitas padrão agora são as **Kokoro** (Alex, Santa e Dora): numa transcrição de teste, elas erraram de 0% a 1,6% das palavras, contra cerca de 13% das vozes Piper (Faber e Cadu), que trocam palavras comuns ("portão" vira "puratão", "regra" vira "regrama"). Faber e Cadu continuam disponíveis, marcadas como "pronúncia menos precisa".
- O silêncio que a voz de IA deixa no começo e no fim de cada frase é cortado antes da montagem, então as pausas não se somam: a pausa média entre frases caiu de 1,2 s para cerca de 0,6 s, e o ritmo fica em torno de 155 palavras por minuto, como um narrador falando normalmente.
- **Sincronia da voz com o vídeo:** a narração de IA é feita cena a cena, já no tempo exato de cada cena. O botão de ajustar voz e vídeo não redistribui mais as cenas por detecção de pausas nesse caso (isso atrasava as legendas em 1 a 1,5 s); só estende a última cena se a voz passar do fim.
- **Legenda karaokê pela voz:** a palavra destacada segue os trechos em que a voz realmente fala em cada cena, com tempo proporcional ao tamanho de cada palavra, em vez de ser espalhada por igual pela duração da cena.

## ⭐ Padrão de edição de todos os vídeos (Padrão do canal)

**Regra fixa:** todo vídeo feito com o editor, com a Agência de Edição ou por mim (Claude) sem o editor e sem a Agência segue este padrão, a menos que o pedido escolha outro estilo. Ele junta o tipo de edição dos dois vídeos de referência: a história animada do canal TOI (https://youtu.be/Pzto4sN0fkM) e a lista comentada do canal Nathan M.B.C (https://youtu.be/znXnTQXBCwM). Copia-se o jeito de editar, não o conteúdo, os personagens nem a arte deles.

- **Imagem:** personagem próprio de desenho 2D de traço grosso (o protagonista de moletom verde e os personagens do dia a dia, como a avó) sobre cenários coloridos e bem iluminados: rua de casas coloridas, sala, cozinha e quarto. A cena mostra o que a frase diz (encenação): objetos citados, sons escritos, balões de fala, relógio na hora dita, cama quando se fala em deitar. O lugar só muda quando a fala muda de lugar.
- **Roteiro:** narração conversada que fala com “você”, como um amigo direto, bem-humorado e com opinião.
  - **Lista** (coisas, sinais, hábitos, erros, motivos): gancho que provoca → “Número um.”, “Número dois.”… Cada item tem nome curto, uma cena concreta em que “você” faz aquilo, o que as pessoas pensam e um comentário com ironia leve. O último item é o mais forte, e o fecho vira a chave sem moral.
  - **História:** gancho estranho e concreto → lugar e personagem com detalhes visíveis → acontecimentos cada vez mais estranhos → “você” erra → virada → final que volta ao primeiro detalhe.
- **Edição:**
  - Formato 16:9 (1280×720).
  - Cortes secos no ritmo da fala, cerca de um corte a cada 2,2 s, com plano aberto alternando com close.
  - **Zoom de impacto** que salta para perto nas frases fortes (exclamação, pergunta, “nunca”, “sempre”, “ninguém”, “de verdade”…).
  - Selo grande **#1, #2…** que acompanha “Número um.”, “Número dois.”.
  - Transição suave só entre blocos. Legenda branca com contorno e a palavra falada em destaque.
- **Som:** trilha calma por baixo da voz. Troca de cena sem barulho. Poucos efeitos, só onde a história pede.
- **Voz:** narração com pausas naturais e entonação mais viva nas perguntas e revelações. Para soar como gente, use voz humana (Google do aparelho, ElevenLabs ou OpenAI) ou grave a própria narração.
- **Capa:** fundo claro e limpo, o personagem com a expressão do tema e a palavra-chave em letras grandes, grossas e coloridas.

No editor, o **🎬 Padrão do canal** é o primeiro estilo da aba 🎨 Estilos e já vem aplicado sozinho a quem nunca escolheu outro. Escolher outro estilo troca o padrão, e **🎛️ Sem estilo fixo** volta às opções manuais (as duas escolhas ficam salvas). Como a Agência abre o próprio editor, os vídeos produzidos por ela saem no mesmo padrão.

### Nível de animação e revisão profissional

- **Boca que acompanha a voz:** o personagem abre e fecha a boca no ritmo da narração (pelo volume da voz a cada 1/50 s) e mexe levemente a cabeça enquanto fala. Ele fala quando a frase é dele (balão de fala; a avó quando é ela que diz). Nos vídeos em lista do Padrão do canal, o protagonista vira o apresentador e fala a narração inteira olhando para você, como no vídeo comentado de referência.
- **Mais lugares que seguem a fala:** além de quarto, sala, cozinha, rua colorida, cidade, academia e escritório, agora há **escola** (lousa com giz, carteiras, relógio andando), **mercado** (corredor de prateleiras, placas de preço, faixa de ofertas), **ônibus** (janelas com a paisagem passando, bancos, barras) e **parque/praça** (árvores, banco, nuvens andando, pipa). Basta a fala citar o lugar (“na escola”, “no mercado”, “no ônibus”, “na praça”).
- **Cada item da lista num lugar próprio:** item sem lugar citado ganha um cenário diferente do item anterior e alterna com um segundo cenário ao longo do item. Palavras soltas como “mundo” ou “sair” não levam mais a cena para a rua, e “no trabalho” vai para o escritório. Num vídeo de 5 minutos, o trecho parado mais longo caiu de 76 s para 16 s.
- **Cada item da lista começa num corte novo:** “Número dois.” nunca fica grudado no fim do item anterior, então o cenário e o selo mudam juntos com a fala.
- **Frases curtinhas sem erro de pronúncia:** frases de até 3 palavras (“Sempre!”, “E o pior?”) são lidas pela voz junto com a frase vizinha, porque sozinhas a voz erra a entonação (“Sempre!” saía “sem emprego”). Os cortes de imagem continuam separados.
- **O número abre o item:** quando o trecho é só “Número quatro.”, ele já mostra o lugar do item que começa, não o do anterior.
- **Conferência antes de exportar mais exigente:** além de legenda, duração e ritmo, o editor avisa quando a narração usa voz sintética (com botão para escolher uma voz humana), quando há silêncio longo no meio da fala e quando um trecho fica mais de 14 s com o mesmo cenário e nada novo na tela.
- **Volume:** os vídeos saem perto de −15 LUFS com limitador no fim, no padrão de volume do YouTube (−14 LUFS).

### Como o Claude confere cada vídeo antes de entregar

Todo vídeo que eu (Claude) faço passa por uma conferência antes de ser entregue:

1. **Folha de cenas:** um quadro por trecho com a frase falada, para ver se a imagem mostra o que a narração diz.
2. **Registro de cada cena:** lugar, personagens, objetos e cama de cada trecho.
3. **Volume:** mínimo de 2,2× de folga entre picos e volume médio, e medição em LUFS.
4. **Silêncios:** procura pausas longas no meio da narração.
5. **Voz × roteiro:** reconhecimento de fala (Whisper) para medir erro de pronúncia, palavras por minuto e pausas no meio da frase.
6. **Quadros do vídeo final:** imagens tiradas do arquivo exportado.

Quando algo falha, corrijo o editor e refaço o vídeo em vez de entregar assim.

### Padrão dos melhores narradores e dubladores (vale para o editor, a Agência e o Claude)

Referências usadas: guias de narração de documentário (Typecast, Fiveable, Berkeley Journalism), guias oficiais de direção de voz da ElevenLabs (v3), da OpenAI e do Google Gemini, e estudos de dublagem brasileira (UnB, UFU, UFPel).

**1. O texto é escrito para o ouvido**
- Uma ideia por frase, até cerca de 20 palavras, em ordem direta.
- Nada de parênteses, barras ou siglas sem explicação. Números redondos, fáceis de dizer.
- Falar com uma pessoa só: "você", "a gente".
- Conectores falados ("só que", "e foi aí que", "agora pensa") no lugar de "entretanto" ou "ademais".
- Reticências só onde a voz deve segurar o suspense.
- O roteiro da IA já sai assim, e o editor ainda converte números, unidades, dinheiro e siglas para a forma falada.

**2. Cada gênero tem um narrador (direção de voz)**

| Direção | Como soa | Ritmo |
|---|---|---|
| Documentário | Grave, calorosa, autoridade tranquila, final de frase descendente | ~145 palavras/min |
| Mistério e suspense | Baixa, íntima, perto do microfone, pausas tensas, sem voz de terror | ~135 |
| Contador de histórias | Calorosa, conversa com uma pessoa, melodia variada | ~150 |
| Curiosidades | Energia e sorriso, destaca números, sem tom de propaganda | ~170 |
| Notícia | Clara, firme, sem opinião na voz | ~165 |
| Calmo e reflexivo | Serena, acolhedora, pausas longas | ~130 |
| Motivacional | Começa contida e cresce nas viradas | ~155 |
| Infantil | Alegre, bem articulada, com carinho | ~135 |
| Tutorial | Clara, simpática, pausa entre passos | ~155 |

- A direção é escolhida pelo estilo do vídeo (ou à mão, em Extras → Voz humana → "Direção da voz").
- Gemini, OpenAI e ElevenLabs recebem a direção por escrito. Na ElevenLabs, ela também muda a estabilidade e o estilo da voz. Na voz do Google do aparelho, muda o tom.

**3. A narração tem arco, como num filme**
- **Gancho (3 primeiras falas):** voz presente e intrigante, sem pressa e sem gritar.
- **Meio:** conduz com naturalidade, variando a melodia para nunca ficar monótono.
- **Clímax (60 a 78% do vídeo):** mais intensidade e foco, pausa antes da revelação.
- **Final:** desacelera (3% mais lento nos últimos 8% do vídeo), voz mais baixa e calorosa.
- **Chamada para comentar:** próxima e simpática, nunca de propaganda.

**4. Cada frase tem emoção, ênfase e pausa própria**
- Pergunta sobe no fim. Revelação começa com micro pausa e voz mais baixa. Frase de peso fica mais lenta.
- A palavra principal de cada frase recebe um leve destaque, como o narrador faz com volume, tom e espaço em volta da palavra.
- Pausas não são mecânicas: mais longas antes de revelações e na troca de cena, curtas nas vírgulas, com pequena variação natural.
- Respiração discreta antes de frases longas depois de uma pausa.
- A frase anterior é enviada junto, para a entonação continuar de uma frase para a outra.

**5. Voz tratada como em estúdio**
- Corte de graves embolados, presença na região da fala, controle do "s", compressão de locutor, sala curta e discreta, volume padronizado. A música abaixa sozinha quando a voz fala.

**6. Dublagem (isocronia)**
- Na tradução, cada fala precisa caber no mesmo tempo da original: número de sílabas parecido (no máximo 10% a mais), adaptando a frase em vez de traduzir palavra por palavra, mantendo emoção, perguntas e pausas.
- Em trechos de vídeo, se a fala dublada passar do tempo da cena, ela é refeita até 22% mais rápida, em vez de ser cortada.
- Sincronia labial exata entre português e inglês raramente é possível: o que importa é caber no tempo, no tom e na emoção da cena.

**7. Vozes**
- **Ativação automática (padrão):** a voz "⚡ Automática" escolhe sozinha a melhor voz humana disponível, nesta ordem: Google do aparelho (app Android, grátis), ElevenLabs, Gemini e OpenAI. Ela usa as chaves que você já tiver, inclusive a do Gemini ou da OpenAI em "IA própria". Sem nenhuma, usa a voz offline do estilo (a grave no documentário e no mistério). Quem estava numa voz offline passou para a automática uma vez, e a voz antiga ficou de reserva. Estilos e a Agência não tiram a automática: a voz offline que mandam vira a reserva.
- **Troca sozinha no meio do vídeo:** se uma voz humana falhar (chave recusada, cota, rede), a narração segue com a próxima disponível, em vez de parar, e o nome das vozes usadas aparece no fim.
- **Google Gemini (voz dirigida):** a mais fácil de dirigir. Usa a chave do Gemini e escolhe a voz pelo estilo (Charon no documentário, Algenib no mistério, Puck nas curiosidades…).
- **ElevenLabs:** a v3, mais expressiva, com marcações de interpretação ([curious] em perguntas, [whispers] em revelações curtas de mistério, [excited] em curiosidades). Se a conta não tiver a v3, volta sozinha para a v2.
- **OpenAI:** a OpenAI desliga esta voz em 6/1/2027. Com a chave do Gemini, a narração passa para ele sozinha, com a mesma direção.
- **Voz do Google do aparelho (app Android):** grátis, com o tom ajustado pela direção.

**8. Revisão antes de exportar**
- Mede as palavras por minuto e compara com o ritmo ideal do gênero (aviso acima de +18% ou abaixo de −22%).
- Avisa quando a voz é offline (sintética) e quando a voz escolhida vai deixar de existir.

**Como o Claude narra (também sem o editor):** escreve o roteiro para o ouvido; escolhe a direção do gênero; marca o arco (gancho, meio, clímax, final); define em cada frase a emoção, a palavra de ênfase e a pausa; confere o ritmo em palavras por minuto; e, ao dublar, faz cada fala caber no tempo da original.

### Padrão dos melhores editores (vale para o editor, a Agência e o Claude)

**A regra de seis de Walter Murch (editor de Apocalypse Now e O Paciente Inglês), usada em cada corte:** um bom corte respeita, nesta ordem de peso: emoção (51%), história (23%), ritmo (10%), caminho do olhar (7%), plano da tela (5%) e espaço 3D (4%). Quando não dá para ter tudo, abre-se mão de baixo para cima: a emoção nunca é sacrificada.

- **Câmera a serviço da emoção:** a câmera aproxima devagar na tensão, na revelação e nas perguntas. Afasta para mostrar escala (bilhões, universo, distância) e no desfecho. Nos trechos descritivos, o pan segue na mesma direção dentro da cena, para o olho não pular, e vira só na troca de cena. Antes, o movimento seguia um ciclo fixo, sem olhar o que estava sendo dito. Na tensão, a aproximação é mais forte; na calma, mais suave.
- **Descompressão (o "respiro"):** depois de uma revelação no clímax, a imagem segura mais um instante para a pessoa sentir. Antes da chamada final, há cerca de 1 s de respiro, com a música resolvendo.
- **Duração dos cortes variada:** a revisão avisa quando os cortes têm quase sempre a mesma duração, porque montagem com metrônomo soa automática, e quando o mesmo movimento de câmera se repete 6 vezes seguidas.
- **Capítulos com títulos de verdade:** quando o roteiro é feito em partes, cada parte vira um capítulo do YouTube com o título que o roteirista deu (no mínimo 3 capítulos de 10 s, o primeiro em 0:00).
- **O que já existia e segue valendo:** a trilha cai um instante antes da revelação e volta devagar, cresce no clímax e termina em fade; os cortes ficam mais curtos no gancho e no clímax e mais longos no desfecho; J-cut; contenção de efeitos.

**Como o Claude edita (também sem o editor):** decide cada corte pela regra de seis, com a emoção primeiro. Escolhe o movimento pela emoção da frase, deixa respirar depois dos momentos fortes, varia a duração dos planos e usa as partes do roteiro como capítulos.


Regras tiradas de guias de edição para retenção e documentário, usadas em todo vídeo:

**Roteiro (o que o Claude e a IA escrevem)**
- **Gancho:** no máximo 3 frases, com o momento mais tenso adiantado, um fato que contraria o senso comum ou a pergunta central. Logo depois, uma frase diz o que a pessoa vai descobrir se ficar, sem entregar a resposta.
- **Loop aberto:** a pergunta central só é respondida no fim. Cada parte do meio responde uma pergunta menor e abre outra.
- **Virada:** a maior virada ou revelação fica por volta de 60 a 70% do vídeo. A última parte paga a pergunta do começo, e a chamada para comentar vem só depois.
- **Ponte:** cada parte termina com uma frase que puxa a próxima (uma pergunta, um “mas” ou um detalhe ainda não explicado).
- **Proibido:** introdução do tipo “neste vídeo vamos falar sobre”, frase genérica e repetição.
- **Ritmo de narrador:** frases curtas de impacto alternadas com médias, detalhes concretos que dão para mostrar (nomes, datas, lugares, objetos, números) e uma pausa de 0,6 a 1,2 s antes de cada revelação.

**Montagem**
- **Na abertura,** algo muda na tela a cada 2 a 4 s. Depois, uma mudança visual com sentido pelo menos a cada 15 a 30 s.
- **Corte seco é a regra:**
  - flash no máximo a cada 40 s;
  - zoom de transição no máximo a cada 30 s;
  - tela preta (passagem de tempo) no máximo a cada 25 s;
  - batida de tensão no máximo a cada 45 s.
  - Efeito sem motivo cansa e fica guardado para as viradas.
- **Som:** a música abaixa sob a voz, some um instante antes da revelação, volta devagar com o impacto, cresce um pouco no clímax e termina em fade. Há ambiente sonoro por clima (mar, chuva, cidade, noite, vento).
- **Imagem:** J-cut, plano contínuo, vídeo real com câmera lenta nas frases dramáticas, cor única em todas as fontes e nenhum plano repetido.

**Revisão antes de entregar** (o editor mostra, e o Claude confere sempre):
1. Há gancho nos primeiros 15 s?
2. A primeira troca de imagem acontece antes de 6 s?
3. Os efeitos estão na medida (no máximo cerca de 2,5 impactos e 3 transições fortes por minuto)?
4. Algum vídeo ou foto real se repete mais adiante?
5. Há silêncio longo no meio, trecho parado, voz sintética, volume fora de cerca de -14 a -16 LUFS ou erro de leitura acima de 8% na transcrição?


**Acabamento de documentário (nível dos melhores editores)**
Referências: Walter Murch (a "regra dos seis": a emoção vale 51% de um corte, a história 23% e o ritmo 10%), guias de terceiro inferior para documentários (Soundstripe), análises do estilo de Johnny Harris, artigos sobre silêncio no som (Frame.io, LA Film School, International Documentary Association) e a métrica de introdução do YouTube (quantos ainda assistem aos 30 s).
- **O corte serve à emoção (Murch):** o tamanho dos planos acompanha o arco da história. Cortes mais curtos no gancho (cerca de 30% menores) e no clímax (60% a 78% do vídeo), planos mais longos no desfecho (25% maiores), quando a ideia precisa ecoar.
- **Carimbo de data e lugar:** na primeira vez que a narração cita uma data ou um lugar ("Setembro de mil novecentos e setenta e sete… da Flórida"), aparece no canto de cima um carimbo datilografado ("FLÓRIDA · SETEMBRO DE 1977"). Anos por extenso viram números. No máximo um a cada 15 s, e some sozinho em 4 s.
- **Prévia do clímax no gancho:** nos primeiros 12 s, até dois cartões de texto viram imagens reais do clímax. Isso desperta curiosidade sem entregar a resposta, como a abertura fria dos documentários.
- **Silêncio antes da revelação** (já existia): a música some um instante antes do impacto, ficando só o ambiente, volta devagar, cresce um pouco no clímax e termina em fade.
- **O Claude, ao montar qualquer vídeo,** confere estes quatro pontos além da lista de revisão: ritmo de cortes pelo arco, contexto de tempo e lugar na tela, prévia na abertura e silêncio antes da virada.

### Montagem de editor profissional

Técnicas dos guias de edição profissional (documentário e YouTube), aplicadas automaticamente:
- **J-cut:**
  - A fala nova começa e a imagem troca um instante depois: de 0,10 a 0,22 s, variando, e 0,32 s na troca de cena.
  - Com música importada, a troca cai na batida mais próxima.
  - A legenda segue a fala.
  - Não vale em cartões de texto, em cortes com transição nem dentro do mesmo plano contínuo.
  - Para desligar: `ev-jcut` = 0.
- **Plano contínuo:** os cortes da mesma frase continuam o mesmo vídeo de onde ele parou (até 7,5 s), com a aproximação seguindo. Um assunto novo na fala troca o vídeo.
- **Vídeo de arquivo tratado como um editor faria:**
  - entra no clipe depois do começo, que costuma ser parado;
  - fica em câmera lenta (0,62x) nas frases dramáticas: “morreu”, “ninguém”, “desapareceu”, exclamações e reticências;
  - quando o clipe é curto, é esticado (até 0,5x) em vez de voltar ao começo à vista.
- **Uma cor de cinema para tudo:** fotos e vídeos reais de fontes diferentes recebem a mesma correção de cor do clima do estilo (mistério, noite, frio, quente, vintage, triste, épico, ciência, neon, alegre).
- **Ambiente sonoro:** histórias de neve, montanha ou vento ganham vento frio em rajadas, com estalos de fogueira quando a fala cita fogo.

### Vídeos reais com edição de verdade (fora do app Android também)

- **Vídeo real em cada corte:** no site, no PC e no app instalado, o editor busca vídeos de verdade para cada trecho da fala, como um editor humano monta o B-roll. Antes, isso só funcionava no app Android.
  - **Pexels e Pixabay**, com chave grátis em Extras → Estilo viral: a busca é feita em português (e em inglês quando há tradução) e escolhe o arquivo no formato do vídeo, horizontal ou vertical, perto de 1280 px.
  - **Wikimedia Commons**, sem chave: entra quando faltam resultados.
  - Os vídeos dessas três fontes podem ser usados no vídeo exportado.
- **Toda fala com assunto procura vídeo:** com a chave, uma palavra de assunto basta (“barraca”, “pinheiro”, “neve”). O assunto do vídeo entra junto na busca.
- **Ordem quando não há vídeo:** foto real, depois imagem gerada por IA, depois cartão de texto, só em último caso.
- **Mistura:** no navegador, há vídeo em todo corte que encontrar um. No app Android, que busca mais devagar, há vídeo em um a cada dois cortes.
- **Legenda também sobre o vídeo:** antes, os cortes com vídeo real saíam sem legenda.
- **Teste:** com vídeos da Pexels simulados, 56 de 56 cortes do caso Dyatlov receberam vídeo real. Exportado, o vídeo anda dentro do corte e leva legenda.
- **Dentro do claude.ai,** a página não pode abrir vídeos da internet. Os vídeos reais vêm dos seus vídeos de fundo, em “🎞️ Meus vídeos de fundo (B-roll)”, que você envia.
- **Acervo da NASA (sem chave, domínio público):** quando o vídeo é sobre espaço (termos fortes como sonda, foguete, astronauta, ou 5 ou mais termos como planeta, sonda, estrela, Voyager, Marte…), o editor busca fotos e vídeos reais da NASA para cada frase. Um glossário traduz as palavras da narração para a busca em inglês (ex.: "antena" → Deep Space Network, "disco de ouro" → Golden Record, "pontinho azul" → Pale Blue Dot). Frases sem um assunto concreto recebem uma imagem do tema do vídeo, como o B-roll de apoio de um editor. Vídeo e foto se alternam, e o mesmo material não se repete. Palavras comuns ("tarde de sol", "lua cheia") não ativam a NASA sozinhas.
- **Acervos livres sem chave (escolhidos pelo assunto, com a licença certa):**
  - **Animais e natureza → iNaturalist:** fotos reais da espécie citada, só com licenças que permitem uso comercial (CC0, CC BY, CC BY-SA), com o crédito do fotógrafo. Num vídeo sobre um animal, falas como "coração", "sangue" ou "cérebro" mostram o próprio animal.
  - **História e biografia → Biblioteca do Congresso dos EUA:** fotos de época. O editor descobre o período pela narração ("mil novecentos e quarenta e cinco" → anos 1940) e pede fotos daquela década, como um pesquisador de arquivo. A foto precisa ter no título a palavra procurada; fichas de gravação e catálogos ficam de fora.
  - **Mitologia, fé e história antiga → Art Institute of Chicago:** pinturas e gravuras em domínio público.
  - **Assunto do vídeo:** frase sem objeto concreto ("Agora, a parte estranha") mostra o assunto principal do vídeo (o nome mais citado e as palavras concretas mais repetidas), em vez de um cartão de texto. Palavra genérica num vídeo de época (coração, homem, céu) também mostra o assunto.
  - No app Android, se o navegador do aparelho não achar imagem, o editor segue para esses acervos em vez de desistir.
- **Relatório de qualidade para o Claude:** cada vídeo exportado gera um diagnóstico (36 quadros reais do vídeo, cada corte com a fala, o tipo de imagem, a fonte e o movimento, a voz, o ritmo em palavras por minuto e a revisão automática). Dentro do claude.ai ele é salvo sozinho no banco do editor e o Claude lê direto. No site e no app, **Extras → 📋 Baixar o relatório para o Claude** gera os arquivos para mandar na conversa, junto com o vídeo. É assim que funciona o ciclo de melhoria: você produz, o Claude analisa quadro a quadro, aponta as falhas e corrige o editor.

### Canais dark (vídeos sem rosto)

- **Estilos prontos para canais dark:**
  - 🕵️ Mistério e casos reais
  - 🎞️ Documentário
  - 🏚️ Lugares abandonados
  - 🏛️ Mitologia e lendas
  - 📜 Biografia e história
  - 🚀 Espaço e universo
  - 🦁 Animais e natureza
  - 🕰️ Linha do tempo
  - 🏆 Top 5
  - 🤯 Curiosidades
  - 👻 Terror
  - 💰 Finanças
  - 🙏 Reflexão e fé
  - 🔥 Motivacional
- **Cada corte com imagem da própria fala:** primeiro, o editor procura uma foto real. A ordem é:
  1. o seu banco de mídia;
  2. o Openverse;
  3. a Wikimedia Commons;
  4. o navegador do app Android;
  5. os conectores Unsplash e Parallel Search dentro do Claude.
- **Sem foto real:** nos estilos de fotos, fora do Claude, a IA de imagem gera a cena daquela frase, em vez de deixar um cartão de texto. Ela usa a Pollinations (grátis) ou a sua OpenAI ou Gemini.
  - O pedido leva o começo da história (lugar e época), a frase anterior e a frase do corte. Assim, “Ela estava rasgada.” vira a barraca rasgada na neve.
  - O visual muda com o estilo: escuro e frio em mistério e terror, pintura histórica em mitologia e biografia, arte espacial em espaço, foto realista nos demais.
- **Uma imagem por frase:** os cortes da mesma frase usam enquadramentos diferentes da mesma imagem, com aproximação, troca de enquadramento e “punch” no corte. No grátis da Pollinations (1 imagem a cada 45 s), isso deixa a produção 3 a 4 vezes mais rápida. Com a chave da Pollinations, não há espera.
- **Formato certo:** a IA desenha a imagem no formato do vídeo, horizontal 16:9 ou vertical 9:16. Antes, ela sempre desenhava na vertical.
- **Wikimedia:** o editor e o app pedem as fotos nos tamanhos que a Wikimedia aceita (960 e 1280 px). Antes, ele pedia 900 e 1200 px, e a Wikimedia recusava com o erro 429.

### Sem limites artificiais

- **A duração do estilo vale sempre:** com a duração em “automático”, o ⚡ 1 clique usa a do estilo ativo (8 min no Padrão do canal) e o formato dele (16:9), em vez de 60 s na vertical. Vale também no modo sem créditos.
- **Vídeos longos com cenas de sobra:**
  - O roteiro de um vídeo longo pode ter até 400 cenas (antes: 26); um roteiro colado, até 400 trechos (antes: 40).
  - Documentários e curiosidades crescem com a duração, com até 400 fatos (antes: 40).
  - Na Agência, o roteiro longo é escrito em até 60 partes (antes: 12), e a duração vai até 180 min (antes: 60).
- **Quantidade:**
  - Remodelar cria até 50 vídeos de uma vez (antes: 5).
  - A Agência tira até 30 Shorts de um vídeo longo (antes: 5).
- **Estudo de vídeos de referência mais fundo:** até 240 pontos para contar os cortes (antes: 40 ou 48) e até 16 quadros para entender o visual (antes: 8).
- **IA própria escreve mesmo no modo sem créditos:** se houver uma IA própria configurada (OpenAI, Gemini, Groq, que tem plano grátis, ou Claude por API), ela escreve o roteiro de qualquer tema sem gastar créditos do Claude. O Claude por API usa o modelo mais novo.
- **Sem vídeo fora do tema:** se não há IA e o gerador do aparelho não conhece o tema, o editor avisa e mostra as saídas: IA própria grátis, abrir pelo claude.ai ou colar o roteiro. Antes, ele entregava um vídeo sobre outro assunto.

## Estilos de vídeo e edição

Na seção **Criar**, a aba **🎨 Estilos** traz **34 estilos prontos** (o primeiro é o ⭐ Padrão do canal, a animação) em quatro grupos, cada um com uma prévia desenhada na própria legenda e nos efeitos do estilo. Toque num estilo para ver tudo o que ele faz e escolha **Usar este estilo**. **O estilo padrão é o 🧭 Automático pelo tema:** o editor lê o tema (ou o roteiro) e escolhe o estilo que mais funciona para aquele assunto, inclusive nos vídeos pedidos pela Agência. Se você fixar um estilo, ele fica.

**Por que automático, e não um estilo fixo (o que a pesquisa mostrou):**
- **Nenhum formato vence sempre.** Estudos que comparam documentário e animação dão resultado misto: o documentário provoca mais emoção, a animação às vezes segura a atenção por mais tempo, e a memória do conteúdo quase não muda com o estilo.
- **O que segura o público é a história, não o efeito.** A maior queda de audiência acontece no primeiro minuto (no memorando de produção do MrBeast, um vídeo perdeu 21 milhões de pessoas só nele). Funciona: a primeira frase cumprir o que o título promete, uma pergunta em aberto (lacuna de curiosidade) e novos ganchos ao longo do vídeo (por volta de 1/3 e 2/3). A densidade de informação pesa mais que a velocidade dos cortes: um estudo com 72 Shorts não achou diferença de cortes por segundo entre os que estouraram e os que fracassaram.
- **Emoção forte espalha.** Berger e Milkman (cerca de 7 mil matérias e experimentos) mostraram que o conteúdo mais compartilhado desperta emoção de alta ativação: espanto, raiva, ansiedade. Tristeza e calma espalham menos.
- **O formato segue o assunto.** Entre canais sem rosto que estouraram em 2026, 16 de 40 eram documentários (casos reais, história, ciência). Animais e natureza estão entre os nichos com mais canais novos crescendo. Já nos canais de animação, o que faz sucesso é o personagem ou a voz reconhecível, não o desenho mais detalhado.
- **Conteúdo repetitivo e em massa não monetiza** (política de "conteúdo inautêntico" do YouTube, julho de 2025). Por isso cada tema recebe o formato e a pesquisa de imagem certos, em vez de um molde igual para tudo.

**Como o Automático decide:**
- **Material real de documentário:** fatos reais. Casos reais e mistérios → 🕵️ Mistério e casos reais; biografia → Biografia e história; história, guerras e impérios → 🎞️ Documentário; espaço → Espaço e universo; animais → Animais e natureza; dinheiro → Dinheiro e finanças; corpo e mente, notícia, viagem, linha do tempo.
- **Animação:** o que não tem imagem real. Terror e assombração → Terror animado 2D; "E se…" → "E se…" animado; histórias de personagens ("minha avó…") → História animada 2D; lendas do mar → Histórias do mar; infantil e comédia.
- **Formatos de lista** ("os 5 lugares mais…") → Top 5 / ranking.

Cada estilo soma os sinais que aparecem no texto, e o título e o começo valem o triplo. Assim, num caso real que diz "não foi sobrenatural", o mistério vence o terror.

| Grupo | Estilos |
|---|---|
| 🖍️ Animação 2D desenhada (10) | 🎬 Padrão do canal (padrão de todos os vídeos) · 🏠 História animada 2D (como o vídeo de exemplo) · 🤔 “E se…” animado · 👻 Terror animado 2D · 🧸 Infantil animado · 😂 Comédia com personagens · 🌊 Histórias do mar · 🎭 Curiosidades com personagem · 🧠 Corpo e mente · 💡 “Você sabia?” rápido |
| 📱 Shorts e virais (8) | ⚡ Shorts viral dinâmico · 🏆 Top 5 / ranking · 🔥 Motivacional · 🎮 Games e cultura pop · 🍳 Receita rápida · ✨ Motion design · 🙏 Reflexão e fé · 🏋️ Saúde e treino |
| 🎬 Longos e narrativos (11) | 🎞️ Documentário · 🕵️ Mistério e casos reais · 🏚️ Lugares abandonados · 📜 Biografia e história · 🏛️ Mitologia e lendas · 🚀 Espaço e universo · 🦁 Animais e natureza · 🕰️ Linha do tempo · ✈️ Viagem e lugares · 📖 Conto narrado · 🌙 Calmo e relaxante |
| 📚 Educativos (5) | 📰 Notícia explicada · 🛠️ Tutorial didático · 💰 Dinheiro e finanças · ✅ Produtividade e hábitos · ⚖️ Prós e contras |

### O que cada estilo controla (para não ficar genérico)

- **Roteiro com personalidade:** cada estilo tem um narrador definido (por exemplo, “alguém que viveu aquilo e ainda sente medo ao lembrar” no terror, “um velho marinheiro numa noite de tempestade” nas histórias do mar), uma estrutura em etapas, uma marca registrada e uma lista do que evitar. Todos seguem regras contra texto robótico: frases de tamanhos variados, detalhes concretos (som, cor, número, nome, horário), cada frase com informação nova, sem “neste vídeo”, “prepare-se” ou “você não vai acreditar”, sem moral óbvia no fim, e pontuação que guia a voz. O jeito de falar muda por estilo: coloquial (“pra”, “tá”, “a gente”), narrador profissional ou linguagem infantil.
- **Voz com ritmo próprio:** cada estilo define as pausas (longas no terror, no conto e no calmo; curtas nos shorts) e a expressividade da entonação (perguntas e revelações mais lentas, gancho mais ágil), além da voz e da velocidade.
- **Legenda própria:** fonte de impacto em caixa-alta nos shorts e games, serifada com destaque vermelho no terror, arredondada e colorida no infantil, serifada dourada nos estilos de época, em caixa azul de telejornal na notícia, em caixa escura no tutorial, verde em finanças.
- **Assinatura visual animada:** névoa passando e luz que falha no terror e no mistério, chuva no mar, estrelinhas no infantil, partículas e raios de luz na fé, linhas de tela antiga em games, grão e riscos de filme nos estilos de época, faixas de cinema nos documentários, estrelas no espaço, vinheta nos estilos dramáticos.
- **Selos ligados à fala:** o Top 5 mostra “#5”, “#4”… quando a fala diz “Número cinco”; receita e tutorial mostram “PASSO 2”; biografia e linha do tempo mostram o ano grande na tela; notícia e prós e contras têm selo de telejornal.
- **Cor, transições, música e sons:** cada estilo tem cor de cinema, transições e duração delas, música e efeitos sonoros próprios. Fé, conto e calmo saem sem efeitos sonoros.
- **Cenários:** no Terror animado 2D tudo fica à noite e o protagonista reage com medo; na História animada 2D, rua, sala e cozinha seguem a história.
- **A cena mostra o que a frase diz (encenação):** cada frase da narração vira algo na tela. “Bateram na porta” mostra a porta e o som escrito “TOC TOC TOC”; “o relógio bateu onze horas” mostra o relógio marcando 11:00 e “DONG… DONG…”; “à uma e quinze” mostra 1:15; “puxou o cobertor” e “ficou olhando pro teto” põem o personagem na cama; “fez café” e “colocou a xícara na mesa” mostram a mesa com a xícara fumegando; “o portão rangia” mostra o portão e “NHÉÉÉC”; passos, coração, celular vibrando, cachorro latindo e grito também viram som escrito. Falas com dois-pontos (“e disse: …”, “perguntou: …”) aparecem em balão sobre quem fala; uma voz de fora da cena (“uma voz no corredor”, “chamou o seu nome”) aparece em balão tracejado. “A luz apagou” escurece a cena; “de manhã” ou “o céu clareou” trazem o dia, que continua até a fala voltar a falar de noite.
- **O lugar não pula à toa:** a história fica no mesmo lugar até a narração indicar outro (“na cozinha”, “foi pro quarto”, “na rua”). Lugar dito com todas as letras vale mais que qualquer objeto; olhar “pela janela” para o portão continua dentro de casa; citar “o cachorro do vizinho” não leva a cena para a rua. Nas histórias desenhadas o protagonista é sempre o mesmo, e não aparece selo de tema solto na abertura.
- **Sons só onde a história pede:** troca de cena comum é silenciosa. O “whoosh” só marca uma passagem de tempo (no máximo um a cada 30 s), a batida de tensão aparece no máximo a cada 20 s e o impacto de revelação no máximo um por minuto, todos em volume mais baixo.
- **🗣️ Voz da narração:** no topo da aba há a escolha da voz. As vozes offline e grátis soam sintéticas; para soar como gente, escolha a voz do Google do aparelho (app Android), a ElevenLabs ou a OpenAI (chaves em Extras → Voz humana), ou grave a sua própria narração. Ao trocar de estilo, a voz humana escolhida é mantida e o estilo só ajusta o ritmo e as pausas.
- **Tipo de roteiro:** no ⚡ 1 clique com tipo “Automático”, o estilo escolhe o tipo certo e a duração.
- **⚙️ Ajustar este estilo:** formato, duração, voz, velocidade, música, cor, ritmo dos cortes e protagonista. O ajuste fica salvo e **↺ Voltar ao padrão do estilo** desfaz.
- O estilo vale para **⚡ 1 clique**, **Criar do zero com IA** e a **Central**; os painéis de criação mostram o estilo em uso e o botão **🎨 Trocar estilo**. **🎞️ Aplicar ao vídeo aberto** refaz formato, cor, movimento, transições, sons, legenda e música do projeto atual. **🎛️ Sem estilo fixo** volta às opções manuais.

## 🎓 Habilidades de edição

O editor aplica sozinho, em cada vídeo, 16 habilidades de editores e roteiristas profissionais, e confere cada uma no vídeo pronto (✨ Extras → 🎓 Habilidades de edição → "Conferir as habilidades no vídeo aberto"). O resultado também entra no relatório para o Claude, com uma nota de 0 a 10.

1. 🪝 Gancho nos 3 primeiros segundos: a primeira fala abre uma pergunta, um número ou o fato mais forte.
2. 🎯 Promessa do título cumprida: o vídeo não mistura outros temas para encher; um vídeo mais curto e no assunto segura mais que um longo que muda de tema.
3. 🔁 Reganchos: a cada 40 a 60 s, uma frase que reabre a curiosidade.
4. 🗣️ Sem bordão repetido: cada frase de ligação aparece uma vez só.
5. 🎞️ Imagem que mostra o que se fala: pelo menos 70% dos cortes com imagem real, ilustração ou mapa.
6. ✂️ Cena nova a cada fala: nada passa de 8 s sem mudar a imagem.
7. ⏱️ Ritmo que respira: durações variadas, nunca metrônomo.
8. 🎥 Movimento de câmera variado: o mesmo movimento nunca 3 vezes seguidas.
9. 🌫️ Transição só nas viradas.
10. 💥 Efeitos na medida: no máximo cerca de 2 impactos por minuto, só nas revelações.
11. 🎙️ Voz humana dirigida: entre 130 e 175 palavras por minuto.
12. 📝 Crédito do material real.
13. 🏁 Final no pico: pergunta ou convite curto, sem resumo.
14. 🧠 Corte no fim do pensamento (regra de Walter Murch, "In the Blink of an Eye": emoção 51%, história 23%, ritmo 10%, direção do olhar 7%): nenhum corte no meio de um número por extenso, de um nome próprio ou de uma data.
15. ⚡ Quebra de padrão a cada 20 a 30 s: muda o tipo de imagem, entra um som ou uma transição.
16. 👁️ Tempo para o olho: cada corte com pelo menos 1 s, para o olhar achar o assunto.

Técnicas de som aplicadas sozinhas: o whoosh do próximo corte começa cerca de 0,4 s antes da troca de imagem (J-cut de som), com o pico exatamente no corte; hierarquia da mixagem com a narração em primeiro plano, a música abaixo (abaixa sozinha quando a voz fala) e os efeitos mais baixos.

Regras novas do roteiro (editor e Agência): laço aberto (ao pagar uma curiosidade, já abra a próxima), cada frase mostrável (lugar, objeto, pessoa, ano) e números ditos de forma curta.

As habilidades de roteiro (1 a 4, 13 e frases concretas) também vão nas instruções da IA que escreve o roteiro, no editor e na Agência.

## 🎯 Palavra que vira imagem e 🤖 aprendizado automático

- **Palavra que vira imagem:** quando a voz diz uma palavra concreta (gato, dinheiro, fogo, morte, coração, relógio, foguete, rei, perigo e outras 60, mais as que a IA ensinar), a imagem salta na tela no segundo em que ela é dita, com entrada elástica e saída suave. Ordem das imagens: 1) os seus arquivos do 📁 Banco de mídia (memes e imagens seus, encaixados pelo nome do arquivo: "gato-meme.jpg" entra quando a voz diz "gato"; todo arquivo seu cujo nome aparece na fala também salta na tela); 2) foto real da internet; 3) emoji. Liga e desliga em ✨ Extras → 🎓 Habilidades de edição.
- **Revisão automática em cada vídeo:** antes de exportar, o editor limita os impactos sonoros, varia os movimentos e coloca uma quebra de padrão (som de passagem) em todo trecho longo sem novidade.
- **Aprendizado automático:** todo vídeo exportado é conferido nas 16 habilidades e o resultado fica guardado no aparelho. A habilidade que falha em 40% ou mais dos últimos vídeos vira ajuste automático no próximo: durações mais variadas, trechos mais curtos ou mais longos, menos impactos, foto também nas cenas ilustradas ou quebra de padrão mais frequente. O painel mostra quantos vídeos foram conferidos, a nota média e os ajustes ativos.
- **Aprendizado com IA:** depois de cada vídeo exportado, a IA disponível (o Claude no claude.ai, ou a "IA própria" no app e no site) estuda o vídeo como um editor sênior e ensina o editor: ajusta palavras por corte, impactos por minuto, intervalo da quebra de padrão e volume da música; acrescenta palavras novas com imagem; e corrige as buscas de imagem que deram errado (valem para os próximos vídeos, nas imagens principais e na palavra-imagem). Tudo fica guardado no aparelho, e o painel mostra a última lição aprendida.

## 🧬 Código que o editor escreve para si mesmo

- Depois de cada vídeo exportado, a IA disponível (o Claude no claude.ai, ou a "IA própria" no app e no site) lê os problemas encontrados e **escreve um módulo de código novo** para o editor corrigir o problema principal nos próximos vídeos. Um módulo pode mudar a montagem (movimentos, sons, transições, durações), desenhar efeitos novos na tela, criar habilidades novas para a conferência e ensinar palavras para a palavra-imagem.
- **Segurança:** antes de ligar, o módulo passa por teste de sintaxe, por um bloqueio de código perigoso (não pode usar a internet, as suas chaves, a memória do aparelho nem mudar a página) e por um teste de funcionamento. Se falhar, a IA tenta corrigir uma vez; se falhar de novo, é descartado.
- **Proteção em uso:** o módulo que der erro é desligado sozinho. Se o app não abrir direito duas vezes seguidas, ele abre em modo seguro, sem os módulos.
- **Painel** em ✨ Extras → 🎓 Habilidades de edição: lista dos módulos, ver o código, ligar, desligar, apagar, a chave "Deixar o editor escrever e ligar código novo sozinho" e o botão "↩️ Voltar ao original".

## 🔥 Formatos que estão dando views e 📡 Fórmula do momento

Pesquisa de 2026 sobre canais sem rosto: o que cresce não é um "estilo bonito", é uma fórmula que já provou que dá views. Os melhores editores acham os vídeos **fora da curva** do nicho (3x a 10x a média do próprio canal) e usam a fórmula deles — gancho, ritmo dos cortes, estrutura e título — com conteúdo original.

- **📡 Fórmula do momento** (topo de Criar → Estilos): você escreve o nicho, o editor busca os vídeos que estão viralizando agora (app: direto pelo YouTube; site: chave do YouTube ou vidIQ; claude.ai: pesquisa na web), estuda a edição dos 3 melhores, junta numa fórmula (ritmo, palavras por segundo, gancho, estrutura), escolhe o formato visual que combina e liga tudo. Mostra os vídeos de base com o multiplicador (🔥 8,2x) e cria ideias originais com um toque. Refaz sozinho toda semana.
- **🔥 13 formatos comprovados**, cada um com gancho, estrutura com tempo, mecanismos de retenção, fórmula de título, fórmula de capa e por que dá views: Uma pergunta irresistível, História sombria em 60 s, Iceberg explicado, Caso real documental, "E se…" com linha do tempo, Comparação de escala, Psicologia em lista animada, Relato de terror em 1ª pessoa, Desastres e falhas explicados, Por que faliu, Mistério sem solução em 60 s e História para dormir.
- O **🧭 Automático pelo tema** escolhe esses formatos quando o tema pede (iceberg, "7 sinais de que…", "por que…", "e se…", faliu, desastre, caso real, para dormir).
- **Sem chave e sem depender de blogs:** a Fórmula do momento e o 📺 YouTube buscam direto no YouTube por servidores públicos e abertos (Piped), no site, no navegador e no app, sem chave. O "fora da curva" é medido de verdade (visualizações ÷ média do canal ou tamanho do canal), a legenda é baixada quando o vídeo tem, e o editor faz a **📊 pesquisa real do seu nicho**: mediana de visualizações, quantos estão fora da curva, se Shorts ou longos estão ganhando, a duração dos que viralizaram e os padrões de título que aparecem mais nos vencedores. O formato visual é escolhido pelos próprios vídeos que viralizaram. Ordem: chave oficial (se houver) → app → servidores abertos → vidIQ → pesquisa na web pela IA.

## 🚀 Explodindo agora (vídeos de 1 dia a 1 mês)

Em Criar → Estilos (topo) e em 📺 YouTube (filtro "🚀 Explodindo"): o editor acha os vídeos publicados nas últimas 24 horas, 2, 3 ou 5 dias, na última semana, nas últimas 2 semanas ou no último mês que mais ganham **visualizações por hora** no seu nicho, compara com o tamanho/média de cada canal e mostra do mais explosivo ao menos (🚀 visualizações/hora · há quantas horas · 🔥 quantas vezes o canal).
- **🎬 Fazer minha versão:** aprende a fórmula do vídeo (gancho, ritmo, estrutura), liga o formato visual que combina, cria ideias originais em cima dele e coloca a melhor no ⚡ 1 clique.
- **⚡ Fazer um vídeo em cima do maior, sozinho:** faz tudo isso com o vídeo que mais explode agora; com "Criar o vídeo sozinho" ligado, já começa a criar.
- **Vigia:** a cada 6 horas, com o app aberto, procura o que explodiu no nicho e avisa.
- Fontes: chave oficial do YouTube (busca dos últimos dias por visualizações) → app (filtros "hoje" e "esta semana" do YouTube) → servidores abertos → pesquisa na web pela IA.
- **🕶️ Só canais dark** (ligado por padrão, vale para o 🚀 Explodindo agora e para a 📡 Fórmula do momento): o editor procura dentro dos formatos típicos de canal dark (curiosidades, mistérios, terror, relatos, casos reais, você sabia, iceberg, lendas, documentário narrado, história sombria, psicologia) e só mostra vídeos de canais sem rosto. Ele dá nota pelo título e pelo nome do canal e tira vlog, podcast filmado, react, gameplay, TV, igreja, música e notícia de emissora; com IA disponível, ela confere a lista. Com o nicho vazio, procura em todos os nichos dark.

## 📋 Usar como base (vídeos de canais dark)

Nos cartões do 🚀 Explodindo agora e do 📺 YouTube: o editor baixa a fala do vídeo, monta o mapa dele (assunto, tipo de abertura, partes em ordem, ritmo, tom e fatos citados) e escreve um **roteiro novo** sobre o mesmo assunto, com a mesma estrutura e o mesmo ritmo, em palavras suas, com fatos verificados e pelo menos 2 detalhes que o original não tem. Depois mede a **originalidade** (compara trechos de 5 palavras com a fala do original) e reescreve sozinho o que ficou parecido demais. Também liga a fórmula e o formato visual do vídeo base. O roteiro aparece para você revisar e vai para o ⚡ 1 clique com um toque. Imagens, voz e música são sempre suas, nunca do outro canal. Precisa de IA (Claude no claude.ai ou "IA própria" no app); sem IA, cria um vídeo original sobre o mesmo assunto com o gerador do aparelho.

## 🧠 Gerador de prompts para canal dark + 📊 Planilhas da pesquisa

No topo de Criar → Estilos (e na Agência, que usa o editor):
- **Qualquer nicho dark** (lista pronta ou "Outro nicho"), tema opcional, formato (Shorts, médio, longo) e voz.
- **🔥 Pegar prompts dos vídeos que viralizaram:** busca os vídeos de canais dark que mais viralizaram nos últimos 3 dias, na semana, no mês, em 3 meses, no ano, em 5 anos ou de todos os tempos, em **13 idiomas** (português, inglês, espanhol, francês, alemão, italiano, russo, japonês, coreano, hindi, árabe, indonésio e turco). A IA faz a engenharia reversa de cada viral e escreve um **prompt completo no mesmo modelo** (tema adaptado ao público brasileiro, gancho já escrito, estrutura, tom, títulos, thumbnail, por que viralizou, link do vídeo base e "modelo do viral": visualizações, dias, Short/longo e duração).
- **✨ Gerar prompts novos para o nicho** e **⚡ Pegar o melhor e fazer o vídeo sozinho.**
- Em cada prompt: **🎬 Fazer o vídeo** (roteiro, voz, imagens, edição, legenda e música), **📋 Copiar prompt** (para colar no Claude) e **📋 Usar o vídeo como base.**
- **📊 Planilhas:** cada pesquisa vira uma planilha Excel (.xlsx) com 3 abas — **Vídeos virais** (data da pesquisa, nicho, período, idioma, título, canal, visualizações, publicado em, dias no ar, visualizações por hora, vezes a média do canal, Short/longo, duração, link, tema, gancho, estrutura, títulos, thumbnail, por que viralizou e o prompt completo), **Prompts** e **Resumo** (totais, medianas, vídeos por idioma e canais com mais visualizações). Também em CSV, para ver na tela e com o histórico de todas as pesquisas numa planilha só.

## 🤖 Máquina de vídeos automática (1 toque, sem parar, em segundo plano)

No topo do ⚡ 1 clique: escolha o nicho (ou "Todos os nichos dark", que alterna sozinho), tema fixo opcional, período dos virais, formato e idiomas, e toque em **🤖 Ligar a máquina**. Ela repete sem parar e sem limite: pesquisa os vídeos dark que mais viralizaram → tira o prompt de cada um (mesmo modelo do viral) → cria o vídeo pela Central (roteiro, voz, imagens, edição, legenda e música) → exporta e salva na galeria → guarda a planilha da pesquisa → pula os vídeos já feitos → pesquisa de novo (aumenta o período quando acabam os virais novos).
- **No celular, em segundo plano:** serviço do Android com notificação mostrando o que está fazendo e o botão "Parar a máquina"; segura o processador e o Wi-Fi acordados, com a tela apagada ou com o app minimizado. No primeiro toque, permita "sem restrição de bateria" e as notificações.
- **Proteções:** um vídeo que travar por 12 min ou passar de 90 min é pulado; se o Android fechar o app para liberar memória, a notificação avisa e a máquina continua de onde parou ao abrir.
- **Com IA** (Claude no claude.ai ou IA própria grátis no app), cada vídeo é um roteiro novo no assunto e no modelo do viral. **Sem IA**, o gerador do aparelho faz vídeos do mesmo tipo do nicho.
- **Máquina, versão melhorada:** ajustes recolhidos (o cartão mostra só o botão e o que está fazendo); **🔀 formato misto** (2 Shorts para 1 longo); **limite por dia** opcional (sem limite por padrão); **pausa entre vídeos** para esfriar o celular; **📦 texto de publicação** salvo ao lado de cada vídeo (título, outras opções, descrição com hashtags, tags, thumbnail e o viral usado); **🔋 pausa sozinha com bateria abaixo de 15%** fora da tomada e volta ao carregar; se a internet cair na pesquisa, tenta de novo em 2 min; mostra quantos minutos leva cada vídeo.

## ✨ Tela inicial simples

O 🏠 abre com "O que você quer fazer?": a **🤖 Máquina de vídeos** no topo (ligar e desligar ali mesmo) e 4 botões grandes — **⚡ Criar um vídeo agora**, **🔥 Virais e prompts**, **✂️ Editar meu vídeo** e **📋 Fila de produção** — mais os projetos recentes. As outras ferramentas e os modelos ficam em "🧰 Mais ferramentas e modelos".

## 🧩 O que faltava para fazer vídeos em cima dos virais de forma 100% automática (adicionado)

- **🆓 IA grátis sem chave, ligada por padrão:** sem configurar nada, o editor e a Máquina usam a IA grátis do Pollinations (até 100 respostas por dia em cada rede). Com uma IA própria em Extras (Gemini, Groq, OpenAI…), não há esse limite. A opção também aparece na lista de IAs de Extras.
- **A Máquina estuda o viral de verdade:** antes de cada vídeo, ela baixa a fala (legenda) do viral, monta o mapa (assunto, abertura, partes, ritmo, tom, fatos), escreve um **roteiro novo** com a mesma estrutura no tamanho do formato escolhido, mede a **originalidade** (reescreve os trechos parecidos) e usa um **título novo no padrão** do viral. O texto de publicação mostra a originalidade.
- **Nunca trava por falta de IA:** se a IA estiver no limite, tenta de novo em 20 s; se continuar sem responder, segue com o gerador do aparelho até o dia seguinte e volta a usar a IA sozinha no novo dia. Vídeos parados na fila são pulados em 6 min.
- **⚡ Trabalho em paralelo:** enquanto um vídeo é produzido e exportado, a Máquina já escreve o roteiro do próximo viral (1 adiantado, para não gastar a cota da IA) e, quando a fila chega a 2, já pesquisa os próximos virais. O tempo de IA e de pesquisa some do ciclo.
- **📥 Roteiros da Agência:** ao abrir a Máquina pela Agência, os roteiros pendentes da Agência entram na frente da fila e são produzidos primeiro; ao terminar, a Agência marca o vídeo como pronto e passa para capa e postagem.
- **🎣 Retenção automática do roteiro:** antes de montar, o editor confere a abertura. Se a primeira frase é lenta (data, contexto), a frase mais forte do começo vira a abertura (ex.: "Nenhum deles voltou."). Em vídeos com mais de 1 minuto entra uma frase de regancho a cada ~40 s de fala ("E o pior ainda estava por vir."), sempre no fim de uma ideia e nunca no final do vídeo. Vale para roteiros colados, para a Central, para a Máquina e para os roteiros gerados no aparelho. Para desligar: localStorage `ev-retencao=0`.
- **⏱️ Tempo para o olho:** pedaço de até 4 palavras ("Do lado de fora,") não vira corte sozinho; junta com o vizinho.
- **✂️ Corte seco como regra:** troca de cena comum só ganha transição a cada 7 s ou mais. Passagem de tempo e revelação continuam marcadas.
- **📸 Fotos à prova de bloqueio:** se um acervo (Biblioteca do Congresso, Openverse, Wikimedia) bloquear por um instante, o editor não desliga mais as fotos do vídeo inteiro. A rede é testada de novo em 40 s, buscas que falharam não ficam guardadas como vazias e uma segunda passada troca os cartões por fotos reais assim que o acervo volta. A exportação espera até 2 minutos por essas fotos.
- **🎞️ Máquina com visual realista:** a cada vídeo a Máquina escolhe, pelo nicho e pelo formato, um estilo de **fotos e vídeos reais** (Relato de terror, Caso real documental, Mistério e casos reais, Desastres explicados, Lugares abandonados, Mitologia, Biografia, Espaço, Iceberg; nos Shorts, História sombria em 60 s, Mistério em 60 s e Pergunta irresistível) em vez da animação 2D. O estilo não é trocado no meio da criação. Para voltar ao estilo que você escolheu: ⚙️ Ajustes da Máquina → 🎨 Usar o estilo escolhido.
- **🖼️ Imagens antes de exportar:** antes de exportar cada vídeo da linha de produção, o editor espera as fotos reais da segunda passada e as imagens realistas de IA das cenas que ficaram sem foto.
- **✅ Controle de qualidade da Máquina:** a Máquina não exporta vídeo com mais de 30% das cenas sem imagem real. Se os acervos grátis de fotos estiverem bloqueados, ela espera eles voltarem (até 50 min, tentando de novo a cada poucos minutos). Com a chave grátis do Pixabay ou do Pexels ela não depende desses acervos e ainda usa vídeos reais.
- **🔄 Pesquisa em todos os períodos:** opção nova (agora padrão) que alterna a pesquisa entre virais dos últimos dias, da semana, do mês, do ano e de todos os tempos. Os virais são ordenados pelas views por hora (o sucesso comprovado) e a Máquina começa pelos que mais deram certo.
- **🧩 Zero cartões:** cena que nenhuma fonte cobriu ganha um plano de detalhe (recorte aproximado) de uma foto real do mesmo vídeo, como o editor de documentário faz com material de arquivo. A Máquina só exporta com 100% das cenas com imagem.
- **🎯 Conferência das fotos:** antes de exportar, cada foto é conferida contra a fala. No aparelho: foto cujo título no acervo não tem nenhuma palavra do que foi procurado sai. Com a IA: uma leitura de todas as cenas aponta foto de outro assunto, lugar ou época (na dúvida, troca). A foto reprovada vira imagem realista gerada a partir da própria frase ou, sem IA de imagem, plano de detalhe da foto certa da cena vizinha. As fotos que chegam depois (segunda passada) também são conferidas. Para desligar: localStorage `ev-confere=0`.

## 🏆 Estúdio de Qualidade (a Máquina foi destruída e refeita)
Qualidade acima de quantidade. A máquina antiga (fila de 12 vídeos, produção sem parar, meta por dia, roteiros adiantados, piloto agendado) foi apagada. No lugar, o Estúdio faz **um vídeo por vez, o mais bem feito possível**, e para quando termina (opção para começar o próximo, sempre um por vez).
1. **🔎 Pesquisa:** virais dark da última semana, do mês, do ano e de todos os tempos, em PT/EN/ES (ou 13 idiomas).
2. **🎯 Escolha:** compara todos pelas views por hora; os 5 de maior sucesso vão para a IA, que escolhe o que rende a melhor história original, com o motivo.
3. **📥 Estudo:** lê a fala, a estrutura e o gancho do viral e escreve um roteiro novo nesse modelo (com a porcentagem de texto novo).
4. **🖋️ Roteiro:** revisão de roteirista-chefe (gancho, reganchos, detalhes concretos sem inventar, ritmo, arco, final) e crítica com nota; refaz com os pontos do crítico até a nota 9 (até 3 rodadas).
5. **🎞️ Visual próprio:** estilo realista que combina com a história e diferente dos 2 últimos vídeos (nada de tudo no mesmo estilo).
6. **🎬 Produção:** todas as ferramentas do editor — retenção, voz, música, acabamento, conferência de cada foto contra a fala, 100% das cenas com imagem, nota de edição. Nota abaixo de 9: refaz o acabamento e o **refinamento** divide cortes de foto com mais de 6 s (plano de detalhe na segunda metade) e tira impactos em excesso.
7. **📦 Entrega:** vídeo, capa e texto de publicação com base viral, visual, revisão, nota do roteiro e nota da edição.
- Roteiros da Agência entram no Estúdio um por vez, com a mesma revisão e o mesmo controle de qualidade.
- No resto do editor: Criar com 1 clique faz no máximo 3 vídeos de uma vez (padrão 1) e o piloto agendado em massa foi desligado.

## 🏆 Qualidade acima de quantidade no editor inteiro (9.1)
- **Acabamento de qualidade em todo vídeo:** Estúdio, Central, Criar do zero, Criar com 1 clique, roteiros da Agência e até a exportação manual passam pela mesma linha de chegada antes de exportar:
  - conferência de cada foto contra a fala;
  - espera pelas fotos reais e pelas imagens de IA;
  - zero cenas sem imagem;
  - nota de edição. Abaixo de 9, refaz o acabamento e refina (divide cortes longos, tira impactos em excesso).

  Desligar: `ev-qualidade=0`.
- **Revisão de roteirista-chefe para todo roteiro:** cada roteiro que entra na linha de produção recebe revisão, crítica e nota, e é refeito até a nota 9 (até 3 rodadas). Desligar: `ev-revisao=0`.
- **Nada de tudo no mesmo estilo:** o estilo automático escolhido pelo tema nunca repete os 2 últimos vídeos. Troca por outro do mesmo gênero e da mesma linguagem visual.
- **Sem massa:**
  - Criar com 1 clique, Criar do zero, Remodelar e o lote da Agência fazem no máximo 3 vídeos por vez (padrão 1);
  - o piloto agendado em massa foi desligado.
- **Tela inicial:** "Criar um vídeo" (um vídeo bem feito) e "Produção" (cada etapa do vídeo), com o lembrete do que todo vídeo recebe.

## 🎬 Ajustes vindos do vídeo de teste do Estúdio (9.2)
- **Banco de mídia com o assunto do vídeo:** quando o banco tem fotos do assunto principal (o nome próprio que mais se repete no roteiro, ou o tema do Estúdio), toda fala sem foto própria usa uma delas, em vez de buscar foto genérica na internet. Falas com outro nome (pessoa, cidade) buscam esse nome primeiro.
- **Busca por nomes:** os nomes próprios da fala ("William Friedman", "Praga" → Prague) são a primeira pesquisa nos acervos. A primeira palavra da frase não conta como nome.
- **Foto reprovada não volta:** a cena reprovada na conferência não repete a mesma pesquisa genérica. Com fotos do assunto no banco, ela ganha uma delas na hora. Os planos de detalhe só recortam fotos do banco ou fotos já aprovadas. As fotos do seu banco não passam pela conferência.
- **Estúdio sem estilo trocado:** mistério nunca recebe "Linha do tempo" (narrador bem-humorado). Datas no roteiro só puxam esse estilo quando ele combina com o gênero.
- **Título não é narrado:** a primeira linha curta, seguida de linha em branco, vira o nome do vídeo e não entra na narração.
- **Sem reganchos por cima:** roteiro já revisado pelo roteirista-chefe não recebe frases de regancho automáticas.
- **Sem emoji em estilo realista:** estilos cinematográficos, documentais ou de fotos reais não mostram emojis saltando por palavra.
- **Nota de edição mais justa:** perguntas curtas, "Até que…", "E então…" contam como regancho. O refinamento também troca o movimento de câmera repetido 3 vezes seguidas.
- **Capa com o título inteiro:** até 10 palavras, com letra menor e uma linha a mais antes de cortar.

## 🧩 Reconstrução: legenda com caixa e vídeos longos — 11.6
- **Legenda com caixa na palavra falada:** aparece igual ao original e continua editável; a cor da caixa muda em *Caixa da palavra*.
- **Neste instante:** abaixo da linha do tempo, botões com as camadas que estão na tela agora. *⏮ texto* e *texto ⏭* pulam de legenda em legenda.
- **Frase maior que a tela:** ao trocar o texto, a letra diminui só o necessário.
- **Retoques:** trechos com a imagem original por cima. Somem quando você muda o texto que eles cobrem.

## 🧩 Reconstrução de vídeo, quadro a quadro — 11.5
Em **Editar › 🧩 Reconstrução**, abra o `pacote.zip` feito pela fábrica (`bonecos/fabrica/reconstruir/`). Você manda o vídeo pronto ao Claude; a fábrica lê todos os quadros e devolve o pacote. A leitura em si não roda no celular.
- **Um vídeo por projeto:** abrir um pacote guarda o projeto atual e começa outro do zero. Dois vídeos nunca se misturam.
- **Linha do tempo com camadas:** cenas, elementos, efeitos e textos. Os losangos são os keyframes. Toque em uma camada para editar.
- **O que dá para mudar:** posição, tamanho, giro, opacidade, luz e desfoque (com ou sem keyframe), começo e fim, palavras, fonte, cores, contorno, palavra acesa; trocar a imagem ou o vídeo mantendo o movimento; esconder, duplicar e apagar.
- **Som em faixas:** voz, batida, graves, música e resto, cada uma com volume, mudo e troca de arquivo.
- **Cada cena é um clipe normal do editor:** dá para dividir, mover, apagar e exportar.
- **Sem autorização do dono do vídeo:** o pacote vem com vagas numeradas para as suas imagens e textos, com a mesma montagem.
- **⭐ Meus modelos:** com um vídeo reconstruído aberto, dê um nome e toque em *Guardar este como modelo*. Fica só a montagem (cortes, tempos, câmera, transições, visual dos textos), sem imagens, frases ou som. Tenha um para cada tipo de vídeo.
- **Vídeo novo com um modelo:** escreva o assunto (um só) e toque em *Começar vídeo novo*. Coloque suas imagens de uma vez, na ordem das vagas; cole o roteiro inteiro, que é repartido nas legendas; ponha a narração ou a música.
- **Sem misturar assuntos:** uma imagem usada em um assunto não entra no vídeo de outro. O editor avisa em qual ela está.
- **Para quem mexe no código:** o bloco fica em `reconstrucao/motor.js`; depois de mudar, rode `node reconstrucao/junta.js`.

## Consertos na História animada — 11.4
- **Vozes do aparelho:** sem a Equipe de IAs, a produção parava na hora das vozes. Agora elas são carregadas antes da primeira frase.
- **Imagem grátis:** no Android, a imagem é baixada pelo próprio aparelho e a espera de 45 s conta do fim da imagem anterior. Antes quase todos os pedidos eram recusados.
- **Limite conhecido:** a imagem grátis não faz o estilo do vídeo de referência (sai semirrealista e o personagem muda entre as cenas). O app avisa. Para o estilo certo é preciso a Equipe de IAs ou uma chave própria.

## 🎭 História animada “E se?” (o modelo do seu vídeo) — 11.2
O seu vídeo de referência foi medido: 84 s, cerca de 41 cortes (um a cada ~2 s), narração em 2ª pessoa ("E se você renascesse…"), falas curtas dos personagens com outras vozes, rótulos de tempo ("10 meses") e personagens 2D de traço grosso dentro de cenários 3D com luz quente.

Agora isso é um formato do app: em 🎬 Novo vídeo, escolha **Formato › 🎭 História animada**, escreva o tema e toque em Fazer o vídeo (também fica em Criar › 🎭 História animada). Os passos são:
1. **Roteiro:** gancho "E se…?", narração em "você", frases curtas com humor seco, 10% a 20% de falas dos personagens, saltos de tempo com rótulo e uma virada em cada parte. Você pode corrigir qualquer fala.
2. **Elenco fixo:** cada personagem e cada cenário é desenhado uma vez. Essas fichas vão como referência em todas as cenas, para o rosto, a roupa e o lugar não mudarem. Você refaz o que não gostar antes de seguir.
3. **Vídeo:** uma cena nova a cada ~6 palavras, reenquadramentos (close, médio, aberto, detalhe, visão em 1ª pessoa), fusões raras, uma voz para o narrador e outra para cada personagem, rótulos e MP4.

**Um caminho só para "E se":** o estilo "“E se…?” ilustrado" (visual de quadrinho) saiu dos Estilos. Agora "E se" é só a História animada. Se você escrever um tema "E se…" no formato Documentário, o app sugere trocar para a História animada.

**Sem chave:** tudo roda pela 🤖 Equipe de IAs (conta grátis da Puter, um toque): o Claude escreve, o Gemini/GPT desenha com as fichas de referência e as vozes da OpenAI dão voz a cada personagem. Sem entrar, só o roteiro sai, pela IA grátis, e as cenas não mantêm o mesmo personagem. Chaves próprias (Gemini, OpenAI, ElevenLabs) continuam opcionais na engrenagem.

## 🧠 IA ligada e imagens sem marca d'água — 11.1
- **IA sempre ligada.** O app começava no "modo livre sem IA". Agora ele sai desse modo uma vez e liga a IA grátis sem chave (Pollinations). Se você entrar na 🤖 Equipe de IAs (✨ Extras, um toque, conta grátis da Puter), ela assume com Claude, GPT e Gemini, e a Pollinations fica de reserva.
- **Sem marca d'água.** Sem chave, a Pollinations ignora o pedido de "sem logo" e carimba "pollinations.ai" no rodapé. O editor pede a imagem 12% mais alta e corta essa faixa antes de usar, então nem as cenas nem a capa ficam com marca.
- **Seu tema não se perde.** Se a IA não escrever o roteiro (por exemplo, quando acabam as 100 respostas grátis do dia na sua rede), o Estúdio guarda o tema e para com o motivo. Antes ele trocava de assunto ou caía no gerador genérico.

## 🎯 Qualidade acima de quantidade (app único) — 11.0
O editor agora é um app só, com um foco: **vídeo dark longo 16:9** (8 a 20 min), narrado, com fotos e vídeos reais e edição de documentário. O que gerava quantidade sem qualidade saiu.

**Um caminho só** (aba 🎬 Novo vídeo): escreva o tema (ou cole um roteiro), escolha a duração e o estilo e toque em **🎬 Fazer o vídeo**. Tudo passa pelo Estúdio de Qualidade: roteiro escrito para a duração, revisão até a nota 9, visual com fotos e vídeos reais, voz humana, conferência de cada cena, nota final e entrega (vídeo, capa e texto de publicação). Tema vazio: o Estúdio acha o viral dark de maior sucesso e faz um vídeo original em cima dele. Em "📼 Partir de um vídeo que já existe" ficam Copiar estilo, edição e voz e a Remodelagem.

**Descartado**
- Produção em massa: a quantidade é sempre 1. Lote, "vários vídeos" e "começar o próximo sozinho" saíram, e a Central e as abas Auto e Montagem foram escondidas (o motor continua por baixo do Estúdio).
- Animações e desenhos: a produção não desenha cenas (nem por IA nem no aparelho). Personagens ilustrados, quadrinho de meme, 3D e o estilo Shorts saíram. Onde faltar foto, entra imagem realista de IA.
- Excesso de estilos: de 47 ficaram 6, todos dark longos com fotos reais (Iceberg explicado, Relato em 1ª pessoa, Desastres e falhas explicados, Documentário, Mistério e casos reais, Lugares abandonados), além do Automático pelo tema e dos modelos que você copiar. Todos são 16:9.

**Mantido, em lugar secundário:** Mais › 💼 Negócio (clientes, trabalhos, propostas, cobranças e financeiro, que vieram da Agência), Mais › GitHub, gerador de prompts e virais em Publicar › Canal, Extras e o relatório.

**Agência:** ficou dentro do editor. A produção, os canais e a postagem são do editor, e o negócio fica em 💼 Negócio. O app separado da Agência não precisa mais ser instalado.

## 🤖 Equipe de IAs grátis, sem chave — 10.1
Como o Genie: várias IAs trabalhando juntas, cada uma na função em que é melhor, sem você colar chave nenhuma.
- Como ligar: no aviso que aparece ao abrir o app, toque em "Ligar a equipe", ou vá em Extras → IA e escolha "🤖 Equipe de IAs". Abre a página do Puter: entre de graça (pode ser como visitante) e volte. Fica guardado.
- Escalação automática, sempre com o modelo mais novo de cada família:
  - Roteiro: Claude Sonnet
  - Revisão e crítica: GPT (outra família, para revisar com outros olhos)
  - Tarefas rápidas e JSON: Gemini Flash
  - Pesquisa na internet: Perplexity Sonar
  - Ver imagens: Gemini Flash
- Se um modelo falhar, entra o próximo (até 4). Sem login ou sem cota, usa a IA grátis reserva (Pollinations); se ela também falhar, o app segue no Modo sem créditos.
- Voz: "🤖 Equipe de IAs" na aba Voz, voz humana dirigida (OpenAI pelo Puter; reserva ElevenLabs pelo Puter). A voz automática já escolhe essa quando a equipe está ligada.
- Imagens: opcional (Extras → IA → "Gerar as imagens também pela equipe"); mais rápido que a grátis, mas gasta mais da cota.
- Limite: o uso sai da cota grátis do Puter. Quando ela acaba, o app avisa e segue sem a equipe até a cota renovar.
- Dentro do Claude a IA continua sendo o Claude (que já não precisa de chave).

## Funções que se atropelavam — 10.0
- "＋ Projeto novo" mandava salvar o projeto e, sem esperar, já limpava o editor: o salvamento falhava ("Não consegui salvar o projeto: erro do navegador") e o projeto anterior se perdia. Agora espera o salvamento terminar e só depois abre o projeto novo. O salvamento automático também copia tudo antes de gravar, para não ser atrapalhado por outra função.
- "Ilustrar com IA" (trocar imagem da cena) gastava créditos mesmo no Modo sem créditos e, se a IA falhasse, só dizia que não conseguiu. Agora, no Modo sem créditos ou sem IA, desenha a cena no aparelho; se a IA falhar, também desenha no aparelho.
- Modelo copiado × fórmula de vídeo viral: ao escolher um modelo copiado, a fórmula aprendida é desligada de verdade (antes o ritmo e o resumo dela continuavam na memória e se misturavam com o modelo). Ao abrir o editor, o modelo fixo não desliga mais a fórmula que você ligou depois de fixá-lo.
- Varredura: 838 botões do editor (com um vídeo montado) e 245 da Agência clicados um por um, sem erro.

## Editor e Agência unidos — 9.9
- Modo sem créditos: ligar ou desligar no editor vale também para a Agência, e o contrário (antes cada um gravava num lugar).
- A voz escolhida no editor (automática, ElevenLabs, OpenAI, Gemini ou a voz copiada de um vídeo) não é mais trocada pela voz padrão que vem da Agência.
- Extras → "🔗 Mesmas configurações no editor e na Agência": baixa um arquivo com chaves, vozes, modelos copiados e ajustes; na Agência, Restaurar backup lê esse arquivo. O backup da Agência também traz tudo isso de volta para o editor. O arquivo leva suas chaves: não compartilhe.

## Correções 9.8
- Exportação muito mais rápida: antes de exportar, o editor esperava até 25 min por imagens (até 75 min no Estúdio). Com o gerador de imagens grátis (1 imagem a cada 45 s), um vídeo com muitas cenas ficava mais de meia hora parado. Agora espera no máximo 4 min (6 min no Estúdio) pelas imagens e 5 min (8 min no Estúdio) pela conferência de fotos; o que faltar vira plano de detalhe de uma foto real do vídeo.
- Sem foto nova há 3 a 8 minutos, a busca para de esperar e segue.

## Correções 9.7 (remodelagem, qualidade e copiar estilo)
- Remodelagem: quando a IA falhava ao escrever o roteiro, o vídeo ficava parado na Central em "Toque em Continuar". Agora o editor tenta de novo na hora (em partes) e, se ainda falhar, tenta sozinho de novo em alguns minutos.
- Remodelagem: o botão "🔁 Remodelar e criar" tinha o mesmo identificador do botão do painel Criar/Remodelar; agora cada um tem o seu.
- Qualidade: com um modelo copiado fixo, a nota de qualidade usa a referência como régua (proporção de transições e velocidade da fala do vídeo copiado), em vez de penalizar o que o modelo pede.
- Copiar estilo: a velocidade da voz acompanha melhor narradores lentos ou rápidos (0,75× a 1,25×).

## 🔎 A mesma voz de IA do vídeo copiado — 9.6
Na janela do vídeo copiado, bloco **🎙️ Voz do modelo** → **🔎 Achar a mesma voz de IA (biblioteca da ElevenLabs)** (precisa da chave da ElevenLabs em Extras → Voz humana).
- O editor separa no aparelho os 25 segundos com mais fala do vídeo e pede à ElevenLabs as vozes mais parecidas da biblioteca pública dela (vozes que os donos publicaram para uso). Se o vídeo usa uma voz de IA dessa biblioteca, ela costuma aparecer entre as primeiras.
- Aparecem até 6 vozes com nome, gênero, sotaque e amostra para ouvir. Vozes de famosos (pessoas reais) ficam de fora.
- **Usar esta voz neste modelo** adiciona a voz à sua conta da ElevenLabs e liga no modelo: com o modelo fixo, todo vídeo novo (editor, Estúdio e Agência) sai narrado com ela.
- O áudio do vídeo não é clonado; só serve para a busca. Se o vídeo não estiver mais na memória, o editor pede para escolher o arquivo de novo.

## 🎙️ Voz parecida com a do vídeo copiado — 9.5
Ao copiar um vídeo, o editor também mede o jeito da voz: masculina ou feminina, grave/média/aguda (altura em Hz), palavras por minuto, pausas, melodia (contida, natural, expressiva) e energia. Aparece no relatório como "🗣️ Jeito da voz".
- O editor não clona a voz do narrador (é a voz de outra pessoa). Ele narra o seu vídeo com esse jeito, usando outra voz:
  - sem chave: Dora, Alex ou Santa (offline), na velocidade medida;
  - com Gemini ou OpenAI: a voz delas mais parecida, dirigida com o mesmo jeito de narrar;
  - com ElevenLabs: **🎙️ Criar uma voz nova parecida** gera 3 vozes novas a partir de uma descrição do jeito de narrar (Voice Design, sem usar o áudio do vídeo). Você ouve, escolhe uma e ela fica na sua conta, ligada ao modelo.
- Com o modelo fixo, todo vídeo novo sai com esse jeito de narrar. Ensinar com mais vídeos também faz a média da voz.

## 🎬 Copiar estilo e edição (modelo fixo) — 9.4
Tela inicial → **🎬 Copiar estilo e edição (modelo fixo)** (também no painel Estilos, no YouTube → 🎓 Aprender a edição → "Já baixei o vídeo", e na Agência → Estilos).
1. (Opcional) cole a fala/transcrição do vídeo.
2. Toque em **📁 Escolher o vídeo baixado**. Tudo é medido no próprio aparelho:
   - imagem: ritmo dos cortes, cortes secos e transições lentas (fusão, escurecer, flash) com a duração, movimento de câmera, brilho, saturação, cor quente/fria, contraste, barras de cinema, vinheta, posição da legenda (embaixo, centro, topo) e palavra em amarelo, formato e duração;
   - cor exata: brilho, saturação, contraste e calor viram um filtro de cor aplicado em todas as cenas do seu vídeo;
   - som (arquivos até 350 MB): palavras por segundo, pausas por minuto, música por baixo da voz, efeito sonoro nos cortes;
   - IA de visão (opcional): tipo de imagem, gancho, estrutura, clima e efeitos.
3. O editor cria o modelo "Copiado: nome do arquivo" (guarda até 15; o fixo nunca é apagado) e mostra o relatório.
4. **📌 Fixar como modelo padrão**: todo vídeo novo (1 clique, Estúdio de Qualidade e roteiros que chegam da Agência) sai com essa edição até você tocar em soltar. O modelo continua fixo quando o app é fechado e aberto.
5. **➕ Ensinar com mais um vídeo**: cada vídeo novo entra na média das medidas (até 12 vídeos). O modelo evolui e o relatório mostra de quantos vídeos ele aprendeu.
6. **🎬 Criar o vídeo nesse estilo** (tema novo ou mesmo assunto com roteiro novo) ou **🏆 Usar este estilo no Estúdio de Qualidade**.
Integração com a Agência: cada modelo criado ou ensinado vai para a Agência (aba Estilos), com a marca de fixo. A Agência pode pedir para abrir a cópia, fixar, soltar ou trazer todos os modelos; e todo roteiro enviado por ela leva o modelo junto, então o editor o aplica mesmo em outro aparelho.
Só a técnica de edição é copiada: imagens, voz e texto do original não entram no vídeo.

## 🎬 Copiar o estilo de um vídeo (9.3)
Tela inicial → **🎬 Copiar o estilo de um vídeo** (também no painel Estilos e no YouTube → 🎓 Aprender a edição → "Já baixei o vídeo").
1. (Opcional) cole a fala/transcrição do vídeo.
2. Toque em **📁 Escolher o vídeo baixado**. Tudo é medido no próprio aparelho:
   - imagem: ritmo dos cortes (cortes por minuto), tipo de transição (seco, escurecer, fusão, flash) e duração, movimento de câmera, brilho, saturação, cor quente/fria, contraste, barras de cinema, vinheta, posição da legenda (embaixo, centro, topo) e palavra em amarelo, formato (vertical/horizontal) e duração;
   - som (arquivos até 350 MB): palavras por segundo, pausas por minuto, música por baixo da voz, efeito sonoro nos cortes;
   - IA de visão (opcional, se houver chave): tipo de imagem, gancho, estrutura, clima e efeitos.
3. O editor cria o estilo "Copiado: nome do arquivo" (guarda até 15) com essas medidas e mostra o relatório.
4. Escolha **Tema novo, com este estilo** (escreva o tema ou cole o roteiro) ou **Mesmo assunto do vídeo, com roteiro novo** (precisa da fala colada) e toque em **🎬 Criar o vídeo nesse estilo**. Ou toque em **🏆 Usar este estilo no Estúdio de Qualidade**.
Só a técnica de edição é copiada: imagens, voz e texto do original não entram no vídeo.
