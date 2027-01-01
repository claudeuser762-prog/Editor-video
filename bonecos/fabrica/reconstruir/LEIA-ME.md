# Reconstrução de vídeo, quadro a quadro

Entra um vídeo pronto (arquivo, ou link com `--autorizado`). Sai um **projeto de edição** igual a ele, com linha do tempo, camadas, keyframes, textos editáveis e faixas de som, que abre no editor (aba **Editar › 🧩 Reconstrução**).

```
bash ../instala_reconstruir.sh ../.deps          # só na primeira vez
../.deps/voz/bin/python reconstruir.py VIDEO PASTA --autorizado "licença, ou quem autorizou"
```

| Passo | Arquivo | O que faz |
|---|---|---|
| 1. Ler | `ler.py` | copia o vídeo com quadros em tempo exato e passa por **todos** eles |
| 2. Cortes | `cenas.py` | corte seco, fusão, passagem pelo preto, com começo e fim de cada uma |
| 3. Textos | `textos.py` | lê cada estado do texto, acha fonte, peso, tamanho, cor, contorno, sombra, palavra acesa e entrada; confere os espaços com a fala; `limpo.mp4` é o vídeo sem os textos (o fundo vem dos quadros vizinhos) |
| 3b. Legenda com caixa | `karaoke.py` | legenda em que uma caixa colorida pula de palavra em palavra: acha cor e faixa, separa as frases, lê letras e tempos com ajuda da fala. Frase com leitura duvidosa fica como imagem original |
| 4. Som | `som_faixas.py` | voz, batida, graves, música e "resto"; somadas dão o original |
| 5. Cenas | `cenas.py` | cena parada com câmera: imagem limpa + keyframes de zoom, posição e giro. O que se mexe por cima vira elemento recortado. Filmagem de verdade fica como trecho de vídeo |
| 6. Corrigir | `corrigir.py` | desenha, compara com o original, acha a causa (tempo do texto, opacidade ou desfoque da fusão, câmera, pedaço que faltou) e só guarda o conserto que melhora. No fim confere quadro a quadro: o que ainda difere é coberto com o trecho original (`remendo`, trilha Retoques) |
| 7. Gerar | `projeto.py` | `reconstruido.mp4` |
| 8. Comparar | `comparar.py` | todos os quadros, cortes, textos e som: `comparacao.json`, `comparacao.csv`, `comparacao.jpg` (original, resultado, diferença 4 vezes mais forte) |
| 9. Pacote | `empacota.py` | `pacote.zip` para o editor |

**Sem `--autorizado`:** o pacote sai com a mesma montagem (cortes, tempos, câmera, transições, estilo das letras), mas com vagas numeradas no lugar das imagens, "Texto" no lugar das palavras e sem o som. No editor, trocar cada vaga por material próprio.

## Um modelo para cada tipo de vídeo

```
modelo.py aprende PASTA NOME            # tira da reconstrução só o jeito de editar
modelo.py usa NOME TEMA SAIDA           # vídeo novo, de UM assunto, com esse modelo
modelo.py lista
```

- O modelo (`modelos/NOME.json`) guarda só números: duração dos planos, transições, câmera, estilo da legenda ou do letreiro, palavras por plano, ritmo da fala, batida, tom e volumes. Nenhuma imagem, voz, música ou frase do original.
- `TEMA/tema.json`: `{"assunto","titulo","planos":[{"imagem","fala","cartela","foco":[x,y],"aproxima"}],"creditos":[]}`, um item por plano (o `usa` diz quantos são e quantas palavras cabem em cada um).
- Sai `video.mp4`, `folha.jpg` e `pacote.zip`, que abre no editor com tudo editável.
- **Um vídeo, um assunto:** a mesma imagem ou frase não entra em dois assuntos (`modelos/usados.json`); cada saída usa um modelo só; cada pasta de reconstrução aceita um vídeo só.
- Tomada única e longa vira planos de uns 4 s, trocando no fim das frases.
- No editor: **Meus modelos**, na mesma aba, faz o mesmo com um pacote aberto.

Parou no meio? `reconstruir.py VIDEO PASTA --continua` segue da correção.

O formato do projeto está explicado no começo de `projeto.py`. A aba que abre o `pacote.zip` faz parte do editor antigo, que está só na versão de trabalho.

## Limites
- Os remendos cobrem defeitos com imagem do próprio vídeo: a semelhança final conta com eles. Quantos foram fica no registro da rodada. Sem `--autorizado` eles não vão no pacote; no editor, somem ao mudar o texto que cobrem.
- O YouTube, o Instagram e o TikTok podem recusar o download pelo link (o YouTube recusa este servidor). Nesse caso, mandar o arquivo.
- Um vídeo pronto é uma imagem só: o que nunca aparece (atrás de uma pessoa, por exemplo) não pode ser recuperado.
- Filmagem com câmera na mão ou pessoas andando entra como trecho de vídeo inteiro, não separada em pedaços.
- A fonte sai da lista de 18 famílias livres; se a original não está nela, usa a mais parecida. `nota` em cada texto diz quanto encaixou.
- Texto que faz parte de foto, cartaz ou objeto da cena fica na imagem.
- Giro 3D, distorção e partículas ficam gravados na camada de vídeo, não viram parâmetro.
