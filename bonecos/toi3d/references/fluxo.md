# Do roteiro ao vídeo

| # | Etapa | Entrega |
|---|---|---|
| 1 | Ideia ou roteiro | texto curto, original ✋ |
| 2 | Voz, se houver | áudio e o tempo de cada palavra |
| 3 | Planos | tabela: tempo, o que aparece, expressão, câmera ✋ |
| 4 | Peças que faltam | personagem ou objeto novo, na biblioteca |
| 5 | Prévia | folha de quadros, conferida e corrigida ✋ |
| 6 | Final | fundos, personagens, som e vídeo |

✋ = parar e esperar a pessoa aprovar. Mudar roteiro depois do render custa caro.

## Começar um vídeo

Na pasta do projeto, copie `gaivota/` com o nome novo. Os scripts funcionam com qualquer nome de pasta.

- `cenas.py`: tabela `P`, um `plano(duração, posição, alvo, lente, gente, ...)` por corte. Grava o fundo e onde cada personagem pisa.
- `cais.py`: o mundo 3D. Troque pelo seu, com `por('objeto', x, y, z)`.
- `anima.mjs`: objeto `C`, uma função por plano, com a atuação.
- `som/trilha.py`: `D` são as durações dos planos; têm de ser iguais às de `cenas.py`.

O curta importa `expressoes-antigas.mjs`, que guarda os rostos e a roupa larga da época. **Em vídeo novo, use `expressoes.mjs`** (29 rostos, roupa justa).

```bash
bash meu-video/previa.sh              # 960x540, com folha em quadros/folha.jpg
SEMFUNDO=1 bash meu-video/previa.sh   # só os personagens de novo
bash meu-video/fazer.sh               # final em 2560x1440
SEMFUNDO=1 bash meu-video/fazer.sh    # só personagens e som de novo
```

No Windows, rode no Git Bash. Se faltar memória, diminua o número de processos no laço de `fazer.sh`. Mudar rosto, gesto ou som não pede refazer os fundos.

## Com narração

Corte na palavra: a duração de cada plano vem do tempo das palavras na voz, e a boca usa `fala()` de `expressoes.mjs`. O kit não traz voz nem transcrição; use a gravação da pessoa.

## Só um quadro parado

Copie `biblioteca/exemplo/` para dentro de `biblioteca/`, com outro nome: `node gente.mjs`, depois `bash ../base/blender.sh -b --factory-startup -P cena.py -- rapido`, depois `python junta.py`. Sem `rapido` sai na qualidade final.

## Lista de conferência

- **Braços**: o livre pende solto ao lado do corpo; não cruza a barriga. Ao erguer peso, cotovelo para fora.
- **Mãos**: fecham em volta do objeto. Peso proporcional ao que a história diz.
- **Pés**: no chão, com sombra de contato, sem escorregar.
- **Lugar**: ninguém ocupa o espaço de um objeto; quem está na frente cobre quem está atrás. Sentado pede cadeira de verdade.
- **Rosto**: nada de olhos redondos e arregalados no protagonista.
- **Escrita**: a letra aparece onde a caneta está, no mesmo instante.
- **Cenário**: nada solto no ar, viga que não encosta, mancha sem origem ou fresta de céu no canto.
- **Bordas**: lisas, conferidas ampliadas no tamanho final.
- **Fim**: precisa de emoção; peso, silêncio e uma imagem que mude o sentido.

## Peça nova na biblioteca

- **2D** (`.mjs`): primeira linha é um comentário com nome e descrição; exporta uma função `({x, y, k})` que devolve SVG. Depois: `node biblioteca/base/amostra2d.mjs` e `python biblioteca/base/amostra2d.py`.
- **3D** (`.py`): primeira linha igual; função `criar(...)` em metros, base em z=0, frente para -y. Acrescente o nome em `biblioteca/base/objetos3d.json`. Depois: `bash biblioteca/base/blender.sh -b --factory-startup -P biblioteca/base/amostra3d.py -- 0 1 <nome>`.
- Atualizar a lista: `python biblioteca/base/catalogo.py`.
- Pedras ou caixas sobrepostas na mesma altura viram triângulos cinza no Cycles: dê alturas diferentes.
