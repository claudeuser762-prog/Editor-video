# NEXUS AI 0.3

IA de edição que roda no seu servidor: pesquisa, escreve, dirige, narra, anima, sonoriza, confere e entrega o MP4.
Você controla pelo navegador do celular; o trabalho continua com o aplicativo fechado.
Não depende de Claude nem de GPT: usa modelos abertos (Qwen, Kokoro, Whisper), que podem ser trocados.

| Parte | Arquivo | O que faz |
|---|---|---|
| Cérebro criativo | `ia/cerebro.py`, `ia/fontes.py` | Pesquisa na Wikipédia (ou no seu texto), escreve, confere falas contra os fatos e escolhe as cenas |
| Inteligência visual | `ia/visao.py` | Mede cortes, transições, câmera, ritmo, cores, texto e BPM de um vídeo de referência |
| Direção | `ia/direcao.py` | Decide câmera, transição e cor; prende cada animação à palavra falada e cada corte à batida |
| Motor de edição | `motor/` | Remotion: 10 tipos de cena, 7 câmeras, 9 transições, 3D, legendas |
| Som | `ia/som.py` | Voz, trilha e efeitos gerados aqui, mixagem em -14 LUFS |
| Aprendizagem | `ia/memoria.py` | Notas, correções e referências mudam o peso das técnicas nos próximos vídeos |
| Supervisor | `ia/supervisor.py` | Lê a tela, ouve a narração, procura tela preta e imagem parada, e manda refazer |
| Servidor | `app/`, `static/` | Fila, senha e interface |

## Rodar

Servidor com Docker, 4 núcleos, **16 GB de memória** e 30 GB de disco. Não precisa de placa de vídeo.

```bash
docker build -t nexus .
docker run -d --restart unless-stopped -p 8000:8000 -v nexus:/dados -e NEXUS_SENHA='uma senha longa' nexus
```

Use sempre atrás de HTTPS. Sem `NEXUS_SENHA`, só aceita acesso do próprio computador.
No primeiro vídeo ele baixa cerca de 6 GB de modelos para `/dados`. Com 8 GB de memória, use o modelo menor
(`IA_MODELO=unsloth/Qwen3.5-4B-GGUF:Qwen3.5-4B-Q4_K_M.gguf`), que escreve pior.

Sem Docker: Python 3.11+, Node 20+, FFmpeg e Chromium; `pip install -r requirements.txt`, `cd motor && npm ci`,
depois `uvicorn app.main:app --port 8000`. Um vídeo pelo terminal: `python -m ia.producao PASTA` (com `PASTA/pedido.json`).

## Aplicativo Android (`android/`)

Funciona sozinho no celular, sem servidor: narra com a voz do Android, monta as cenas, cria música e efeitos, grava o MP4
e guarda o que aprendeu. As cenas são as mesmas do servidor (`motor/src`). Para uma ideia, ele copia um pedido para o ChatGPT
e lê a resposta; não há modelo de linguagem dentro do APK.

- Precisa de Android 10 ou mais novo e de uma voz instalada. Até 3 minutos por vídeo, com o aplicativo aberto na tela.
- Montar: `ANDROID_HOME=... CHAVE=chave.jks SENHA=... android/monta.sh`. A chave não vai para o repositório; sem ela não dá para atualizar o aplicativo instalado.
- Gravação: `Render.java` mostra a cena numa tela virtual e só aceita o quadro cujo número confere com a faixa preta e branca do rodapé.
- Testado no emulador (Android 15, WebView 124): vídeo de 1080x1920 do roteiro até a galeria. Ainda não foi testado em celular real, nem com vídeos longos.
- Limite conhecido: a análise de referência acerta os cortes, mas costuma chamar outras transições de corte seco.
- Testes da lógica: `android/testa.sh`. Ícones: `python android/gera_icones.py`.

## Limites

- A imagem Docker ainda não foi construída nem testada em um servidor real. Vídeos de mais de 1 minuto também não foram testados.
- "Aprender" aqui é ajustar pesos e regras num banco de dados. Os modelos não são treinados de novo.
- O modelo local escreve de forma simples e ainda erra. Falas sem apoio nas fontes são cortadas ou aparecem no relatório, e sem nenhuma fonte ele para e pede os fatos. Confira sempre antes de publicar.
- O visual é motion gráfico (texto, ícones, gráficos, 3D simples) e as suas fotos e vídeos. Não gera filmagens nem os bonecos do canal.
- De uma referência ele copia ritmo, câmera, transições e cores; não copia imagens, voz, música ou texto.
- A visão identifica bem o instante da troca, mas às vezes erra o nome da transição.
- O Remotion é gratuito para pessoas e empresas de até 3 funcionários; acima disso exige licença.

## Testes

`python -m pytest testes` e `python testes/teste_visao.py VIDEO LINHA.json`
