---
name: toi-style
description: Cria vídeos e quadros com personagens 2D vetoriais (contorno roxo, stickman de moletom laranja e elenco próprio) dentro de cenários 3D feitos no Blender, com câmera contínua, expressões, movimentos com juntas e som por código. Traz biblioteca pronta de personagens, bichos, 159 objetos 3D, um curta de exemplo e um guia para trocar protagonista, cores, idioma e voz. Use em /toi-style, quando a pessoa pedir vídeo, curta, cena, quadro ou personagem "no TOI Style", "2D em cenário 3D" ou "stickman em mundo 3D", quando quiser peça nova para essa biblioteca ou montar o próprio estilo a partir dela.
---

# TOI Style: personagens 2D em cenário 3D

O personagem é desenho vetorial (SVG, feito em Node). O cenário é 3D (Blender, feito em Python). Os dois se juntam quadro a quadro, e o ffmpeg monta o vídeo. Tudo sai de código: não há gerador de imagem nem serviço pago.

Fale no idioma da pessoa, simples e direto. Ela dirige o vídeo e pode não ser técnica: mostre imagem, não código.

## Começar

1. **Conferir o computador**: `python scripts/conferir.py`. Diz o que falta (Blender, Node, Python, ffmpeg) e como instalar. Peça o sim da pessoa antes de instalar programas.
2. **Criar o projeto**: `python scripts/novo.py <pasta-do-projeto>`. Copia o `kit/` para lá. **Nunca trabalhe dentro da pasta da skill**: ela é o modelo limpo.
3. **Primeira vez**: ler `references/personalizar.md` e perguntar, numa mensagem só, protagonista, idioma, formato e voz. Gravar as respostas em `ESTILO.md`, na pasta do projeto, e seguir esse arquivo daí em diante. Se a pessoa não quiser escolher, use o padrão.

Projeto que já existe: leia o `ESTILO.md` dele e continue.

## O que ler e quando

| Antes de | Ler |
|---|---|
| Qualquer quadro | `references/visual.md` e olhar `assets/visual-*.jpg` |
| Cenário | `references/cenario.md` e olhar `assets/cenario-*.jpg` |
| Mexer a câmera | `references/camera.md` |
| Definir ritmo, cortes, cores ou luz | `references/numeros.md` |
| Começar um vídeo | `references/fluxo.md` |
| Som | `references/som.md` |
| Usar ou criar peça | `biblioteca/CATALOGO.md` do projeto, `assets/folha-2d.jpg` e `folha-3d.jpg` |
| Mover personagem | `assets/folha-movimentos.jpg` |

## O que vem no kit

| Pasta | Serve para |
|---|---|
| `biblioteca/` | personagens, bichos, objetos 2D e 3D, movimentos, câmera, luz e som |
| `biblioteca/exemplo/` | um quadro parado, o mais simples: **comece por aqui** |
| `gaivota/` | curta completo de 31 s, sem voz: copiar a pasta para fazer um vídeo (resultado em `assets/gaivota.mp4`) |
| `quadro-boliche/`, `quadro-supino/` | cenários caprichados; o supino mostra objeto 3D entre o corpo e as mãos |

## Regras que não mudam

1. **Buscar na biblioteca antes de criar.** O que for criado entra nela, no mesmo formato.
2. **Prévia antes do final.** Prévia pequena, olhar quadro por quadro, corrigir, mostrar à pessoa. Só então renderizar grande.
3. **Olhar a imagem de verdade** antes de dizer que ficou pronto. Ampliar mãos, pés, bordas e objetos segurados.
4. **Final em 2560×1440**, personagens desenhados no dobro e reduzidos, para não sair serrilhado.
5. **Eevee por padrão**; Cycles só em plano inteiro que precise (reflexo forte, vidro, cena escura).
6. **Nada pago sem o sim da pessoa**, como voz ou som gerado.
7. **Ideias, personagens e histórias originais.** A referência ensina a linguagem visual; não copie personagem, cena ou roteiro de outro canal.
