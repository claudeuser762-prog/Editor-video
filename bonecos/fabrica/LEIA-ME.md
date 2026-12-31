# Fábrica de vídeos

O dono pede, a fábrica executa. Um comando transforma uma pasta de história em vídeo pronto.

    python3 fazer.py PASTA prova   # folha de cenas: olhar antes
    python3 fazer.py PASTA capa    # só a capa
    python3 fazer.py PASTA         # tudo, e confere

| Formato | Copiar a estrutura de | Como ligar |
|---|---|---|
| Short sem fala | `modelo/` | planos sem falas no roteiro |
| Short com fala | `modelo-fala/` | planos com falas; voz e legenda saem sozinhas |
| Longo 16:9 com fala | `modelo-longo/` (só 8 planos, para teste) | `"formato": "horizontal"` em `textos.json` |

Copiar a estrutura, **nunca** a história, os objetos ou o final. A primeira execução com fala baixa a voz (cerca de 2 GB em `.deps`, uma vez por máquina). Ela é gratuita e não usa créditos.

## A pasta de uma história
| Arquivo | O que tem |
|---|---|
| `roteiro.js` | planos: `[nome, [[quem, fala], ...], opções]`. Opções: `min` (duração mínima), `pre`, `pos`, `gap` (pausas), `mus`, `sfx: [[segundo ou '@palavra', nome]]` (negativo conta do fim) |
| `f.js` | cenas: `D` com um item por plano (`set`, `amb`, `cam`, `faz`), personagens por idade em `Q` |
| `vista.json` | vertical: `V` = [centro x, largura, centro y] por plano; menor largura = rosto maior. `ZP` = textos e balões: [cx-w/2, cy-h*.475, w/720], com h = w*16/9. Plano `set:'nada'` usa V [360,720,608], sem ZP. Horizontal: `LEG` = altura da legenda por plano (padrão 648 de 720) |
| `capa.js` | `window.capa`. Vertical: 720x1280, o importante entre y 167 e 1060. Horizontal: 1280x720 |
| `textos.json` | `arquivo`, `title`, `description`, `pinned`, em inglês; `formato`; `motor` (padrão `["comum","neve"]`; `[]` se as cenas não usam idades nem neve) |
| `vozes.json` | opcional: troca ou cria vozes: `{"quem": ["af_bella", velocidade, tom]}` |
| `fotos_gera.js` | opcional: histórias com fotos impressas (`FD` em `f.js`) |

Vozes prontas: nar, voce (menino), mae, bia (Mia), pai, sol, dona, homem, fone, aero, rep, padre, guarda, chefe.
Músicas: praia, calma, triste, coracao, esperanca, voo, noite, tensa, folga, marcha, valsa, cabeca, orgao, silencio. Efeitos: `SF` em `motor/som.py`.

## Conferência
Cada fala é gravada em até 7 versões, ouvida por um reconhecedor e só passa se disser o texto; o som final é ouvido de novo. `REVISAR` pede trocar a frase ou olhar se é só diferença de escrita.
Pausa na imagem: `python3 ritmo.py VIDEO PASTA/.obra/tempo.json` mostra o tempo quase parado de cada plano.
Reprova também: pausa na imagem (0,5 s no short, 1,5 s no longo), tamanho, duração, volume, buraco de som nos primeiros 15 s, primeiro quadro apagado, trecho preto, lavado ou parado, segunda cena depois de 4 s (short), título longo ou com hashtag. História, rosto, sobreposição e emoção **só olhando** as folhas `conferir-*.jpg`.

## Copiar a edição de um vídeo (`copia/`)
`bash copia/copiar.sh VIDEO PASTA` só analisa; com `MATERIAL falas.txt` no fim, monta e compara. A primeira vez instala o que falta em `.deps`.
| Arquivo | O que faz |
|---|---|
| `ver.py` | lê quadro por quadro: `receita.json`, `RECEITA.md`, `quadro-a-quadro.csv`, `folha.jpg`, `quadros/`. Terceiro argumento: só os primeiros N segundos |
| `desenha.py` | redesenha cada plano a partir de um `cenas.js`, no tamanho exato da janela; `prova` compara com o original; `2,5` refaz só esses |
| `exemplo/` | cópia completa de 20 planos: cenas e falas |
| `fazer.py` | monta o vídeo novo com a receita e o material |
| `som.py` | música e efeitos próprios, no ritmo, tom e volume medidos |
| `comparar.py` | lê o resultado com o mesmo olho e dá nota item por item |

Limites conhecidos: a fonte é sempre Inter (não identifica a original); uma segunda legenda ou figurinhas animadas não são copiadas sozinhas; efeitos especiais (giro 3D, distorção, máscara) precisam ser desenhados no plano; vídeo de mais de 2 minutos ainda não foi testado. A nota de câmera cai quando o material já se mexe: com os 20 planos redesenhados o teste deu 89% no total, 97% nos cortes e 87% na câmera. `comparar.py` avisa também qualquer plano com 0,5 s ou mais de tela parada.
