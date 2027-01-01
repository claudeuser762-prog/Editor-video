# Reconstrutor de vídeo

Recebe um vídeo pronto, lê **todos os quadros**, refaz a montagem em camadas, compara com o original e corrige. O resultado é um projeto editável. Tudo roda no navegador; o vídeo não sai do aparelho.

## Como abrir
- Pela página do Claude: escolher o arquivo do vídeo.
- No computador, com link do YouTube, Instagram ou TikTok: `pip install yt-dlp`, depois `python3 servidor.py` e abrir `http://localhost:8765`. Só assim o link é baixado: nenhum desses sites deixa uma página comum baixar vídeo. Usar com vídeo próprio ou autorizado. Se o site pedir login ou confirmação de que não é robô, baixar o arquivo por conta própria e soltar na tela.

## O que cada parte faz
| Pedido | Arquivo |
|---|---|
| Ler todos os quadros, na ordem e no tempo original | `nucleo.js` (`Filme`), `leitura.js` |
| Cortes, fusões, passagens e clarões | `visao.js` (`cortes`) |
| Câmera, zoom, giro e brilho por quadro | `visao.js` (`cena`) |
| Fundo e elementos separados | `leitura.js` |
| Textos, fonte, tamanho, cor, posição, entrada e movimento | `texto.js` |
| Som em quatro faixas que somadas dão o original | `visao.js` (`som`) |
| Comparação e correção quadro a quadro | `compara.js` |
| Linha do tempo, camadas, keyframes e telas | `app.js`, `index.html` |
| MP4 | `saida.js` |
| Modelo por tipo de vídeo e vídeo novo de um assunto só | `modelo.js` |
| Quatro modelos prontos, só números e estilos | `modelos.json` |
| Tipo TOI | `toi.js`, `toi-extra.js` |

## Limites
- Cena filmada, com gente andando, fica como trecho de vídeo com a câmera medida. Não vira desenho em camadas.
- Texto lido começa como a letra original da imagem. Ao editar, a letra é apagada e entra texto vivo.
- Onde a remontagem ainda difere, a correção cobre com um recorte do original. O relatório conta esses retoques.
- As faixas de som são uma separação por cálculo: a voz pode levar um pouco da música.
- Sem autorização marcada, imagens, frases e som não são guardados: ficam espaços numerados.

## Tipo TOI
O motor de desenho não está aqui, porque a licença dele não permite confirmar que pode ser público. Com a pasta da skill em mãos: `node toi/empacota.js PASTA_DA_SKILL toi/motor.js` e copiar os sons usados de `assets/sfx` para `toi/sons`.

Há quatro aparências. Trocar em cada plano por “Aparência dos personagens”:
- **TOI cores da família:** pele, cabelo, roupas e cenários com as cores dos vídeos do pai no frio e da mãe nas fotos. É a única que também troca as cores dos cenários. Você tem moletom amarelo, calça azul e cabelo azul-escuro.
- **TOI azul forte:** você com rosto e mãos azul forte, camisa vermelha e calça verde clara; cada outro personagem tem a sua cor, nunca branco.
- **TOI preto:** todos pretos com contorno branco e a roupa escurecida.
- **TOI azul:** a original.

**Personagens que falam:** no roteiro, comece a linha com o nome em inglês: `Grandpa: There you are.` Linha sem nome é do narrador. O plano mostra quem fala, com a boca mexendo só durante a fala.

**Novidades do YouWake (01/01/2027):** `Sam:` ou `Twin:` é o menino igual a você, de moletom vermelho. Plano `abraco` (o primeiro abraça o segundo). Campo `frente: sofa`, `mesa` ou `mesa5` põe o móvel na frente das pessoas. Vídeo em pé (1080x1920) sai nítido, com legenda acima dos botões do YouTube; `divide: rosto` mostra um personagem em cima e outro embaixo. Lugares novos: porta de casa na neve (fechada e aberta), quarto, garagem, lago congelado, embaixo da água.

**Uma voz para cada personagem:** `python vozes.py roteiro.txt voz.wav tempos.json` grava tudo aqui na máquina, sem custo. São 19 vozes e nenhuma se repete. `[0.6]` no fim da linha é a pausa. Depois, usar o `voz.wav` em “Narração gravada”.

**Legendas na tela:** opção ao criar o vídeo, já marcada. Narrador em branco com a palavra falada em amarelo; cada personagem na cor da roupa dele.

`toi-extra.js` traz lugares (ponto de ônibus na neve, sala da família de dia, no fim da tarde e à noite, casa com trancas, rua, beco, cofre, plateia, estrada), o avô e objetos para mostrar sozinhos na tela (foto, chave, jornal, carta, mala e outros). A direção com IA escolhe o objeto pela frase; sem IA, escolher no editor, em “Objeto”.

## Bibliotecas incluídas em `lib` e `fontes`
- Mediabunny, MPL-2.0, sem alteração: https://github.com/Vanilagy/mediabunny
- Tesseract.js e tesseract.js-core, Apache-2.0: https://github.com/naptha/tesseract.js
- Dados de leitura `eng` e `por` (tessdata), Apache-2.0: https://github.com/tesseract-ocr/tessdata. Estão em base64 dentro de `.json`.
- Fontes do Google Fonts, SIL OFL 1.1 ou Apache-2.0: https://github.com/google/fonts
